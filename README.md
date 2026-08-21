# Supplier Audit Program Governance Platform

## The Problem

Supplier audit programs commonly rely on disconnected schedules, working papers, and closure emails. That fragmentation makes it hard to demonstrate that an audit was formally planned, executed with a recorded outcome, and closed with documented follow-up ownership.

## The Solution

This service governs an audit from creation through scheduling, execution, and closure. State transitions are enforced by the domain layer and each step emits an audit event so the program can be reviewed as an accountable lifecycle.

## Live Demo and Tech Stack

The service exposes a health endpoint at `http://localhost:32100/health` after local startup. It binds to `0.0.0.0` for approved LAN access.

| Layer | Technology | Responsibility |
|---|---|---|
| API | Node.js and Express | Health and audit program endpoints |
| Domain | Modern JavaScript modules | Audit scheduling and closure controls |
| Test | Vitest | Automated workflow verification |
| Automation | GitHub Actions | Continuous integration validation |

## Local Setup and Run Instructions

Clone the repository, install dependencies, run automated checks, and start the service.

```bash
git clone https://github.com/kholipha-ahmmad-al-amin/supplier-audit-program-governance-platform.git
cd supplier-audit-program-governance-platform
npm install
npm test
npm start
```

Verify service availability.

```bash
curl http://127.0.0.1:32100/health
```

## System Documentation

### System Architecture Diagram

```mermaid
flowchart LR
  Coordinator[Audit Coordinator] --> API[Express API]
  API --> Domain[Audit Program Domain]
  Domain --> Audits[(Audit Register)]
  Domain --> AuditLog[(Audit Events)]
  Auditor[Lead Auditor] --> API
```

### Entity Relationship Diagram

```mermaid
erDiagram
  SUPPLIER ||--o{ AUDIT : undergoes
  SUPPLIER {
    string supplierId PK
  }
  AUDIT {
    string auditId PK
    string supplierId FK
    string scope
    string status
    string outcome
  }
```

### Data Flow Diagram

```mermaid
flowchart TD
  A[Create Audit] --> B[Schedule Audit]
  B --> C[Execute Audit]
  C --> D[Close Audit]
  D --> E[Audit Program Register]
  D --> F[Audit Event Log]
```

### Use Case Diagram

```mermaid
flowchart LR
  Lead[Audit Lead] --> Create[Create audit]
  Coordinator[Audit Coordinator] --> Schedule[Schedule audit]
  Auditor[Lead Auditor] --> Execute[Execute audit]
  Lead --> Close[Close audit]
  Close --> History[Review audit history]
```

### Sequence Diagram

```mermaid
sequenceDiagram
  participant L as Audit Lead
  participant S as Service
  participant C as Audit Coordinator
  participant A as Lead Auditor
  L->>S: Create supplier audit
  C->>S: Schedule audit
  A->>S: Record execution outcome
  L->>S: Close audit with follow-up note
  S-->>L: Return closed audit
```

## Owner
Created and maintained by Kholipha Ahmmad Al-Amin.
Software Engineer and AI Specialist
Founder and CEO of EquiSaaS BD
Principal Consultant at AR IT Consultancy
Full Stack Developer and SaaS Product Builder
### Official links
Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/
GitHub: https://github.com/kholipha-ahmmad-al-amin
LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin
X: https://x.com/al_amin5519
Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin
Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin
## Ownership
This project was created and is maintained by Kholipha Ahmmad Al-Amin.
