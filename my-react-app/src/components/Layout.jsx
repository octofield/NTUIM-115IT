import { useState, useEffect } from 'react';
import { Outlet } from 'react-router';
import Header from './Header';
import Footer from './Footer';
import { API_URL, IS_FAKE_API } from '../api';

function Layout() {
  // todos 從 TodoList 搬到這裡：Layout 換頁時不會卸載，資料就不會消失
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 整個網站只在一開始抓一次
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch(`${API_URL}?_limit=10`);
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

  // 新增：失敗時丟出錯誤，讓呼叫的頁面決定要怎麼提示使用者
  const addTodo = async (title) => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, completed: false }),
    });
    if (!res.ok) throw new Error('新增失敗');
    const newTodo = await res.json();
    // JSONPlaceholder 每次新增都回傳 id: 201，為了避免 key 重複，改用時間當 id
    const todo = IS_FAKE_API ? { ...newTodo, id: Date.now() } : newTodo;
    setTodos((prev) => [...prev, todo]);
  };

  // 切換完成狀態
  const toggleTodo = async (todo) => {
    // 假 API 不會真的存，所以只有自己的後端才送出請求
    if (!IS_FAKE_API) {
      const res = await fetch(`${API_URL}/${todo.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed }),
      });
      if (!res.ok) throw new Error('更新失敗');
    }
    setTodos((prev) =>
      prev.map((t) => (t.id === todo.id ? { ...t, completed: !t.completed } : t))
    );
  };

  // 刪除
  const deleteTodo = async (id) => {
    if (!IS_FAKE_API) {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('刪除失敗');
    }
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  // 還沒完成的數量，傳給 Header 顯示
  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <>
      {/* Header 不是透過 Outlet 顯示的，用一般的 props 傳 */}
      <Header remaining={remaining} />
      <main>
        {/* context 裡的東西，子路由都可以用 useOutletContext() 拿到 */}
        <Outlet context={{ todos, loading, error, addTodo, toggleTodo, deleteTodo }} />
      </main>
      <Footer />
    </>
  );
}

export default Layout;
