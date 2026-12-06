# Todo API

待辦事項 API，提供註冊、登入，以及待辦事項的新增、查詢、修改、刪除。

## 使用技術

- Node.js 22、Express 5
- PostgreSQL 16
- JWT 登入驗證、bcrypt 密碼雜湊

## 安裝與啟動

1. 安裝套件

   ```bash
   npm install
   ```

2. 建立資料庫與使用者(用 postgres 帳號執行)

   ```sql
   CREATE USER todo_user WITH PASSWORD 'your_password';
   CREATE DATABASE todo_db OWNER todo_user;
   ```

3. 建立資料表

   ```bash
   npm run db:init
   ```

4. 設定環境變數：複製 .env.example 成 .env，並填入自己的設定

5. 啟動伺服器

   ```bash
   npm run dev
   ```

   打開 http://localhost:3000/health，看到 {"status":"ok"} 就代表成功了。

## 環境變數

| 名稱 | 說明 | 範例 |
| --- | --- | --- |
| PORT | 伺服器的連接埠 | 3000 |
| DATABASE_URL | PostgreSQL 連線字串 | postgresql://todo_user:pw@localhost:5432/todo_db |
| JWT_SECRET | 簽發 JWT 的密鑰 | 一串很長的隨機字串 |
| JWT_EXPIRES_IN | token 有效期限 | 1h |
| CORS_ORIGIN | 允許的前端網址 | http://localhost:5173 |

## API 文件

請參考 [API.md](./API.md)。

## 專案結構

(貼上前面整理好的資料夾結構)
