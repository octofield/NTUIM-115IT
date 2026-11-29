// routes/todos.js
const express = require('express');
const pool = require('../db');
const router = express.Router();

// 取得全部
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM todos ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: '伺服器錯誤' });
  }
});

// 取得單一筆
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM todos WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: '找不到這筆待辦事項' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: '伺服器錯誤' });
  }
});

// 新增
router.post('/', async (req, res) => {
  const { title } = req.body;
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'title 為必填' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO todos (title) VALUES ($1) RETURNING *',
      [title.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: '伺服器錯誤' });
  }
});

// 部分更新：COALESCE 會在參數是 NULL 時保留原本的值
router.patch('/:id', async (req, res) => {
  const { title, done } = req.body;
  try {
    const result = await pool.query(
      `UPDATE todos
       SET title = COALESCE($1, title), done = COALESCE($2, done)
       WHERE id = $3
       RETURNING *`,
      [title ?? null, done ?? null, req.params.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: '找不到這筆待辦事項' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: '伺服器錯誤' });
  }
});

// 刪除
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM todos WHERE id = $1', [req.params.id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: '找不到這筆待辦事項' });
    }
    res.sendStatus(204);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: '伺服器錯誤' });
  }
});

module.exports = router;
