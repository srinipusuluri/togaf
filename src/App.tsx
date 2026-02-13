import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './components/Home'
import ArchitectureDomains from './components/ArchitectureDomains'
import DomainDetails from './components/DomainDetails'
import AdmTimeline from './components/AdmTimeline'
import SampleDocuments from './components/SampleDocuments'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/domains" element={<ArchitectureDomains />} />
        <Route path="/domains/:domainId" element={<DomainDetails />} />
        <Route path="/adm" element={<AdmTimeline />} />
        <Route path="/documents" element={<SampleDocuments />} />
      </Routes>
    </Layout>
  )
}

export default App