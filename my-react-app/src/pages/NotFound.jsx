import { Link } from 'react-router';

function NotFound() {
  return (
    <div>
      <h1>404</h1>
      <p>找不到這個頁面QQ</p>
      {/* 用 Link 回首頁，不要用 <a>，否則整個網頁會重新載入 */}
      <Link to="/">回到首頁</Link>
    </div>
  );
}

export default NotFound;
