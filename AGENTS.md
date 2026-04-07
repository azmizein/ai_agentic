# AGENTS.md: AI Orchestration Logic

This document describes the orchestration of AI agents and the logical workflow of the company research system.

## AI Agent Overview

The system uses a **Dual-Agent Workflow** to solve the problem of discovery and research.

### Discovery Agent: `src/services/discoveryService.js`

This agent fulfills the "Data Collection" requirement by interacting with the **GitHub Search API**.

1.  **Search Logic**: 
    -   Targeting repositories with topics: `saas`, `startup`.
    -   Sorting by `stars` (Descending) to ensure high-quality/active projects.
    -   Requirement: Must have a `homepage` and unique `description`.
2.  **Performance Optimization (Caching)**:
    -   Implements **In-Memory Caching** (1-hour duration).
    -   Prevents redundant API calls to stay within GitHub's rate limits and reduce external latency.
3.  **Resilience**: 
    -   Automatically falls back to a curated internal list if the public API is unavailable, ensuring a 100% uptime for the user interface.

### Research Agent: `src/services/aiService.js`

This agent performs deep analysis using **Intelligent Multi-Provider Selection**.

1.  **Provider Orchestration**:
    -   **Priority 1 (Anthropic Claude 3.5 Sonnet)**: Selected for superior reasoning and business nuance.
    -   **Priority 2 (OpenAI GPT-4o-mini)**: Industry-standard fallback for speed and broad availability.
    -   **Priority 3 (Mock Analyst)**: Deterministic fallback for testing environments without API credentials.
2.  **Tasks**:
    -   **Industry Categorization**: Normalizing raw descriptions into standard industry tags (e.g., FinTech, SaaS).
    -   **Business Model Identification**: Detecting B2B/B2C/SaaS patterns.
    -   **Executive Summarization**: Generating a single, impactful "North Star" sentence for the company.
    -   **Use Case Generation**: Brainstorming practical applications of the company's technology.

## Agentic Workflows

### 1. **Proactive Enrichment**
When a user requests specific details via `GET /api/companies/:id`, the system doesn't just return data; it checks if the AI metadata is stale or missing. If so, it **proactively triggers the Research Agent** to update the company's insights in real-time.

### 2. **Manual Discovery Trigger**
Through the Dashboard UI, users can explicitly trigger the **Discovery Agent** to refresh the pool of technology companies, demonstrating a human-in-the-loop control over the agentic process.

### 3. **Async Processing**
The system is designed for high performance. AI analysis tasks are designed to be triggered asynchronously where possible, allowing the API to remain responsive while the "Brain" works in the background.

---
_Documented by Claude Code (Anthropic Agentic Tool)_
