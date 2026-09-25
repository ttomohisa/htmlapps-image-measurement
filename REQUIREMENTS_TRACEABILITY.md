# Image Measurement — v1 requirement traceability

Generated for **v0.8.0 integration/release preparation**, revalidated for **v0.9.0 Release Candidate**, and carried forward to the **v1.0.0 formal release package**. `APP_SPEC.md` remains the normative product specification; this document maps every v1 requirement ID to the current implementation and verification evidence.

Status meanings:

- **Implemented and covered** — implementation exists and is covered by automated and/or recorded browser verification.
- **Implemented; release-environment verification pending** — implementation exists, but a target device/GitHub environment check is requires the target device/GitHub publication environment.
- **Implemented; direct `file://`/offline release-machine verification pending** — standalone/offline design and automated checks exist, but the managed implementation browser blocks direct `file://`; verify on the release machine during publication.

No v1.0.0 requirement is marked unimplemented in the v1.0.0 package. Pending entries are release-environment verification gates, not missing product functionality.

| ID | Requirement summary | Implementation / evidence | Status |
| --- | --- | --- | --- |
| IN-01 | 対応 / PNG、JPEG、WebP（対象ブラウザでデコードできる静止画） | `src/index.template.html` image MIME validation; `tests/app-state.test.mjs` | Implemented and covered |
| IN-02 | 操作 / ファイル選択、Drag & Drop、画像のクリップボード貼付け。モバイルはファイル選択と、OSが提供する場合は撮影からの選択 | File input / drop / paste handlers in `src/index.template.html`; `VERIFY_OFFLINE.md` | Implemented and covered |
| IN-03 | 枚数 / 1プロジェクトに1画像。別画像の読込みは現在の作業の置換 | Single-image state model and replacement flow; `tests/app-state.test.mjs` | Implemented and covered |
| IN-04 | サイズ規則 / 1ファイル30 MiBまで、デコード後25,000,000画素まで、1辺12,000pxまでを初期の**設計上限**とする。実測で問題があればリリース候補で調整し、本書に反映する | Input limits in source; `V060_TEST_REPORT.md` | Implemented and covered |
| IN-05 | 上限超過 / 読み込まない。制限値と縮小方法を説明する。例外・メモリ失敗を捕捉し、現在のプロジェクトを維持 | Limit/decode error paths; `tests/app-state.test.mjs`; `V060_TEST_REPORT.md` | Implemented and covered |
| IN-06 | 画像方向 / EXIF方向情報を考慮した、画面と内部座標で一致する正規方向に統一。再読込み・PNG出力との座標一致を検証 | EXIF-oriented decode path; `V060_TEST_REPORT.md` | Implemented and covered |
| IN-07 | 透明画像 / PNG/WebPの透明部分を保ち、キャンバスの背景色は表示上だけ変更できる。出力で透明を保持するか背景を合成するかを明示 | Transparent PNG export and white-background option; `V060_TEST_REPORT.md` | Implemented and covered |
| IN-08 | 画像置換 / 未保存の変更があれば「保存して続行 / 保存せず続行 / キャンセル」を選べる。読み込み失敗時は現在の作業を破棄しない | Unsaved replacement confirm flow; project/image load guards; `tests/app-state.test.mjs` | Implemented and covered |
| CAL-01 | 初期値 / 未校正モード。線形寸法はpx、面積はpx²、角度は度、カウントは件数 | `measurementResult` uncalibrated path; `tests/measurement.test.mjs` | Implemented and covered |
| CAL-02 | 参照線 / 画像上の異なる2点を指定し、正の実長と単位を入力する | Calibration tool/state in source; `tests/measurement.test.mjs` | Implemented and covered |
| CAL-03 | 単位 / `µm / mm / cm / m / in`。入力した参照値は内部の長さ基準単位へ変換する | `unitToMm`; calibration form; `tests/measurement.test.mjs` | Implemented and covered |
| CAL-04 | 倍率 / 参照線の画像長 `referencePx = hypot(dx,dy)`。内部倍率 `mmPerPx = referenceLengthMm / referencePx` | `validateCalibration`; AC-01 test | Implemented and covered |
| CAL-05 | 表示単位 / 初期表示は入力時の単位。後から変更可能。面積は選択長さ単位の2乗表示 | Display-unit selector; `CAL-05` automated test | Implemented and covered |
| CAL-06 | 編集 / 校正点の移動、基準長・入力単位の変更、校正解除により、全測定値を即時再計算 | Calibration edit/clear + state recalculation; `tests/app-state.test.mjs` | Implemented and covered |
| CAL-07 | 禁止値 / 0以下・非有限の実長、同一点、8px未満の参照線は受け付けない。8px以上32px未満は位置指定の誤差が大きくなりやすい旨を警告 | `validateCalibration` minimum length rules and warning UI | Implemented and covered |
| CAL-08 | 情報保持 / 参照線は専用オブジェクトとして保持。通常の測定一覧とは区別し、PNGへの表示は切替可能 | Dedicated calibration state; PNG include-calibration setting | Implemented and covered |
| CAL-09 | 前提 / 等方的な縮尺1つを画像全体に適用。遠近変形・奥行き差・レンズ歪みは補正しない | Help/README limitation copy; no perspective correction code | Implemented and covered |
| MEA-01 | 距離 / 2点 / 直線距離。校正済みなら実長、未校正ならpx | Geometry implementation in `src/index.template.html`; `MEA-01`/related coverage in `tests/measurement.test.mjs` and `tests/app-state.test.mjs` | Implemented and covered |
| MEA-02 | 折れ線長 / 2点以上。明示的な「完了」で確定 / 連続する各線分の距離総和。曲線の自動追従はしない | Geometry implementation in `src/index.template.html`; `MEA-02`/related coverage in `tests/measurement.test.mjs` and `tests/app-state.test.mjs` | Implemented and covered |
| MEA-03 | 角度 / 順番に3点（A、頂点B、C） / BAとBCのなす角0〜180°。縮尺校正は不要。点が重なる場合は無効 | Geometry implementation in `src/index.template.html`; `MEA-03`/related coverage in `tests/measurement.test.mjs` and `tests/app-state.test.mjs` | Implemented and covered |
| MEA-04 | 円 / 直径両端の2点 / その2点を直径とする円の直径・半径・円周・面積。写真上の楕円を自動補正しない | Geometry implementation in `src/index.template.html`; `MEA-04`/related coverage in `tests/measurement.test.mjs` and `tests/app-state.test.mjs` | Implemented and covered |
| MEA-05 | 面積 / 多角形の3点以上。「完了」で閉じる / 靴紐公式による面積（絶対値）と周囲長。自己交差は受け付けず修正を求める | Geometry implementation in `src/index.template.html`; `MEA-05`/related coverage in `tests/measurement.test.mjs` and `tests/app-state.test.mjs` | Implemented and covered |
| MEA-06 | 個数 / 1つのカウントグループ内で対象をタップして複数点を記録 / グループごとの個数。校正不要。タップした点には番号、誤追加はUndo/削除可能 | Geometry implementation in `src/index.template.html`; `MEA-06`/related coverage in `tests/measurement.test.mjs` and `tests/app-state.test.mjs` | Implemented and covered |
| EDT-01 | 選択/移動モードと計測モードを分ける。選択中の形状は画像と結果一覧で同期強調 | Select/Pan mode, result/canvas selection sync; `tests/app-state.test.mjs` | Implemented and covered |
| EDT-02 | 測定名、数値表示、注記ラベル位置、注記線スタイルを編集できる | Selection editor + annotation/output style controls in source | Implemented and covered |
| EDT-03 | 測定点を微調整できる。PCは矢印キーで1画像px、Shift+矢印で10画像px（UI拡大率とは独立） | Arrow-key nudge and numeric point editor; `V070_ACCESSIBILITY_REPORT.md` | Implemented and covered |
| EDT-04 | 測定値は編集結果に追従して再計算する。測定値の直接書き換えはしない | Computed values only; geometry mutation tests | Implemented and covered |
| EDT-05 | 図形追加・削除、頂点移動、注記移動、測定名変更、校正変更、表示設定をUndo/Redo対象とする。履歴は最大50操作 | History/future state, max 50; edit/Undo tests | Implemented and covered |
| EDT-06 | 連続ドラッグはドラッグ終了時の1履歴操作として記録する。途中のポインタ移動ごとに履歴を積まない | Pointer drag snapshots committed on pointer-up | Implemented and covered |
| EDT-07 | 消去・測定削除は原則Undo可能。全測定の初期化、画像の置換、プロジェクト読込みによる置換は確認する | Undo delete/toast and clear/replace confirmation flows | Implemented and covered |
| EDT-08 | 編集前の状態へ戻せない履歴境界（別画像・別プロジェクトを開く）を越えてUndoしない | History cleared on image/project replacement | Implemented and covered |
| UI-01 | 初期・空 / 「画像を追加」、対応形式、プライバシー説明。計測・出力ボタンは無効 | Empty state and disabled controls in source; current screenshots | Implemented and covered |
| UI-02 | 読込み中 / ファイル名と処理中表示。前のプロジェクトを保持し、古い非同期処理結果で上書きしない | Loading state + generation guard; stale-decode automated test | Implemented and covered |
| UI-03 | 未校正 / px測定可能。校正を設定する導線を表示するが校正を強制しない | Uncalibrated px path + calibration CTA | Implemented and covered |
| UI-04 | 校正中 / 参照線2点の指定方法と実長入力欄。確定・キャンセル、無効値エラー | Calibration panel validation/cancel flow | Implemented and covered |
| UI-05 | 測定中 / 選択ツール名、次に選ぶ点、戻る/確定/キャンセルの適切な表示 | Draft tool state + point/finish/cancel actions | Implemented and covered |
| UI-06 | 結果あり / 測定一覧、選択連動、編集、保存導線。測定結果0件では「まだ測定がありません」と次の操作を表示 | Results list/editor + empty/next-step state | Implemented and covered |
| UI-07 | 出力中・成功 / 形式、ファイル名、出力設定、保存前プレビュー（PNG）。出力完了を明確に通知 | Save page preview/export status and toasts | Implemented and covered |
| UI-08 | 警告・失敗 / 対処方法を平易に表示。破損画像、上限超過、メモリ不足、保存失敗、ZIP検証失敗、校正値不正を区別 | Specific image/export/project/calibration error messages; v0.6 tests | Implemented and covered |
| NFR-01 | 同梱 `htmlapps-template(2).zip` の開発・ビルド方式を初期基準とし、着手時は最新テンプレートとの差分を確認。テンプレートの共通機能を理由なく削除しない | Current repo retains template build/scripts/components; template diff recorded in `V080_RELEASE_PREP_REPORT.md` | Implemented and covered |
| NFR-02 | 描画はCanvas 2Dと独立した測定オブジェクト。必要になるまで画像解析ライブラリ/OpenCV/WASMを導入しない | Canvas 2D + plain JavaScript geometry; `dependencies.json` empty | Implemented and covered |
| NFR-03 | 画像読み込み・出力・計算・ZIP生成はブラウザ内で実行。外部API、CDN、外部フォント、分析・テレメトリをアプリランタイムに含めない | CSP + no runtime dependencies; browser network checks in v0.6/v0.7 reports | Implemented and covered |
| NFR-04 | アプリランタイムのCSPは `connect-src 'none'` を原則とし、必要最小限の `blob:` などだけを許可。`file://` とGitHub Pagesの双方を動作確認 | `connect-src 'none'`; standalone tests; direct `file://` release-machine check pending | Implemented; direct `file://`/offline release-machine verification pending |
| NFR-05 | `dist/index.html` で単体動作。テンプレート既定の自己展開版も生成・検証する。生成物は直接編集せずソースから再ビルド | `dist/index.html` and self-extract contract; `tests/standalone.test.mjs` | Implemented and covered |
| NFR-06 | テンプレートの確認ダイアログ、Undoトースト、モバイル下部バー、非同期状態管理を必要に応じて再利用 | Template confirm/toast/mobile/async-state patterns retained | Implemented and covered |
| NFR-07 | Chrome/Edgeデスクトップ、Chrome Android、Safari iPhoneを必須検証。FirefoxデスクトップとSafari macOSも確認し、未対応の差異はREADMEに記載 | Chrome/Edge implementation plus responsive emulation; iPhone Safari/Android Chrome/Firefox/Safari are v0.9 RC checks | Implemented; release-environment verification pending |
| NFR-08 | 公開アプリのREADME（英語・日本語）、`assets/favicon.svg`、`assets/screenshot.png`、`assets/screenshot-en.png`、可能ならモバイル画面を整備。faviconとヘッダー左上アイコンは同一 | README JA/EN + favicon + JA/EN/mobile screenshots present | Implemented and covered |
| NFR-09 | GitHub Actionsでリポジトリ検査、単一HTMLビルド、自己展開版検証、GitHub Pagesデプロイを確認 | Build/Pages workflows retained with app `node --test` step; actual GitHub run is a v0.9/publish gate | Implemented; release-environment verification pending |
| NFR-10 | 外部通信の静的検査だけで完了とせず、ブラウザNetworkログ・オフライン動作でも検証する | Static CSP tests + managed Chromium network checks; offline/file release-machine check pending | Implemented; direct `file://`/offline release-machine verification pending |
| AC-01 | 1000pxの基準線＝100mm、426pxの距離線 / 測定結果 `42.6mm`（未丸め内部値に基づく） | Automated `AC-01` test and browser 42.6 mm flow | Implemented and covered |
| AC-02 | 未校正で100pxの線、10×20px矩形 / `100px` と `200px²` | Uncalibrated geometry paths in `tests/measurement.test.mjs` | Implemented and covered |
| AC-03 | 3-4-5の直角三角形（等倍画像座標） / 角度90°、折れ線などは各線分の和で計算 | 90° + polyline automated tests | Implemented and covered |
| AC-04 | 直径200pxの円（基準0.1mm/px） / 直径20mm、半径10mm、円周`20πmm`、面積`100πmm²`（丸め前） | Circle automated test | Implemented and covered |
| AC-05 | 任意の多角形を完成後に端点移動 / 面積、周囲長、注記一覧が再計算され、自己交差は明示的に拒否 | Area/re-edit/self-intersection tests | Implemented and covered |
| AC-06 | カウント点5件のうち1件を削除→Undo / カウント数4→5、内部ID・座標が復元 | Count delete + Undo automated app-state test | Implemented and covered |
| AC-07 | 校正100mmを200mmへ変更 / 直線長2倍、面積4倍、角度と個数は不変 | Calibration scaling automated test | Implemented and covered |
| AC-08 | PNG保存 / プレビューと注記位置が一致し、操作ハンドル・拡大鏡は含まれない | Annotated PNG implementation and browser export checks | Implemented and covered |
| AC-09 | CSV保存 / 6種類を一括出力可能。数値/単位/名前/ID/校正情報/幾何データの整合性あり | CSV export implementation/tests + project/browser save flow | Implemented and covered |
| AC-10 | ZIP保存→アプリ再読込み / 元画像、座標、測定名・注記位置、校正状態を再現し、再編集して再出力可能 | Project ZIP roundtrip tests and browser save/reopen/edit/save flow | Implemented and covered |
| AC-11 | EXIF回転ありJPEGと透明PNG / 画面座標、再読込み、PNG出力で測定位置がずれない | EXIF/transparent PNG browser checks in `V060_TEST_REPORT.md` | Implemented and covered |
| AC-12 | 読込み中に別画像を開く / 古い処理の完了が新しい作業を上書きしない。失敗時は現行作業を保持 | Stale decode test + replacement error preservation | Implemented and covered |
| AC-13 | スマートフォンの点調整・ピンチ操作 / 拡大鏡で端点を調整でき、ピンチ時に測定点が勝手に追加されない | Pinch suppression/touch edit automated tests + mobile browser checks | Implemented and covered |
| AC-14 | 測定データの削除・全消去・画像置換 / Undo可能な操作では復元でき、高リスク操作には確認がある | Undo/confirm flows + tests | Implemented and covered |
| AC-15 | 日本語・英語、360px幅 / 計測・保存の全工程を通せる。横スクロール/固定UI重複/ダイアログ切れなし | JA/EN and 360px/390px/landscape checks in `V070_ACCESSIBILITY_REPORT.md`; real-device end-to-end is v0.9 | Implemented; release-environment verification pending |
| AC-16 | 単体HTML（`file://`）、配信HTML、ネットワーク遮断 / 基本計測・PNG/CSV/ZIP出力・ZIP読込みが動作し、実行時外部通信が発生しない | Standalone/self-extract tests + zero-network browser checks; direct `file://` release-machine verification remains v0.9 | Implemented; direct `file://`/offline release-machine verification pending |

## v0.8.0 gate conclusion

- **v1 functional scope:** no unimplemented IN/CAL/MEA/EDT/UI requirement remains.
- **Distribution/privacy implementation:** single-HTML, self-extract, embedded icon, empty runtime dependency list, and `connect-src 'none'` remain in place.
- **Release-candidate checks still open by design:** canonical Windows PowerShell build/repository check, GitHub Actions/Pages execution, direct `file://` open, real-device Android Chrome/iPhone Safari, plus desktop Firefox/Safari matrix. These are publication-environment checks and are listed in `VERIFY_OFFLINE.md`.
