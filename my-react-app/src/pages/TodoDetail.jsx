import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { API_URL } from '../api';

function TodoDetail() {
  // 網址是 /todos/3 時，id 會是字串 '3'
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // id 改變時要重新抓資料，所以放進依賴陣列
  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    const fetchTodo = async () => {
      try {
        // 假 API 是 https://jsonplaceholder.typicode.com/todos/3
        // 自己的後端是 /api/todos/3(後端 W12 寫的 GET /todos/:id)
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error(`找不到這筆待辦事項(${res.status})`);
        const data = await res.json();
        if (!ignore) setTodo(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    fetchTodo();

    return () => {
      ignore = true;
    };
  }, [id]);

  const handleDelete = async () => {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) return alert('刪除失敗');
    // 刪除成功後跳回待辦清單
    navigate('/todos');
  };

  if (loading) return <p>載入中...</p>;
  if (error) return <p>發生錯誤：{error}</p>;

  return (
    <article>
      <h1>{todo.title}</h1>
      <p>編號：{todo.id}</p>
      <p>狀態：{todo.completed ? '已完成' : '未完成'}</p>
      <button onClick={handleDelete}>刪除</button>
      {/* navigate(-1) 等於瀏覽器的上一頁 */}
      <button onClick={() => navigate(-1)}>返回</button>
    </article>
  );
}

export default TodoDetail;
