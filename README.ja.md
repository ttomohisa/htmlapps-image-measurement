# Image Measurement / 画像寸法計測

[![GitHub Pages](https://github.com/ttomohisa/htmlapps-image-measurement/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/ttomohisa/htmlapps-image-measurement/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Single HTML](https://img.shields.io/badge/distribution-single%20HTML-0ea5e9)](https://ttomohisa.github.io/htmlapps-image-measurement/)

[English README](README.md)

画像内の既知の長さから縮尺を校正し、**距離・折れ線長・角度・円・面積・個数**を手動で測定する単一HTMLアプリです。選択した画像と測定データはブラウザ内で処理され、アプリからサーバーへアップロードされません。

## 🚀 デモ

### [GitHub PagesでImage Measurementを開く](https://ttomohisa.github.io/htmlapps-image-measurement/)

GitHub Pagesから最初のHTMLを読み込んだ後、画像のデコード、校正、測定、注記描画、PNG/CSV保存、プロジェクトZIP生成は端末内で実行されます。

[![Image Measurementの画面](assets/screenshot.png)](https://ttomohisa.github.io/htmlapps-image-measurement/)

## 主な機能

- **既知の長さから縮尺を校正** — 定規、スケールバーなどの両端を指定し、実際の長さを µm / mm / cm / m / in で入力できます。
- **6種類の測定** — 距離、折れ線長、角度、円の直径・半径・円周・面積、多角形の面積・周囲長、個数に対応します。
- **測定後も修正可能** — 測定点・頂点の移動、測定名変更、注記位置変更、注記表示切替、Undo/Redoができます。
- **PC・スマートフォンで精密操作** — ズーム/移動、ピンチズーム、タッチ拡大鏡、座標入力、測定点の数値編集に対応します。
- **結果を3形式で保存** — 注記付きPNG、UTF-8 BOM CSV、後から再編集できるプロジェクトZIPを保存できます。
- **単一HTML・ローカル実行** — 生成HTMLには実行時CDN、分析、テレメトリ、外部API依存がなく、CSPは `connect-src 'none'` を含みます。

## すぐに使う

### Webで使う

[GitHub Pages版](https://ttomohisa.github.io/htmlapps-image-measurement/)を開くだけで利用できます。インストールやアカウント登録は不要です。

### HTMLをダウンロードして使う

1. リポジトリから [`dist/index.html`](https://github.com/ttomohisa/htmlapps-image-measurement/blob/main/dist/index.html) をダウンロードします。
2. 現行ブラウザで開きます。
3. 画像を追加して測定を始めます。ローカルWebサーバーは不要です。

`dist/index.self-extract.html` も同梱しています。これは `DecompressionStream` に対応したブラウザで、圧縮された単一HTMLを端末内で展開して起動する配布版です。

### ビルドして使う（上級者向け）

1. このリポジトリをWindowsへダウンロードまたはクローンします。
2. `build-standalone.bat` をダブルクリックするか、PowerShellで `./build-standalone.ps1` を実行します。
3. `./scripts/check-repository.ps1` を実行すると、リポジトリと生成物をまとめて検証できます。
4. 生成された `dist/index.html` または `dist/index.self-extract.html` を使用します。

v1.0.0の `dependencies.json` には第三者ランタイム依存がありません。標準ビルドはWindows PowerShellとWindows標準の `tar.exe` を使用します。Node.jsはリポジトリの `node --test` を実行するときだけ必要です。

## 使い方

右上の **EN** ／ **JA** で表示言語を切り替えます。隣の **?** で使い方と注意事項を開き、Escで閉じられます。

1. PNG / JPEG / WebP画像を1枚追加します。ファイル選択、ドラッグ＆ドロップ、クリップボード貼り付けに対応しています。
2. 実寸で測る場合は **校正** を選び、既知の長さの両端を指定して長さと単位を入力し、縮尺を適用します。校正は必須ではなく、未校正では px / px² で測定できます。
3. **距離 / 折れ線 / 角度 / 円 / 面積 / 個数** のいずれかを選び、画像上へ点を置きます。
4. 測定中の値を確認して確定します。折れ線、面積、個数は「測定を完了」を押すまで点を追加できます。
5. 確定済みの測定を選ぶと、測定名、測定点、注記位置、注記の表示/非表示を後から変更できます。
6. ズームは一体型の `− / 現在倍率 / ＋` で操作します。中央の倍率を押すと100%へ戻り、右隣のアイコンで画像全体を表示します。
7. **保存** から、注記付きPNG、測定結果CSV、再編集用プロジェクトZIPを保存します。
8. 保存したプロジェクトZIPを後から開くと、元画像、校正、測定、注記位置、表示単位、保存設定を復元して再編集できます。

### 測定の種類

| ツール | 結果 |
| --- | --- |
| 距離 | 2点間の直線距離 |
| 折れ線 | 連続する線分の合計長 |
| 角度 | A → 頂点B → C の0°〜180°の角度 |
| 円 | 直径両端から直径・半径・円周・円面積 |
| 面積 | 3点以上の多角形の面積と周囲長 |
| 個数 | 番号付きの点を1グループとして数えた件数 |

### キーボード操作

| ショートカット / 操作 | 内容 |
| --- | --- |
| `Ctrl` / `⌘` + `Z` | 元に戻す |
| `Ctrl` / `⌘` + `Shift` + `Z` | やり直す |
| `Delete` / `Backspace` | 条件に応じて選択中の測定を削除 |
| `Esc` | 測定途中のキャンセル / ダイアログを閉じる |
| 矢印キー | 選択した測定点を元画像基準で1px移動 |
| `Shift` + 矢印キー | 10px移動 |
| X / Y座標欄 | Canvasをクリックせず測定点追加・確定済み点の位置修正 |

## GitHub Pagesで公開する

このリポジトリには、単一HTMLをビルドし、リポジトリ検査とテストを実行してから `dist/` をGitHub Pagesへ公開するワークフローが含まれています。

1. `htmlapps-image-measurement` というリポジトリ名でGitHubへプッシュします。
2. **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択します。
3. `main` へプッシュするか、Actionsから **Deploy standalone app to GitHub Pages** を手動実行します。
4. 成功後、`https://ttomohisa.github.io/htmlapps-image-measurement/` で公開されます。

`main` へのプッシュ時には、Windows上の標準ビルド、リポジトリ検査、`node --test` を通してから公開します。

## 開発とビルド

```text
.
├─ src/index.template.html       # 編集するアプリ本体
├─ app.config.json               # アプリ情報・v1.0.0版数
├─ dependencies.json             # 実行時依存（v1.0.0では空）
├─ build-standalone.bat          # Windows用ビルド入口
├─ build-standalone.ps1          # 単一HTML生成
├─ scripts/check-repository.ps1  # リポジトリ/生成物の検査
├─ tests/                        # 測定・状態・保存・サンプル・単一HTMLテスト
├─ assets/                       # favicon・リリース用スクリーンショット
└─ dist/
   ├─ index.html                 # 読みやすい単一HTML版
   └─ index.self-extract.html    # 自己展開版
```

生成済みの `dist/` を直接編集せず、`src/index.template.html` や設定ファイルを変更して再ビルドします。

## プライバシーと通信防止

生成HTMLには以下が含まれます。

- `connect-src 'none'` を含むContent Security Policy
- 実行時の外部script / stylesheet / font / analytics / telemetry / API依存なし
- 画像デコード、校正、測定計算、注記描画、PNG/CSV生成、プロジェクトZIP生成をブラウザ内で実行
- 読み込んだ画像・測定データをブラウザセッション外へ自動保存しない設計。自動保存されるのはUI言語設定のみ

GitHub Pages版では最初のHTML配信は発生します。ネットワークに接続せず使う場合は、生成済み単一HTMLをローカルで開いてください。

## 精度と制限事項

- 1本の基準線から得た等方的な縮尺を画像全体へ適用します。**遠近変形、奥行きの違い、レンズ歪みは補正しません。**
- 基準物と測定対象をできるだけ同じ平面に置き、正面から撮影してください。
- 小数点以下の表示桁数を増やしても、写真や校正そのものの精度が上がるわけではありません。校正された計量器ではありません。
- 設計上限は、元画像1ファイル30 MiB、デコード後25メガピクセル、1辺12,000pxです。実際の処理可能量は端末・ブラウザのメモリにも依存します。
- 1プロジェクトにつき元画像は1枚です。後から続ける場合は、画像を置き換える前にプロジェクトZIPを保存してください。
- 端末のメモリ制約で元解像度PNGを生成できない場合は、50%または25%で保存してください。
- 遠近補正、レンズ補正、自動輪郭検出、3D寸法推定はv1.0.0には含まれません。

## 対応ブラウザ

デスクトップChrome / Edgeを主要対象として開発しています。使用するブラウザAPIは現行Firefox / Safariでも利用できますが、ダウンロード動作、利用可能メモリ、タッチ操作にはプラットフォーム差があります。`DecompressionStream` が必要なのは自己展開版だけで、通常の `dist/index.html` は自己展開処理を必要としません。

## 使用ライブラリ

v1.0.0の `dependencies.json` は空で、**第三者ランタイムライブラリは使用していません**。測定計算、store形式ZIP、SHA-256フォールバック、Canvas描画、UIはブラウザAPIと通常のJavaScriptで実装しています。

リポジトリの通知事項は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)、セキュリティ方針は [SECURITY.md](SECURITY.md) を確認してください。

## コントリビューション

バグ報告や機能提案はGitHub Issuesからお願いします。開発手順は [CONTRIBUTING.md](CONTRIBUTING.md) を確認してください。

## ライセンス

Copyright © 2026 ttomohisa

このプロジェクトは [MIT License](LICENSE) で公開されています。

## バージョンとライセンス

ヘルプの「アプリ情報」で、このファイルの版、生成日時（UTC）、本体のライセンス全文とソースコードの入手先を確認できます。画面幅が820px以下のときも同じ場所から開けます。「バージョン情報をコピー」に含まれるのは公開ビルド情報だけです。入力内容やファイル名は含みません。
