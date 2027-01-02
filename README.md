# 祈りと、微笑みと。 ─ 皇室フォトギャラリー

沿道から見つめた皇室の皆様の姿を集めた、シンプルなフォトギャラリーサイトです。

## ファイル構成

| ファイル | 内容 |
| --- | --- |
| `index.html` | ページ本体（TOP画像・はじめの言葉・結びの言葉） |
| `style.css` | デザイン |
| `script.js` | 各章のタイトルと紹介文、写真の拡大表示 |
| `data.js` | 写真の一覧（自動生成） |
| `images/` | Web用に縮小した写真（自動生成） |
| `tools/make_images.py` | 元の写真から `images/` と `data.js` を作るスクリプト |

元の大きな写真フォルダー（`TOP画像`、`2026年`、`2027年` など）は `.gitignore` で GitHub に載せないようにしています。

## 年ごとのページ

- サイトを開くと、いちばん新しい年（2027年）が表示されます。
- 2026年は `?year=2026` を付けた別ページです。画面右上のリンクから移動できます。
- 新しい年を足すときは、`script.js` の `YEARS` の先頭に追加します。

## 写真を追加・入れ替えるとき

1. 年のフォルダー（例：`2027年`）の中に、番号付きのフォルダーを作って写真を入れる
2. 新しいフォルダーは、`tools/make_images.py` の `sections` と、`script.js` の `CHAPTERS_2027`（タイトルと紹介文）に追加する
3. 次のコマンドを実行（Python と Pillow が必要）

   ```bash
   python tools/make_images.py
   ```

写真のない章は自動的に非表示になります。ファイル名に「不要」が入った写真は載りません。
TOP画像は、2027年は `2027年/TOP画像`、2026年は `TOP画像` フォルダーの写真です。順番や見せる位置は `script.js` の `HERO_2027` / `HERO_2026` で決めています。

## GitHub Pages で公開する

1. GitHub で新しいリポジトリを作る（例：`imperial-gallery`）
2. このフォルダーで次を実行

   ```bash
   git remote add origin https://github.com/<ユーザー名>/imperial-gallery.git
   git push -u origin main
   ```

3. GitHub のリポジトリ画面 → **Settings** → **Pages** → Branch を `main` / `/(root)` にして **Save**
4. 数分後、`https://<ユーザー名>.github.io/imperial-gallery/` で公開されます
