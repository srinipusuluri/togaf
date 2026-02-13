import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import domains from '../data/domains'
import './ArchitectureDomains.css'

const ArchitectureDomains: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null)

  const handleDomainClick = (domainId: string) => {
    setSelectedDomain(selectedDomain === domainId ? null : domainId)
  }

  return (
    <div className="architecture-domains">
      <h1>🏗️ 4 Architecture Domains</h1>
      <p className="domains-intro">
        TOGAF defines four interconnected architecture domains that work together 
        to create a comprehensive enterprise architecture framework.
      </p>

      <div className="domains-grid">
        {domains.map((domain) => (
          <div 
            key={domain.id} 
            className={`domain-card ${selectedDomain === domain.id ? 'expanded' : ''}`}
            style={{ borderColor: domain.color }}
          >
            <div 
              className="domain-header"
              onClick={() => handleDomainClick(domain.id)}
              style={{ backgroundColor: domain.color }}
            >
              <span className="domain-emoji">{domain.emoji}</span>
              <h3>{domain.name}</h3>
              <span className="expand-icon">
                {selectedDomain === domain.id ? '−' : '+'}
              </span>
            </div>
            
            <div className="domain-content">
              <div className="domain-description">
                <p>{domain.description}</p>
              </div>
              
              {selectedDomain === domain.id && (
                <div className="domain-details">
                  <div className="domain-section">
                    <h4>Definition</h4>
                    <p>{domain.definition}</p>
                  </div>
                  
                  <div className="domain-section">
                    <h4>Key Artifacts</h4>
                    <ul>
                      {domain.artifacts.map((artifact, index) => (
                        <li key={index}>{artifact}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="domain-section">
                    <h4>Examples</h4>
                    <ul>
                      {domain.examples.map((example, index) => (
                        <li key={index}>{example}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="domain-section">
                    <h4>Real-world Use Cases</h4>
                    {domain.useCases.map((useCase, index) => (
                      <div key={index} className="use-case">
                        <h5>{useCase.title}</h5>
                        <p>{useCase.description}</p>
                        <div className="use-case-artifacts">
                          <strong>Key Artifacts:</strong>
                          <ul>
                            {useCase.artifacts.map((artifact, artIndex) => (
                              <li key={artIndex}>{artifact}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="domain-actions">
                    <Link 
                      to={`/domains/${domain.id}`}
                      className="btn btn-primary"
                    >
                      Explore {domain.name}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="domain-relationships">
        <h2>🔄 How Domains Connect</h2>
        <div className="relationship-flow">
          <div className="flow-step">
            <div className="flow-icon">🎯</div>
            <div className="flow-label">Business</div>
            <div className="flow-desc">Strategy & Processes</div>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step">
            <div className="flow-icon">📊</div>
            <div className="flow-label">Data</div>
            <div className="flow-desc">Entities & Relationships</div>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step">
            <div className="flow-icon">💻</div>
            <div className="flow-label">Applications</div>
            <div className="flow-desc">Systems & Integration</div>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step">
            <div className="flow-icon">⚙️</div>
            <div className="flow-label">Technology</div>
            <div className="flow-desc">Infrastructure & Platforms</div>
          </div>
        </div>
        <p className="flow-explanation">
          Business strategy drives data requirements, which are supported by applications 
          that run on technology infrastructure. Each domain builds upon the previous one.
        </p>
      </div>
    </div>
  )
}

export default ArchitectureDomains