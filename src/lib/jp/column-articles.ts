export type ColumnMistake = {
  title: string;
  body: string;
};

export type ColumnArticle = {
  slug: string;
  title: string;
  /** Optional display date, e.g. 2026年12月8日 */
  date?: string;
  dateISO?: string;
  /** Card / meta description */
  excerpt: string;
  author: string;
  authorRole: string;
  seriesLabel?: string;
  /** Series explainer shown between body and related CTAs */
  seriesNote?: string;
  intro: string[];
  /** Key messages — rendered as callout cards */
  keyMessages: ColumnMistake[];
  outro: string[];
};

export const columnArticles: ColumnArticle[] = [
  {
    slug: "back-office-system-selection-mistakes",
    title: "バックオフィスシステム選定で後悔しないために避けたい3つの落とし穴",
    excerpt:
      "バックオフィスシステム選定において企業が陥りやすい傾向と、将来を見据えたシステム評価の視点を解説します。",
    author: "ピーター・ウェイガンド",
    authorRole: "Tally Group 最高事業責任者 兼 スキッピングストーンCEO",
    seriesLabel: "Peter's Viewpoint",
    seriesNote:
      "本シリーズは、業界 30 年以上の経験を有する Tally Group 最高事業成長責任者 兼 スキッピングストーン CEO のピーター・ウェイガンドによるエネルギー時事コラムです。",
    intro: [
      "成長過程にある企業が、現行のバックオフィスシステムでは今後の事業拡大に対応しきれないと感じるのは珍しいことではない。その結果、より優れたソリューションへの移行を検討するか、変化する要件に対応できるよう現行ベンダーにアップグレードを迫るかという選択に直面する。",
      "ソフトウェアベンダーは、変化する市場環境に合わせて次世代ソフトウェアの開発に投資するよりも、既存システムのパッチ修正に注力しがちだ。本来であれば次期リリースに盛り込まれるべき機能強化であっても、ベンダーが顧客に追加費用を負担させ、有償アップグレードとして提供するのは典型的な手法だ。",
      "数多くのソフトウェア選定プロジェクトの経験に基づき、企業が製品を比較検討する際に陥る「3つの間違い」を以下にまとめた。",
    ],
    keyMessages: [
      {
        title: "現行システムを基準に競合ベンダーを比較評価すること",
        body: "実に10社中9社もの企業が、将来のニーズを見据えた要件定義を行っていない。その結果、「今使っているものより優れているか」という視点だけで新しいシステムを評価しがちだ。",
      },
      {
        title: "システム全体ではなく、目の前の課題だけに焦点を当てること",
        body: "多くの場合、最大の課題は手作業のプロセスが多すぎることにある。より適切なアプローチは、機能要件を「顧客獲得コスト」「サービス提供コスト」「将来のニーズ（複雑な料金プランへの対応能力など）」に分類した上で、手作業を排除するための「ストレート・スルー・プロセッシング（人手を介さない自動一貫処理）」の能力を見極めることだ。",
      },
      {
        title: "ベンダーの提示価格のみでコストを評価すること",
        body: "ライセンス料と初期導入費用だけを比べて一番安いものを選ぶのは、最も安易な決め方だ。より適切な方法は、上記で挙げた要件に基づく主要機能について、期待されるコスト削減効果やメリットと照らし合わせながら、スコアカードを用いて評価することである。総合的に優れたソリューションを擁し、他社より高いスコアを獲得したベンダーであれば、初期費用以上の価値があり、安価なソリューションよりも結果として自社に大きく貢献するはずだ。",
      },
    ],
    outro: [
      "スキッピングストーンがタリーグループと合併した主な理由の一つは、公平なソフトウェア選定サービスを顧客に提供することにある。それは、たとえタリーのシステムが選ばれなかったとしても変わることはない。",
      "将来のニーズの把握をはじめ、サービス提供や顧客獲得コストに関するグローバルなベストプラクティスの共有、さらには現行業務に即したソリューション評価の経験を通じて、顧客の事業を支援できるのがわれわれの強みだ。",
    ],
  },
];

export function getColumnArticle(slug: string): ColumnArticle | undefined {
  return columnArticles.find((article) => article.slug === slug);
}
