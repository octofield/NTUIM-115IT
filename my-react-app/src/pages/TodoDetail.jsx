import { useParams, Link, useNavigate, useOutletContext } from 'react-router';

function TodoDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { todos, loading, toggleTodo, deleteTodo } = useOutletContext();

  // useParams 拿到的是字串，todo.id 是數字，所以轉成字串再比較
  const todo = todos.find((t) => String(t.id) === id);

  if (loading) return <p>載入中...</p>;
  if (!todo) return <p>找不到這筆待辦事項，<Link to="/todos">回到待辦清單</Link></p>;

  const handleToggle = async () => {
    try {
      await toggleTodo(todo);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`確定要刪除「${todo.title}」嗎？`)) return;
    try {
      await deleteTodo(todo.id);
      navigate('/todos'); // 刪除後回到列表
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <article>
      <h1>{todo.title}</h1>
      <p>編號：{todo.id}</p>
      <p>狀態：{todo.completed ? '已完成' : '未完成'}</p>
      <button onClick={handleToggle}>{todo.completed ? '標記為未完成' : '標記為已完成'}</button>
      <button onClick={handleDelete}>刪除</button>
      <br />
      <Link to="/todos">← 回到待辦清單</Link>
    </article>
  );
}

export default TodoDetail;
