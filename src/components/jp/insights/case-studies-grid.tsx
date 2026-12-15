"use client";

import { motion } from "framer-motion";
import { MarketingLink } from "@/components/marketing/marketing-link";
import type { CaseStudy } from "@/lib/jp/case-studies";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease: "easeOut" as const },
  }),
};

export function CaseStudiesGrid({ studies }: { studies: CaseStudy[] }) {
  return (
    <section
      className="pt-[32px] pb-[80px] lg:pt-[40px] lg:pb-[96px]"
      aria-labelledby="case-studies-grid-heading"
    >
      <div className="max-w-[1240px] mx-auto px-8">
        <h2 id="case-studies-grid-heading" className="sr-only">
          ケーススタディ一覧
        </h2>

        {studies.length === 0 ? (
          <div
            role="status"
            className="border border-dashed border-stroke1 rounded-2xl bg-bg2 px-[24px] py-[48px] text-center"
          >
            <p className="text-base text-navy font-semibold m-0">
              該当するケーススタディがありません
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {studies.map((study, i) => (
              <motion.div
                key={study.slug}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
              >
                <CaseStudyCard study={study} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="group relative h-full bg-white border border-stroke1 rounded-2xl overflow-hidden flex flex-col transition-all hover:border-navy/30 hover:shadow-[0_12px_36px_rgba(44,54,93,0.10)]">
      <MarketingLink
        href={study.href}
        aria-label={`${study.title}を読む`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2"
      >
        <span className="sr-only">続きを読む</span>
      </MarketingLink>

      <div className="p-[28px] sm:p-[32px] flex flex-col flex-1">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-fg2 m-0">
          {study.eyebrow}
        </p>
        <h3 className="mt-[8px] text-[20px] sm:text-[22px] font-semibold leading-[1.45] tracking-[-0.01em] text-navy m-0">
          {study.title}
        </h3>

        <ul
          className="flex flex-wrap gap-[6px] mt-[14px] list-none p-0 m-0"
          aria-label="分野"
        >
          {study.pills.map((pill) => (
            <li
              key={pill}
              className="px-[10px] py-[4px] rounded-full text-[11px] font-medium text-fg2 bg-bg2 border border-stroke1"
            >
              {pill}
            </li>
          ))}
        </ul>

        <p className="mt-[16px] text-[14px] sm:text-[15px] leading-[1.8] text-fg2 m-0 flex-1">
          {study.description}
        </p>

        <div className="mt-auto pt-[28px]">
          <span className="inline-flex items-center text-[14px] font-semibold text-navy border-b border-turquoise pb-[2px] group-hover:text-turquoise transition-colors">
            続きを読む
          </span>
        </div>
      </div>
    </article>
  );
}
