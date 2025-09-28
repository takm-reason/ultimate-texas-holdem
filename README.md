
# Ultimate Texas Hold'em (Next.js)

Ultimate Texas Hold'em（アルティメットテキサスホールデム）をNext.jsで再現したWebゲームです。

## 主な機能

- ♠️ ディーラー・プレイヤー・コミュニティカードの表示
- 💰 チップ管理・ベット・配当計算
- 🔄 ゲームフェーズ進行（ベット、チェック、プレイ、フォールド、ショーダウン）
- 🃏 役判定・勝敗判定
- 🎨 Tailwind CSSによるスタイリング
- ⚡ Turbopackによる高速開発

## デモ画面

![ゲーム画面サンプル](public/globe.svg)

## セットアップ

1. 依存関係インストール
    ```bash
    npm install
    ```
2. 開発サーバー起動
    ```bash
    npm run dev
    ```
3. ブラウザで [http://localhost:3000](http://localhost:3000) を開く

## 使い方

- ゲーム開始時に「Bet」でアンティ・ブラインドを賭ける
- 「Check」「Play」「Fold」などでフェーズを進行
- 勝敗・配当は自動計算されます
- 「次のゲーム」でリセットして繰り返しプレイ可能

## コマンド一覧

- `npm run dev` : 開発サーバー起動
- `npm run build` : 本番ビルド
- `npm run start` : 本番サーバー起動
- `npm run lint` : ESLintによるコードチェック

## ディレクトリ構成

```
src/
  app/
    page.tsx        # メインページ（ゲーム画面）
    layout.tsx      # 全体レイアウト
    globals.css     # グローバルスタイル
  components/
    Card.tsx        # カード表示
    Chips.tsx       # チップ表示
    GameControls.tsx# ゲーム操作ボタン
    PayoutInfo.tsx  # 配当情報
    PhaseBar.tsx    # フェーズ表示
  hooks/
    useGamePhase.ts # ゲーム進行管理
    useGameState.ts # チップ・ベット管理
  types/
    card.ts         # カード型定義
  utils/
    handName.ts     # 役判定ロジック
    payoutTable.ts  # 配当テーブル
    poker.ts        # ポーカー判定
```

## ライセンス

MIT
