# 沼津ガイド（PyCon JP 2027 参加者向け・非公式）

静岡県沼津市の観光案内サイトです。グルメ、観光、歴史、行き方を、市や観光協会、各施設などの公式サイトを根拠にまとめています。日本語（`/`）と英語（`/en/`）があります。

Azure Static Web Apps で配信する静的サイトです。ルートにあるファイルがそのまま配信物になります（アプリの場所は `/`、ビルドコマンドは不要）。デプロイ用のスクリプトやワークフローはこのリポジトリに含めていません。

## 構成

| 場所 | 内容 |
| --- | --- |
| `index.html`, `eat/`, `port/`, `see/`, `history/`, `pilgrimage/`, `plan/`, `access/`, `about/` | 日本語の9シート（生成物） |
| `en/` | 英語版（生成物） |
| `404.html`, `robots.txt`, `staticwebapp.config.json` | Static Web Apps の設定と補助ファイル |
| `assets/` | CSS、JS、favicon。外部フォントや外部通信はなし |
| `tools/` | 生成スクリプトと内容データ（配信しない。`/tools/*` は 404） |

## 内容を直すとき

HTML は `tools/` から生成しているので、生成物を直接編集せず、内容データを直してから再生成します。Node.js 18 以上が必要で、依存パッケージはありません。

```powershell
node tools\build.mjs
```

| 直したいもの | 編集するファイル |
| --- | --- |
| 食べ物（駅周辺） | `tools/content/eat.mjs` |
| 港と名物 | `tools/content/port.mjs` |
| 観る | `tools/content/see.mjs` |
| 歴史 | `tools/content/history.mjs` |
| 聖地巡り | `tools/content/pilgrimage.mjs` |
| プラン | `tools/content/plan.mjs` |
| 行き方 | `tools/content/access.mjs` |
| ホームと出典の説明 | `tools/content/home.mjs`, `about.mjs` |
| 出典のURLの組み立て・取得日 | `tools/content/src.mjs`（`RETRIEVED`） |
| 見た目 | `assets/css/site.css`（設計の考え方は `DESIGN.md`） |
| 図（地図、断面図など） | `tools/figures.mjs` |
| 写真の追加時のルール | `.github/skills/preserve-photo-aspect-ratio/SKILL.md` |

日本語と英語は、各項目の `L('日本語', 'English')` に並べて書きます。出典は `src: [S(...), NK(...), CITY(...)]` のように `tools/content/src.mjs` のヘルパーで項目に付けると、各項目の下と「出典」シートの一覧に自動で出ます。

営業時間、料金、定休日は変わります。取得日は `RETRIEVED`（現在 2026-12-13）で、2027年9月に近づいたら各項目の公式の出典で確かめ直してください。

## 情報の扱い

- 事実には出典のリンクを付け、確認できなかったものは「要確認」と書いています。
- 食べログからは、点数、口コミ件数、予算帯、営業時間、定休日、席数などの事実だけを短く使い、各店のページへリンクしています。口コミは本文を引用せず、傾向だけを要約しています。食べログの利用規約は転載や自動収集を制限しているため、公開前に利用規約を確かめてください。
- 掲載している現地写真はユーザー提供です。`assets/img/` に保存し、元の縦横比のまま掲載します。図はすべてこのサイト用に描いた模式図です。
- 計測や外部への通信はありません（`default-src 'self'` の CSP）。
