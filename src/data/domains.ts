import { Domain, UseCase } from '../types'

const businessUseCases: UseCase[] = [
  {
    title: "Retail Company Digital Transformation",
    description: "Define new eCommerce strategy and identify required capabilities for online sales platform",
    artifacts: [
      "Capability Map showing online payment, fulfillment tracking, customer management",
      "Value Chain analysis of order-to-cash process",
      "Business Process Model for customer onboarding and order management",
      "Organization Chart showing new digital teams and roles"
    ]
  },
  {
    title: "Banking Regulatory Compliance",
    description: "Implement new regulatory requirements across business processes",
    artifacts: [
      "Business Requirements Document for compliance processes",
      "Capability Map for risk management and reporting",
      "Business Process Model for KYC/AML procedures"
    ]
  }
]

const dataUseCases: UseCase[] = [
  {
    title: "Banking System Modernization",
    description: "Define Customer entity across systems and remove duplicate data silos",
    artifacts: [
      "Conceptual Data Model for banking domain",
      "Logical Data Model (ERD) showing customer relationships",
      "Data Dictionary with standardized definitions",
      "Master Data Model for customer information"
    ]
  },
  {
    title: "Healthcare Data Integration",
    description: "Integrate patient data from multiple healthcare systems",
    artifacts: [
      "Conceptual Data Model for healthcare domain",
      "Data Governance Policy for patient privacy",
      "Data Quality Standards and validation rules"
    ]
  }
]

const applicationUseCases: UseCase[] = [
  {
    title: "Insurance Claims System",
    description: "Map legacy applications and define API-based integration architecture",
    artifacts: [
      "Application Portfolio Catalog showing current systems",
      "Application Communication Diagram for claims processing",
      "Interface Control Document for system integration",
      "Integration Architecture showing microservices approach"
    ]
  },
  {
    title: "Enterprise Resource Planning (ERP) Implementation",
    description: "Replace legacy systems with integrated ERP solution",
    artifacts: [
      "Application Portfolio Catalog for ERP modules",
      "Application Communication Diagram for ERP integration",
      "Interface Control Document for data exchange"
    ]
  }
]

const technologyUseCases: UseCase[] = [
  {
    title: "Cloud Migration",
    description: "Move workloads to AWS/Azure with defined landing zone and zero-trust network",
    artifacts: [
      "Infrastructure Diagram showing cloud architecture",
      "Technology Standards Catalog for cloud services",
      "Environment & Locations Diagram for deployment",
      "Security Architecture Model with zero-trust principles"
    ]
  },
  {
    title: "Data Center Consolidation",
    description: "Consolidate multiple data centers into unified infrastructure",
    artifacts: [
      "Infrastructure Diagram for consolidated environment",
      "Technology Standards Catalog for hardware/software",
      "Environment & Locations Diagram for data center layout",
      "Security Architecture Model for consolidated security"
    ]
  }
]

const domains: Domain[] = [
  {
    id: "business",
    name: "Business Architecture",
    emoji: "🎯",
    color: "#e74c3c",
    description: "Defines business strategy, governance, organization, and key business processes",
    definition: "Business Architecture provides a blueprint of the enterprise that provides a common understanding of the organization and is used to align strategic objectives and tactical demands. It defines business strategy, governance, organization, and key business processes.",
    artifacts: [
      "Capability Map",
      "Value Chain",
      "Business Process Model (BPMN)",
      "Organization Chart",
      "Business Requirements Document"
    ],
    examples: [
      "Customer onboarding process",
      "Order-to-cash workflow",
      "Product development lifecycle",
      "Sales and marketing strategy"
    ],
    useCases: businessUseCases
  },
  {
    id: "data",
    name: "Data Architecture",
    emoji: "📊",
    color: "#3498db",
    description: "Defines data entities, relationships, data ownership, and data governance",
    definition: "Data Architecture describes the structure of an organization's logical and physical data assets and data management resources. It provides a blueprint for managing data assets, data flows, and data lifecycle.",
    artifacts: [
      "Conceptual Data Model",
      "Logical Data Model (ERD)",
      "Data Dictionary",
      "Data Governance Policy",
      "Master Data Model"
    ],
    examples: [
      "Customer relationship management data",
      "Financial transaction data",
      "Product inventory data",
      "Employee HR data"
    ],
    useCases: dataUseCases
  },
  {
    id: "application",
    name: "Application Architecture",
    emoji: "💻",
    color: "#f1c40f",
    description: "Defines application portfolio, interactions, interfaces, and integration patterns",
    definition: "Application Architecture provides a blueprint for the individual systems to be deployed, their interactions, and their relationships to the core business processes of the organization. It shows how applications support business capabilities.",
    artifacts: [
      "Application Portfolio Catalog",
      "Application Communication Diagram",
      "Interface Control Document",
      "Integration Architecture"
    ],
    examples: [
      "Customer relationship management system",
      "Enterprise resource planning system",
      "Content management system",
      "Business intelligence platform"
    ],
    useCases: applicationUseCases
  },
  {
    id: "technology",
    name: "Technology Architecture",
    emoji: "⚙️",
    color: "#9b59b6",
    description: "Defines infrastructure, cloud/on-prem, networks, platforms, and security infrastructure",
    definition: "Technology Architecture describes the hardware, software, and network infrastructure needed to support the deployment of mission-critical applications. It provides a blueprint of the IT infrastructure that supports application services.",
    artifacts: [
      "Infrastructure Diagram",
      "Technology Standards Catalog",
      "Environment & Locations Diagram",
      "Security Architecture Model"
    ],
    examples: [
      "Cloud infrastructure (AWS, Azure, GCP)",
      "Network topology and security zones",
      "Development and production environments",
      "Monitoring and logging infrastructure"
    ],
    useCases: technologyUseCases
  }
]

export default domains