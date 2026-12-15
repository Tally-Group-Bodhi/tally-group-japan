export type CaseStudySolution = {
  title: string;
  body: string;
};

export type CaseStudyOutcome = {
  label: string;
  detail: string;
};

export type CaseStudyArticle = {
  challenge: string[];
  whyTally: string[];
  quote: string;
  quoteAttribution: string;
  solutionIntro: string;
  solutions: CaseStudySolution[];
  goLiveHeading: string;
  goLiveBody: string;
  outcomesHeading: string;
  outcomes: CaseStudyOutcome[];
};

export type CaseStudy = {
  slug: string;
  eyebrow: string;
  title: string;
  /** Hero subtitle on the detail page */
  subtitle: string;
  description: string;
  pills: string[];
  href: string;
  article: CaseStudyArticle;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "tally-plus-operational-efficiency-customer-experience",
    eyebrow: "海外導入事例",
    title: "Tally+による業務効率化と顧客体験の向上",
    subtitle: "海外導入事例｜電力・ガス小売事業者（社名非公開）",
    description:
      "海外の電力・ガス小売事業者におけるTally＋の導入事例を通じて、顧客サービスを維持したシステム移行と、顧客体験向上・業務効率化にむけた取り組みを紹介します。",
    pills: ["電力", "ガス"],
    href: "/insights/case-studies/tally-plus-operational-efficiency-customer-experience",
    article: {
      challenge: [
        "本事例で紹介する海外の電力・ガス小売事業者は、12万件以上の契約を有し、一元化されたカスタマーサービス体制のもとで顧客対応を行っている。同社は、競争力の高い商品と顧客重視のサービスを強みに、業界大手に対する有力な選択肢として市場での評価を確立してきた。",
        "顧客ニーズが変化し、電力・ガス業界におけるデジタル化が進むなか、同社は今後の成長を支える新たなプラットフォームを必要としていた。請求業務および顧客管理の高度化、セルフサービスの拡充、顧客対応業務のさらなる自動化を実現することが求められていた。",
        "同社が目指したのは単なるシステム刷新ではなく、移行期間中も既存顧客への影響を最小限に抑えながら、サービス品質を維持しつつ、顧客対応コストの削減を実現できる業務運営モデルへと転換することだった。さらに、将来的なイノベーションやAI活用にも柔軟に対応できる拡張性の高い基盤の確立も重要なテーマとなっていた。",
      ],
      whyTally: [
        "同社は、次なる成長と変革に向けた業務基盤としてTally+を採用。請求管理、セルフサービス、販売・申込管理、マネージドサービスを組み合わせることで、顧客対応業務の高度化を推進。また、Adora AIを活用した、さらなる顧客対応の高度化も視野に入れている。",
        "この取り組みにより、業務効率化と顧客体験の向上を実現するとともに、将来的なAI主導の顧客対応体制への段階的移行を見据えた基盤を構築した。",
      ],
      quote:
        "従来のCRMは、手作業や画面操作中心の業務を前提として設計されており、複雑化する顧客対応業務に柔軟に対応しながら拡張していくには限界があります。Tally+の導入により、当社はAI主導のコンタクトセンター運営の実現に向けて取り組んでいます。",
      quoteAttribution: "電力・ガス小売事業者CEO",
      solutionIntro:
        "Tally Groupは、請求管理、顧客接点のデジタル化、販売・申込管理、マネージドサービスに加え、将来的なAI活用を見据えた最新の小売事業者向けプラットフォームを提供した。",
      solutions: [
        {
          title: "請求・顧客管理の基盤整備",
          body: "Tally+は、顧客管理、請求業務、顧客対応を一元的に支えるプラットフォームであり、将来的な自動化や新たなサービス展開にも対応できる拡張性を備えている。",
        },
        {
          title: "顧客接点のデジタル化",
          body: "セルフサービス機能の拡充により、顧客は各種手続きをより容易に行えるようになり、従来型の問い合わせチャネルへの依存低減も期待される。",
        },
        {
          title: "販売・申込管理",
          body: "Tally+のエコシステムの一環として、販売活動や新規顧客獲得を支援する機能を提供している。",
        },
        {
          title: "運用を支えるマネージドサービス",
          body: "Tally Groupのマネージドサービスは、プラットフォーム運用を支えるとともに、本プロジェクトの推進を継続的に支援している。",
        },
        {
          title: "AIを活用した顧客対応の高度化",
          body: "同社は、Adora AIの活用を通じて、顧客ニーズにより迅速かつ適切に対応できる体制の構築を進めるとともに、顧客体験と業務効率の向上を目指した新たなサービスモデルを構築している。",
        },
      ],
      goLiveHeading: "円滑な本番稼働の実現",
      goLiveBody:
        "Tally＋の本番稼働は、同社とTally Groupによる数年にわたる取り組みの集大成となった。プロジェクト期間中、両社は密接に連携しながら、プラットフォーム移行、顧客データの移行、および運用体制の整備を進め、顧客サービスを維持したまま本番移行を実現した。",
      outcomesHeading: "導入による成果と今後の展望",
      outcomes: [
        {
          label: "サービス継続性を維持した移行",
          detail:
            "同社は既存顧客への影響を最小限に抑えながら、Tally+への移行を完了",
        },
        {
          label: "将来を見据えた業務基盤",
          detail:
            "請求管理、顧客管理、顧客対応を支える、今後の成長を見据えた統合基盤",
        },
        {
          label: "セルフサービスの拡充",
          detail:
            "顧客自身による必要な情報への迅速なアクセスと、セルフサービス利用の利便性向上",
        },
        {
          label: "業務効率化に向けた基盤整備",
          detail:
            "Adora AIを活用した顧客対応の高度化と、AI主導のコンタクトセンター運営に向けた基盤整備",
        },
        {
          label: "継続的なイノベーション",
          detail:
            "顧客対応と業務運営の継続的な変革を支える、拡張性の高いクラウドネイティブ環境の構築",
        },
      ],
    },
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
