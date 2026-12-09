import type { Metadata } from "next";
import Image from "next/image";
import { MarketingLink } from "@/components/marketing/marketing-link";
import { jpCtaPrimaryOnLightCompactClass } from "@/components/jp/cta-button-classes";

const HEADER_IMAGE = "/corporate/Atsuyo Miller PR Image JP.png";

export const metadata: Metadata = {
  title: "Tally Group、新マーケティングディレクター就任のお知らせ",
  description:
    "Tally Groupは、ミラーあつよが日米両市場を統括するマーケティングディレクターに就任したことをお知らせいたします。",
  alternates: { canonical: "/news/press-releases/atsuyo-miller-appointment" },
};

export default function JPAtsuyoMillerAppointmentPage() {
  return (
    <>
      {/* Hero zone (back nav + hero share the same gradient) */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 900px 600px at 15% 0%, rgba(0,210,162,0.06), transparent 60%), linear-gradient(to bottom, #F9F9FB 0%, #FFFFFF 100%)",
        }}
      >
        {/* Back nav */}
        <div className="pt-[112px] lg:pt-[140px] pb-[12px] lg:pb-[16px]">
          <div className="max-w-[1240px] mx-auto px-8">
            <MarketingLink
              href="/news/press-releases"
              className="inline-flex items-center gap-[6px] text-[13px] font-semibold text-navy hover:text-turquoise transition-colors"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden
              >
                arrow_back
              </span>
              プレスリリース一覧へ
            </MarketingLink>
          </div>
        </div>

        {/* Hero */}
        <section className="relative pt-[24px] pb-[48px] lg:pt-[32px] lg:pb-[64px]">
          <div className="max-w-[1240px] mx-auto px-8">
            <h1 className="text-[32px] lg:text-[48px] font-light leading-[1.3] tracking-[-0.02em] text-navy max-w-[24ch] m-0">
              Tally Group、新マーケティングディレクター就任のお知らせ
            </h1>
            <p className="mt-[16px] text-sm font-semibold text-fg2 m-0">
              <time dateTime="2026-03-04">2026年3月4日</time>
            </p>
          </div>
        </section>
      </div>

      {/* Article */}
      <article className="bg-bg2 py-[80px] lg:py-[96px]">
        <div className="max-w-[760px] mx-auto px-8">
          <figure className="m-0 mb-[40px] lg:mb-[48px] rounded-2xl overflow-hidden border border-stroke1 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
            <Image
              src={HEADER_IMAGE}
              alt="Tally Group 新マーケティングディレクター就任のお知らせ"
              width={1024}
              height={576}
              className="w-full h-auto"
              priority
            />
          </figure>

          <div className="space-y-[18px]">
            <p className="text-[20px] leading-[1.7] text-fg2 m-0">
              オーストラリア・メルボルン — 2026年3月4日 ―
              エネルギー小売事業者向けソフトウェアソリューションのリーディングプロバイダーであるTally
              Groupは、このたびミラーあつよが日米両市場を統括するマーケティングディレクターに就任したことをお知らせいたします。ミラーは、両市場におけるマーケティング戦略の立案・実行を担い、Tally
              Groupのブランド認知向上、市場開拓、ならびに顧客との関係強化を推進してまいります。
            </p>
            <p className="text-[20px] leading-[1.7] text-fg2 m-0">
              ミラーは、米国カリフォルニア大学ロサンゼルス校（UCLA）にてコンピューターサイエンスを学び、マイクロソフトをはじめとするグローバルテクノロジー企業やエネルギー業界において20年以上の経験を有しています。これまで、マーケティング戦略の立案・実行、ブランド構築、デジタルマーケティング、市場開拓に携わってきました。
            </p>
            <p className="text-[20px] leading-[1.7] text-fg2 m-0">
              また、電力・ガス専門のコンサルティング会社であるスキッピングストーンにおいて、8年以上にわたりマーケティング施策を主導し、市場の課題や顧客ニーズに対する深い理解を培ってきました。日英バイリンガルとして、グローバルな部門横断チームを率い、戦略策定から実行までを推進し、事業成果の創出に貢献してきた実績を有しています。
            </p>
            <p className="text-[20px] leading-[1.7] text-fg2 m-0">
              Tally
              Groupの最高事業責任者ピーター・ウェイガンドは次のように述べています。「ミラーをマーケティングディレクターとして迎えることとなりました。彼女は、テクノロジー分野とエネルギー分野の双方で培った豊富な経験に加え、日本市場と米国市場に対する深い理解を兼ね備えています。」
            </p>
            <p className="text-[20px] leading-[1.7] text-fg2 m-0">
              さらに、「特に、電力・ガス市場におけるマーケティングの知見と、グローバル企業で培った戦略的な視点は、Tally
              Groupの成長をさらに加速させる大きな力になると確信しています。今後、日本および米国における当社のブランド価値向上と市場開拓の推進を期待しています。」と述べています。
            </p>
            <p className="text-[20px] leading-[1.7] text-fg2 m-0">
              ミラーは次のようにコメントしています。「Tally
              Groupに参画し、日本および米国市場のマーケティング活動をリードできることを大変光栄に思います。エネルギー業界は大きな変革期を迎えており、業務効率化や顧客体験の向上に向けたデジタル技術の期待がますます高まっています。Tally
              Groupのソリューションが持つ価値をより多くのお客様にお届けし、日本および米国市場におけるブランド認知度の向上と事業成長に貢献してまいります。」
            </p>
            <p className="text-[20px] leading-[1.7] text-fg2 m-0">
              Tally
              Groupは今後も、エネルギー業界向けソフトウェアソリューションの提供を通じて、お客様の業務効率化と持続的な事業の拡大に注力してまいります。
            </p>

            <h2 className="text-[22px] font-semibold leading-[1.4] tracking-[-0.01em] text-navy m-0 mt-[40px] mb-[4px]">
              Tally Groupについて
            </h2>
            <p className="text-[20px] leading-[1.7] text-fg2 m-0">
              Tally
              Groupは、エネルギー関連企業向けソフトウェアを提供するSaaSプロバイダーです。世界55社以上のお客様への導入実績を有しています。
            </p>
            <p className="text-[20px] leading-[1.7] text-fg2 m-0">
              AIを活用したクラウド型プラットフォーム「Tally+」は、顧客獲得から契約管理、請求、顧客対応にいたるまでの業務プロセスを一元化し自動化することが可能です。また「Tally+」は、電力、ガス、太陽光発電、デマンドレスポンス、蓄電池、EV充電サービスなど幅広い事業領域に対応し、変化するエネルギー市場における事業者の競争力向上を支援します。
            </p>

            <h2 className="text-[22px] font-semibold leading-[1.4] tracking-[-0.01em] text-navy m-0 mt-[40px] mb-[4px]">
              メディアお問い合わせ先
            </h2>
            <p className="text-[20px] leading-[1.7] text-fg2 m-0">
              <a
                href="mailto:contact_jp@tally-group.com"
                className="text-navy underline hover:text-turquoise transition-colors"
              >
                contact_jp@tally-group.com
              </a>
            </p>
          </div>

          <div className="mt-[64px] pt-[40px] border-t border-stroke1 flex flex-wrap items-center justify-between gap-[16px]">
            <MarketingLink
              href="/news/press-releases"
              className="inline-flex items-center gap-[6px] text-[14px] font-semibold text-navy hover:text-turquoise transition-colors"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden
              >
                arrow_back
              </span>
              プレスリリース一覧へ
            </MarketingLink>
            <MarketingLink
              href="/contact"
              className={jpCtaPrimaryOnLightCompactClass}
            >
              デモのご相談
              <span
                className="material-symbols-outlined text-[16px]"
                aria-hidden
              >
                arrow_forward
              </span>
            </MarketingLink>
          </div>
        </div>
      </article>
    </>
  );
}
