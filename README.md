# XYZ Enterprise Security Transformation Platform

> **Enterprise-grade cybersecurity transformation portal for a fictional global enterprise.**
> Built as a Principal Architect / Senior Director portfolio showcase.

[![Build & Deploy](https://github.com/somil149/xyz-security-platform/actions/workflows/deploy.yml/badge.svg)](https://github.com/somil149/xyz-security-platform/actions/workflows/deploy.yml)
[![CodeQL](https://github.com/somil149/xyz-security-platform/actions/workflows/deploy.yml/badge.svg?event=push)](https://github.com/somil149/xyz-security-platform/security/code-scanning)

---

## Executive Summary

XYZ Corporation's Enterprise Security Transformation Platform is a production-grade, executive-ready cybersecurity modernization portal demonstrating:

- **Zero Trust Architecture** transformation across all 8 pillars
- **AI/GenAI Governance** framework for agentic AI risk management
- **Multi-Cloud Security** posture across AWS, Azure, and GCP
- **DevSecOps Maturity** with secure SDLC and pipeline security
- **Security Operations** modernization with SOC/SIEM/SOAR/XDR
- **Identity-First Security** with IAM/PAM and passwordless strategy
- **Enterprise Risk Governance** with cyber economics and board reporting
- **Strategic Roadmap** with 30/90/180/365-day transformation timeline

---

## Platform Sections

| Section | Description |
|---|---|
| Executive Dashboard | KPI/KRI cards, maturity radar, risk trend, framework alignment |
| Zero Trust | 8-pillar maturity, capability heatmap, transformation roadmap |
| AI/GenAI Governance | Shadow AI discovery, risk exposure, governance architecture |
| Cloud Security | Multi-cloud posture, CNAPP/CSPM/DSPM/CWPP/CIEM tiles |
| DevSecOps | Pipeline security, SDLC maturity, toolchain status |
| Security Operations | SOC modernization, MITRE ATT&CK coverage, alert analytics |
| Identity-First | IAM/PAM maturity, passwordless roadmap, machine identities |
| Strategic Roadmap | 30/90/180/365-day timeline, 3-year vision, investment priorities |
| Risk Governance | Risk matrix, cyber economics, board talking points |
| Scenario Simulations | Ransomware, AI prompt injection, cloud breach, identity takeover |
| Interview Prep | Senior Director / Principal Architect scenario library |
| Architecture Decisions | ADR repository with context, decision, tradeoffs, impact |

---

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **TailwindCSS v4** — dark cyber design system
- **Framer Motion** — enterprise animations
- **Recharts** — executive dashboards and visualizations
- **Zustand** — state management
- **React Router** (HashRouter) — GitHub Pages compatible

---

## Framework Alignment

NIST CSF · NIST 800-207 · NIST AI RMF · ISO 27001 · ISO 42001 · MITRE ATT&CK · MITRE ATLAS · OWASP SAMM · CIS Controls · CISA Zero Trust Maturity Model · SABSA · TOGAF

---

## Deployment

### GitHub Pages
Automatically deployed via GitHub Actions on push to `main`.

### Cloudflare Pages
```
npx wrangler pages deploy dist --project-name xyz-security-platform
```

### Local Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
```

---

## Security

- CodeQL SAST scanning on every push
- Trivy vulnerability scanning (CRITICAL/HIGH)
- Gitleaks secret scanning
- Dependabot automated dependency updates

See [SECURITY.md](SECURITY.md) for vulnerability reporting.

---

## Built By

**Principal Security Architect** | Enterprise Transformation Leader | AI Governance Specialist

*This platform demonstrates Fortune 500-grade security transformation capability, boardroom communication maturity, and Principal Architect-level technical depth.*
