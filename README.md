# Next.js Hello World プロジェクト

Next.jsで作成したシンプルなHello Worldアプリケーションです。

## 機能

- ✨ **Next.js 15** - 最新のReactフレームワーク
- 🔷 **TypeScript** - 型安全な開発環境
- 🎨 **Tailwind CSS** - モダンなCSSフレームワーク
- 📏 **ESLint** - コード品質の保証
- ⚡ **Turbopack** - 高速な開発サーバー

## はじめ方

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて結果を確認してください。

### 3. ファイル編集

`src/app/page.tsx` を編集することでページを変更できます。ファイルを保存すると自動的にページが更新されます。

## 利用可能なコマンド

- `npm run dev` - 開発サーバーを起動（Turbopack使用）
- `npm run build` - プロダクション用にビルド
- `npm run start` - プロダクションサーバーを起動
- `npm run lint` - ESLintでコードをチェック

## プロジェクト構造

```
src/
  app/
    page.tsx      # メインページ
    layout.tsx    # レイアウトコンポーネント
    globals.css   # グローバルスタイル
```

## Next.jsについて学ぶ

- [Next.js Documentation](https://nextjs.org/docs) - Next.jsの機能とAPIについて
- [Learn Next.js](https://nextjs.org/learn) - インタラクティブなNext.jsチュートリアル

## デプロイ

このNext.jsアプリケーションをデプロイする最も簡単な方法は、Next.jsの開発元である [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) を使用することです。

詳細については、[Next.jsデプロイメントドキュメント](https://nextjs.org/docs/app/building-your-application/deploying)をご覧ください。
