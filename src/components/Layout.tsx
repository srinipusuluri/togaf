import React from 'react'
import { Link } from 'react-router-dom'
import './Layout.css'

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <h1>TOGAF Visualizer</h1>
          <nav className="nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/domains" className="nav-link">Architecture Domains</Link>
            <Link to="/adm" className="nav-link">ADM Timeline</Link>
            <Link to="/documents" className="nav-link">Sample Documents</Link>
          </nav>
        </div>
      </header>
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <div className="footer-content">
          <p>Interactive TOGAF Framework Visualization</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout