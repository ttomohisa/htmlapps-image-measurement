# Browser Kitty publication content — Image Measurement

This file is copy prepared for adding the app to the Browser Kitty site. It does not modify the Browser Kitty site itself.

## Tool listing — Japanese

**名前:** 画像寸法計測 / Image Measurement

**短い説明:** 画像内の既知の長さから縮尺を設定し、距離・折れ線長・角度・円・面積・個数を測定します。注記付きPNG・CSV・再編集用プロジェクトZIPを保存できます。画像と測定データはブラウザ内で処理します。

**プライバシー表記:** 完全ローカル処理

## Tool listing — English

**Name:** Image Measurement

**Short description:** Calibrate an image from a known length, then measure distance, path length, angle, circle size, polygon area, and item count. Export an annotated PNG, CSV, or a project ZIP that can be reopened for editing. Images and measurement data are processed in the browser.

**Privacy label:** Fully local processing

## HOW TO draft — Japanese

### 写真や画像から長さを測る方法

写真の中に長さが分かっている定規やスケールバーが写っていれば、その基準を使って画像上の距離を実寸へ換算できます。Image Measurementでは、まず基準となる2点を指定し、その実際の長さを入力します。たとえば画像上で1000px離れた2点を100mmとして校正すると、1pxは0.1mmとして扱われます。

校正後は「距離」を選び、測りたい場所の両端を指定します。426pxの線なら、この例では42.6mmです。同じ縮尺を使って折れ線長、円の直径、面積も計算できます。角度と個数は縮尺がなくても測定できます。

写真から寸法を求める場合は、定規などの基準物と測定対象をできるだけ同じ平面に置き、正面から撮影してください。基準物と対象物の奥行きが異なる写真、斜めから撮影した写真、レンズ歪みが大きい写真では、単一の基準線だけでは正確に補正できません。表示される小数点以下の桁数も、測定精度そのものを保証するものではありません。

測定後は、寸法線を含むPNG、測定一覧のCSV、後から編集を続けられるプロジェクトZIPを保存できます。読み込んだ画像や測定データは外部サーバーへ送信せず、ブラウザ内で処理します。

## HOW TO draft — English

### How to measure a length from a photo or image

If an image contains a ruler, scale bar, or another reference with a known length, that reference can be used to convert image pixels into real-world units. In Image Measurement, select the two endpoints of the reference and enter its known length. For example, if a 1000 px reference is calibrated as 100 mm, the resulting scale is 0.1 mm per pixel.

After calibration, choose Distance and mark the two endpoints you want to measure. A 426 px line is 42.6 mm with the example scale. The same calibration can be used for path length, circle diameter, and polygon area. Angle and count measurements do not require calibration.

For photo-based measurements, keep the reference and the subject on the same plane and photograph them as square-on as practical. A single reference line cannot correct perspective, depth differences, or lens distortion. The number of displayed decimal places also does not certify measurement accuracy.

Results can be saved as an annotated PNG, CSV, or a project ZIP that can be reopened for further editing. Imported images and measurement data are processed locally in the browser and are not uploaded by the app.
