# GLBファイル表示アプリ

このプロジェクトは、TypeScriptとViteを使用してGLBファイルを表示するシンプルなWebアプリケーションです。Three.jsを使用して3Dモデルを表示し、Draco圧縮されたファイルのサポートも追加されています。

## プロジェクトのセットアップ

### 必要なツールとライブラリ

- Node.jsとnpm
- TypeScript
- Three.js
- Draco Loader
- Vite

### プロジェクトのディレクトリ構造

```plaintext
my-app/
├── src/
│   ├── index.html
│   ├── main.ts
│   └── style.css
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## インストール手順

### 1. プロジェクトのクローンまたは作成

```sh
git clone <リポジトリのURL>
cd 24_08_05_08_45_36_047.glb-viewer
```

### 2. 依存関係のインストール

```sh
npm install
```

### 3. 開発サーバーの起動

```sh
npm run dev
```

ブラウザが自動的に開き、`src/index.html`が表示されます。

## 使用方法

1. 開発サーバーを起動し、ブラウザで`src/index.html`を開きます。
2. ファイル入力フィールドからGLBファイルを選択します。
3. 3Dモデルが表示されます。

## テスト

テストは2種類あります。

| 種類 | ツール | 場所 | 実行コマンド |
|---|---|---|---|
| 単体テスト | Vitest + jsdom | `tests/unit/` | `npm test` |
| E2Eテスト | Playwright (Chromium) | `tests/e2e/` | `npm run test:e2e` |

テスト用のGLBデータは `tests/fixtures/` にあります。

### 単体テスト

```sh
npm test
```

ブラウザを使わず、jsdom 上で `tests/unit/**/*.test.ts` を実行します。
型チェックは別のコマンドです。CIと同じように確かめるときは、続けて次も実行します。

```sh
npx tsc --noEmit
```

### E2Eテスト

初回と、`@playwright/test` を更新したあとは、テスト用のブラウザを入れます。

```sh
npx playwright install chromium
```

テストを実行します。

```sh
npm run test:e2e
```

本番ビルド (`npm run build`) を作り、`vite preview` で `http://localhost:4173/24_08_05_08_45_36_047.glb-viewer/`
に配信してからテストします。
ポート4173でサーバーがすでに動いていれば、そのサーバーを使います。

よく使うオプション:

```sh
npm run test:e2e -- --headed   # ブラウザの画面を表示して実行
npm run test:e2e -- --ui       # UIモードで1件ずつ確かめる
```

失敗したときの記録は `test-results/` に残ります。

### CI

GitHub Actions (`.github/workflows/ci.yml`) で、pull request と main への push のたびに、
単体テスト (型チェックを含む) とE2Eテストが動きます。
main でどちらも通ると、GitHub Pages に公開されます。
