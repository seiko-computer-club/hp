# 🚀 サイト公開・ブログ投稿完全ガイド

## 📋 目次
1. [microCMSの設定](#1-microcmsの設定)
2. [環境変数の設定](#2-環境変数の設定)
3. [サイトのデプロイ](#3-サイトのデプロイ)
4. [ブログ投稿の方法](#4-ブログ投稿の方法)
5. [カスタムドメインの設定](#5-カスタムドメインの設定)
6. [SEO最適化](#6-seo最適化)

---

## 1. microCMSの設定

### 1.1 アカウント作成
1. [microCMS](https://microcms.io/)にアクセス
2. 「無料で始める」をクリック
3. メールアドレスとパスワードを入力してアカウント作成
4. サービス名を入力（例：`computer-club-blog`）

### 1.2 APIの作成

#### ブログAPI
1. 「API作成」→「ブログ」テンプレートを選択
2. API名：`blog`
3. エンドポイント：`blog`
4. APIの種類：「リスト形式」

**フィールド設定**：
```
title (テキストフィールド)
├─ フィールドID: title
├─ 表示名: タイトル
└─ 必須: ✓

content (リッチエディタ)
├─ フィールドID: content  
├─ 表示名: 本文
└─ 必須: ✓

category (コンテンツ参照)
├─ フィールドID: category
├─ 表示名: カテゴリー
├─ 参照先: categories
└─ 必須: ✓

tags (複数コンテンツ参照) ※オプション
├─ フィールドID: tags
├─ 表示名: タグ
└─ 参照先: tags

eyecatch (画像) ※オプション
├─ フィールドID: eyecatch
└─ 表示名: アイキャッチ画像
```

#### カテゴリーAPI
1. 「API作成」→「カスタム」を選択
2. API名：`categories`
3. エンドポイント：`categories`
4. APIの種類：「リスト形式」

**フィールド設定**：
```
name (テキストフィールド)
├─ フィールドID: name
├─ 表示名: カテゴリー名
└─ 必須: ✓
```

#### タグAPI（オプション）
1. 「API作成」→「カスタム」を選択
2. API名：`tags`
3. エンドポイント：`tags`
4. APIの種類：「リスト形式」

**フィールド設定**：
```
name (テキストフィールド)
├─ フィールドID: name
├─ 表示名: タグ名
└─ 必須: ✓
```

### 1.3 APIキーの取得
1. 「API設定」→「APIキー」
2. 「GET」権限のAPIキーをコピー
3. サービスドメインもメモ（例：`your-service.microcms.io`）

---

## 2. 環境変数の設定

### 2.1 ローカル環境
`.env`ファイルを作成：

```env
# microCMS設定
MICROCMS_SERVICE_DOMAIN=your-service-domain
MICROCMS_API_KEY=your-api-key
```

### 2.2 本番環境（後でデプロイ時に設定）
- Vercel: プロジェクト設定の「Environment Variables」
- Netlify: サイト設定の「Environment variables」

---

## 3. サイトのデプロイ

### 3.1 Vercelでのデプロイ（推奨）

#### 準備
1. [Vercel](https://vercel.com/)でアカウント作成
2. GitHubアカウントと連携

#### デプロイ手順
1. **GitHubリポジトリ作成**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/computer-club-site.git
   git push -u origin main
   ```

2. **Vercelでプロジェクト作成**
   - Vercelダッシュボードで「New Project」
   - GitHubリポジトリを選択
   - Framework Preset: 「Astro」を選択
   - 「Deploy」をクリック

3. **環境変数設定**
   - プロジェクト設定 → Environment Variables
   - `MICROCMS_SERVICE_DOMAIN`と`MICROCMS_API_KEY`を追加
   - 「Redeploy」を実行

### 3.2 Netlifyでのデプロイ

#### デプロイ手順
1. [Netlify](https://netlify.com/)でアカウント作成
2. 「New site from Git」→ GitHubリポジトリを選択
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. 「Deploy site」をクリック
5. Site settings → Environment variables で環境変数を設定

---

## 4. ブログ投稿の方法

### 4.1 初期データの作成

#### カテゴリーの作成
1. microCMS管理画面 → `categories`
2. 「追加」をクリック
3. 以下のカテゴリーを作成：
   ```
   - Web Development
   - JavaScript
   - TypeScript
   - React
   - Python
   - プロジェクト紹介
   - 学習記録
   ```

#### 最初のブログ記事作成
1. microCMS管理画面 → `blog`
2. 「追加」をクリック
3. 記事情報を入力：

**例：最初の記事**
```
タイトル: コンピューター部ブログ開設！
カテゴリー: プロジェクト紹介

本文:
# コンピューター部ブログ開設！

こんにちは！コンピューター部です。

この度、部活動の記録や技術記事を発信するためのブログを開設しました。

## このブログについて

- 部員の学習記録
- プロジェクト紹介
- 技術記事
- イベント報告

などを発信していく予定です。

## 今後の予定

- React学習会の開催
- ハッカソンの参加
- 新しいプロジェクトの開始

ぜひ定期的にチェックしてください！
```

### 4.2 記事投稿のワークフロー

#### 記事作成の流れ
1. **企画・構成**
   - 記事のテーマ決定
   - 目次・構成の作成
   - 必要な画像・コードの準備

2. **microCMSで記事作成**
   - タイトル入力
   - カテゴリー選択
   - 本文作成（Markdown記法使用可能）
   - アイキャッチ画像設定（オプション）

3. **プレビュー・確認**
   - 下書き保存でプレビュー確認
   - 誤字脱字チェック
   - レイアウト確認

4. **公開**
   - 「公開」ボタンをクリック
   - サイトに自動反映（数分後）

#### 記事作成のベストプラクティス
```markdown
# 良い記事の構成例

## 1. 導入
- 何について書くか
- なぜ重要か
- 読者が得られるもの

## 2. 本文
- 具体的な内容
- コード例
- 図解・画像

## 3. まとめ
- 要点の整理
- 次のステップ
- 関連記事へのリンク
```

---

## 5. カスタムドメインの設定

### 5.1 ドメイン取得
推奨レジストラ：
- [お名前.com](https://www.onamae.com/)
- [ムームードメイン](https://muumuu-domain.com/)
- [Cloudflare](https://www.cloudflare.com/ja-jp/products/registrar/)

### 5.2 Vercelでのドメイン設定
1. Vercelプロジェクト設定 → Domains
2. カスタムドメインを追加
3. DNS設定（レジストラで設定）：
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   
   Type: A
   Name: @
   Value: 76.76.19.61
   ```

### 5.3 SSL証明書
- Vercel/Netlifyで自動設定
- Let's Encryptによる無料SSL

---

## 6. SEO最適化

### 6.1 メタタグの設定
各ページのLayout.astroで設定済み：
```astro
<meta name="description" content={description} />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:type" content="website" />
```

### 6.2 サイトマップの生成
`astro.config.mjs`に追加：
```javascript
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://your-domain.com',
  integrations: [sitemap()]
});
```

### 6.3 Google Analytics設定
1. [Google Analytics](https://analytics.google.com/)でプロパティ作成
2. 測定IDを取得
3. Layout.astroに追加：
```astro
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 6.4 Google Search Console
1. [Google Search Console](https://search.google.com/search-console/)に登録
2. サイトマップ送信：`https://your-domain.com/sitemap-index.xml`

---

## 🎯 チェックリスト

### デプロイ前
- [ ] microCMSでAPI作成完了
- [ ] 環境変数設定完了
- [ ] 初期コンテンツ作成完了
- [ ] ローカルでの動作確認完了

### デプロイ後
- [ ] サイトが正常に表示される
- [ ] ブログ記事が表示される
- [ ] ダークモード切り替えが動作する
- [ ] レスポンシブデザインが正常
- [ ] 全ページのリンクが正常

### SEO・運用
- [ ] Google Analytics設定
- [ ] Google Search Console登録
- [ ] サイトマップ送信
- [ ] カスタムドメイン設定（オプション）
- [ ] SSL証明書確認

---

## 🆘 トラブルシューティング

### よくある問題と解決方法

#### 1. ブログが表示されない
```bash
# 環境変数を確認
echo $MICROCMS_SERVICE_DOMAIN
echo $MICROCMS_API_KEY

# microCMSの設定を確認
# - APIキーの権限（GET）
# - エンドポイント名
# - フィールドID
```

#### 2. ビルドエラー
```bash
# 依存関係を再インストール
rm -rf node_modules package-lock.json
npm install

# TypeScriptエラーの確認
npm run build
```

#### 3. デプロイエラー
- 環境変数が正しく設定されているか確認
- ビルドコマンドが正しいか確認
- Node.jsバージョンの確認

---

## 📞 サポート

問題が解決しない場合：
1. [Astro公式ドキュメント](https://docs.astro.build/)
2. [microCMS公式ドキュメント](https://document.microcms.io/)
3. [GitHub Issues](https://github.com/your-repo/issues)

---

**🎉 これで完全にサイトを公開してブログを運用できます！**