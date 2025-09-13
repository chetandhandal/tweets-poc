# Overview

## Purpose

Deliver a scalable, user-friendly proof of concept (POC) for processing and analyzing approximately 25 million tweets stored in Excel. The system should enable:
- Filtering and sorting in under 2 seconds
- Semantic enrichment
- Intent detection
- Automated tagging

## Goals and Success Metrics

- **Performance:** Typical queries return in less than 2 seconds on 25M records.
- **Accuracy:** Greater than 90% accuracy on semantic enrichment and intent (validated by sampling).
- **Productivity:** Minimal manual tagging; batch automation for at least 80% of items.
- **User Experience:** At least 80% positive feedback from target users.
- **Availability:** 99.9% uptime for the POC environment during the demo window.

## Target Users & Jobs-to-be-Done

- **Data Analysts/Researchers:** Require fast filtering, reliable categorization, and exportable insights.
- **BI Teams:** Need trend detection, sentiment analysis, and code/tag-based reporting.

## Scope (POC)

- **In Scope:**  
  - High-performance filtering and sorting  
  - Semantic and intent extraction  
  - Tag assignment  
  - Import/export functionality  
  - Basic monitoring  
  - GDPR-compliant data handling  
  - Single-VM or cloud POC deployment

- **Out of Scope:**  
  - Real-time streaming ingestion  
  - Multi-tenant RBAC  
  - Production SSO  
  - Advanced alerting/on-call  
  - Offline mobile support

## Constraints

- **Time:** 3 weeks to POC demo
- **Budget:** Limited (optimize for a single VM and open-source solutions)
- **Data:** Excel source; must comply with GDPR and Twitter policy
- **Tech Baseline:** Node.js + Express (CQRS), React UI, SQLite (for POC), with a path to scale

## Rationale

Keep the control plane simple (SQLite) while leveraging a fast, embedded analytics engine for the data plane (DuckDB + Parquet). This approach balances speed, cost, and maintainability within 3 weeks, and provides a clean upgrade path to Postgres or a data warehouse in the future.