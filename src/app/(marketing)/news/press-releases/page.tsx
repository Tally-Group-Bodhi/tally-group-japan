import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import {
  PressReleasesList,
  type PressRelease,
} from "@/components/jp/news/press-releases-list";

export const metadata: Metadata = {
  title: "ニュース",
  description: "タリーからのプレスリリースおよびお知らせをご覧いただけます。",
  alternates: { canonical: "/news/press-releases" },
};

const YAMAGUCHI_HEADER = "/corporate/Motohisa Yamaguchi PR Image JP.png";
const yamaguchiHeaderExists = existsSync(
  path.join(
    process.cwd(),
    "public/corporate/Motohisa Yamaguchi PR Image JP.png",
  ),
);

const pressReleases: PressRelease[] = [
  {
    slug: "motohisa-yamaguchi-appointment",
    date: "2026年6月1日",
    dateISO: "2026-06-01",
    title: "Tally Group 新カントリーセールスマネージャー就任のお知らせ",
    excerpt:
      "Tally Groupは、山口 元久がTally Group合同会社のカントリーセールスマネージャーに就任したことをお知らせいたします。日本市場における事業開発およびGo-to-Market戦略を統括します。",
    href: "/news/press-releases/motohisa-yamaguchi-appointment",
    ...(yamaguchiHeaderExists
      ? {
          image: YAMAGUCHI_HEADER,
          imageAlt: "山口 元久のカントリーセールスマネージャー就任に関する発表",
        }
      : { tone: 2 as const }),
  },
  {
    slug: "atsuyo-miller-appointment",
    date: "2026年3月4日",
    dateISO: "2026-03-04",
    title: "Tally Group 新マーケティングディレクター就任のお知らせ",
    excerpt:
      "Tally Groupは、ミラーあつよが日米両市場を統括するマーケティングディレクターに就任したことをお知らせいたします。Tally Groupのブランド認知向上、市場開拓、ならびに顧客との関係強化を推進します。",
    href: "/news/press-releases/atsuyo-miller-appointment",
    image: "/corporate/Atsuyo Miller PR Image JP.png",
    imageAlt: "Tally Group 新マーケティングディレクター就任のお知らせ",
  },
  {
    slug: "skipping-stone-acquisition",
    date: "2026年3月4日",
    dateISO: "2026-03-04",
    title:
      "Tally Group、スキッピングストーンを買収しグローバル展開を拡大",
    excerpt:
      "Tally Groupは、エネルギー分野の戦略コンサルティングおよび導入支援サービスをグローバルに提供するスキッピングストーンの買収を発表しました。スキッピングストーンは完全子会社として、従来のブランドを維持しながら事業運営を継続します。",
    href: "/news/press-releases/skipping-stone-acquisition",
    image: "/corporate/SS Acquisition PR Image JP.png",
    imageAlt: "Tally Group のスキッピングストーン買収に関する発表",
  },
];

export default function JPPressReleasesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden pt-[120px] pb-[56px] lg:pt-[160px] lg:pb-[80px] border-b border-stroke1"
        style={{
          background:
            "radial-gradient(ellipse 900px 500px at 15% 0%, rgba(0,210,162,0.06), transparent 60%), linear-gradient(to bottom, #F9F9FB 0%, #FFFFFF 100%)",
        }}
      >
        <div className="max-w-[1240px] mx-auto px-8">
          <h1 className="text-[32px] lg:text-[48px] font-light leading-[1.3] tracking-[-0.02em] text-navy max-w-[26ch] m-0">
            ニュース
          </h1>
          <p className="mt-[20px] text-[17px] leading-[1.75] text-fg2 max-w-[60ch] m-0">
            タリーからのプレスリリースおよびお知らせをご覧いただけます。
          </p>
        </div>
      </section>

      {/* List */}
      <PressReleasesList releases={pressReleases} />
    </>
  );
}
