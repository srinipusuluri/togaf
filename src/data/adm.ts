import { AdmPhase } from '../types'

const admPhases: AdmPhase[] = [
  {
    id: "preliminary",
    name: "Preliminary Phase",
    description: "Framework and principles setup",
    keyActivities: [
      "Establish architecture framework",
      "Define architecture principles",
      "Set up governance structure",
      "Identify stakeholders"
    ],
    outputs: [
      "Architecture Framework",
      "Architecture Principles",
      "Stakeholder Map"
    ]
  },
  {
    id: "vision",
    name: "Phase A: Architecture Vision",
    description: "Define scope and obtain approval",
    keyActivities: [
      "Define scope and constraints",
      "Identify stakeholders and concerns",
      "Create architecture views",
      "Develop communication plan"
    ],
    outputs: [
      "Statement of Architecture Work",
      "Architecture Vision",
      "Communications Plan"
    ]
  },
  {
    id: "business",
    name: "Phase B: Business Architecture",
    description: "Define business strategy and organization",
    keyActivities: [
      "Develop baseline business architecture",
      "Develop target business architecture",
      "Perform gap analysis",
      "Define roadmap components"
    ],
    outputs: [
      "Business Architecture Definition",
      "Business Architecture Requirements",
      "Gap Analysis Results"
    ]
  },
  {
    id: "information-systems-arch",
    name: "Phase C: Information Systems Architectures",
    description: "Define data and application architectures",
    keyActivities: [
      "Develop data architecture",
      "Develop application architecture",
      "Perform gap analysis",
      "Define roadmap components"
    ],
    outputs: [
      "Data Architecture Definition",
      "Application Architecture Definition",
      "Architecture Requirements",
      "Gap Analysis Results"
    ]
  },
  {
    id: "technology-arch",
    name: "Phase D: Technology Architecture",
    description: "Define technology infrastructure",
    keyActivities: [
      "Develop baseline technology architecture",
      "Develop target technology architecture",
      "Perform gap analysis",
      "Define roadmap components"
    ],
    outputs: [
      "Technology Architecture Definition",
      "Technology Architecture Requirements",
      "Gap Analysis Results"
    ]
  },
  {
    id: "opportunities-solutions",
    name: "Phase E: Opportunities & Solutions",
    description: "Identify and prioritize opportunities",
    keyActivities: [
      "Identify candidate roadmap components",
      "Select architecture building blocks",
      "Perform cost-benefit analysis",
      "Identify work packages"
    ],
    outputs: [
      "Prioritized Requirements",
      "Candidate Architecture Building Blocks",
      "Initial Implementation and Migration Plan"
    ]
  },
  {
    id: "migration-planning",
    name: "Phase F: Migration Planning",
    description: "Develop detailed implementation plan",
    keyActivities: [
      "Prioritize transition architectures",
      "Develop detailed implementation plan",
      "Conduct risk analysis",
      "Finalize architecture roadmap"
    ],
    outputs: [
      "Detailed Implementation and Migration Plan",
      "Architecture Roadmap",
      "Revised Business Principles, Business Goals, and Business Drivers"
    ]
  },
  {
    id: "implementation-governance",
    name: "Phase G: Implementation Governance",
    description: "Govern implementation and deployment",
    keyActivities: [
      "Govern architecture contracts",
      "Monitor implementation",
      "Provide architecture oversight",
      "Manage change requests"
    ],
    outputs: [
      "Architecture Contract",
      "Implementation Monitoring Reports",
      "Change Requests"
    ]
  },
  {
    id: "architecture-change-management",
    name: "Phase H: Architecture Change Management",
    description: "Manage architecture changes and evolution",
    keyActivities: [
      "Establish change management process",
      "Monitor business environment",
      "Assess change impacts",
      "Update architecture"
    ],
    outputs: [
      "Change Management Plan",
      "Updated Architecture Artifacts",
      "Architecture Compliance Reports"
    ]
  },
  {
    id: "requirements-management",
    name: "Requirements Management",
    description: "Manage architecture requirements throughout ADM",
    keyActivities: [
      "Capture requirements",
      "Prioritize requirements",
      "Track requirements",
      "Validate requirements"
    ],
    outputs: [
      "Requirements Repository",
      "Requirements Traceability Matrix",
      "Requirements Status Reports"
    ]
  }
]

export default admPhases