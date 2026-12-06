# API 文件

## 共通說明

- Base URL：http://localhost:3000(正式環境：https://api.example.com)
- 請求與回應的格式都是 JSON，請求需要帶 Content-Type: application/json
- 需要登入的路由，請在 Header 帶上 Authorization: Bearer <token>
- 失敗時一律回傳 { "error": "錯誤訊息" }

## 狀態碼

| 狀態碼 | 說明 |
| --- | --- |
| 200 | 成功 |
| 201 | 新增成功 |
| 204 | 刪除成功，沒有回應內容 |
| 400 | 請求的資料格式錯誤，例如缺少必填欄位 |
| 401 | 沒有登入，或 token 無效、已過期 |
| 403 | 已登入，但權限不足 |
| 404 | 找不到資料，或是這筆資料不屬於你 |
| 409 | 資料衝突，例如 email 已經被註冊 |
| 500 | 伺服器錯誤 |

## 路由一覽
| 方法 | 路徑 | 說明 | 需要登入 |
| --- | --- | --- | --- |
| POST | /auth/register | 註冊 | 否 |
| POST | /auth/login | 登入，取得 token | 否 |
| GET | /todos | 取得自己的所有待辦事項 | 是 |
| GET | /todos/:id | 取得單一筆待辦事項 | 是 |
| POST | /todos | 新增待辦事項 | 是 |
| PATCH | /todos/:id | 修改待辦事項的 title 或 done | 是 |
| DELETE | /todos/:id | 刪除待辦事項 | 是 |
| GET | /health | 健康檢查 | 否 |

## 登入

`POST /auth/login`

不需要登入。

**Request Body**

| 欄位 | 型別 | 必填 | 說明 |
| --- | --- | --- | --- |
| email | string | 是 | 註冊時的 email |
| password | string | 是 | 密碼 |

**範例**

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"frog@example.com","password":"12345678"}'
```

**成功回應** `200 OK`

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 1, "email": "frog@example.com", "name": "奶蛙", "role": "user" }
}
```

**錯誤**

- 400：沒有填 email 或密碼
- 401：email 或密碼錯誤

## 新增待辦事項

`POST /todos`

需要登入。

**Request Body**

| 欄位 | 型別 | 必填 | 說明 |
| --- | --- | --- | --- |
| title | string | 是 | 待辦事項的內容，不能是空字串 |

**成功回應** `201 Created`

```json
{
  "id": 5,
  "title": "寫 API 文件",
  "done": false,
  "user_id": 1,
  "created_at": "2026-12-14T08:30:00.000Z"
}
```

**錯誤**

- 400：沒有填 title
- 401：沒有登入
