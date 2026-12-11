# Fixora-AI

**AI-Powered Visual Fault Diagnosis & Repair Assistance for Appliances and Machinery**

Fixora-AI is a full-stack, multi-agent platform designed to diagnose faults in household appliances and industrial machinery from uploaded images, assess repair safety risks, guide users through safe troubleshooting steps, connect them with nearby technicians, and maintain digital device health records.

---

## Key Capabilities

1. **Visual Fault Detection** — Analyze uploaded appliance and machinery images to identify visible wear, damage, leaks, overheating, or component failures.
2. **Intelligent Fault Diagnosis** — Multimodal inspection powered by the Gemini Vision API.
3. **Multi-Agent Orchestration** — Coordinated diagnostic, safety, and repair-planning agents built with LangGraph.
4. **Safety Assessment & Risk-Aware Guidance** — Risk classification (electrical, mechanical, thermal, chemical) with clear DIY vs. professional technician recommendations.
5. **Nearby Technician Discovery** — Location-based discovery of qualified repair shops and specialists.
6. **Repair History & Digital Device Health Records** — Longitudinal tracking of past diagnostics, maintenance logs, and service history per device.
7. **Dual Portals** — Dedicated Customer Portal and Repair Shop Portal.

---

## Project Structure

```text
Fixora-AI/
├── Frontend/      # React.js + JavaScript + Vite client application
├── Backend/       # Node.js + Express.js REST API & JWT authentication
├── AI-Service/    # Python + FastAPI + LangGraph + Gemini Vision service
├── Database/      # MySQL schema definitions and seed data scripts
├── Docs/          # Architecture, API, and developer documentation
├── README.md      # Project overview and setup documentation
└── .gitignore     # Git ignore rules for Node.js, Python, and environment files
```

---

## Planned Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React.js, JavaScript, Vite |
| **Backend** | Node.js, Express.js, REST APIs, JWT Authentication |
| **AI Service** | Python, FastAPI, LangGraph, Gemini Vision API |
| **Database** | MySQL (SQL schemas and seed data) |
| **Documentation** | Markdown (System architecture, API specs, development guides) |

---

## Module Responsibilities

- **`Frontend/`** — Customer and Repair Shop web portals built with React.js, JavaScript, and Vite.
- **`Backend/`** — Core application API server built with Node.js and Express.js, handling user authentication (JWT), device records, repair workflows, technician discovery, and integration with the database and AI service.
- **`AI-Service/`** — Dedicated Python FastAPI microservice orchestrating multi-agent workflows via LangGraph and performing multimodal image fault analysis via the Gemini Vision API.
- **`Database/`** — Relational database layer containing MySQL schema definitions, migrations/SQL scripts, and initial seed data.
- **`Docs/`** — Technical documentation covering system architecture, API contracts, and local development workflows.

---

## Status

Initial repository structure prepared. Application setup and feature implementation will proceed step by step, starting with the `Frontend/` module.
