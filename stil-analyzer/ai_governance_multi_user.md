# Collaborative AI Governance & Traceability Specification

This document details how the AI Governance and dynamic tracking framework operates when multiple engineers collaborate on the Semiconductor STIL Analyzer project.

---

## 1. Overview of Multi-User Governance

When multiple developers work on the same repository, static files alone cannot differentiate who is currently running the development server or making modifications. 

This project solves this by combining **Static AI Prompt Logs** with a **Dynamic Environment Tracking Engine**:

```
 ┌────────────────────────────────────────────────────────┐
 │                   Collaborator PC                      │
 └──────────────────────────┬─────────────────────────────┘
                            │
                            ▼
 ┌────────────────────────────────────────────────────────┐
 │              Node.js Server (server.js)                │
 ├────────────────────────────────────────────────────────┤
 │  - Reads OS Env (process.env.USERNAME)                 │
 │  - Queries Git config (git config user.name)           │
 │  - Scans workspace file changes (fs.statSync)          │
 │  - Extracts recent project commits (git log)           │
 └──────────────────────────┬─────────────────────────────┘
                            │
                            ▼
 ┌────────────────────────────────────────────────────────┐
 │           UI Dashboard (AI GOVERNANCE Tab)             │
 ├────────────────────────────────────────────────────────┤
 │  - Displays active editor and session metrics          │
 │  - Updates last-saved timestamp in real-time           │
 │  - Appends commit logs dynamically                    │
 └────────────────────────────────────────────────────────┘
```

---

## 2. Dynamic Traceability Mechanisms

### A. Session Identity Detection
The backend server ([server.js](file:///c:/Users/Mohit/.antigravity/stil-analyzer/server.js)) dynamically resolves the current user without hardcoding configurations:
1. **Operating System User**: Queries `process.env.USERNAME` (Windows) or `process.env.USER` (macOS/Linux) to identify the active OS profile.
2. **Git User Profile**: Queries the local terminal configuration via `git config user.name` and `git config user.email` to identify which developer credentials are active in the command line.

### B. Real-Time Change Monitoring
When any developer saves changes to the frontend UI (`index.html`, `index.css`), the application logic (`index.js`), or the backend server (`server.js`):
- The server performs a filesystem query (`fs.statSync`) on all four files.
- It finds the newest modification time (`mtime`) and passes it to the frontend.
- The UI instantly displays **Last Source Edit (Workspace)**, indicating exactly when the code was last altered on that PC.

### C. Git Audit Trail Integration
As developers commit and merge changes:
- The backend queries the repository history: `git log -n 15`.
- The dashboard terminal updates automatically, showing an chronological log of who committed what, complete with hash IDs, author names, and timestamps.

---

## 3. Shared AI Prompt Tracking (`ai_governance.md`)

While local changes are resolved dynamically via the Node.js server, the static [ai_governance.md](file:///c:/Users/Mohit/.antigravity/stil-analyzer/ai_governance.md) file serves as the **AI Prompt Audit Trail**:

1. **AI Session Logging**: When any collaborator uses an AI assistant (e.g. Antigravity) to write or modify code, the AI writes its own action into the `ai_governance.md` table.
2. **Creator Attribution**: The AI extracts the active user's name (e.g., "Mohit" or "Friend's Name") and logs it under the **Prompt Creator** column, establishing an immutable trace of which human commanded which AI instruction.

---

## 4. Collaborative Scenario Example

| Scenario | Active Developer | Action Taken | UI Display (AI Governance Tab) | `ai_governance.md` File |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Mohit** | Runs the project on PC-1 | Shows `Mohit` as Active System User | Unchanged |
| **2** | **Alice** | Clones project to PC-2 and runs server | Shows `Alice` as Active System User | Unchanged |
| **3** | **Alice** | Modifies `index.html` (UI styling) | **Last Source Edit** updates to Alice's save time | Unchanged |
| **4** | **Alice** | Commits and pushes changes | Alice's commit appears at the top of the Audit Log terminal | Unchanged |
| **5** | **Alice** | Prompts AI to add a JTAG reset pin | Alice's name and new prompt are appended | Adds new prompt row #385 with Alice as Creator |
