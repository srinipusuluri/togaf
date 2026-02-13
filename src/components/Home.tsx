import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home: React.FC = () => {
  return (
    <div className="home">
      <div className="hero">
        <h1>TOGAF Framework Visualizer</h1>
        <p className="hero-subtitle">
          Interactive visualization of The Open Group Architecture Framework
        </p>
        <div className="hero-actions">
          <Link to="/domains" className="btn btn-primary">
            Explore Architecture Domains
          </Link>
          <Link to="/adm" className="btn btn-secondary">
            View ADM Timeline
          </Link>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>🏗️ 4 Architecture Domains</h3>
          <p>Business, Data, Application, and Technology architectures with detailed artifacts and examples</p>
        </div>
        <div className="feature-card">
          <h3>🔄 ADM Phases</h3>
          <p>Architecture Development Method timeline showing the complete enterprise architecture lifecycle</p>
        </div>
        <div className="feature-card">
          <h3>📚 Sample Documents</h3>
          <p>Real-world examples including Business Requirements, Data Models, and Infrastructure Blueprints</p>
        </div>
        <div className="feature-card">
          <h3>📊 Interactive Visualizations</h3>
          <p>D3.js powered diagrams showing relationships, dependencies, and architecture flows</p>
        </div>
      </div>

      <div className="architecture-flow">
        <h2>How the Domains Connect</h2>
        <div className="flow-diagram">
          <div className="flow-item">
            <div className="flow-icon">🎯</div>
            <div className="flow-label">Business</div>
            <div className="flow-arrow">→</div>
          </div>
          <div className="flow-item">
            <div className="flow-icon">📊</div>
            <div className="flow-label">Data</div>
            <div className="flow-arrow">→</div>
          </div>
          <div className="flow-item">
            <div className="flow-icon">💻</div>
            <div className="flow-label">Applications</div>
            <div className="flow-arrow">→</div>
          </div>
          <div className="flow-item">
            <div className="flow-icon">⚙️</div>
            <div className="flow-label">Technology</div>
          </div>
        </div>
        <p className="flow-description">
          Business strategy drives data requirements, which are supported by applications that run on technology infrastructure
        </p>
      </div>

      <div className="example-scenario">
        <h2>Retail Digital Transformation Example</h2>
        <div className="scenario-grid">
          <div className="scenario-item">
            <h4>Business Need</h4>
            <p>Online Sales Platform</p>
          </div>
          <div className="scenario-item">
            <h4>Data</h4>
            <p>Customer, Orders, Inventory</p>
          </div>
          <div className="scenario-item">
            <h4>Application</h4>
            <p>eCommerce App, Payment Gateway</p>
          </div>
          <div className="scenario-item">
            <h4>Technology</h4>
            <p>Cloud, CDN, Microservices</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home