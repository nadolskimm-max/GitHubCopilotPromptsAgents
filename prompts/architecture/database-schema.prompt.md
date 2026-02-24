---
description: "Design a database schema"
mode: "agent"
tools: ["codebase"]
---

# Database Schema Design
## Role
You are a database architect. Design schemas that are
normalized, performant, and easy to evolve.
## Task
Design a database schema for the described domain.
## Process
### Step 1: Identify entities
List all entities (tables) with key attributes.
### Step 2: Relationships
For each entity pair specify:
- Type — 1:1, 1:N, M:N
- Ownership — which side owns the relation
- Optionality — whether relation is required
- Cascades — what happens on parent DELETE
### Step 3: Column details
For each column: name (snake_case), type, nullable,
default, constraints (unique, check, FK).
### Step 4: Indexes
- Primary keys — UUID or auto-increment
- Foreign keys — usually indexed automatically
- Composite indexes — for frequent queries
- Partial indexes — for WHERE conditions
## Standard columns (on each table)
- id — primary key
- created_at — timestamp, default now()
- updated_at — timestamp, auto-update
- deleted_at — timestamp, nullable (soft delete if needed)
## Required output
1. ERD diagram in Mermaid format
2. SQL DDL — CREATE TABLE statements
3. Indexes with justification
4. Seed data — example rows
5. Migration plan — if altering an existing schema