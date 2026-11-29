import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';
// API 網址改成從 api.js 匯入，TodoDetail 也會用到
import { API_URL, IS_FAKE_API } from '../api';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 篩選條件與關鍵字都存在網址上：/todos?filter=active&keyword=deserunt
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get('filter') || 'all';
  const keyword = searchParams.get('keyword') || '';

  // 修改其中一個參數，保留其他參數
  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'all') next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  // 只在第一次出現時抓資料(跟 W12 一樣)
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch(`${API_URL}?_limit=10`); // 只取前 10 筆
        if (!res.ok) throw new Error(`請求失敗：${res.status}`);
        setTodos(await res.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  // 新增(跟 W12 一樣)
  const handleAdd = async (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input, completed: false }),
    });
    if (!res.ok) return alert('新增失敗');
    const newTodo = await res.json();
    // JSONPlaceholder 每次新增都回傳 id: 201，為了避免 key 重複，改用時間當 id
    const todo = IS_FAKE_API ? { ...newTodo, id: Date.now() } : newTodo;
    setTodos((prev) => [...prev, todo]);
    setInput('');
  };

  // 篩選結果可以從 state 與網址算出來，不用另外存
  const filtered = todos
    .filter((t) => (filter === 'active' ? !t.completed : filter === 'done' ? t.completed : true))
    .filter((t) => t.title.includes(keyword));

  if (loading) return <p>載入中...</p>;
  if (error) return <p>發生錯誤：{error}</p>;

  return (
    <div className="todo">
      <h2>待辦清單</h2>
      <form onSubmit={handleAdd}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="要做什麼？" />
        <button type="submit">新增</button>
      </form>

      {/* 篩選按鈕與搜尋框 */}
      <div>
        <button onClick={() => updateParam('filter', 'all')}>全部</button>
        <button onClick={() => updateParam('filter', 'active')}>未完成</button>
        <button onClick={() => updateParam('filter', 'done')}>已完成</button>
        <input
          value={keyword}
          onChange={(e) => updateParam('keyword', e.target.value)}
          placeholder="搜尋待辦事項"
        />
      </div>

      <p>共 {filtered.length} 項</p>
      {filtered.length === 0 ? (
        <p>沒有符合的待辦事項</p>
      ) : (
        <ul>
          {filtered.map((t) => (
            <li key={t.id}>
              {/* 點標題進入內頁，勾選與刪除移到內頁處理 */}
              <Link
                to={`/todos/${t.id}`}
                style={{ textDecoration: t.completed ? 'line-through' : 'none' }}
              >
                {t.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;
