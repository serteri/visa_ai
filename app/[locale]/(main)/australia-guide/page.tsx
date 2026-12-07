import type { Metadata } from "next";

import { PdfGuides } from "@/components/landing/PdfGuides";
import { ONSHORE_CHARGE, ONSHORE_CHARGE_EFFECTIVE, ONSHORE_CHARGE_REFERENCE } from "@/lib/guides/onshore-charge";
import { publicUrl, SITE_ORIGIN } from "@/lib/seo/urls";

// English and Turkish only (the two guides are in those languages); /zh-Hans/australia-guide redirects to the English page (next.config.ts).
type Props = { params: Promise<{ locale: string }> };
const lang = (locale: string): "en" | "tr" => (locale === "tr" ? "tr" : "en");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = lang((await params).locale);
  const title = l === "tr" ? "Ücretsiz Avustralya Rehberleri ve Yeni A$1.500 Onshore Harcı" : "Free Australia Guides and the New A$1,500 Onshore Charge";
  const description =
    l === "tr"
      ? "Ücretsiz Türkçe ve İngilizce kapsamlı Avustralya rehberleri; 28 Kasım 2026'dan itibaren geçerli A$1.500 Onshore Başvuru Harcı, etkilenen vizeler ve muafiyetler."
      : "Free Turkish and English comprehensive Australia guides, and the A$1,500 Onshore Application Charge in effect from 28 November 2026: affected visas, base costs and exemptions.";
  return {
    title,
    description,
    alternates: {
      canonical: publicUrl(l, "/australia-guide"),
      languages: { en: publicUrl("en", "/australia-guide"), tr: publicUrl("tr", "/australia-guide"), "x-default": publicUrl("en", "/australia-guide") },
    },
    openGraph: { title: `${title} | LogiVisa`, description, url: publicUrl(l, "/australia-guide"), siteName: "LogiVisa", type: "article" },
  };
}

export default async function AustraliaGuidePage({ params }: Props) {
  const locale = (await params).locale;
  const l = lang(locale);
  const c = ONSHORE_CHARGE;
  return (
    <main className="flex-1">
      <PdfGuides locale={l} />
      <article className="mx-auto max-w-3xl px-4 py-12 text-slate-700 prose" id="onshore-application-charge" data-onshore-charge>
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-900">
          {l === "tr" ? "Yürürlük tarihi" : "Effective"}: {ONSHORE_CHARGE_EFFECTIVE[l]}
        </p>
        <h2>{c.title[l]}</h2>
        <p>{c.intro[l]}</p>
        <h3>{c.perPersonTitle[l]}</h3>
        <p>{c.perPerson[l]}</p>
        <h3>{c.affectedTitle[l]}</h3>
        <ul>
          {c.affected.map((a) => (
            <li key={a.en}>{a[l]}</li>
          ))}
        </ul>
        <p>{c.notAffected[l]}</p>
        <h3>{c.exemptionsTitle[l]}</h3>
        <ul>
          {c.exemptions.map((a) => (
            <li key={a.en}>{a[l]}</li>
          ))}
        </ul>
        <h3>{c.referenceTitle[l]}</h3>
        <p>
          <em>{ONSHORE_CHARGE_REFERENCE[l]}</em>. {c.check[l]}
        </p>
        <p className="text-sm text-slate-600">
          {l === "tr"
            ? "PDF rehberler bu tarihten önce hazırlanmıştır; güncel harç bilgisi bu sayfadadır."
            : "The PDF guides were written before this date; the current charge is described on this page."}
        </p>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: c.title[l], url: publicUrl(l, "/australia-guide"), publisher: { "@type": "Organization", name: "LogiVisa", url: SITE_ORIGIN } }),
        }}
      />
    </main>
  );
}
