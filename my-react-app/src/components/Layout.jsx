import { Outlet } from 'react-router';
import Header from './Header';
import Footer from './Footer';

function Layout() {
  return (
    <>
      <Header />
      <main>
        {/* 子路由的元件會顯示在這裡 */}
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default Layout;
