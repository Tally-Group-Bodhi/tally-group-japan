"use client";

import { motion } from "framer-motion";
import { MarketingLink } from "@/components/marketing/marketing-link";
import type { ColumnArticle } from "@/lib/jp/column-articles";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease: "easeOut" as const },
  }),
};

export function ColumnGrid({ articles }: { articles: ColumnArticle[] }) {
  return (
    <section
      className="pt-[40px] pb-[80px] lg:pt-[48px] lg:pb-[96px]"
      aria-labelledby="column-grid-heading"
    >
      <div className="max-w-[1240px] mx-auto px-8">
        <h2 id="column-grid-heading" className="sr-only">
          コラム一覧
        </h2>

        {articles.length === 0 ? (
          <div
            role="status"
            className="border border-dashed border-stroke1 rounded-2xl bg-bg2 px-[24px] py-[48px] text-center"
          >
            <p className="text-base text-navy font-semibold m-0">
              現在公開中のコラムはありません
            </p>
            <p className="text-sm text-fg2 mt-[8px] m-0">
              新しい記事が公開され次第、こちらに掲載いたします。
            </p>
          </div>
        ) : (
          <ul className="list-none m-0 p-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {articles.map((article, i) => (
              <motion.li
                key={article.slug}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
              >
                <ColumnCard article={article} />
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function ColumnCard({ article }: { article: ColumnArticle }) {
  return (
    <article className="group relative h-full bg-white border border-stroke1 rounded-2xl overflow-hidden flex flex-col transition-all hover:border-navy/30 hover:shadow-[0_12px_36px_rgba(44,54,93,0.10)]">
      <MarketingLink
        href={`/insights/column/${article.slug}`}
        aria-label={article.title}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2"
      >
        <span className="sr-only">続きを読む</span>
      </MarketingLink>

      <div
        className="relative aspect-[16/10] overflow-hidden"
        role="img"
        aria-label={`${article.title}のイメージ`}
        style={{
          background:
            "linear-gradient(135deg, #1E2840 0%, #2C365D 55%, #0B7A66 100%)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 85% 20%, rgba(0,210,162,0.35), transparent 55%)",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 grid place-items-center">
          <span
            className="material-symbols-outlined text-[72px] text-turquoise/90"
            aria-hidden
          >
            article
          </span>
        </div>
        <span className="absolute top-[12px] left-[12px] inline-flex items-center gap-1 px-[10px] py-[5px] rounded-full bg-white/95 text-navy text-[11px] font-semibold uppercase tracking-[0.08em]">
          コラム
        </span>
      </div>

      <div className="p-[24px] flex flex-col flex-1">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-fg2 m-0">
          {article.date && article.dateISO ? (
            <>
              <time dateTime={article.dateISO}>{article.date}</time>
              <span className="mx-[8px] text-stroke1" aria-hidden>
                ·
              </span>
            </>
          ) : null}
          <span>Peter&apos;s Insight</span>
        </p>
        <h3 className="mt-[8px] text-[18px] font-semibold leading-[1.4] tracking-[-0.01em] text-navy m-0">
          {article.title}
        </h3>
        <p className="mt-[14px] text-[14px] leading-[1.7] text-fg2 m-0 flex-1">
          {article.excerpt}
        </p>
        <div className="mt-auto pt-[20px]">
          <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-navy group-hover:text-turquoise transition-colors">
            続きを読む
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden
            >
              arrow_forward
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}
