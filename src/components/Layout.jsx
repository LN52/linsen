import { Link, useLocation } from 'react-router-dom'
import './Layout.css'

function Layout({ children }) {
  const location = useLocation()

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">📚</span>
            <span className="logo-text">学习笔记平台</span>
          </Link>
          <nav className="nav">
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
            >
              笔记列表
            </Link>
            <Link 
              to="/create" 
              className={location.pathname === '/create' ? 'nav-link active' : 'nav-link'}
            >
              创建笔记
            </Link>
            <Link 
              to="/categories" 
              className={location.pathname === '/categories' ? 'nav-link active' : 'nav-link'}
            >
              分类管理
            </Link>
          </nav>
        </div>
      </header>
      <main className="main-content">
        {children}
      </main>
    </div>
  )
}

export default Layout

