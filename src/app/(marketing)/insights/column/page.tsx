import type { Metadata } from "next";
import { ColumnGrid } from "@/components/jp/insights/column-grid";
import { columnArticles } from "@/lib/jp/column-articles";

export const metadata: Metadata = {
  title: "コラム",
  description:
    "業界30年以上の経験を有するスキッピングストーンCEOのピーター・ウェイガンドによるエネルギー時事コラムです。",
  alternates: { canonical: "/insights/column" },
};

export default function JPColumnPage() {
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
            コラム
          </h1>
          <p className="mt-[20px] text-[17px] leading-[1.75] text-fg2 max-w-[60ch] m-0">
            業界30年以上の経験を有するスキッピングストーンCEOのピーター・ウェイガンドによるエネルギー時事コラムです。
          </p>
        </div>
      </section>

      <ColumnGrid articles={columnArticles} />
    </>
  );
}
