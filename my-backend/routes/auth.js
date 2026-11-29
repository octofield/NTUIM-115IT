const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../db');
const router = express.Router();

// POST /auth/register
router.post('/register', async (req, res, next) => {
  const { email, password, name } = req.body;

  // 驗證輸入
  if (!email || !password || !name) {
    return res.status(400).json({ error: 'email、password、name 皆為必填' });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: '密碼至少需要 8 個字元' });
  }

  try {
    const hash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (email, password_hash, name)
       VALUES ($1, $2, $3)
       RETURNING id, email, name, role`, // 不要把 password_hash 回傳出去
      [email.toLowerCase(), hash, name]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    // 23505 是 PostgreSQL 違反 UNIQUE 限制的錯誤代碼
    if (err.code === '23505') {
	  // 409 Conflict 代表請求與目前資源的狀態衝突，很適合用在「 email 已被使用」的情況
      return res.status(409).json({ error: '這個 email 已經註冊過了' });
    }
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: '請輸入 email 與密碼' });
  }

  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()]);
    const user = result.rows[0];

    // 找不到使用者或密碼錯誤，都回傳一樣的訊息
    const ok = user && (await bcrypt.compare(password, user.password_hash));
    if (!ok) {
      return res.status(401).json({ error: 'email 或密碼錯誤' });
    }

    // 簽發 JWT，Payload 只放必要的資訊
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );

    res.json({
      token,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
