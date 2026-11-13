# Portfolio

ウェブ制作（デザイン・実装）のポートフォリオサイト。ビルド不要の静的サイトです。

```
index.html   トップページ
style.css    スタイル（ライト／ダーク対応）
main.js      プレビューの縮小表示・スクロール演出
works/       制作実績（実際に動くページ）
```

## 公開（Cloudflare Pages）

- Framework preset: None
- Build command: なし（空欄）
- Build output directory: `/`

GitHub の `main` に push すると自動で再公開されます。

## 実績を追加するとき

1. `works/<名前>/index.html` にページを置く
2. `index.html` の `<ul class="works">` に `<li class="work">` を1つ複製して書き換える
