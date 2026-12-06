import { Link, NavLink } from 'react-router';

function Header({ remaining }) {
  return (
    <header>
      {/* Link：用 to 取代 href，點標題回到首頁 */}
      <Link to="/">
        <h1>NTUIM 資訊部</h1>
      </Link>
      {/* 把 W10 的「首頁 | 成員 | 課程」換成真的連結 */}
      <nav>
        {/* NavLink：目前所在的頁面會自動加上 active class */}
        <NavLink to="/" end>首頁</NavLink>
        <NavLink to="/members">成員</NavLink>
        {/* 也可以傳入函數，依照 isActive 設定樣式 */}
        <NavLink
          to="/todos"
          style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
        >
          待辦清單{remaining > 0 && `(${remaining})`}
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
