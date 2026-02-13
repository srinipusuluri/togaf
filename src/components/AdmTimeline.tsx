import React, { useState, useEffect } from 'react'
import { select, scaleLinear, axisBottom, axisLeft, line, curveMonotoneX, max, min } from 'd3'
import admPhases from '../data/adm'
import './AdmTimeline.css'

interface PhaseData {
  phase: string
  duration: number
  complexity: number
  risk: number
}

const AdmTimeline: React.FC = () => {
  const [selectedPhase, setSelectedPhase] = useState<string | null>(null)
  const [svgRef, setSvgRef] = useState<SVGSVGElement | null>(null)

  // Sample data for visualization
  const phaseData: PhaseData[] = [
    { phase: 'Preliminary', duration: 2, complexity: 3, risk: 2 },
    { phase: 'Vision', duration: 3, complexity: 4, risk: 3 },
    { phase: 'Business', duration: 6, complexity: 7, risk: 5 },
    { phase: 'Data', duration: 5, complexity: 6, risk: 4 },
    { phase: 'Applications', duration: 5, complexity: 6, risk: 4 },
    { phase: 'Technology', duration: 7, complexity: 8, risk: 6 },
    { phase: 'Opportunities', duration: 4, complexity: 5, risk: 3 },
    { phase: 'Migration', duration: 6, complexity: 7, risk: 5 },
    { phase: 'Implementation', duration: 12, complexity: 9, risk: 7 },
    { phase: 'Change Mgmt', duration: 3, complexity: 4, risk: 2 }
  ]

  useEffect(() => {
    if (!svgRef) return

    const svg = select(svgRef)
    const width = 800
    const height = 400
    const margin = { top: 20, right: 30, bottom: 40, left: 50 }

    // Clear previous content
    svg.selectAll('*').remove()

    // Set dimensions
    svg.attr('width', width).attr('height', height)

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)

    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    // Scales
    const x = scaleLinear()
      .domain([0, phaseData.length - 1])
      .range([0, innerWidth])

    const y = scaleLinear()
      .domain([0, max(phaseData, d => Math.max(d.duration, d.complexity, d.risk)) || 10])
      .range([innerHeight, 0])

    // Axes
    const xAxis = axisBottom(x).ticks(phaseData.length).tickFormat((d, i) => phaseData[i]?.phase || '')
    const yAxis = axisLeft(y).ticks(5)

    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis)
      .selectAll('text')
      .style('text-anchor', 'end')
      .attr('dx', '-.8em')
      .attr('dy', '.15em')
      .attr('transform', 'rotate(-45)')

    g.append('g').call(yAxis)

    // Lines for different metrics
    const lineGenerator = line<PhaseData>()
      .x((d, i) => x(i))
      .y(d => y(d.duration))
      .curve(curveMonotoneX)

    const complexityLine = line<PhaseData>()
      .x((d, i) => x(i))
      .y(d => y(d.complexity))
      .curve(curveMonotoneX)

    const riskLine = line<PhaseData>()
      .x((d, i) => x(i))
      .y(d => y(d.risk))
      .curve(curveMonotoneX)

    // Draw lines
    g.append('path')
      .datum(phaseData)
      .attr('fill', 'none')
      .attr('stroke', '#667eea')
      .attr('stroke-width', 2)
      .attr('d', lineGenerator)

    g.append('path')
      .datum(phaseData)
      .attr('fill', 'none')
      .attr('stroke', '#e74c3c')
      .attr('stroke-width', 2)
      .attr('d', complexityLine)

    g.append('path')
      .datum(phaseData)
      .attr('fill', 'none')
      .attr('stroke', '#f1c40f')
      .attr('stroke-width', 2)
      .attr('d', riskLine)

    // Data points
    g.selectAll('.dot')
      .data(phaseData)
      .enter().append('circle')
      .attr('class', 'dot')
      .attr('cx', (d, i) => x(i))
      .attr('cy', d => y(d.duration))
      .attr('r', 4)
      .attr('fill', '#667eea')
      .on('mouseover', function(event, d) {
        select(this).attr('r', 6).attr('fill', '#5a6fd8')
      })
      .on('mouseout', function(event, d) {
        select(this).attr('r', 4).attr('fill', '#667eea')
      })

    // Labels
    g.append('text')
      .attr('x', innerWidth / 2)
      .attr('y', innerHeight + 35)
      .attr('text-anchor', 'middle')
      .style('font-size', '14px')
      .text('ADM Phases')

    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', -40)
      .attr('x', -innerHeight / 2)
      .attr('text-anchor', 'middle')
      .style('font-size', '14px')
      .text('Effort / Complexity / Risk')

    // Legend
    const legend = g.append('g')
      .attr('transform', `translate(${innerWidth - 200}, 10)`)

    const legendItems = [
      { label: 'Duration', color: '#667eea' },
      { label: 'Complexity', color: '#e74c3c' },
      { label: 'Risk', color: '#f1c40f' }
    ]

    legend.selectAll('.legend-item')
      .data(legendItems)
      .enter().append('g')
      .attr('class', 'legend-item')
      .attr('transform', (d, i) => `translate(0, ${i * 20})`)

    legend.selectAll('.legend-item').append('rect')
      .attr('width', 15)
      .attr('height', 15)
      .attr('fill', (d: any) => d.color)

    legend.selectAll('.legend-item').append('text')
      .attr('x', 20)
      .attr('y', 12)
      .text((d: any) => d.label)
      .style('font-size', '12px')

  }, [svgRef, selectedPhase])

  const handlePhaseClick = (phaseId: string) => {
    setSelectedPhase(selectedPhase === phaseId ? null : phaseId)
  }

  return (
    <div className="adm-timeline">
      <h1>🔄 ADM (Architecture Development Method) Timeline</h1>
      <p className="timeline-intro">
        The ADM is a step-by-step approach to develop and use an enterprise architecture.
        It describes a method for developing an architecture across the business, data,
        application, and technology domains.
      </p>

      <div className="timeline-visualization">
        <svg ref={setSvgRef}></svg>
      </div>

      <div className="phases-grid">
        {admPhases.map((phase, index) => (
          <div 
            key={phase.id} 
            className={`phase-card ${selectedPhase === phase.id ? 'expanded' : ''}`}
            onClick={() => handlePhaseClick(phase.id)}
          >
            <div className="phase-header">
              <h3>{phase.name}</h3>
              <span className="expand-icon">
                {selectedPhase === phase.id ? '−' : '+'}
              </span>
            </div>
            
            <div className="phase-content">
              <p>{phase.description}</p>
              
              {selectedPhase === phase.id && (
                <div className="phase-details">
                  <div className="phase-section">
                    <h4>Key Activities</h4>
                    <ul>
                      {phase.keyActivities.map((activity, idx) => (
                        <li key={idx}>{activity}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="phase-section">
                    <h4>Key Outputs</h4>
                    <ul>
                      {phase.outputs.map((output, idx) => (
                        <li key={idx}>{output}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="adm-overview">
        <h2>ADM Cycle Overview</h2>
        <div className="cycle-diagram">
          <div className="cycle-ring">
            <div className="cycle-phase preliminary">Preliminary</div>
            <div className="cycle-phase vision">A: Vision</div>
            <div className="cycle-phase business">B: Business</div>
            <div className="cycle-phase data">C: Data</div>
            <div className="cycle-phase applications">C: Applications</div>
            <div className="cycle-phase technology">D: Technology</div>
            <div className="cycle-phase opportunities">E: Opportunities</div>
            <div className="cycle-phase migration">F: Migration</div>
            <div className="cycle-phase implementation">G: Implementation</div>
            <div className="cycle-phase change">H: Change Mgmt</div>
            <div className="cycle-center">Requirements Management</div>
          </div>
        </div>
        <p className="cycle-description">
          The ADM is iterative and cyclical. Each phase builds upon the previous ones,
          and Requirements Management runs throughout the entire process.
        </p>
      </div>
    </div>
  )
}

export default AdmTimeline