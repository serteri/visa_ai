/**
 * The Onshore Application Charge in effect from 28 November 2026 (Migration Amendment (Onshore Application Charge and Other Measures)
 * Regulations 2026). One place for the wording, used by the /australia-guide page and by the report fee notes (lib/readiness/engine.ts), so the
 * amount and the date cannot drift between them. The base costs are the ones in src/data/visa-fees.json (main applicant, before the charge).
 * Lodging onshore adds the charge to the first-instalment Visa Application Charge; 189, 190 and 491 are not among the affected classes.
 */
export const ONSHORE_CHARGE_AUD = 1500;
export const ONSHORE_CHARGE_EFFECTIVE = { en: "28 November 2026", tr: "28 Kasım 2026" } as const;

type Lang = "en" | "tr";
type L = Record<Lang, string>;

export const ONSHORE_CHARGE_REFERENCE: L = {
  en: "Migration Amendment (Onshore Application Charge and Other Measures) Regulations 2026 and the Department of Home Affairs Visa Pricing Estimator",
  tr: "Migration Amendment (Onshore Application Charge and Other Measures) Regulations 2026 ve İçişleri Bakanlığı (Department of Home Affairs) Visa Pricing Estimator aracı",
};

export const ONSHORE_CHARGE = {
  title: {
    en: "New A$1,500 Onshore Application Charge (from 28 November 2026)",
    tr: "Yeni A$1.500 Onshore Başvuru Harcı (28 Kasım 2026'dan itibaren)",
  } as L,
  intro: {
    en: "From 28 November 2026 a new A$1,500 Onshore Application Charge is added on top of the standard first-instalment Visa Application Charge (VAC) for eligible applicants who lodge while physically inside Australia.",
    tr: "28 Kasım 2026'dan itibaren, Avustralya'da fiziksel olarak bulunurken başvuru yapan uygun başvurucular için standart ilk taksit Vize Başvuru Harcı'nın (VAC) üzerine yeni bir A$1.500 Onshore Başvuru Harcı eklenir.",
  } as L,
  perPersonTitle: { en: "It applies per person", tr: "Kişi başı uygulanır" } as L,
  perPerson: {
    en: "The charge applies to each person, including secondary applicants and children. In a combined family application, if the primary applicant is onshore at lodgement, the A$1,500 applies to every family member included in the application, even if dependants are overseas.",
    tr: "Harç her kişi için uygulanır; ikincil başvurucular ve çocuklar dahildir. Birleşik aile başvurularında, ana başvurucu başvuru anında Avustralya'daysa A$1.500, dependantlar yurt dışında olsa bile başvuruya dahil her aile üyesi için uygulanır.",
  } as L,
  affectedTitle: { en: "Affected visa classes and updated base costs", tr: "Etkilenen vize sınıfları ve güncellenen temel maliyetler" } as L,
  affected: [
    {
      en: "Student visa (subclass 500) and Student Guardian (subclass 590): the primary onshore Student visa base cost rises from A$2,500 to A$4,000.",
      tr: "Öğrenci vizesi (subclass 500) ve Öğrenci Vasisi (subclass 590): onshore ana başvurucu Öğrenci vizesi temel maliyeti A$2.500'den A$4.000'e çıkar.",
    },
    {
      en: "Temporary Graduate visa (subclass 485): the base cost rises from A$5,750 to A$7,250.",
      tr: "Geçici Mezun vizesi (subclass 485): temel maliyet A$5.750'den A$7.250'ye çıkar.",
    },
    {
      en: "Partner visas (subclass 820/801): the total base cost rises from A$11,710 to A$13,210.",
      tr: "Partner vizeleri (subclass 820/801): toplam temel maliyet A$11.710'dan A$13.210'a çıkar.",
    },
    {
      en: "Parent visas: Aged Parent (804) and Contributory Aged Parent (864, 884).",
      tr: "Ebeveyn vizeleri: Aged Parent (804) ve Contributory Aged Parent (864, 884).",
    },
    {
      en: "Child and other family visas: Child (802, 837, 445) and Other Family (835, 836, 838).",
      tr: "Çocuk ve diğer aile vizeleri: Child (802, 837, 445) ve Other Family (835, 836, 838).",
    },
  ] as L[],
  notAffected: {
    en: "Subclasses 189, 190 and 491 are not among the affected classes, so the charge is not added to their costs.",
    tr: "Subclass 189, 190 ve 491 etkilenen sınıflar arasında değildir; bu nedenle harç bu vizelerin maliyetine eklenmez.",
  } as L,
  exemptionsTitle: { en: "Key exemptions", tr: "Başlıca muafiyetler" } as L,
  exemptions: [
    {
      en: "Holders of eligible passports from Pacific Island countries and Timor-Leste (exempt across all affected categories).",
      tr: "Uygun Pasifik Adaları ülkeleri ve Doğu Timor pasaportu sahipleri (etkilenen tüm kategorilerde muaf).",
    },
    {
      en: "Subclass 500 Student visa applicants holding an eligible ASEAN member country passport.",
      tr: "Uygun bir ASEAN üyesi ülke pasaportu taşıyan Subclass 500 Öğrenci vizesi başvurucuları.",
    },
    {
      en: "Subclass 500 Student visa applicants enrolling in ELICOS or non-award courses.",
      tr: "ELICOS veya derece vermeyen (non-award) kurslara kayıt olan Subclass 500 Öğrenci vizesi başvurucuları.",
    },
  ] as L[],
  referenceTitle: { en: "Reference", tr: "Kaynak" } as L,
  check: {
    en: "Confirm the amount for your own situation in the Visa Pricing Estimator before you lodge.",
    tr: "Başvurmadan önce kendi durumunuzdaki tutarı Visa Pricing Estimator'dan doğrulayın.",
  } as L,
  /** Short note appended to a fee line in a report (subclass 500, 485, 820/801). */
  reportNote: {
    en: `Lodged onshore from ${"28 November 2026"}: plus A$1,500 per person (Onshore Application Charge) unless exempt.`,
    tr: `28 Kasım 2026'dan itibaren onshore başvurularda: muaf değilse kişi başı ek A$1.500 (Onshore Başvuru Harcı).`,
    zh: "2026 年 11 月 28 日起在澳大利亚境内递交：除非获豁免，每人另加 A$1,500（境内申请费）。",
  },
};

