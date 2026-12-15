# Yuq — Works & Experiments

医学・テクノロジー・クリエイティブを横断するYuqの個人ポートフォリオ。HTML、CSS、JavaScriptだけで動作し、ビルドは不要です。

## ファイル構成

```text
index.html          ページ構造、フィルター、画像未設定時のSVG、詳細ダイアログ
css/style.css       配色、レイアウト、レスポンシブ表示、動きの設定
js/projects.js      作品データ（配列順に掲載）
js/main.js          作品一覧、絞り込み、詳細表示
js/hero.js          ポインターに応じた造形物の影の調整
assets/images/      作品とAboutのJPEG、ヒーローのhero-sculpture.webp
AGENTS.md           開発方針と確認項目
```

## ローカルで確認する

Python 3 が使える環境で、リポジトリ直下から実行します。

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

[ローカルプレビュー](http://127.0.0.1:8080/) を開きます。JavaScriptのESモジュールを使うため、HTMLの直接起動は避けてください。終了はターミナルで Ctrl+C を押します。

## 作品を追加する

1. 画像を `assets/images/` に保存します。
2. `js/projects.js` の末尾の作品を複製し、前の項目との間にカンマを入れます。
3. `id` は表示順の連番（例 `"07"`）、`title` は作品名、`category` は表示用の分類、`description` は詳細文です。見出しの番号範囲は先頭と末尾のIDから決まります。
4. `image` には `index.html` からの相対パス（例 `"assets/images/example.jpg"`）を指定します。`null` では既存のXR用イラストが表示されます。
5. `filter` は `web`、`engineering`、`creative`、`xr` のいずれかです。分類を増やす場合は `index.html` に同じ値の `data-filter` ボタンを追加します。
6. PC幅とスマートフォン幅で一覧、絞り込み、詳細表示を確認します。

## GitHub Pagesへ公開する

この手順は main ブランチのルートを公開元にする場合のものです。

1. [リポジトリ](https://github.com/Yuq82/yuq82.github.io) の Settings → Pages で公開元を確認します。初回設定では Deploy from a branch、main、/(root) を選択して保存します。
2. ローカルで確認後、`git status` と `git diff` で変更を確認します。公開するファイルだけをステージし、`git diff --cached` で確認してコミットします。
3. 公開する変更が main にあることを確認し、`git push origin main` を実行します。
4. Actions でデプロイの完了を確認し、[公開サイト](https://yuq82.github.io/) で画像や作品詳細を確認します。
