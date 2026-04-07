# Jackson Company Research Agent

This is a technical test submission for the **AI Agentic Platform Engineer** position at Jackson Ventures.

The application is an AI-powered company research agent system built using **Node.js**, **Express**, and **SQLite**. It demonstrates how to orchestrate AI-generated work to analyze company information and provide structured insights.

## Features

- **Automated Data Seeding**: Populates the database with 10 tech companies for initial research.
- **AI-Powered Analysis**: Integrates with OpenAI (with mock fallback) to generate:
  - Industry classification.
  - Business model identification.
  - One-sentence summary.
  - Potential use cases.
- **RESTful API**: Endpoints to list and retrieve detailed company insights.
- **Proactive AI Triggering**: Dynamically analyzes companies when their details are requested if they haven't been analyzed yet.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite (managed with Sequelize ORM)
- **AI Integration**: OpenAI SDK (supports fallback to mock data)
- **Tooling**: Nodemon (dev environment), Morgan (logging), Cors (CORS support).

## Key Features

- **🚀 Dynamic Discovery Agent**: Automated research of real-world companies using the GitHub Search API (fetching live names, descriptions, and websites).
- **🧠 Multi-Provider AI Orchestration**: Intelligent model selection (Priority: **Anthropic Claude 3.5 Sonnet** -> Fallback: **OpenAI GPT-4o-mini** -> Final Fallback: **Mock Analyst**).
- **🔎 Real-time Dashboard with Search**: Interactive UI to visualize insights with live search/filter functionality for name and industry.
- **⚡ Proactive Enrichment**: On-demand AI analysis triggered automatically when viewing deep company details.
- **📦 Intelligent Caching**: Cost-optimization strategy implementing memory-based caching to respect public API rate limits.
- **🛠️ Production Ready**: Modular architecture with Sequelize ORM, SQLite database, and comprehensive logging.

## Prerequisites

- [Node.js](https://nodejs.org/) (Version 16 or later recommended)
- [NPM](https://npm.org/)
- [Anthropic API Key](https://console.anthropic.com/) (Optional: System selects this as priority if provided)
- [OpenAI API Key](https://platform.openai.com/) (Optional: System fallbacks to this if provided)

## Getting Started

Follow these steps to set up and run the research agent on your local machine.

### 1. **Clone & Install Dependencies**
```bash
# Clone the repository
git clone <your-repo-link>
cd Jackson

# Install all required packages
npm install
```

### 2. **Environment Configuration**
The system is designed to be **robust**. It will work even without an OpenAI API Key by using a **Mock Mode**.
1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. (Optional) Open `.env` and add your `OPENAI_API_KEY`. If left as default, the system will use a deterministic mock analyst for the research.

### 3. **Run the Application**

There are two primary ways to run the system:

#### **A. Development Mode (Recommended)**
This command is for daily use. It starts the server and **automatically populates the database** using the Discovery Agent if it is currently empty.
```bash
npm run dev
```

#### **B. Manual Data Reset & Seeding**
Use this command if you want to **wipe the database** and trigger a fresh discovery and research phase (e.g., after adding a real API key or to refresh the list of companies from GitHub).
```bash
npm run seed
```

### 4. **Access the Research Dashboard**
Once the server is running, you can access the interactive dashboard at:
> **[http://localhost:3000](http://localhost:3000)**

---

## AI Agentic Workflow

This system employs two specialized agents to fulfill the research requirements:
1.  **Discovery Agent (Data Collection)**: Uses the **GitHub Search API** to fetch 10 real-world technology companies/repositories dynamically. This fulfills the "Public API" requirement by retrieving live names, websites, and descriptions from active tech projects.
2.  **Research Agent (Analysis)**: Analyzes the collected descriptions to generate industry tags, business models, summaries, and potential use cases.

### **Multi-Provider AI Orchestration**
To ensure reliability and performance, the system implements an intelligent model selection logic:
1.  **Anthropic Claude 3.5 Sonnet**: (Priority) Used if an Anthropic API Key is detected.
2.  **OpenAI GPT-4o-mini**: (Secondary) Used if an OpenAI API Key is detected and Claude is unavailable.
3.  **Mock Analyst**: (Fallback) Ensures the system remains functional for demonstration purposes even without external API credentials.

To see the live AI in action after adding your key, simply run: `npm run seed`.

---

## API Endpoints

- **GET `/api/companies`**: Returns the full list of researched companies with insights.
- **GET `/api/companies/:id`**: Returns details for a single company and triggers a proactive research update if not already analyzed.

---

## Agentic Development Process

This project was built using **Claude Code**, an agentic coding assistant from Anthropic. The process involved:
1.  **Requirements Analysis**: Directing the agent to read the PDF test brief.
2.  **Implementation Planning**: Outlining the architecture and folder structure.
3.  **Automated Implementation**: The agent generated the boilerplate, database models, AI services, and business logic.
4.  **Verification**: Using CLI tools and API testing within the agent's environment.

For a detailed log of the agent-human collaboration, please refer to [CLAUDE.md](./CLAUDE.md).
