import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingLink } from "@/components/marketing/marketing-link";
import { caseStudies, getCaseStudy } from "@/lib/jp/case-studies";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return {
    title: study.title,
    description: study.description,
    alternates: { canonical: study.href },
  };
}

export default async function JPCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const { article } = study;

  return (
    <>
      {/* Hero — matches US case study layout */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 900px 600px at 15% 0%, rgba(0,210,162,0.06), transparent 60%), linear-gradient(to bottom, #F9F9FB 0%, #FFFFFF 100%)",
        }}
      >
        <div className="pt-[112px] lg:pt-[140px] pb-[12px] lg:pb-[16px]">
          <div className="max-w-[1240px] mx-auto px-8">
            <MarketingLink
              href="/insights/case-studies"
              className="inline-flex items-center gap-[6px] text-[13px] font-semibold text-navy hover:text-turquoise transition-colors"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden
              >
                arrow_back
              </span>
              ケーススタディ一覧へ
            </MarketingLink>
          </div>
        </div>

        <section className="relative pt-[24px] pb-[56px] lg:pt-[32px] lg:pb-[72px]">
          <div className="max-w-[1240px] mx-auto px-8">
            <ul
              aria-label="分野"
              className="flex flex-wrap gap-[8px] list-none p-0 m-0 mb-[24px]"
            >
              {study.pills.map((pill) => (
                <li
                  key={pill}
                  className="inline-flex items-center px-[12px] py-[6px] rounded-full text-[12px] font-semibold tracking-[0.04em] text-navy bg-white border border-stroke1"
                >
                  {pill}
                </li>
              ))}
            </ul>

            <h1 className="text-[34px] lg:text-[52px] font-light leading-[1.15] tracking-[-0.025em] text-navy max-w-[24ch] m-0">
              {study.title}
            </h1>
            <p className="mt-[20px] text-[17px] leading-[1.75] text-fg2 max-w-[62ch] m-0">
              {study.subtitle}
            </p>
          </div>
        </section>
      </div>

      <article className="bg-bg2 pt-[40px] pb-[80px] lg:pt-[48px] lg:pb-[96px]">
        <div className="max-w-[1240px] mx-auto px-8">
          <div className="max-w-[966px]">
            {/* Challenge */}
            <h2
              id="challenge"
              className="mt-0 mb-[18px] text-[24px] lg:text-[28px] font-semibold leading-[1.3] tracking-[-0.01em] text-navy"
            >
              課題
            </h2>
            <div className="flex flex-col gap-[16px]">
              {article.challenge.map((paragraph, index) => (
                <p
                  key={`challenge-${index}`}
                  className="text-[16px] leading-[1.75] text-fg2 m-0"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Why Tally+ */}
            <h2
              id="why-tally"
              className="mt-[48px] mb-[18px] text-[24px] lg:text-[28px] font-semibold leading-[1.3] tracking-[-0.01em] text-navy"
            >
              Tally+を選んだ理由
            </h2>
            <div className="flex flex-col gap-[16px]">
              {article.whyTally.map((paragraph, index) => (
                <p
                  key={`why-${index}`}
                  className="text-[16px] leading-[1.75] text-fg2 m-0"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Quote — US card style, no italics; attribution bottom-right per JP brief */}
            <aside
              aria-label="お客様の声"
              className="mt-[48px] bg-white rounded-2xl p-[28px] lg:p-[32px] border border-stroke1"
            >
              <span
                className="material-symbols-outlined text-[32px] text-turquoise"
                aria-hidden
              >
                format_quote
              </span>
              <blockquote className="mt-[8px] m-0 text-[18px] lg:text-[20px] font-normal not-italic leading-[1.55] text-navy">
                {article.quote}
              </blockquote>
              <p className="mt-[20px] text-[13.5px] leading-[1.5] text-fg2 m-0 text-right not-italic">
                <strong className="font-semibold text-fg1">
                  {article.quoteAttribution}
                </strong>
              </p>
            </aside>

            {/* Solution */}
            <h2
              id="solution"
              className="mt-[48px] mb-[18px] text-[24px] lg:text-[28px] font-semibold leading-[1.3] tracking-[-0.01em] text-navy"
            >
              ソリューション
            </h2>
            <p className="text-[16px] leading-[1.75] text-fg2 m-0 mb-[20px]">
              {article.solutionIntro}
            </p>
            <ul className="flex flex-col gap-[16px] list-none p-0 m-0">
              {article.solutions.map((item) => (
                <li
                  key={item.title}
                  className="bg-white border border-stroke1 rounded-2xl p-[20px] lg:p-[24px]"
                >
                  <h3 className="text-[16px] font-semibold text-navy m-0">
                    {item.title}
                  </h3>
                  <p className="mt-[8px] text-[15px] leading-[1.7] text-fg2 m-0">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>

            {/* Go-live */}
            <h2
              id="transformation"
              className="mt-[48px] mb-[18px] text-[24px] lg:text-[28px] font-semibold leading-[1.3] tracking-[-0.01em] text-navy"
            >
              {article.goLiveHeading}
            </h2>
            <p className="text-[16px] leading-[1.75] text-fg2 m-0">
              {article.goLiveBody}
            </p>

            {/* Outcomes */}
            <h2
              id="outcomes"
              className="mt-[48px] mb-[18px] text-[24px] lg:text-[28px] font-semibold leading-[1.3] tracking-[-0.01em] text-navy"
            >
              {article.outcomesHeading}
            </h2>
            <ul className="flex flex-col gap-[14px] list-none p-0 m-0">
              {article.outcomes.map((item) => (
                <li
                  key={item.label}
                  className="pl-[22px] relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:w-[8px] before:h-[8px] before:rounded-full before:bg-turquoise"
                >
                  <p className="text-[16px] leading-[1.7] text-fg2 m-0">
                    <strong className="font-semibold text-navy">
                      {item.label}
                    </strong>
                    {" — "}
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>

            {/* CTA — back to listing (JP brief) */}
            <div className="mt-[64px] pt-[40px] border-t border-stroke1 flex flex-wrap items-center justify-between gap-[16px]">
              <MarketingLink
                href="/insights/case-studies"
                className="inline-flex items-center gap-[6px] text-[14px] font-semibold text-navy hover:text-turquoise transition-colors"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden
                >
                  arrow_back
                </span>
                ケーススタディ一覧を見る
              </MarketingLink>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
