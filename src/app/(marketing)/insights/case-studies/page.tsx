import type { Metadata } from "next";
import { CaseStudiesGrid } from "@/components/jp/insights/case-studies-grid";
import { caseStudies } from "@/lib/jp/case-studies";

export const metadata: Metadata = {
  title: "ケーススタディ",
  description:
    "海外のエネルギー小売事業者における Tally+ の導入事例をご紹介します。",
  alternates: { canonical: "/insights/case-studies" },
};

export default function JPCaseStudiesPage() {
  return (
    <>
      <section
        className="relative overflow-hidden pt-[120px] pb-[56px] lg:pt-[160px] lg:pb-[80px] border-b border-stroke1"
        style={{
          background:
            "radial-gradient(ellipse 900px 500px at 15% 0%, rgba(0,210,162,0.06), transparent 60%), linear-gradient(to bottom, #F9F9FB 0%, #FFFFFF 100%)",
        }}
      >
        <div className="max-w-[1240px] mx-auto px-8">
          <h1 className="text-[32px] lg:text-[48px] font-light leading-[1.3] tracking-[-0.02em] text-navy max-w-[26ch] m-0">
            ケーススタディ
          </h1>
          <p className="mt-[20px] text-[17px] leading-[1.75] text-fg2 max-w-[60ch] m-0">
            海外のエネルギー小売事業者における Tally+
            の導入事例をご紹介します。
          </p>
        </div>
      </section>

      <CaseStudiesGrid studies={caseStudies} />
    </>
  );
}
