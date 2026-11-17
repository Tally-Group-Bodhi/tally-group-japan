import type { Metadata } from "next";
import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { MarketingLink } from "@/components/marketing/marketing-link";
import { jpCtaPrimaryOnLightCompactClass } from "@/components/jp/cta-button-classes";

const HEADER_IMAGE = "/corporate/Motohisa Yamaguchi PR Image JP.png";
const headerImageExists = existsSync(
  path.join(
    process.cwd(),
    "public/corporate/Motohisa Yamaguchi PR Image JP.png",
  ),
);

export const metadata: Metadata = {
  title: "Tally Group 新カントリーセールスマネージャー就任のお知らせ",
  description:
    "Tally Groupは、山口 元久がTally Group合同会社のカントリーセールスマネージャーに就任したことをお知らせいたします。",
  alternates: { canonical: "/news/press-releases/motohisa-yamaguchi-appointment" },
};

export default function JPMotohisaYamaguchiAppointmentPage() {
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
              Tally Group 新カントリーセールスマネージャー就任のお知らせ
            </h1>
            <p className="mt-[16px] text-sm font-semibold text-fg2 m-0">
              <time dateTime="2026-06-01">2026年6月1日</time>
            </p>
          </div>
        </section>
      </div>

      {/* Article */}
      <article className="bg-bg2 py-[80px] lg:py-[96px]">
        <div className="max-w-[760px] mx-auto px-8">
          {headerImageExists ? (
            <figure className="m-0 mb-[40px] lg:mb-[48px] rounded-2xl overflow-hidden border border-stroke1 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
              <Image
                src={HEADER_IMAGE}
                alt="山口 元久のTally Group合同会社カントリーセールスマネージャー就任に関する発表"
                width={1200}
                height={675}
                className="w-full h-auto"
                priority
              />
            </figure>
          ) : null}

          <div className="space-y-[18px]">
            <p className="text-[20px] leading-[1.7] text-fg1 m-0">
              東京 — 2026年6月1日 ―
              エネルギー小売事業者向けソフトウェアソリューションのリーディングプロバイダーであるTally
              Groupは、山口
              元久がTally
              Group合同会社のカントリーセールスマネージャーに就任したことをお知らせいたします。
            </p>
            <p className="text-[20px] leading-[1.7] text-fg1 m-0">
              Tally
              Groupの日本市場における事業開発およびGo-to-Market戦略を統括し、電力・ガス小売事業者や、パートナー企業をはじめとする業界関係者との連携強化に取り組みます。また、Tally
              Groupのソフトウェアプラットフォームの導入拡大を通じて、日本市場での事業成長を推進いたします。
            </p>
            <p className="text-[20px] leading-[1.7] text-fg1 m-0">
              山口は、10年以上にわたり、エネルギーおよび公益事業業界で事業開発に従事してきました。請求・顧客管理システム、フィールドサービス、ならびにエネルギー事業運用のデジタルトランスフォーメーション（DX）分野で豊富な知見と経験を有しています。
            </p>
            <p className="text-[20px] leading-[1.7] text-fg1 m-0">
              また、これまで経営層との戦略的な関係構築を基盤とした事業成長の推進や、新規市場の開拓において、数多くの実績を積み重ねてきました。こうした経験と実績を生かし、日本市場におけるTally
              Groupの認知度向上とパートナーシップの拡大を推進してまいります。
            </p>
            <p className="text-[20px] leading-[1.7] text-fg1 m-0">
              Tally
              Group最高事業成長責任者のピーター・ウェイガンドは次のように述べています。「山口の豊富な業界経験と小売市場に関する深い知見は、日本市場における当社の成長戦略を進める上で、大きな強みになると考えています。今後、日本チームのさらなる成長と事業基盤の強化に貢献することを期待しています。」
            </p>
            <p className="text-[20px] leading-[1.7] text-fg1 m-0">
              山口は次のように述べています。「日本のエネルギー小売市場では、料金メニューやサービスの多様化が進む一方、それを支える業務やシステムの柔軟性が、事業成長に向けた重要な課題となっています。私が大切にしたいのは、テクノロジーの導入そのものではなく、エネルギー事業者が市場の変化に対応し、新たな価値を顧客に届けられる環境を実現することです。Tally
              Groupがグローバルに培ってきた知見と日本市場の実務への理解を結びつけ、お客様やパートナーの皆様とともに、日本のエネルギー小売ビジネスの進化に貢献してまいります。」
            </p>

            <h2 className="text-[22px] font-semibold leading-[1.4] tracking-[-0.01em] text-navy m-0 mt-[40px] mb-[4px]">
              Tally Groupについて
            </h2>
            <p className="text-[20px] leading-[1.7] text-fg1 m-0">
              Tally
              Groupは、エネルギー関連企業向けソフトウェアを提供するSaaSプロバイダーです。世界55社以上のお客様への導入実績を有しています。
            </p>
            <p className="text-[20px] leading-[1.7] text-fg1 m-0">
              AIを活用したクラウド型プラットフォーム「Tally+」は、顧客獲得から契約管理、請求、顧客対応にいたるまでの業務プロセスを一元化し自動化することが可能です。また「Tally+」は、電力、ガス、太陽光発電、デマンドレスポンス、蓄電池、EV充電サービスなど幅広い事業領域に対応し、変化するエネルギー市場における事業者の競争力向上を支援します。
            </p>

            <h2 className="text-[22px] font-semibold leading-[1.4] tracking-[-0.01em] text-navy m-0 mt-[40px] mb-[4px]">
              メディアお問い合わせ先
            </h2>
            <p className="text-[20px] leading-[1.7] text-fg1 m-0">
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
