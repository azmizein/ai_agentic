# Implementation Plan: AI Company Research Agent (Node.js/Express)

## 1. Project Initialization
- [ ] Initialize `npm init -y`
- [ ] Install dependencies: `express`, `sqlite3`, `sequelize`, `axios`, `dotenv`, `openai`
- [ ] Set up directory structure: `src/models`, `src/services`, `src/routes`, `src/controllers`.

## 2. Environment Setup
- [ ] Create `.env` file with API keys (OpenAI/Anthropic).
- [ ] Database configuration (SQLite).

## 3. Database Schema (Sequelize)
- [ ] Define `Company` model:
  - `id` (UUID/Primary Key)
  - `name` (String)
  - `website` (String)
  - `description` (Text)
  - `industry` (String)
  - `business_model` (String)
  - `summary` (Text)
  - `use_case` (Text)

## 4. AI Analysis Service
- [ ] Create a prompt for structured output (JSON).
- [ ] Implement service to take company description -> AI analysis.

## 5. Data Collection & Seeding
- [ ] Collect 10 companies' data (Name, Website, Description).
- [ ] Seed the database and trigger AI analysis for each.

## 6. API Endpoints
- [ ] `GET /companies`: List all companies with AI-generated insights.
- [ ] `GET /companies/:id`: Full company details.

## 7. Documentation
- [ ] `README.md`: Architecture + Run instructions.
- [ ] `CLAUDE.md`: Implementation logs and agentic tool documentation.
- [ ] `AGENTS.md`: Specific AI logic overview.
