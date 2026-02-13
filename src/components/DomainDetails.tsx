import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import domains from '../data/domains'
import './DomainDetails.css'

const DomainDetails: React.FC = () => {
  const { domainId } = useParams<{ domainId: string }>()
  const [activeTab, setActiveTab] = useState<'artifacts' | 'examples' | 'useCases' | 'relationships'>('artifacts')
  
  const domain = domains.find(d => d.id === domainId)

  if (!domain) {
    return (
      <div className="domain-details">
        <div className="not-found">
          <h1>Domain Not Found</h1>
          <p>The requested architecture domain could not be found.</p>
          <Link to="/domains" className="btn btn-primary">Back to Domains</Link>
        </div>
      </div>
    )
  }

  const getRelationships = () => {
    const currentIndex = domains.findIndex(d => d.id === domain.id)
    const previousDomains = domains.slice(0, currentIndex)
    const nextDomains = domains.slice(currentIndex + 1)
    
    return { previousDomains, nextDomains }
  }

  const { previousDomains, nextDomains } = getRelationships()

  return (
    <div className="domain-details">
      <div className="domain-header">
        <div className="domain-hero" style={{ backgroundColor: domain.color }}>
          <div className="hero-content">
            <span className="domain-emoji">{domain.emoji}</span>
            <h1>{domain.name}</h1>
            <p className="domain-description">{domain.description}</p>
          </div>
        </div>
      </div>

      <div className="domain-navigation">
        <div className="breadcrumb">
          <Link to="/">Home</Link> {'>'} <Link to="/domains">Architecture Domains</Link> {'>'} <span>{domain.name}</span>
        </div>
      </div>

      <div className="domain-content">
        <div className="domain-sidebar">
          <div className="sidebar-card">
            <h3>Domain Overview</h3>
            <p>{domain.definition}</p>
          </div>
          
          <div className="sidebar-navigation">
            <h4>Explore</h4>
            <ul>
              <li>
                <button 
                  className={`nav-link ${activeTab === 'artifacts' ? 'active' : ''}`}
                  onClick={() => setActiveTab('artifacts')}
                >
                  Key Artifacts
                </button>
              </li>
              <li>
                <button 
                  className={`nav-link ${activeTab === 'examples' ? 'active' : ''}`}
                  onClick={() => setActiveTab('examples')}
                >
                  Examples
                </button>
              </li>
              <li>
                <button 
                  className={`nav-link ${activeTab === 'useCases' ? 'active' : ''}`}
                  onClick={() => setActiveTab('useCases')}
                >
                  Real-world Use Cases
                </button>
              </li>
              <li>
                <button 
                  className={`nav-link ${activeTab === 'relationships' ? 'active' : ''}`}
                  onClick={() => setActiveTab('relationships')}
                >
                  Domain Relationships
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="domain-main">
          {activeTab === 'artifacts' && (
            <div className="tab-content">
              <h2>Key Artifacts</h2>
              <div className="artifacts-grid">
                {domain.artifacts.map((artifact, index) => (
                  <div key={index} className="artifact-card">
                    <div className="artifact-header">
                      <h3>{artifact}</h3>
                      <span className="artifact-type">Artifact</span>
                    </div>
                    <div className="artifact-description">
                      <p>Detailed documentation and templates for creating this essential architecture artifact.</p>
                    </div>
                    <div className="artifact-actions">
                      <button className="btn btn-primary">View Template</button>
                      <button className="btn btn-secondary">Download Example</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'examples' && (
            <div className="tab-content">
              <h2>Examples</h2>
              <div className="examples-grid">
                {domain.examples.map((example, index) => (
                  <div key={index} className="example-card">
                    <div className="example-header">
                      <h3>{example}</h3>
                    </div>
                    <div className="example-description">
                      <p>Real-world implementation example showing how this domain applies to common business scenarios.</p>
                    </div>
                    <div className="example-actions">
                      <button className="btn btn-primary">View Case Study</button>
                      <button className="btn btn-secondary">Download Diagram</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'useCases' && (
            <div className="tab-content">
              <h2>Real-world Use Cases</h2>
              <div className="use-cases-list">
                {domain.useCases.map((useCase, index) => (
                  <div key={index} className="use-case-card">
                    <div className="use-case-header">
                      <h3>{useCase.title}</h3>
                      <span className="use-case-domain">{domain.name}</span>
                    </div>
                    <div className="use-case-content">
                      <p className="use-case-description">{useCase.description}</p>
                      <div className="use-case-artifacts">
                        <h4>Key Artifacts Used:</h4>
                        <ul>
                          {useCase.artifacts.map((artifact, artIndex) => (
                            <li key={artIndex}>{artifact}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="use-case-actions">
                      <button className="btn btn-primary">View Full Case</button>
                      <button className="btn btn-secondary">Download PDF</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'relationships' && (
            <div className="tab-content">
              <h2>Domain Relationships</h2>
              <div className="relationships-content">
                <div className="relationship-flow">
                  <h3>How {domain.name} Connects to Other Domains</h3>
                  <div className="flow-diagram">
                    {previousDomains.map((prevDomain, index) => (
                      <div key={index} className="flow-step">
                        <div className="flow-icon">{prevDomain.emoji}</div>
                        <div className="flow-label">{prevDomain.name}</div>
                        <div className="flow-arrow">→</div>
                      </div>
                    ))}
                    <div className="flow-step current">
                      <div className="flow-icon">{domain.emoji}</div>
                      <div className="flow-label">{domain.name}</div>
                      <div className="flow-arrow">→</div>
                    </div>
                    {nextDomains.map((nextDomain, index) => (
                      <div key={index} className="flow-step">
                        <div className="flow-icon">{nextDomain.emoji}</div>
                        <div className="flow-label">{nextDomain.name}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relationship-details">
                  <div className="relationship-section">
                    <h4>Dependencies</h4>
                    <p>{domain.name} depends on the following domains for foundational elements:</p>
                    <ul>
                      {previousDomains.map((prevDomain) => (
                        <li key={prevDomain.id}>
                          <strong>{prevDomain.name}</strong>: Provides {getDependencyDescription(domain.id, prevDomain.id)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relationship-section">
                    <h4>Influences</h4>
                    <p>{domain.name} influences the following domains:</p>
                    <ul>
                      {nextDomains.map((nextDomain) => (
                        <li key={nextDomain.id}>
                          <strong>{nextDomain.name}</strong>: Uses outputs from {domain.name} to define {getInfluenceDescription(domain.id, nextDomain.id)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relationship-section">
                    <h4>Integration Points</h4>
                    <p>Key integration points between {domain.name} and other domains:</p>
                    <div className="integration-grid">
                      {domains.filter(d => d.id !== domain.id).map((otherDomain) => (
                        <div key={otherDomain.id} className="integration-card">
                          <h5>{domain.name} ↔ {otherDomain.name}</h5>
                          <p>{getIntegrationDescription(domain.id, otherDomain.id)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="domain-footer">
        <div className="related-domains">
          <h3>Related Domains</h3>
          <div className="related-grid">
            {domains.filter(d => d.id !== domain.id).map((relatedDomain) => (
              <Link key={relatedDomain.id} to={`/domains/${relatedDomain.id}`} className="related-card">
                <span className="related-emoji">{relatedDomain.emoji}</span>
                <h4>{relatedDomain.name}</h4>
                <p>{relatedDomain.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Helper functions for relationship descriptions
const getDependencyDescription = (domainId: string, prevDomainId: string): string => {
  const relationships: Record<string, Record<string, string>> = {
    'data': {
      'business': 'business requirements and process definitions'
    },
    'application': {
      'business': 'business capabilities and process flows',
      'data': 'data entities and relationships'
    },
    'technology': {
      'business': 'business requirements and service definitions',
      'data': 'data storage and processing requirements',
      'application': 'application deployment and integration needs'
    }
  }
  
  return relationships[domainId]?.[prevDomainId] || 'foundational requirements and specifications'
}

const getInfluenceDescription = (domainId: string, nextDomainId: string): string => {
  const influences: Record<string, Record<string, string>> = {
    'business': {
      'data': 'data requirements and entity definitions',
      'application': 'application functionality and integration patterns',
      'technology': 'technology standards and infrastructure needs'
    },
    'data': {
      'application': 'data models and integration interfaces',
      'technology': 'data storage and processing infrastructure'
    },
    'application': {
      'technology': 'deployment requirements and runtime infrastructure'
    }
  }
  
  return influences[domainId]?.[nextDomainId] || 'requirements and specifications'
}

const getIntegrationDescription = (domainId: string, otherDomainId: string): string => {
  const integrations: Record<string, Record<string, string>> = {
    'business': {
      'data': 'Business processes define data requirements and usage patterns',
      'application': 'Business capabilities drive application functionality and user interfaces',
      'technology': 'Business requirements influence technology selection and architecture'
    },
    'data': {
      'business': 'Data models support business processes and decision-making',
      'application': 'Data entities are accessed and manipulated by applications',
      'technology': 'Data storage and processing requirements drive technology choices'
    },
    'application': {
      'business': 'Applications implement business processes and enable business capabilities',
      'data': 'Applications consume and produce data, requiring well-defined interfaces',
      'technology': 'Applications run on technology infrastructure and use technology services'
    },
    'technology': {
      'business': 'Technology enables business processes and supports business transformation',
      'data': 'Technology provides the foundation for data storage, processing, and security',
      'application': 'Technology infrastructure hosts applications and provides runtime services'
    }
  }
  
  return integrations[domainId]?.[otherDomainId] || 'Integration through shared requirements and dependencies'
}

export default DomainDetails