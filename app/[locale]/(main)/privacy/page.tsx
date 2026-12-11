import type { Metadata } from "next";

import { pageAlternates } from "@/lib/seo/urls";

import { PrivacyEn, PrivacyTr, PrivacyZh } from "./privacy-content";

type PrivacyPageProps = {
  params: Promise<{ locale: string }>;
};

function getMetadataFor(locale: string): Metadata {
  if (locale === "tr") {
    return {
      title: "Gizlilik Politikası",
      description:
        "LogiVisa hangi kişisel bilgileri topladığını, kimlerle paylaştığını ve otomatik karar verme ile yapay zekâ kullanımını (APP 1.7–1.9) açıklar.",
    };
  }
  if (locale === "zh-Hans") {
    return {
      title: "隐私政策",
      description: "LogiVisa 收集哪些个人信息、与谁共享，以及自动化决策和 AI 的使用（APP 1.7–1.9）。",
    };
  }
  return {
    title: "Privacy Policy",
    description:
      "What personal information LogiVisa collects, who receives it, and how automated decision-making and AI are used (APP 1.7–1.9).",
  };
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  return { ...getMetadataFor(locale), alternates: pageAlternates(locale, "/privacy") };
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 text-slate-600 prose">
      {locale === "tr" ? <PrivacyTr /> : locale === "zh-Hans" ? <PrivacyZh /> : <PrivacyEn />}
    </div>
  );
}
