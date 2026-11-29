import { Routes, Route } from 'react-router';
import Layout from './components/Layout';
import TodoList from './components/TodoList';
import Home from './pages/Home';
import Members from './pages/Members';
import TodoDetail from './pages/TodoDetail';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="members" element={<Members />} />
        <Route path="todos" element={<TodoList />} />
        <Route path="todos/:id" element={<TodoDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
