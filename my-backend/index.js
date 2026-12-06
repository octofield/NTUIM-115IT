require('dotenv').config();
const express = require('express');
const pool = require('./db');
const membersRouter = require('./routes/members');
const authRouter = require('./routes/auth');
const todosRouter = require('./routes/todos');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const allowedOrigins = (process.env.CORS_ORIGIN || '').split(',').map((o) => o.trim());

app.use(
  cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'], // 要允許 Authorization，前端才能帶 token
  })
);

app.use(express.json());

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1'); // 最簡單的查詢，只是確認資料庫連得上
    res.json({ status: 'ok', uptime: process.uptime() });
  } catch (err) {
    // 回傳 503，監控工具就知道服務有問題
    res.status(503).json({ status: 'error', message: '資料庫連線失敗' });
  }
});

// 所有 /api/members 開頭的請求都交給 membersRouter 處理
app.use('/api/members', membersRouter);
app.use('/auth', authRouter);   // 註冊、登入不需要驗證
app.use('/todos', todosRouter)

// 測試用：回傳資料庫目前的時間
app.get('/db-test', async (req, res) => {
  const result = await pool.query('SELECT NOW()');
  res.json(result.rows[0]);
});

// 放在所有路由的最後面
app.use((req, res) => {
  res.status(404).json({ error: `找不到 ${req.method} ${req.originalUrl}` });
});

// 錯誤處理
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: '伺服器錯誤' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
