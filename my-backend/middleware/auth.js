const jwt = require('jsonwebtoken');

// 驗證是否登入
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const [type, token] = header.split(' ');

  if (type !== 'Bearer' || !token) {
    return res.status(401).json({ error: '請先登入' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // { id, role, iat, exp }
    next();
  } catch (err) {
    const message = err.name === 'TokenExpiredError' ? '登入已過期，請重新登入' : '無效的 token';
    return res.status(401).json({ error: message });
  }
}

// 驗證角色，用法：requireRole('admin')
function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: '權限不足' });
    }
    next();
  };
}

module.exports = { requireAuth, requireRole };
