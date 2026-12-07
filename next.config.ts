import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "Update from official source" uploads a PDF / DOCX / XLSX / CSV of up to 10 MB through a server action (Vercel itself caps a request body at 4.5 MB).
  experimental: { serverActions: { bodySizeLimit: "10mb" } },
  // Pages whose URL carries a credential (the report link's access token `t`, the Stripe session id) send no Referer when a link on them is followed, so the
  // full URL cannot reach another page's analytics or another site as a referrer. The isolated purchase frame is not for search engines.
  async headers() {
    const noReferrer = [{ key: "Referrer-Policy", value: "no-referrer" }];
    const locales = ":locale(tr|zh-Hans)";
    return [
      ...["full-check/result", "checkout/:path*", "results", "reports"].flatMap((p) => [
        { source: `/${p}`, headers: noReferrer },
        { source: `/${locales}/${p}`, headers: noReferrer },
      ]),
      { source: "/analytics/purchase-frame.html", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, ...noReferrer] },
    ];
  },
  async redirects() {
    return [
      // English is served prefixless (see proxy.ts) -- /en/* previously
      // 307-redirected via middleware; this makes it a permanent 301/308 for
      // SEO authority transfer. /tr and /zh-Hans are deliberately excluded:
      // they keep their locale prefix as real, separate content, not a
      // redirect target -- collapsing them here would 301 the entire
      // Turkish/Chinese site onto the English pages (tested and reverted;
      // see conversation history).
      // Split into two rules instead of one "/en/:path*" -> "/:path*" --
      // with a zero-length catch-all match (bare "/en", no trailing
      // segments), Next.js interpolates destination "/:path*" to an empty
      // string instead of "/", producing a 308 with an empty Location
      // header (confirmed via curl -I; browsers just hang/loop on it).
      // Splitting the exact "/en" match out avoids the zero-segment case
      // entirely; ":path+" (one-or-more) below never hits it.
      {
        source: "/en",
        destination: "/",
        permanent: true,
      },
      {
        source: "/en/:path+",
        destination: "/:path*",
        permanent: true,
      },
      // /guide is an English-only product page. Its /tr and /zh-Hans URLs served the same English page under self-canonicals with hreflang
      // alternates, which is not localization: they permanently redirect to the one real page until genuinely localized content exists.
      {
        source: "/tr/guide",
        destination: "/guide",
        permanent: true,
      },
      {
        source: "/zh-Hans/guide",
        destination: "/guide",
        permanent: true,
      },
      // /australia-guide exists in English and Turkish only (the two comprehensive guides): the Chinese URL goes to the English page.
      {
        source: "/zh-Hans/australia-guide",
        destination: "/australia-guide",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