/** Subclass pages whose single "Visa Fee" is the offshore figure and has an onshore counterpart (500, 485, 820/801). */
const ONSHORE_AFFECTED_PAGES = new Set(["500", "485", "820"]);

/** Base cost when lodged onshore from 28 November 2026 (offshore base + the charge), or null if the subclass is not affected. */
export function onshoreFeeFor(subclass: string, offshoreFee: number): number | null {
  return ONSHORE_AFFECTED_PAGES.has(subclass) && offshoreFee > 0 ? offshoreFee + ONSHORE_CHARGE_AUD : null;
}

export const ONSHORE_FEE_LABELS = {
  offshore: { en: "Offshore (outside Australia)", tr: "Offshore (Avustralya dışında)", zh: "境外递交" },
  onshore: { en: "Onshore (inside Australia)", tr: "Onshore (Avustralya içinde)", zh: "境内递交" },
  from: { en: "from 28 Nov 2026", tr: "28 Kas 2026'dan itibaren", zh: "2026 年 11 月 28 日起" },
  exempt: {
    en: "Exempt: eligible Pacific Island/Timor-Leste passports; for 500 also ASEAN passports and ELICOS/non-award.",
    tr: "Muaf: uygun Pasifik Adaları/Doğu Timor pasaportları; 500 için ayrıca ASEAN pasaportları ve ELICOS/non-award.",
    zh: "豁免：符合条件的太平洋岛国/东帝汶护照；500 另含东盟护照及 ELICOS/非学历课程。",
  },
} as const;
