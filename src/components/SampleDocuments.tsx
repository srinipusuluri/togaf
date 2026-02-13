import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import documents from '../data/documents'
import './SampleDocuments.css'

const SampleDocuments: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid')

  const handleDocClick = (docId: string) => {
    setSelectedDoc(selectedDoc === docId ? null : docId)
  }

  const getDocumentIcon = (domain: string) => {
    switch (domain) {
      case 'Business Architecture': return '🎯'
      case 'Data Architecture': return '📊'
      case 'Application Architecture': return '💻'
      case 'Technology Architecture': return '⚙️'
      default: return '📄'
    }
  }

  return (
    <div className="sample-documents">
      <h1>📚 Sample Documents</h1>
      <p className="documents-intro">
        Real-world examples of TOGAF artifacts and documentation templates 
        used in enterprise architecture projects.
      </p>

      <div className="documents-controls">
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            Grid View
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            List View
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="documents-grid">
          {documents.map((doc) => (
            <div 
              key={doc.id} 
              className={`document-card ${selectedDoc === doc.id ? 'expanded' : ''}`}
              onClick={() => handleDocClick(doc.id)}
            >
              <div className="document-header">
                <span className="document-icon">{getDocumentIcon(doc.domain)}</span>
                <div className="document-info">
                  <h3>{doc.title}</h3>
                  <span className="document-domain">{doc.domain}</span>
                </div>
                <span className="expand-icon">
                  {selectedDoc === doc.id ? '−' : '+'}
                </span>
              </div>
              
              <div className="document-content">
                <p>{doc.description}</p>
                
                {selectedDoc === doc.id && (
                  <div className="document-details">
                    <div className="document-actions">
                      <Link 
                        to={`/documents/${doc.id}`}
                        className="btn btn-primary"
                      >
                        View Full Document
                      </Link>
                      <button className="btn btn-secondary">
                        Download PDF
                      </button>
                    </div>
                    
                    <div className="document-preview">
                      <h4>Document Preview</h4>
                      <div className="markdown-content">
                        {doc.content.split('\n').slice(0, 20).map((line, index) => (
                          <div key={index} className="preview-line">
                            {line}
                          </div>
                        ))}
                        {doc.content.split('\n').length > 20 && (
                          <div className="preview-more">... [Document continues]</div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="documents-list">
          <table className="documents-table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Domain</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id} className="document-row">
                  <td>
                    <div className="document-title">
                      <span className="document-icon">{getDocumentIcon(doc.domain)}</span>
                      <div>
                        <h4>{doc.title}</h4>
                        <span className="document-id">ID: {doc.id}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="domain-badge">{doc.domain}</span>
                  </td>
                  <td>
                    <p>{doc.description}</p>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <Link 
                        to={`/documents/${doc.id}`}
                        className="btn btn-primary btn-sm"
                      >
                        View
                      </Link>
                      <button className="btn btn-secondary btn-sm">
                        Download
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="document-categories">
        <h2>Document Categories by Domain</h2>
        <div className="category-grid">
          {['Business Architecture', 'Data Architecture', 'Application Architecture', 'Technology Architecture'].map((domain) => {
            const domainDocs = documents.filter(d => d.domain === domain)
            return (
              <div key={domain} className="category-card">
                <div className="category-header">
                  <span className="category-icon">{getDocumentIcon(domain)}</span>
                  <h3>{domain}</h3>
                </div>
                <div className="category-content">
                  <p>{domainDocs.length} documents available</p>
                  <ul>
                    {domainDocs.map((doc) => (
                      <li key={doc.id}>
                        <Link to={`/documents/${doc.id}`}>{doc.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="document-usage">
        <h2>How to Use These Documents</h2>
        <div className="usage-grid">
          <div className="usage-card">
            <h3>📋 Templates</h3>
            <p>Use these as starting points for your own architecture documentation</p>
          </div>
          <div className="usage-card">
            <h3>🎓 Learning</h3>
            <p>Study these examples to understand TOGAF documentation standards</p>
          </div>
          <div className="usage-card">
            <h3>🔄 Customization</h3>
            <p>Adapt these templates to fit your organization's specific needs</p>
          </div>
          <div className="usage-card">
            <h3>📊 Reference</h3>
            <p>Use as reference material when creating new architecture artifacts</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SampleDocuments