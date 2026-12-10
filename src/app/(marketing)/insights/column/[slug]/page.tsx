import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingLink } from "@/components/marketing/marketing-link";
import {
  columnArticles,
  getColumnArticle,
} from "@/lib/jp/column-articles";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return columnArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getColumnArticle(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/column/${article.slug}` },
  };
}

export default async function JPColumnArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getColumnArticle(slug);
  if (!article) notFound();

  return (
    <>
      {/* Hero — matches whitepaper resources pages */}
      <section
        className="relative overflow-hidden pt-[120px] pb-[48px] lg:pt-[160px] lg:pb-[64px] border-b border-stroke1"
        style={{
          background:
            "radial-gradient(ellipse 900px 500px at 15% 0%, rgba(0,210,162,0.06), transparent 60%), linear-gradient(to bottom, #F9F9FB 0%, #FFFFFF 100%)",
        }}
      >
        <div className="max-w-[1240px] mx-auto px-8">
          <MarketingLink
            href="/insights/resources"
            className="inline-flex items-center gap-[6px] text-[13px] font-semibold text-navy hover:text-turquoise transition-colors"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden
            >
              arrow_back
            </span>
            資料一覧へ
          </MarketingLink>

          <p className="mt-[28px] text-[12px] font-semibold uppercase tracking-[0.08em] text-fg2 m-0">
            {article.seriesLabel ?? "Peter's Viewpoint"}
            {article.date && article.dateISO ? (
              <>
                <span className="mx-[8px] text-stroke1" aria-hidden>
                  ·
                </span>
                <time dateTime={article.dateISO}>{article.date}</time>
              </>
            ) : null}
          </p>

          <h1 className="mt-[12px] text-[32px] lg:text-[48px] font-light leading-[1.3] tracking-[-0.02em] text-navy max-w-[36ch] m-0">
            {article.title}
          </h1>

          <div className="mt-[20px] text-[17px] leading-[1.75] text-fg2">
            <p className="m-0">著者：{article.author}</p>
            <p className="m-0">{article.authorRole}</p>
          </div>
        </div>
      </section>

      {/* Body — left-aligned with hero, whitepaper type scale */}
      <article className="bg-white py-[64px] lg:py-[88px]">
        <div className="max-w-[1240px] mx-auto px-8">
          <div className="max-w-[760px] space-y-[48px]">
            <section aria-label="導入">
              <div className="space-y-[18px] text-[16px] sm:text-[17px] leading-[1.85] text-fg2">
                {article.intro.map((paragraph, index) => (
                  <p key={`intro-${index}`} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            <section aria-label="3つの落とし穴" className="space-y-[32px]">
              {article.keyMessages.map((item) => (
                <div
                  key={item.title}
                  className="border border-stroke1 rounded-2xl px-[24px] py-[28px] sm:px-[28px] sm:py-[32px]"
                >
                  <h2 className="text-[22px] sm:text-[24px] font-semibold text-navy m-0">
                    {item.title}
                  </h2>
                  <p className="mt-[16px] text-[16px] sm:text-[17px] leading-[1.85] text-fg2 m-0">
                    {item.body}
                  </p>
                </div>
              ))}
            </section>

            <section aria-label="結び">
              <div className="space-y-[18px] text-[16px] sm:text-[17px] leading-[1.85] text-fg2">
                {article.outro.map((paragraph, index) => (
                  <p key={`outro-${index}`} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            {article.seriesNote ? (
              <section
                aria-label="シリーズについて"
                className="border border-stroke1 rounded-2xl bg-bg2 px-[24px] py-[28px] sm:px-[28px] sm:py-[32px]"
              >
                <p className="text-[16px] sm:text-[17px] leading-[1.85] text-fg2 m-0">
                  {article.seriesNote}
                </p>
              </section>
            ) : null}
          </div>
        </div>
      </article>

      {/* Related resources */}
      <section
        className="bg-bg2 py-[64px] lg:py-[88px] border-t border-stroke1"
        aria-labelledby="related-resources-heading"
      >
        <div className="max-w-[1240px] mx-auto px-8">
          <div className="max-w-[760px]">
            <h2
              id="related-resources-heading"
              className="text-[22px] sm:text-[24px] font-semibold text-navy m-0"
            >
              関連資料・コンテンツ
            </h2>
            <p className="mt-[16px] text-[16px] sm:text-[17px] leading-[1.85] text-fg2 m-0">
              Tally
              Groupは、電力小売事業者の皆様に向けて、業界動向や市場環境、事業運営に役立つコンテンツを発信しています。
            </p>

            <div className="mt-[28px] flex flex-wrap gap-3">
              <MarketingLink
                href="/insights/resources?type=whitepaper"
                className="inline-flex items-center px-6 py-[12px] rounded-full text-sm font-medium leading-none bg-white text-fg2 border border-stroke1 hover:border-navy/40 hover:text-navy transition-all"
              >
                ホワイトペーパー
              </MarketingLink>
              <MarketingLink
                href="/insights/resources?type=webinar"
                className="inline-flex items-center px-6 py-[12px] rounded-full text-sm font-medium leading-none bg-white text-fg2 border border-stroke1 hover:border-navy/40 hover:text-navy transition-all"
              >
                動画・ウェビナー
              </MarketingLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
