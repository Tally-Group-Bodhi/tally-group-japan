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
      {/* Hero */}
      <div
        className="relative overflow-hidden border-b border-stroke1"
        style={{
          background:
            "radial-gradient(ellipse 900px 600px at 50% 0%, rgba(0,210,162,0.07), transparent 60%), linear-gradient(to bottom, #F9F9FB 0%, #FFFFFF 100%)",
        }}
      >
        <div className="pt-[112px] lg:pt-[140px] pb-[12px] lg:pb-[16px]">
          <div className="max-w-[1240px] mx-auto px-8">
            <MarketingLink
              href="/insights/column"
              className="inline-flex items-center gap-[6px] text-[13px] font-semibold text-navy hover:text-turquoise transition-colors"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden
              >
                arrow_back
              </span>
              コラム一覧へ
            </MarketingLink>
          </div>
        </div>

        <section className="relative pt-[24px] pb-[56px] lg:pt-[32px] lg:pb-[72px]">
          <div className="max-w-[960px] mx-auto px-8 text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-fg2 m-0">
              Peter&apos;s Insight
              {article.date && article.dateISO ? (
                <>
                  <span className="mx-[8px] text-stroke1" aria-hidden>
                    ·
                  </span>
                  <time dateTime={article.dateISO}>{article.date}</time>
                </>
              ) : null}
            </p>
            <h1 className="mt-[16px] text-[28px] sm:text-[34px] lg:text-[44px] font-light leading-[1.4] tracking-[-0.02em] text-navy m-0">
              {article.title}
            </h1>
            <div className="mt-[28px] text-[16px] leading-[1.7] text-fg2">
              <p className="m-0">
                <span className="text-fg2/70">著者：</span>
                <span className="font-semibold text-navy">
                  {article.author}
                </span>
              </p>
              <p className="m-0">{article.authorRole}</p>
            </div>
            {article.lede ? (
              <p className="mt-[24px] mx-auto max-w-[44ch] text-[14px] leading-[1.8] text-fg2 m-0">
                {article.lede}
              </p>
            ) : null}
          </div>
        </section>
      </div>

      {/* Article body */}
      <article className="bg-bg2 pt-[72px] pb-[80px] lg:pt-[88px] lg:pb-[96px]">
        <div className="max-w-[760px] mx-auto px-8">
          <div className="flex flex-col gap-[24px]">
            {article.intro.map((paragraph, index) => (
              <p
                key={`intro-${index}`}
                className="text-[18px] sm:text-[19px] leading-[1.9] text-fg1 m-0"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Key messages: numbered cards */}
          <ol
            className="list-none m-0 p-0 mt-[48px] flex flex-col gap-[20px]"
            aria-label="3つの落とし穴"
          >
            {article.keyMessages.map((item, index) => (
              <li
                key={item.title}
                className="relative bg-white border border-stroke1 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(44,54,93,0.06)]"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-0 bottom-0 w-[4px] bg-turquoise"
                />
                <div className="flex gap-[18px] sm:gap-[24px] p-[24px] sm:p-[32px] pl-[28px] sm:pl-[36px]">
                  <span
                    aria-hidden
                    className="shrink-0 grid place-items-center w-[44px] h-[44px] sm:w-[52px] sm:h-[52px] rounded-full bg-navy text-white text-[18px] sm:text-[22px] font-semibold"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-[19px] sm:text-[22px] font-semibold leading-[1.5] tracking-[-0.01em] text-navy m-0">
                      <span className="sr-only">{index + 1}. </span>
                      {item.title}
                    </h2>
                    <p className="mt-[12px] text-[16px] sm:text-[17px] leading-[1.85] text-fg1 m-0">
                      {item.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-[48px] flex flex-col gap-[24px]">
            {article.outro.map((paragraph, index) => (
              <p
                key={`outro-${index}`}
                className="text-[18px] sm:text-[19px] leading-[1.9] text-fg1 m-0"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>

      {/* Related resources */}
      <section
        className="bg-white py-[72px] lg:py-[96px] border-t border-stroke1"
        aria-labelledby="related-resources-heading"
      >
        <div className="max-w-[1000px] mx-auto px-8">
          <div className="rounded-3xl border border-turquoise/25 bg-[linear-gradient(160deg,rgba(0,210,162,0.10)_0%,rgba(44,54,93,0.04)_100%)] px-[24px] py-[40px] sm:px-[40px] sm:py-[48px] lg:px-[56px] lg:py-[56px]">
            <h2
              id="related-resources-heading"
              className="text-[26px] sm:text-[32px] font-light leading-[1.3] tracking-[-0.01em] text-navy m-0"
            >
              さらに詳しく知る
            </h2>
            <p className="mt-[14px] text-[16px] leading-[1.8] text-fg2 max-w-[56ch] m-0">
              Tally
              Groupは、電力小売事業者の皆様に向けて、業界動向や市場環境、事業運営に役立つコンテンツを発信しています。
            </p>

            <div className="mt-[32px] grid grid-cols-1 md:grid-cols-2 gap-[20px]">
              <div className="flex flex-col bg-white border border-stroke1 rounded-2xl p-[24px] sm:p-[28px] shadow-[0_4px_20px_rgba(44,54,93,0.06)]">
                <span
                  className="material-symbols-outlined text-[28px] text-turquoise"
                  aria-hidden
                >
                  description
                </span>
                <h3 className="mt-[12px] text-[20px] font-semibold text-navy m-0">
                  ホワイトペーパー
                </h3>
                <p className="mt-[10px] text-[15px] leading-[1.8] text-fg2 m-0 flex-1">
                  電力小売事業者向けのホワイトペーパーをご用意しています。
                </p>
                <div className="mt-[24px]">
                  <MarketingLink
                    href="/insights/resources?type=whitepaper"
                    className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-6 py-[12px] rounded-full text-sm font-semibold bg-turquoise text-navy border border-turquoise hover:bg-turquoise-hover hover:border-turquoise-hover transition-all shadow-sm"
                  >
                    ホワイトペーパー一覧を見る
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden
                    >
                      arrow_forward
                    </span>
                  </MarketingLink>
                </div>
              </div>

              <div className="flex flex-col bg-white border border-stroke1 rounded-2xl p-[24px] sm:p-[28px] shadow-[0_4px_20px_rgba(44,54,93,0.06)]">
                <span
                  className="material-symbols-outlined text-[28px] text-turquoise"
                  aria-hidden
                >
                  play_circle
                </span>
                <h3 className="mt-[12px] text-[20px] font-semibold text-navy m-0">
                  動画・ウェビナー
                </h3>
                <p className="mt-[10px] text-[15px] leading-[1.8] text-fg2 m-0 flex-1">
                  業界30年以上の経験を有するピーター・ウェイガンドによるエネルギー時事コラムをもとに作成された動画をご覧いただけます。
                </p>
                <div className="mt-[24px]">
                  <MarketingLink
                    href="/insights/resources?type=webinar"
                    className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-6 py-[12px] rounded-full text-sm font-semibold bg-white text-navy border border-navy/30 hover:border-navy hover:bg-bg3 transition-all"
                  >
                    動画・ウェビナー一覧を見る
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden
                    >
                      arrow_forward
                    </span>
                  </MarketingLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
