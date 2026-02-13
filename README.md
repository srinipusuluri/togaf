# TOGAF Visualizer

An interactive web-based visualizer for The Open Group Architecture Framework (TOGAF) built with React and D3.js.

## 🎯 Overview

This application provides a comprehensive, interactive way to understand and teach TOGAF concepts through visualizations, real-world examples, and detailed documentation.

## 🏗️ Features

### 4 Architecture Domains
- **Business Architecture** (🎯): Strategy, governance, organization, and key business processes
- **Data Architecture** (📊): Data entities, relationships, data ownership, and data governance
- **Application Architecture** (💻): Application portfolio, interactions, interfaces, and integration patterns
- **Technology Architecture** (⚙️): Infrastructure, cloud/on-prem, networks, platforms, and security infrastructure

### 🔄 ADM Timeline
Interactive D3.js visualization of the Architecture Development Method showing:
- Effort, complexity, and risk across all phases
- Detailed breakdown of each ADM phase
- Visual cycle diagram of the iterative process
- Key activities and outputs for each phase

### 📚 Sample Documents
Real-world examples including:
- Business Requirements Document for retail digital transformation
- Logical Data Model for retail banking domain
- Application Landscape for insurance claims system
- Infrastructure Blueprint for cloud migration

### 🎨 Interactive Features
- **Domain Relationships**: Shows how domains connect and depend on each other
- **Real-world Examples**: Practical use cases for each domain
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern UI**: Clean, professional design with smooth animations

## 🚀 Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/srinipusuluri/togaf.git
cd togaf/togaf-visualizer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
togaf-visualizer/
├── src/
│   ├── components/          # React components
│   │   ├── Layout.tsx      # Main layout with navigation
│   │   ├── Home.tsx        # Landing page
│   │   ├── ArchitectureDomains.tsx  # 4 domains overview
│   │   ├── DomainDetails.tsx        # Detailed domain view
│   │   ├── AdmTimeline.tsx          # ADM visualization
│   │   └── SampleDocuments.tsx      # Document examples
│   ├── data/               # Static data and content
│   │   ├── domains.ts      # Domain definitions and use cases
│   │   ├── adm.ts          # ADM phase data
│   │   └── documents.ts    # Sample document content
│   ├── types/              # TypeScript type definitions
│   └── styles/             # Global styles
├── public/                 # Static assets
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🛠️ Technologies Used

- **React 18** with TypeScript
- **React Router** for navigation
- **D3.js** for interactive visualizations
- **Vite** for fast development and build process
- **CSS Grid/Flexbox** for responsive layouts

## 📖 TOGAF Concepts Covered

### Architecture Domains
Each domain includes:
- **Definition**: What the domain covers
- **Key Artifacts**: Essential deliverables and documentation
- **Examples**: Real-world implementation scenarios
- **Use Cases**: Detailed business scenarios with artifacts

### ADM (Architecture Development Method)
- **Preliminary Phase**: Framework and principles setup
- **Phase A: Architecture Vision**: Define scope and obtain approval
- **Phase B: Business Architecture**: Define business strategy and organization
- **Phase C: Information Systems**: Define data and application architectures
- **Phase D: Technology Architecture**: Define technology infrastructure
- **Phase E: Opportunities & Solutions**: Identify and prioritize opportunities
- **Phase F: Migration Planning**: Develop detailed implementation plan
- **Phase G: Implementation Governance**: Govern implementation and deployment
- **Phase H: Architecture Change Management**: Manage architecture changes
- **Requirements Management**: Manage requirements throughout ADM

### Domain Relationships
- **Dependencies**: How domains depend on each other
- **Influences**: How domains affect each other
- **Integration Points**: Key integration areas between domains

## 🎨 Screenshots

### Home Page
![Home Page](https://via.placeholder.com/800x400?text=TOGAF+Visualizer+Home+Page)

### Architecture Domains
![Architecture Domains](https://via.placeholder.com/800x400?text=Architecture+Domains+View)

### ADM Timeline
![ADM Timeline](https://via.placeholder.com/800x400?text=ADM+Timeline+Visualization)

### Domain Details
![Domain Details](https://via.placeholder.com/800x400?text=Domain+Details+Page)

## 🔧 Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
npm run build
```

### Previewing Production Build
```bash
npm run preview
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- The Open Group for the TOGAF framework
- React and D3.js communities for their excellent libraries
- Contributors and testers who helped improve this project

## 🔗 Links

- [TOGAF Official Website](https://www.opengroup.org/togaf)
- [React Documentation](https://react.dev)
- [D3.js Documentation](https://d3js.org)
- [Vite Documentation](https://vitejs.dev)

---

**Built with ❤️ for TOGAF enthusiasts and enterprise architects**