import { DocumentTemplate } from '../types'

const documents: DocumentTemplate[] = [
  {
    id: "business-requirements",
    title: "Business Requirements Document",
    domain: "Business Architecture",
    description: "Defines business requirements for the retail digital transformation project",
    content: `# Business Requirements Document

## Project: Retail Digital Transformation

### Executive Summary
This document outlines the business requirements for implementing an eCommerce platform to support our digital transformation initiative.

### Business Objectives
1. **Increase Online Sales**: Achieve 30% revenue growth through online channels within 2 years
2. **Enhance Customer Experience**: Provide seamless omnichannel shopping experience
3. **Operational Efficiency**: Reduce order processing time by 50%
4. **Market Expansion**: Enter new geographic markets through digital presence

### Stakeholders
- **Executive Sponsors**: CEO, CMO, CFO
- **Business Owners**: Head of eCommerce, Sales Directors
- **End Users**: Customers, Sales Team, Customer Service
- **IT Team**: Architecture, Development, Operations

### Functional Requirements

#### Customer Management
- **BR-001**: System must support customer registration and profile management
- **BR-002**: System must provide customer segmentation and targeting capabilities
- **BR-003**: System must integrate with existing CRM for customer data synchronization

#### Product Catalog
- **BR-004**: System must support multi-channel product catalog management
- **BR-005**: System must provide real-time inventory visibility across all channels
- **BR-006**: System must support product bundling and promotional pricing

#### Order Management
- **BR-007**: System must support omnichannel order processing
- **BR-008**: System must provide real-time order status tracking
- **BR-009**: System must support multiple fulfillment options (pickup, delivery, ship)

#### Payment Processing
- **BR-010**: System must support multiple payment methods (credit card, digital wallets)
- **BR-011**: System must comply with PCI DSS security standards
- **BR-012**: System must provide fraud detection and prevention

### Non-Functional Requirements

#### Performance
- **NFR-001**: System must handle 10,000 concurrent users during peak periods
- **NFR-002**: Page load time must not exceed 3 seconds for 95% of requests
- **NFR-003**: System must process 1,000 orders per minute during peak times

#### Security
- **NFR-004**: System must implement role-based access control
- **NFR-005**: All data transmission must be encrypted using TLS 1.2 or higher
- **NFR-006**: System must log all security events for audit purposes

#### Availability
- **NFR-007**: System must provide 99.5% uptime during business hours
- **NFR-008**: System must support disaster recovery with RTO of 4 hours
- **NFR-009**: System must support rolling updates with zero downtime

### Business Rules
1. **Customer Registration**: Customers must provide valid email and phone number
2. **Order Validation**: Orders must be validated against inventory availability
3. **Payment Authorization**: All payments must be authorized before order processing
4. **Return Policy**: Returns must be processed within 30 days of purchase

### Success Criteria
- Online sales represent 25% of total revenue within 18 months
- Customer satisfaction score exceeds 4.5/5.0
- Order processing time reduced from 48 hours to 24 hours
- System uptime exceeds 99.5% during the first year

### Assumptions
- Existing ERP system will remain the system of record for financial data
- Integration with existing loyalty program is required
- Mobile-first design approach will be used
- Cloud-based deployment is preferred

### Constraints
- Project must comply with SOX financial reporting requirements
- Integration with legacy warehouse management system is required
- Budget constraint of $2M for initial implementation
- Timeline constraint of 12 months for MVP delivery`
  },
  {
    id: "data-model",
    title: "Logical Data Model",
    domain: "Data Architecture",
    description: "Conceptual and logical data model for retail banking domain",
    content: `# Logical Data Model - Retail Banking

## Conceptual Data Model

### Core Business Entities

#### Customer
- **Description**: Individual or business entity that maintains accounts
- **Key Attributes**: CustomerID, Name, Address, Contact Information, Customer Type
- **Relationships**: 
  - Has zero or more Accounts
  - Has zero or more Loans
  - Has zero or more Credit Cards

#### Account
- **Description**: Financial account maintained by a customer
- **Key Attributes**: AccountID, Account Type, Balance, Status, Open Date
- **Relationships**:
  - Owned by one Customer
  - Has zero or more Transactions
  - May have associated Loans

#### Transaction
- **Description**: Financial movement affecting account balance
- **Key Attributes**: TransactionID, Amount, Type, Date/Time, Description
- **Relationships**:
  - Belongs to one Account
  - May reference another Account (transfers)

#### Loan
- **Description**: Borrowed funds with repayment terms
- **Key Attributes**: LoanID, Amount, Interest Rate, Term, Status
- **Relationships**:
  - Associated with one Customer
  - May be secured by Collateral

## Logical Data Model

### Entity Definitions

#### CUSTOMER
| Attribute | Type | Description |
|-----------|------|-------------|
| Customer_ID | UUID | Unique identifier |
| Customer_Type | Enum | Individual, Business |
| First_Name | String(50) | Customer's first name |
| Last_Name | String(50) | Customer's last name |
| Date_of_Birth | Date | For individual customers |
| Business_Name | String(100) | For business customers |
| Tax_ID | String(20) | Government identifier |
| Address_Line1 | String(100) | Primary address |
| Address_Line2 | String(100) | Secondary address |
| City | String(50) | City name |
| State_Province | String(50) | State or province |
| Postal_Code | String(20) | Postal/ZIP code |
| Country | String(50) | Country name |
| Phone_Number | String(20) | Contact phone |
| Email_Address | String(100) | Contact email |
| Created_Date | DateTime | Record creation date |
| Last_Updated | DateTime | Last modification date |

#### ACCOUNT
| Attribute | Type | Description |
|-----------|------|-------------|
| Account_ID | UUID | Unique identifier |
| Customer_ID | UUID | Foreign key to Customer |
| Account_Type | Enum | Checking, Savings, CD, etc. |
| Account_Number | String(20) | Human-readable account number |
| Current_Balance | Decimal(15,2) | Current account balance |
| Available_Balance | Decimal(15,2) | Available for withdrawal |
| Account_Status | Enum | Active, Inactive, Closed |
| Interest_Rate | Decimal(5,4) | Annual interest rate |
| Open_Date | Date | Account opening date |
| Close_Date | Date | Account closing date (if applicable) |
| Minimum_Balance | Decimal(15,2) | Required minimum balance |
| Created_Date | DateTime | Record creation date |

#### TRANSACTION
| Attribute | Type | Description |
|-----------|------|-------------|
| Transaction_ID | UUID | Unique identifier |
| Account_ID | UUID | Foreign key to Account |
| Transaction_Type | Enum | Deposit, Withdrawal, Transfer, etc. |
| Amount | Decimal(15,2) | Transaction amount |
| Transaction_Date | DateTime | Date and time of transaction |
| Description | String(200) | Transaction description |
| Running_Balance | Decimal(15,2) | Balance after transaction |
| Reference_Number | String(50) | External reference |
| Teller_ID | String(20) | Teller who processed transaction |
| Channel | Enum | Branch, ATM, Online, Mobile |

### Data Relationships

#### Customer-Account Relationship
- **Cardinality**: One Customer to Many Accounts
- **Type**: Mandatory Customer, Optional Account
- **Business Rule**: Each account must belong to exactly one customer

#### Account-Transaction Relationship
- **Cardinality**: One Account to Many Transactions
- **Type**: Mandatory Account, Optional Transactions
- **Business Rule**: Each transaction must belong to exactly one account

#### Customer-Loan Relationship
- **Cardinality**: One Customer to Many Loans
- **Type**: Optional Customer, Optional Loans
- **Business Rule**: Loans are optional for customers

### Data Quality Rules

#### Referential Integrity
1. **Customer Constraint**: All Account records must reference valid Customer_ID
2. **Account Constraint**: All Transaction records must reference valid Account_ID
3. **Cascade Rules**: Deleting a Customer cascades to related Accounts and Transactions

#### Data Validation
1. **Account Balance**: Current_Balance must equal sum of all related Transaction amounts
2. **Transaction Amount**: Must be non-zero
3. **Date Validation**: Transaction dates cannot be future dates
4. **Account Number**: Must be unique across all accounts

#### Business Rules
1. **Minimum Balance**: Accounts must maintain minimum balance as defined by account type
2. **Transaction Limits**: Daily withdrawal limits apply based on account type
3. **Account Status**: Only active accounts can have transactions
4. **Customer Verification**: New customers require identity verification

### Data Security Requirements

#### Access Control
- **Customer Data**: Access limited to authorized personnel
- **Account Data**: Access based on role and customer relationship
- **Transaction Data**: Audit trail required for all access

#### Data Encryption
- **At Rest**: All sensitive data encrypted using AES-256
- **In Transit**: All data transmission encrypted using TLS 1.2+
- **PII Protection**: Personally Identifiable Information masked in reports

### Data Retention Policy
- **Active Records**: Retain for duration of customer relationship
- **Closed Accounts**: Retain for 7 years after closure
- **Transaction History**: Retain for 7 years
- **Audit Logs**: Retain for 10 years`
  },
  {
    id: "application-landscape",
    title: "Application Landscape Diagram",
    domain: "Application Architecture",
    description: "Overview of application portfolio and integration patterns",
    content: `# Application Landscape - Insurance Claims System

## Application Portfolio Overview

### Core Applications

#### Customer Relationship Management (CRM)
- **Purpose**: Customer data management and interaction tracking
- **Technology**: Salesforce Platform
- **Integration**: REST APIs to Policy Management and Claims System
- **Users**: Customer Service, Sales, Marketing

#### Policy Management System
- **Purpose**: Policy lifecycle management and administration
- **Technology**: Java EE, Oracle Database
- **Integration**: SOAP web services to CRM and Billing
- **Users**: Underwriting, Policy Administration

#### Claims Management System
- **Purpose**: Claims processing and settlement
- **Technology**: .NET Framework, SQL Server
- **Integration**: Message queues to Document Management
- **Users**: Claims Adjusters, Managers

#### Billing and Payments
- **Purpose**: Premium billing and payment processing
- **Technology**: Mainframe COBOL, IBM DB2
- **Integration**: Batch processing to Policy Management
- **Users**: Billing Department, Customers

#### Document Management
- **Purpose**: Document storage and retrieval
- **Technology**: SharePoint, Azure Blob Storage
- **Integration**: File shares and APIs to all applications
- **Users**: All departments

### Integration Architecture

#### API Gateway
- **Purpose**: Centralized API management and security
- **Technology**: Apigee, Azure API Management
- **Function**: Authentication, rate limiting, monitoring

#### Enterprise Service Bus (ESB)
- **Purpose**: Message routing and transformation
- **Technology**: MuleSoft, IBM Integration Bus
- **Function**: Protocol conversion, data mapping

#### Data Integration
- **Purpose**: Data synchronization across systems
- **Technology**: Informatica, Azure Data Factory
- **Function**: ETL processes, data quality

### Integration Patterns

#### Synchronous Integration
- **Pattern**: REST API calls for real-time data access
- **Use Cases**: Customer lookup, policy validation
- **Performance**: Sub-second response times required

#### Asynchronous Integration
- **Pattern**: Message queues for decoupled processing
- **Use Cases**: Document processing, notifications
- **Technology**: Azure Service Bus, RabbitMQ

#### Batch Integration
- **Pattern**: Scheduled data transfers
- **Use Cases**: End-of-day processing, reporting
- **Schedule**: Nightly runs, weekend processing

### Security Architecture

#### Authentication
- **SSO**: Single Sign-On using SAML 2.0
- **Identity Provider**: Azure Active Directory
- **Multi-factor**: Required for sensitive operations

#### Authorization
- **RBAC**: Role-Based Access Control
- **Permissions**: Fine-grained access control
- **Audit**: All access logged and monitored

#### Data Protection
- **Encryption**: TLS 1.3 for data in transit
- **Masking**: Sensitive data masked in non-production
- **Tokenization**: Credit card data tokenized

### Application Modernization Strategy

#### Microservices Migration
- **Target**: Break monolithic applications into services
- **Priority**: Claims System first, then Policy Management
- **Benefits**: Improved scalability, faster deployment

#### Cloud Migration
- **Strategy**: Hybrid cloud approach
- **Platform**: Azure for new applications
- **Legacy**: Maintain on-premises for mainframe systems

#### API-First Design
- **Approach**: Design APIs before implementation
- **Standards**: OpenAPI 3.0 specification
- **Governance**: API review and approval process

### Monitoring and Observability

#### Application Performance Monitoring (APM)
- **Tools**: Dynatrace, Application Insights
- **Metrics**: Response time, throughput, error rates
- **Alerts**: Automated alerts for performance issues

#### Log Management
- **Centralization**: ELK Stack for log aggregation
- **Analysis**: Pattern detection and anomaly identification
- **Retention**: 90 days for operational logs

#### Business Intelligence
- **Dashboards**: Real-time operational dashboards
- **Reports**: Weekly and monthly business reports
- **Analytics**: Customer behavior and trend analysis`
  },
  {
    id: "infrastructure-blueprint",
    title: "Infrastructure Blueprint",
    domain: "Technology Architecture",
    description: "Cloud infrastructure design for enterprise deployment",
    content: `# Infrastructure Blueprint - Cloud Migration

## Overview
This document provides the technical infrastructure blueprint for migrating enterprise applications to a hybrid cloud environment.

## Cloud Architecture

### Multi-Cloud Strategy
- **Primary Cloud**: Microsoft Azure (80% of workloads)
- **Secondary Cloud**: AWS (20% of workloads)
- **On-Premises**: Legacy systems and data sovereignty requirements

### Network Architecture

#### Connectivity
- **VPN**: Site-to-site VPN for secure connectivity
- **ExpressRoute**: Dedicated private connection to Azure
- **Direct Connect**: Dedicated connection to AWS
- **SD-WAN**: Software-defined networking for branch offices

#### Network Segmentation
- **Public Subnet**: Web servers and DMZ
- **Application Subnet**: Application servers
- **Database Subnet**: Database servers (no internet access)
- **Management Subnet**: Administrative access only

#### Security Zones
- **Zone 1**: Internet-facing applications
- **Zone 2**: Internal applications
- **Zone 3**: Sensitive data and systems
- **Zone 4**: Administrative and management

### Compute Infrastructure

#### Virtual Machines
- **Standard VMs**: General-purpose workloads
- **Memory-Optimized**: Database and caching systems
- **GPU Instances**: Machine learning and analytics
- **Burstable VMs**: Development and testing

#### Container Platform
- **Kubernetes**: Container orchestration
- **Azure Kubernetes Service (AKS)**: Managed Kubernetes
- **Amazon EKS**: AWS Kubernetes service
- **Container Registry**: Private image repository

#### Serverless Computing
- **Azure Functions**: Event-driven compute
- **AWS Lambda**: Serverless functions
- **API Management**: Serverless API gateway

### Storage Architecture

#### Block Storage
- **SSD Storage**: High-performance applications
- **HDD Storage**: Cost-effective for large datasets
- **Premium Storage**: Mission-critical applications

#### Object Storage
- **Azure Blob Storage**: Unstructured data storage
- **Amazon S3**: Scalable object storage
- **Cold Storage**: Long-term archival storage

#### Database Storage
- **Managed Databases**: Azure SQL, Amazon RDS
- **NoSQL**: Cosmos DB, DynamoDB
- **In-Memory**: Redis for caching

### Security Infrastructure

#### Identity and Access Management
- **Azure AD**: Primary identity provider
- **AWS IAM**: AWS-specific access management
- **Federation**: SAML-based federation between clouds

#### Network Security
- **Firewalls**: Next-generation firewalls
- **Web Application Firewall (WAF)**: Application-layer protection
- **DDoS Protection**: Distributed denial-of-service protection

#### Data Security
- **Encryption**: AES-256 for data at rest and in transit
- **Key Management**: Azure Key Vault, AWS KMS
- **Data Loss Prevention**: DLP policies and monitoring

### Monitoring and Management

#### Infrastructure Monitoring
- **Azure Monitor**: Azure resource monitoring
- **CloudWatch**: AWS resource monitoring
- **Prometheus**: Open-source monitoring
- **Grafana**: Visualization and dashboards

#### Log Management
- **Log Analytics**: Centralized log collection
- **CloudTrail**: AWS API logging
- **Activity Log**: Azure resource activity

#### Backup and Recovery
- **Azure Backup**: Cloud-native backup service
- **AWS Backup**: Unified backup service
- **Disaster Recovery**: Site Recovery for business continuity

## Deployment Strategy

### Infrastructure as Code
- **Terraform**: Multi-cloud infrastructure provisioning
- **ARM Templates**: Azure Resource Manager templates
- **CloudFormation**: AWS infrastructure templates
- **Ansible**: Configuration management

### CI/CD Pipeline
- **Azure DevOps**: Primary CI/CD platform
- **Jenkins**: Open-source automation server
- **GitLab CI**: GitLab-native CI/CD
- **GitHub Actions**: GitHub-based automation

### Container Deployment
- **Helm**: Kubernetes package manager
- **Kustomize**: Kubernetes configuration management
- **ArgoCD**: GitOps deployment tool
- **Flux**: Continuous delivery for Kubernetes

## Performance and Scalability

### Auto-Scaling
- **Horizontal Scaling**: Automatic instance scaling
- **Vertical Scaling**: Instance size adjustment
- **Load Balancing**: Application Load Balancer, Network Load Balancer

### Caching Strategy
- **CDN**: Content delivery network for static assets
- **Redis**: In-memory caching for applications
- **Application Caching**: Local application caching

### Database Optimization
- **Read Replicas**: Database read scaling
- **Sharding**: Database horizontal partitioning
- **Indexing**: Performance optimization

## Cost Optimization

### Resource Management
- **Right-Sizing**: Match resources to workload requirements
- **Reserved Instances**: Commit to long-term usage for discounts
- **Spot Instances**: Use for fault-tolerant workloads

### Monitoring and Governance
- **Cost Analysis**: Regular cost review and optimization
- **Budgets**: Set and monitor cost budgets
- **Tagging**: Resource tagging for cost allocation

### Automation
- **Scheduling**: Start/stop non-production resources
- **Optimization**: Automated resource optimization
- **Alerts**: Cost threshold alerts

## Compliance and Governance

### Regulatory Compliance
- **SOC 2**: Security controls compliance
- **HIPAA**: Healthcare data protection
- **PCI DSS**: Payment card industry standards
- **GDPR**: Data protection regulation

### Security Controls
- **Vulnerability Scanning**: Regular security assessments
- **Penetration Testing**: Authorized security testing
- **Security Monitoring**: Continuous security monitoring

### Governance Framework
- **Policy as Code**: Infrastructure policy automation
- **Compliance Monitoring**: Automated compliance checking
- **Audit Trails**: Complete audit logging`
  }
]

export default documents