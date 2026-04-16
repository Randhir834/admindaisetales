import { Outlet, Link, useLocation } from 'react-router-dom';
import './Layout.css';

const Layout = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Daisetales</h1>
          <span className="admin-badge">Admin</span>
        </div>
        <nav className="sidebar-nav">
          <Link 
            to="/" 
            className={`nav-item ${isActive('/') ? 'active' : ''}`}
          >
            <span className="icon">📦</span>
            Products
          </Link>
          <Link 
            to="/add-product" 
            className={`nav-item ${isActive('/add-product') ? 'active' : ''}`}
          >
            <span className="icon">➕</span>
            Add Product
          </Link>
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
