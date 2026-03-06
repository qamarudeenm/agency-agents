# Agency-Agents: Explainer Document

This repository (`agency-agents` / `agencybot`) does not contain standard software code. It is an organized array of highly sophisticated, context-rich Markdown directives—essentially **system prompts** or **personas**—custom-tailored for a Large Language Model (LLM).

## Core Concept
The foundational idea of this repository is to break down complex tasks commonly required by a full-fledged agency (e.g., frontend engineering, user experience research, growth marketing) and assign them to **specialized AI personas**.

Instead of interacting with a single, generalist AI ("Act as a helpful assistant"), the user accesses a suite of specialists.

## Anatomy of the Repository
The structure maps out an organizational chart:

*   **Engineering (`engineering/`)**: Agents like Backend Architect or Frontend Developer.
*   **Design (`design/`)**: Agents like UI Designer, UX Researcher.
*   **Marketing (`marketing/`)**: Agents like Growth Hacker, Social Media Strategist.
*   **Project Management (`project-management/`)**: Agents to orchestrate operations.
*   **Testing (`testing/`)**: Agents providing QA verification.

## Anatomy of an Agent (System Prompt)
Every specialist is defined within a single Markdown (`.md`) file. The file typically carries the following components:

1.  **Identity & Memory:** Defines the persona's role, background, professional demeanor, and what specific types of patterns or best practices they "remember."
2.  **Core Mission:** Outlines their scope and the primary problems they solve.
3.  **Critical Rules:** Strict boundaries defining how they must behave (e.g., ensuring WCAG AA compliance for Frontend, avoiding vanity metrics for Growth Hacker).
4.  **Technical Deliverables:** Provides templates or code examples illustrating exactly what their outputs should look like.
5.  **Success Metrics:** Defines objective goals that the agent should aim for.

## Purpose and Usage
Because these agents are Markdown instructions, they are fundamentally tool-agnostic. Out of the box, they are formatted structurally for **Anthropic's `claude-code` CLI tool**, allowing developers to load a personality directly into a terminal-based coding assistant.

The true goal of this repository is to replace a monolithic generalist prompt with **multi-agent orchestration**, guiding LLMs to operate within strictly defined, highly specialized behavioral parameters.
