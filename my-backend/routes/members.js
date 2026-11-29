const express = require('express');
const router = express.Router();

const members = [
  { id: 1, name: '奶蛙', role: '部長', grade: 3 },
  { id: 2, name: '小明', role: '部員', grade: 1 },
];

// 這裡的 '/' 實際上是 /api/members
router.get('/', (req, res) => {
  res.json(members);
});

// 這裡的 '/:id' 實際上是 /api/members/:id
router.get('/:id', (req, res) => {
  const member = members.find((m) => m.id === Number(req.params.id));
  if (!member) return res.status(404).json({ error: '找不到這位成員' });
  res.json(member);
});

module.exports = router;
