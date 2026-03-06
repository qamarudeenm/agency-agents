# 🤖 Qwen Code Agent Setup Guide

This guide helps you integrate **The Agency** agents with Qwen Code for personalized AI assistance.

---

## 🎯 Quick Setup (Recommended)

### Option 1: Copy All Agents to Qwen Skills

```bash
# Run the setup script
bash qwen-agents/install-agents.sh
```

This will:
1. Create individual skill files in `~/.qwen/skills/`
2. Each agent becomes an activatable skill
3. You can then activate any agent in your Qwen conversations

### Option 2: Use as Reference Prompts

Keep agents in this directory and reference them manually:

```bash
# View any agent
cat engineering/engineering-frontend-developer.md

# Copy an agent's content to use as a system prompt
cat engineering/engineering-frontend-developer.md | pbcopy  # macOS
cat engineering/engineering-frontend-developer.md | xclip -selection clipboard  # Linux
```

---

## 📋 Available Agents by Division

### 💻 Engineering (7 agents)
- `engineering-frontend-developer` - React/Vue/Angular, UI implementation
- `engineering-backend-architect` - API design, database, scalability
- `engineering-mobile-app-builder` - iOS/Android, React Native, Flutter
- `engineering-ai-engineer` - ML models, deployment, AI integration
- `engineering-devops-automator` - CI/CD, infrastructure, cloud ops
- `engineering-rapid-prototyper` - Fast POC, MVPs
- `engineering-senior-developer` - Laravel/Livewire, advanced patterns

### 🎨 Design (7 agents)
- `design-ui-designer` - Visual design, component libraries
- `design-ux-researcher` - User testing, behavior analysis
- `design-ux-architect` - Technical architecture, CSS systems
- `design-brand-guardian` - Brand identity, consistency
- `design-visual-storyteller` - Visual narratives, multimedia
- `design-whimsy-injector` - Personality, delight, playful interactions
- `design-image-prompt-engineer` - AI image generation prompts

### 📢 Marketing (8 agents)
- `marketing-growth-hacker` - Rapid user acquisition, viral loops
- `marketing-content-creator` - Multi-platform content strategy
- `marketing-twitter-engager` - Real-time engagement
- `marketing-tiktok-strategist` - Viral content, algorithm optimization
- `marketing-instagram-curator` - Visual storytelling
- `marketing-reddit-community-builder` - Authentic engagement
- `marketing-app-store-optimizer` - ASO, conversion optimization
- `marketing-social-media-strategist` - Cross-platform strategy

### 📊 Product (3 agents)
- `product-sprint-prioritizer` - Agile planning, feature prioritization
- `product-trend-researcher` - Market intelligence, competitive analysis
- `product-feedback-synthesizer` - User feedback analysis

### 🎬 Project Management (5 agents)
- `project-management-studio-producer` - High-level orchestration
- `project-management-project-shepherd` - Cross-functional coordination
- `project-management-studio-operations` - Day-to-day efficiency
- `project-management-experiment-tracker` - A/B tests, hypothesis validation
- `project-manager-senior` - Realistic scoping, task conversion

### 🧪 Testing (7 agents)
- `testing-evidence-collector` - Screenshot-based QA, visual proof
- `testing-reality-checker` - Evidence-based certification
- `testing-test-results-analyzer` - Test evaluation, metrics analysis
- `testing-performance-benchmarker` - Performance testing, optimization
- `testing-api-tester` - API validation, integration testing
- `testing-tool-evaluator` - Technology assessment, tool selection
- `testing-workflow-optimizer` - Process analysis, workflow improvement

### 🛟 Support (6 agents)
- `support-support-responder` - Customer service, issue resolution
- `support-analytics-reporter` - Data analysis, dashboards
- `support-finance-tracker` - Financial planning, budget management
- `support-infrastructure-maintainer` - System reliability
- `support-legal-compliance-checker` - Compliance, regulations
- `support-executive-summary-generator` - C-suite communication

