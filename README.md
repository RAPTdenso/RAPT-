# RAPT-HP
RAPTホームページ作成用

## SSG（静的サイト生成）

既存のHTMLをページのソースとして使うため、URLと相対パスを維持したまま
AstroがすべてのHTMLを生成します。画像などのファイル・フォルダも`dist/`へ
コピーされます。

```sh
npm ci
npm run build
```

Node.js 22.23.4以降が必要です。

GitHub Pagesは、設定を変更するまで現在のブランチ直下のサイトを公開し続けます。
生成したサイトを公開する場合は、**Settings > Pages > Build and deployment >
Source**で**GitHub Actions**を選択し、Actionsタブから
**Deploy static site to GitHub Pages**ワークフローを実行してください。
公開サイトが自動で切り替わらないよう、デプロイは手動実行にしています。
