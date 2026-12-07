"use client";

import { useState } from "react";
import Link from "next/link";

import { PdfDownloadModal, type PdfProduct } from "@/components/PdfDownloadModal";
import { publicPath } from "@/lib/seo/urls";

/**
 * The two Comprehensive Guides (Turkish edition / Global English edition), free: the button opens the email-only download form
 * (PdfDownloadModal -> /api/pdf-download), there is no price, no Stripe and no free-slot counter. The active language's guide is shown first and
 * highlighted; the other stays one click away. "Read online" opens the ungated page /australia-guide (the text of the 28 November 2026 charge).
 */
export function PdfGuides({ locale }: { locale: string }) {
  const [open, setOpen] = useState<PdfProduct | null>(null);
  const isTr = locale === "tr";
  const isZh = locale === "zh-Hans";
  const t = (tr: string, en: string, zh: string) => (isTr ? tr : isZh ? zh : en);

  const cards: Array<{ product: PdfProduct; flag: string; badge: string; title: string; body: string; lines: string[]; active: boolean }> = [
    {
      product: "turkish",
      flag: "🇹🇷",
      badge: t("Türkçe Baskı · 2026", "Turkish Edition · 2026", "土耳其语版 · 2026"),
      title: t("Avustralya PR Başvuru Rehberi", "Australia PR Application Guide", "澳大利亚PR申请指南"),
      body: t(
        "Avustralya nitelikli göçmenlik sürecini Türk profesyoneller için A'dan Z'ye anlatan 80 sayfalık başucu rehberi: Subclass 189/190/491 için adım adım stratejiler, puan hesaplama, Türk vatandaşlarına özel evrak listeleri, Skills Assessment süreçleri ve NAATI/PTE ipuçları.",
        "An 80-page A-to-Z handbook on Australia's Skilled Migration process for Turkish professionals: step-by-step strategies for Subclass 189/190/491, points calculation, document checklists for Turkish citizens, Skills Assessment processes and NAATI/PTE tips.",
        "一本80页的指南，为土耳其专业人士讲解澳大利亚技术移民全流程：189/190/491 分步策略、积分计算、材料清单、职业评估流程以及 NAATI/PTE 提示。",
      ),
      lines: [
        t("80 sayfa, Türkçe", "80 pages, in Turkish", "80 页，土耳其语"),
        t("189 / 190 / 491 puan testi ve ANZSCO kod rehberi", "189 / 190 / 491 points test and ANZSCO code guide", "189 / 190 / 491 打分测试与 ANZSCO 代码指南"),
        t("Türk başvurucular için belge rehberi", "Document checklist for Turkish applicants", "土耳其申请人材料清单"),
      ],
      active: isTr,
    },
    {
      product: "global",
      flag: "🌏",
      badge: t("Global İngilizce Baskı · 2026", "Global English Edition · 2026", "全球英文版 · 2026"),
      title: t("Nihai Avustralya Göç ve Yaşam Rehberi", "The Ultimate Australia Migration & Living Blueprint", "终极澳大利亚移民与生活蓝图"),
      body: t(
        "Tüm Skilled Migration yolunu kapsayan 85 sayfalık İngilizce rehber: 189/190/491 stratejileri, eyalet sponsorluğu şartları, Öğrenci Vizesi (Subclass 500) → PR geçişi, büyük şehirler için 2026 yaşam maliyeti ve puanı artırma yolları.",
        "An 85-page English blueprint covering the Skilled Migration pathway: 189/190/491 strategies, state sponsorship requirements, the Student Visa (Subclass 500) to PR transition, 2026 cost of living for major cities and ways to raise your points.",
        "一份85页的英文蓝图，涵盖技术移民路径：189/190/491 策略、州担保要求、学生签证（500）到 PR 的过渡、主要城市2026年生活成本以及提高积分的方法。",
      ),
      lines: [
        t("85 sayfa, İngilizce", "85 pages, in English", "85 页，英文"),
        t("Öğrenci Vizesi (500) → PR köprü stratejisi", "Student Visa (500) → PR bridge strategy", "学生签证（500）→ PR 过渡策略"),
        t("Sydney, Melbourne, Brisbane, Adelaide yaşam maliyeti", "Cost of living: Sydney, Melbourne, Brisbane, Adelaide", "悉尼、墨尔本、布里斯班、阿德莱德生活成本"),
      ],
      active: !isTr,
    },
  ];
  cards.sort((a, b) => Number(b.active) - Number(a.active));

  return (
    <section id="pdf-download-section" className="case-file scroll-mt-24 bg-[var(--cf-bg)] py-24 sm:py-32" data-free-guides>
      <div className="section-shell">
        <div className="mb-10 max-w-2xl">
          <h2 className="cf-serif text-3xl font-semibold text-[var(--cf-fg)]">{t("Ücretsiz Kapsamlı Rehberler", "Free Comprehensive Guides", "免费综合指南")}</h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--cf-muted)]">
            {t(
              "İki rehber de ücretsizdir. Yalnızca e-posta adresiniz yeterli; PDF e-postanıza gönderilir. Yeni A$1.500 onshore başvuru harcı (28 Kasım 2026) çevrimiçi sayfada anlatılıyor.",
              "Both guides are free. Your email address is all we ask for; the PDF is sent to your inbox. The new A$1,500 onshore application charge (28 November 2026) is covered on the online page.",
              "两份指南均免费，只需填写邮箱，PDF 会发送到您的邮箱。新的 A$1,500 境内申请费（2026 年 11 月 28 日）见在线页面。",
            )}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {cards.map((c) => (
            <div
              key={c.product}
              data-guide={c.product}
              data-active-guide={c.active ? "true" : undefined}
              className="flex flex-col gap-5 rounded-2xl bg-[var(--cf-case-bg)] p-8 sm:p-10"
              style={c.active ? { boxShadow: "0 0 0 3px var(--cf-accent)" } : undefined}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-2xl">{c.flag}</span>
                <span className="cf-mono rounded-sm bg-[var(--cf-flag-brass-bg)] px-2.5 py-1 text-[0.65rem] uppercase tracking-wide text-[var(--cf-flag-brass-fg)]">{c.badge}</span>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900">{t("Ücretsiz", "Free", "免费")}</span>
              </div>
              <h3 className="cf-serif text-2xl font-semibold text-[var(--cf-case-fg)]">{c.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--cf-case-muted)]">{c.body}</p>
              <ul className="space-y-3 text-sm leading-relaxed text-[var(--cf-case-muted)]">
                {c.lines.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="shrink-0 text-[var(--cf-accent)]">✓</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(c.product)}
                  className="inline-flex h-14 w-full items-center justify-center rounded-lg bg-[var(--cf-accent)] px-8 text-base font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {t("📥 Ücretsiz PDF'i E-postama Gönder", "📥 Email Me the Free PDF", "📥 免费发送 PDF 到邮箱")}
                </button>
                <Link
                  href={publicPath(isTr ? "tr" : "en", "/australia-guide")}
                  className="text-center text-sm font-semibold text-[var(--cf-case-fg)] underline underline-offset-4"
                >
                  {t("Çevrimiçi oku: yeni onshore harcı", "Read online: the new onshore charge", "在线阅读：新的境内申请费")}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <PdfDownloadModal locale={locale} open={open !== null} onClose={() => setOpen(null)} product={open ?? "turkish"} />
    </section>
  );
}