### 🥽 Spatial Computing (6 agents)
- `xr-interface-architect` - Spatial interaction design, immersive UX
- `macos-spatial-metal-engineer` - Swift, Metal, high-performance 3D
- `xr-immersive-developer` - WebXR, browser-based AR/VR
- `xr-cockpit-interaction-specialist` - Cockpit-based controls
- `visionos-spatial-engineer` - Apple Vision Pro development
- `terminal-integration-specialist` - Terminal integration, CLI tools

### 🎯 Specialized (6 agents)
- `agents-orchestrator` - Multi-agent coordination, workflow management
- `data-analytics-reporter` - Business intelligence, data insights
- `lsp-index-engineer` - Language Server Protocol, code intelligence
- `sales-data-extraction-agent` - Excel monitoring, sales metrics
- `data-consolidation-agent` - Sales data aggregation, dashboards
- `report-distribution-agent` - Automated report delivery

---

## 💬 How to Use Agents in Qwen

### Activate a Single Agent

```
Hey Qwen, activate Frontend Developer mode. I need help building a React component with TypeScript.
```

```
Activate Backend Architect mode. Let's design a scalable microservices architecture.
```

### Activate Multiple Agents (Orchestration)

```
I'm building a startup MVP. Activate:
1. Frontend Developer - for the React app
2. Backend Architect - for API and database
3. UI Designer - for component design
4. Growth Hacker - for user acquisition planning
```

### Use Agents for Specific Tasks

```
@testing-reality-checker Review this code for production readiness.
```

```
@design-whimsy-injector Add some delightful micro-interactions to this UI.
```

---

## 🔧 Advanced Usage

### Create Custom Agent Combinations

Create your own team compositions in `qwen-agents/teams/`:

```markdown
# Startup Launch Team
- Frontend Developer
- Backend Architect
- UI Designer
- Growth Hacker
- Project Shepherd
```

### Chain Agent Workflows

```
1. @product-trend-researcher → Research market opportunities
2. @backend-architect → Design technical solution
3. @frontend-developer → Build the UI
4. @testing-reality-checker → Verify production readiness
5. @growth-hacker → Plan user acquisition
```

---

## 📝 Best Practices

1. **Be Specific**: Tell agents exactly what you need
2. **Provide Context**: Share relevant files, constraints, goals
3. **Use Success Metrics**: Ask agents to define measurable outcomes
4. **Iterate**: Refine agent outputs through conversation
5. **Combine Agents**: Use multiple specialists for complex projects

---

## 🎯 Example Workflows

### Building a Feature

```
1. @product-sprint-prioritizer - Plan the feature scope
2. @ui-designer - Design the interface
3. @frontend-developer - Implement the UI
4. @backend-architect - Build the API
5. @testing-evidence-collector - Verify the implementation
6. @testing-reality-checker - Production readiness check
```

### Marketing Campaign

```
1. @content-creator - Develop campaign content
2. @twitter-engager - Twitter strategy
3. @instagram-curator - Visual content
4. @reddit-community-builder - Community engagement
5. @analytics-reporter - Track performance
```

### Full Product Discovery

See `examples/nexus-spatial-discovery.md` for a complete example of 8 agents working in parallel.

---

## 🐛 Troubleshooting

### Agent Not Responding Correctly
- Ensure you're activating the right agent for the task
- Provide more context about your specific needs
- Reference the agent's deliverables from their markdown file

### Want to Customize an Agent
1. Copy the agent file to `qwen-agents/custom/`
2. Modify the personality, workflows, or deliverables
3. Use your custom version in Qwen

---

## 📚 Resources

- [Main README](../README.md) - Full agency overview
- [Examples](../examples/) - Multi-agent workflow examples
- [Contributing](../CONTRIBUTING.md) - How to add new agents

---

<div align="center">

**🎭 Your AI Dream Team is Ready! 🎭**

Start with: `Activate [Agent Name] mode and help me...`

</div>
