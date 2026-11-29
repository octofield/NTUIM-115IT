// routes/todos.js
const express = require('express');
const pool = require('../db');
const { requireAuth } = require('../middleware/auth'); // 新增：匯入驗證中介軟體
const router = express.Router();

// 新增：這個 Router 的所有路由都要先經過 requireAuth
// 通過驗證後，req.user 會是 { id, role, iat, exp }
router.use(requireAuth);


// 取得全部：只取得自己的待辦事項
router.get('/', async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT * FROM todos WHERE user_id = $1 ORDER BY id',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    next(err); // 交給錯誤處理中介軟體
  }
});


// 取得單一筆：同時檢查 id 與 user_id
router.get('/:id', async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT * FROM todos WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: '找不到這筆待辦事項' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});


// 新增：user_id 從 token 取得，而不是從 body
router.post('/', async (req, res, next) => {
  const { title } = req.body;
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'title 為必填' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO todos (title, user_id) VALUES ($1, $2) RETURNING *',
      [title.trim(), req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});


// 部分更新：COALESCE 會在參數是 NULL 時保留原本的值
// WHERE 多了 user_id 條件，只能改自己的資料
router.patch('/:id', async (req, res, next) => {
  const { title, done } = req.body;
  try {
    const result = await pool.query(
      `UPDATE todos
       SET title = COALESCE($1, title), done = COALESCE($2, done)
       WHERE id = $3 AND user_id = $4
       RETURNING *`,
      [title ?? null, done ?? null, req.params.id, req.user.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: '找不到這筆待辦事項' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});


// 刪除：同時檢查 id 與 user_id，別人的資料會被當成不存在
router.delete('/:id', async (req, res, next) => {
  try {
    const result = await pool.query(
      'DELETE FROM todos WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: '找不到這筆待辦事項' });
    }
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});


module.exports = router;
