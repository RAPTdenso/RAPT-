# RAPT-HP
RAPTホームページ作成用

## SSG（静的サイト生成）

既存のHTMLをページのソースとして使うため、URLと相対パスを維持したまま
AstroがすべてのHTMLを生成します。画像などのファイル・フォルダも`dist/`へ
コピーされます。

### ブログ記事の追加

1. `src/content/blog/template.md`をコピーし、同じフォルダに記事のURL用ID（例：`2026-spring.md`）で保存します。
2. Markdown先頭の`title`、`date`、`description`、`team`を記入し、`draft: false`にします。`image`は省略できます。指定する場合は`picture/電装_0.jpg`のように、リポジトリ直下からのパスを書きます。
3. `---`より後にMarkdownで本文を書きます。記事一覧は公開日の新しい順に自動更新され、記事ページも`pages/blog_pages/<ファイル名>.html`として生成されます。
4. `npm run build`で`dist/`を生成します。

下書きにする場合は`draft: true`にします。下書きは一覧にも記事ページにも出力されません。

```sh
npm ci
npm run build
```

Node.js 22.23.4以降が必要です。

GitHub Pagesは、設定を変更するまで現在のブランチ直下のサイトを公開し続けます。
Markdown記事を含む生成サイトを公開する場合は、**Settings > Pages > Build and deployment >
Source**で**GitHub Actions**を選択し、Actionsタブから
**Deploy static site to GitHub Pages**ワークフローを実行してください。
公開サイトが自動で切り替わらないよう、デプロイは手動実行にしています。
