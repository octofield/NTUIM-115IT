require('dotenv').config();
const express = require('express');
const pool = require('./db');
const membersRouter = require('./routes/members');
const todosRouter = require('./routes/todos');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// 所有 /api/members 開頭的請求都交給 membersRouter 處理
app.use('/api/members', membersRouter);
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

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
