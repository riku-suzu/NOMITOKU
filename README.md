# ノミトク

今いる場所の近くで、お得に飲めるお店を探せる Web アプリです。

**公開中のサイト → https://nomitoku.vercel.app** （スマートフォンでの表示を想定しています）

<p>
  <img src="docs/screenshots/top.png" width="260" alt="トップ画面">
  <img src="docs/screenshots/list.png" width="260" alt="近くのお店の一覧">
</p>

## できること

- **近くのお店を探す** — 現在地から近い順に、お店の名前・距離・お得情報を一覧で表示
- **お店の詳細** — お得情報・営業時間・地図を1画面で確認
- **会員登録・ログイン** — ログインするとお気に入りのお店を保存できる

公開中のサイトでは、お店の情報を Google Places API から取得しています。お得情報（「生ビール半額」など）は、実際のお店の情報ではなくデモ用の仮データです。

## 使った技術

| 部分 | 技術 |
| --- | --- |
| 画面 | React 19、Vite、React Router、Framer Motion |
| API | Python（FastAPI、SQLAlchemy） |
| データベース | PostgreSQL（公開用）、MySQL（開発用） |
| ログイン | JWT（パスワードは bcrypt でハッシュ化） |
| 外部データ | Google Places API、ホットペッパーのグルメサーチAPI（周辺のお店の検索） |
| 公開 | 画面は Vercel、API は Render |
| 開発環境 | Docker Compose（画面・API・MySQL をまとめて起動） |

## 構成

- `frontend-react/` — 画面（`src/pages/` に各ページ）
- `api/` — API（`routers/` に URL ごとの処理、`cruds/` にデータベース操作、`extra_modules/auth/` にログイン、`hotpepper.py`・`google_places.py` に外部 API とのやり取り）
- `docker-compose.yaml` — 画面・API・MySQL をまとめて動かす開発環境（`docker compose up` で起動）
- `init.sql` — MySQL のテーブル定義

API には次の環境変数を設定します。手元で動かすときは、`.env` に書きます。

```
DATABASE_URL=...           # データベースの接続先
GOOGLE_PLACES_API_KEY=...  # お店の検索に使う
HOTPEPPER_API_KEY=...      # 任意。設定すると、お店の検索にホットペッパーを優先して使う
SECRET_KEY=...             # ログイントークンの署名鍵（長いランダムな文字列）
```

画面側は `VITE_API_HOST` に API の URL を設定します（未設定なら `http://localhost:8000`）。

## ホットペッパー連携

お店の検索には、ホットペッパーグルメの[グルメサーチAPI](https://webservice.recruit.co.jp/doc/hotpepper/reference.html)も使えます。環境変数 `HOTPEPPER_API_KEY` を設定するとホットペッパーで検索し、失敗したときは Google Places API で検索し直します。公開中のサイトでは、いまは Google Places API を使っています。

ホットペッパーから取得する情報は、次の2つです。

- **お店の情報** — 近くの居酒屋の店名・写真・最寄り駅・予算・飲み放題や個室の有無を一覧に表示し、詳細ではさらに住所・アクセス・営業時間も表示
- **クーポンの内容** — 一覧と詳細に表示。グルメサーチAPIでは取得できないため、ホットペッパーグルメのお店のページから読み取る。個人で試すための機能で、`ENABLE_COUPON_SCRAPING=1` を設定したときだけ動く。公開中のサイトでは使っていない
