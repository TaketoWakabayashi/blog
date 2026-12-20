# Taketo's Blog
TaketoWakabayashi がブログを投稿・管理するために利用しているリポジトリ

構成は Cloudflare Workers（静的アセット配信）+ [Astro](https://astro.build/) + [Fuwari](https://github.com/saicaca/fuwari)

## 記事を書く

`src/content/posts/<slug>.md` を作成すると `/posts/<slug>/` で公開されます。

```bash
pnpm new-post <slug>   # 雛形を作成
pnpm dev               # http://localhost:4321 でプレビュー
pnpm build             # dist/ に出力（pagefind の検索インデックスも生成）
```

front matter の例:

```yaml
---
title: "記事タイトル"
published: 2026-12-20
description: "記事の概要"
image: "/assets/images/xxxx.png"   # 任意。カバー画像
tags: ["Google Workspace", "Generative AI"]
category: "IT"                      # IT / MISC
draft: false
---
```

画像は `public/assets/images/` に置き、本文からは `/assets/images/xxx.png` で参照します。

## 旧 URL（Jekyll 時代）

旧 URL（`/it/2020/11/07/xxx.html` 形式）は `public/_redirects` で新 URL に 301 リダイレクトしています。

## Notes
ブログの内容に興味ある方は、直接見ていただいた方が早いだろう

- [迷走 IT Pro ですわな〜](https://blog.t-wakabayashi.com/)

# Author
- TaketoWakabayashi

テーマ部分は [Fuwari](https://github.com/saicaca/fuwari)（MIT License, `LICENSE-fuwari`）をベースにしています。
