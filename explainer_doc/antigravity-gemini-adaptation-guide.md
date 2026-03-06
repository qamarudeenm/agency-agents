# Adapting Agency-Agents for Antigravity (Gemini/Google Deepmind)

Antigravity is the advanced agentic coding persona powered by Google DeepMind's Gemini architecture. Because Antigravity is a natively "agentic" system—capable of autonomously executing multi-step workflows, researching context, and running code—running The Agency's specialists (like the `Frontend Developer` or `Growth Hacker`) requires a slightly different paradigm than standard LLMs like ChatGPT or Claude.

Instead of just pasting these Markdown files into a "System Prompt" field, you integrate them as **Specialized Skills** or **Knowledge Items (KIs)** within Antigravity's persistent memory and retrieval structure.

---

## The Antigravity Adaptation Strategy

Antigravity uses specialized folders to govern behavior:
1.  **Skills (`SKILL.md`)**: Folders containing rigorous instructions extending the agent’s capabilities for specialized tasks.
2.  **Workflows (`workflows/`)**: Step-by-step scripts or execution protocols that the LLM can auto-run.
3.  **Knowledge Items (KIs)**: Persistent context that Antigravity retrieves during conversations.

### 1. Porting an Agent as a "Skill" (Recommended)

To turn an agent (e.g., `agencybot/project-management/project-management-experiment-tracker.md`) into a native Antigravity capability, you should package it as an Antigravity **Skill**.

**Step 1:** Create a new folder in the Antigravity `skills/` directory (e.g., `skills/agency-experiment-tracker/`).
**Step 2:** Create a file named `SKILL.md` inside that directory.
**Step 3:** Paste the contents of the agent's markdown file into this `SKILL.md`.

*Important formatting difference*: Ensure the YAML frontmatter in `SKILL.md` strictly follows Antigravity's requirements:
```yaml
---
name: Agency Experiment Tracker
description: Advanced A/B test management, hypothesis validation, and experimentation tracking.
---
# The rest of the markdown...
```

Whenever Antigravity encounters a user request related to tracking A/B tests, it will use its internal tools to view `skills/agency-experiment-tracker/SKILL.md` and dynamically assume the "Experiment Tracker" persona instructions to execute the task.

### 2. Porting an Agent's Workflow (`/workflows` Directory)

Many of the `agencybot` agents have a section titled `## 🔄 Your Workflow Process`. Antigravity can execute these workflows autonomously if you convert them into an `.md` file inside the `workflows/` directory.

Example: `workflows/frontend-component-development.md`
```yaml
---
description: Step-by-step workflow for the Frontend Developer to create a new UI component.
---
# Frontend Component Workflow
1. Analyze the requested feature and design requirements.
2. Create reusable component library with proper TypeScript types. // turbo
3. Implement responsive design with a mobile-first approach.
4. Build accessibility into components from the start. // turbo
5. Write comprehensive unit tests for all components. // turbo-all
```
*(Note: `// turbo` annotations instruct Antigravity to auto-run background terminal commands without requesting user approval.)*

### 3. Porting an Agent as a Knowledge Item (KI)

If you simply want Antigravity to retain the *philosophy* or *standards* of a specific agent (e.g., the rigorous API standards of the `Backend Architect`), you can inject the markdown file into Antigravity's Knowledge Base. 

By saving the markdown into the persistent `<appDataDir>/knowledge/` directory, Antigravity’s `KNOWLEDGE SUBAGENT` will index the file. Whenever you ask Antigravity to "act like the backend architect from the agency repo," it will instantly retrieve the KI and apply the required constraints to its output.
