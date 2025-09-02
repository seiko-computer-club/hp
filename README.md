# Computer Club Official Website

コンピューター部の公式HP兼ブログサイトです。Astroを使用して構築され、microCMSと連携してブログ機能を提供します。

## 🚀 特徴

- **高速な静的サイト**: Astroによる最適化されたパフォーマンス
- **ミニマルデザイン**: 洗練されたUI/UXデザイン
- **美しいアニメーション**: スクロール連動アニメーション
- **レスポンシブ対応**: モバイルファーストデザイン
- **microCMS連携**: ヘッドレスCMSによるブログ管理
- **TypeScript対応**: 型安全な開発環境

## 🛠️ 技術スタック

- **フレームワーク**: Astro
- **スタイリング**: Tailwind CSS
- **CMS**: microCMS
- **言語**: TypeScript
- **フォント**: Inter, JetBrains Mono

## 📦 セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.example`を参考に`.env`ファイルを作成し、microCMSの設定を行います：

```bash
cp .env.example .env
```

`.env`ファイルを編集：

```env
MICROCMS_SERVICE_DOMAIN=your-service-domain
MICROCMS_API_KEY=your-api-key
```

### 3. microCMSの設定

microCMSで以下のAPIを作成してください：

#### ブログAPI (`blog`)
- **エンドポイント**: `blog`
- **タイプ**: リスト形式

**フィールド設定**:
- `title` (テキスト): 記事タイトル
- `content` (リッチエディタ): 記事本文
- `category` (コンテンツ参照): カテゴリー
- `tags` (複数コンテンツ参照): タグ（オプション）
- `eyecatch` (画像): アイキャッチ画像（オプション）

#### カテゴリーAPI (`categories`)
- **エンドポイント**: `categories`
- **タイプ**: リスト形式

**フィールド設定**:
- `name` (テキスト): カテゴリー名

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:4321` にアクセスしてください。

## 🏗️ ビルド

本番用ビルドを作成：

```bash
npm run build
```

ビルドされたファイルは `dist/` フォルダに出力されます。

## 📁 プロジェクト構造

```
src/
├── components/          # 再利用可能なコンポーネント
│   ├── Header.astro
│   ├── Hero.astro
│   ├── Features.astro
│   ├── BlogPreview.astro
│   └── Footer.astro
├── layouts/            # レイアウトコンポーネント
│   └── Layout.astro
├── lib/               # ユーティリティ関数
│   └── microcms.ts
├── pages/             # ページコンポーネント
│   ├── index.astro
│   ├── blog/
│   │   ├── index.astro
│   │   └── [id].astro
│   ├── projects.astro
│   ├── members.astro
│   └── contact.astro
└── styles/            # スタイルファイル
    └── global.css
```

## 🎨 デザインシステム

### カラーパレット
- **プライマリ**: Blue (600-50)
- **セカンダリ**: Purple (600-50)
- **アクセント**: Green, Orange, Red
- **ニュートラル**: Gray (900-50)

### タイポグラフィ
- **メインフォント**: Inter
- **モノスペースフォント**: JetBrains Mono

### アニメーション
- スクロール連動フェードイン
- ホバーエフェクト
- フローティングアニメーション

## 🔧 カスタマイズ

### 新しいページの追加
`src/pages/` に新しい `.astro` ファイルを作成してください。

### コンポーネントの追加
`src/components/` に新しいコンポーネントを作成し、必要なページでインポートしてください。

### スタイルの変更
Tailwind CSSクラスを使用してスタイリングを行います。カスタムスタイルは `src/styles/global.css` に追加してください。

## 📝 ブログ記事の管理

microCMSの管理画面から記事の作成・編集・削除が可能です。記事は自動的にサイトに反映されます。

## 🚀 デプロイ

### Vercel
```bash
npm run build
# Vercelにデプロイ
```

### Netlify
```bash
npm run build
# Netlifyにデプロイ
```

## 🤝 コントリビューション

1. このリポジトリをフォーク
2. 新しいブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add some amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 📄 ライセンス

このプロジェクトはMITライセンスの下で公開されています。

## 📞 サポート

質問や問題がある場合は、[Issues](https://github.com/your-repo/issues)を作成するか、コンピューター部までお気軽にお問い合わせください。

---

Made with ❤️ by Computer Club