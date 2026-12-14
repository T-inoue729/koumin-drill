# 公民ドリル（共通テスト 公共・倫理・政治経済）

スマホ向けの学習アプリ（PWA）です。GitHub Pages などの静的ホスティングにそのまま置けます。

## 構成
- `index.html` … 科目の選択画面
- `kokyo/` 公共、`rinri/` 倫理、`seikei/` 政治・経済（各: index.html / theme.css / data.js / main.js）
- `mix/` … 総合ドリル（3科目をまぜて出題。学習記録は各科目と共通）
- `mock/` … 共通テスト形式の模擬テスト（1問1分、公共＋倫理／公共＋政経などを選べる）
- `shared/loadall.js` … 3科目をまとめて読み込む
- `shared/core.js, core.css` … 共通の出題エンジン（日本史ドリルと同じ）
- `shared/gen-koumin.js` … data.js から12種類の問題を自動生成
- `sw.js, manifest.webmanifest, icon-*.png` … PWA用
- 学習記録は端末のブラウザに保存されます（保存名の接頭辞 `koumin`）

## 問題の種類（12）
用語・説明から用語・理由しくみ・事例あてはめ・分類・見分け・正誤判断・手順順序・図表・条文資料・人物思想・計算

## 問題を足すには（各科目の data.js）
`AREA`(分野) / `TERMS` / `DIFF` / `CA`+`CAX` / `CASE` / `CLS` / `STMT` / `FLOW` / `SRC` / `PEOPLE` / `TBL` / `CALC` の配列に行を追加します。形式は `kokyo/data.js` を見本にしてください。
追加後は、次で検査できます。
`node validate-koumin.js . kokyo`
（検査スクリプトは別途 `validate-koumin.js` として同梱）

## 注意
法令・制度・数値・人物の記述は、公開前に教員が最新の内容で確認してください。「誤りを報告」ボタンで、生徒からの指摘を集められます。
