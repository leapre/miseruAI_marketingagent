import type { Agent, AgentType } from '../types';

export const agents: Record<AgentType, Agent> = {
  'web-builder': {
    id: 'web-builder',
    title: 'HP・LP制作',
    subtitle: 'Web Builder',
    description: 'Webサイトやランディングページの制作を支援。デザイン提案からコーディングまでお任せ。',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    initialMessage: `こんにちは！HP・LP制作エージェントです。どのようなWebサイトを作りたいですか？

例えば、以下のような情報を教えていただけると、より具体的なご提案ができます：

・事業内容やサービス
・ターゲットとなるお客様
・参考にしたいサイトのURL
・ご希望のデザインテイスト`,
  },
  'search-analyst': {
    id: 'search-analyst',
    title: 'SEO対策',
    subtitle: 'Search Analyst',
    description: '検索エンジン最適化を支援。キーワード分析や競合調査で上位表示へ導きます。',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    initialMessage: `こんにちは！SEO対策エージェントです。検索順位を上げたいWebサイトのURLを教えてください。

現在の課題や、狙いたいキーワードがあれば、合わせてお聞かせください。

また、記事作成やアイキャッチ画像の作成もサポートできます。`,
  },
  'map-analyst': {
    id: 'map-analyst',
    title: 'MEO対策',
    subtitle: 'Map Analyst',
    description: 'Googleビジネスプロフィールの最適化を支援。投稿作成や口コミ返信を自動化。',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    initialMessage: `こんにちは！MEO対策エージェントです。Googleマップでの集客を強化しましょう。

まずは以下の情報を教えてください：

・店舗名
・所在地（市区町村まで）
・業種（例：美容室、飲食店、クリニックなど）
・現在のGoogleビジネスプロフィールの運用状況`,
  },
  'social-manager': {
    id: 'social-manager',
    title: 'SNS運用',
    subtitle: 'Social Manager',
    description: 'ソーシャルメディアの運用を支援。投稿コンテンツ作成からエンゲージメント分析まで。',
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-600',
    initialMessage: `こんにちは！SNS運用エージェントです。どのSNSプラットフォームの運用をお手伝いしましょうか？

・X (Twitter)
・Instagram
・Facebook
・LinkedIn

また、投稿の目的（認知拡大、集客、ブランディングなど）も教えていただけると助かります。`,
  },
  'ads-planner': {
    id: 'ads-planner',
    title: '広告運用',
    subtitle: 'Ads Planner',
    description: 'オンライン広告の出稿と最適化を支援。予算に合わせた効果的な広告戦略を提案。',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    initialMessage: `こんにちは！広告運用エージェントです。どのような広告をお考えですか？

・Google広告（検索、ディスプレイ）
・Meta広告（Facebook、Instagram）
・その他

今月の広告予算はどのくらいをお考えですか？`,
  },
};

export const agentList = Object.values(agents);
