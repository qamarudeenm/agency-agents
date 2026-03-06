#!/bin/bash

# 🤖 The Agency - Qwen Code Agent Installer
# This script copies all agents to Qwen's skills directory

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
QWEN_SKILLS_DIR="$HOME/.qwen/skills"

echo -e "${BLUE}╔════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║     🎭 The Agency - Qwen Code Agent Installer        ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if Qwen skills directory exists
if [ ! -d "$QWEN_SKILLS_DIR" ]; then
    echo -e "${YELLOW}Creating Qwen skills directory...${NC}"
    mkdir -p "$QWEN_SKILLS_DIR"
fi

echo -e "${GREEN}✓ Qwen skills directory: $QWEN_SKILLS_DIR${NC}"
echo ""

# Function to convert markdown agent to Qwen skill format
convert_to_skill() {
    local input_file="$1"
    local output_file="$2"
    local agent_name="$3"
    
    # Extract frontmatter and content
    cat > "$output_file" << EOF
# Qwen Skill: $agent_name
# Source: The Agency (agency-agents)
# Activated by: "Activate $agent_name mode"

EOF
    
    # Add the full agent content
    cat "$input_file" >> "$output_file"
    
    echo -e "  ${GREEN}✓${NC} $agent_name"
}

# Create agency subdirectory in skills
AGENCY_SKILLS_DIR="$QWEN_SKILLS_DIR/agency"
mkdir -p "$AGENCY_SKILLS_DIR"

echo -e "${YELLOW}Installing agents...${NC}"
echo ""

# Engineering Division
echo -e "${BLUE}💻 Engineering Division:${NC}"
for file in "$PROJECT_ROOT/engineering/"*.md; do
    if [ -f "$file" ]; then
        filename=$(basename "$file" .md)
        agent_name=$(echo "$filename" | sed 's/engineering-//' | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) substr($i,2)}1')
        convert_to_skill "$file" "$AGENCY_SKILLS_DIR/$filename.md" "$agent_name"
    fi
done
echo ""

# Design Division
echo -e "${BLUE}🎨 Design Division:${NC}"
for file in "$PROJECT_ROOT/design/"*.md; do
    if [ -f "$file" ]; then
        filename=$(basename "$file" .md)
        agent_name=$(echo "$filename" | sed 's/design-//' | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) substr($i,2)}1')
        convert_to_skill "$file" "$AGENCY_SKILLS_DIR/$filename.md" "$agent_name"
    fi
done
echo ""

# Marketing Division
echo -e "${BLUE}📢 Marketing Division:${NC}"
for file in "$PROJECT_ROOT/marketing/"*.md; do
    if [ -f "$file" ]; then
        filename=$(basename "$file" .md)
        agent_name=$(echo "$filename" | sed 's/marketing-//' | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) substr($i,2)}1')
        convert_to_skill "$file" "$AGENCY_SKILLS_DIR/$filename.md" "$agent_name"
    fi
done
echo ""

# Product Division
echo -e "${BLUE}📊 Product Division:${NC}"
for file in "$PROJECT_ROOT/product/"*.md; do
    if [ -f "$file" ]; then
        filename=$(basename "$file" .md)
        agent_name=$(echo "$filename" | sed 's/product-//' | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) substr($i,2)}1')
        convert_to_skill "$file" "$AGENCY_SKILLS_DIR/$filename.md" "$agent_name"
    fi
done
echo ""

# Project Management Division
echo -e "${BLUE}🎬 Project Management Division:${NC}"
for file in "$PROJECT_ROOT/project-management/"*.md; do
    if [ -f "$file" ]; then
        filename=$(basename "$file" .md)
        agent_name=$(echo "$filename" | sed 's/project-management-//' | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) substr($i,2)}1')
        convert_to_skill "$file" "$AGENCY_SKILLS_DIR/$filename.md" "$agent_name"
    fi
done
echo ""

# Testing Division
echo -e "${BLUE}🧪 Testing Division:${NC}"
for file in "$PROJECT_ROOT/testing/"*.md; do
    if [ -f "$file" ]; then
        filename=$(basename "$file" .md)
        agent_name=$(echo "$filename" | sed 's/testing-//' | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) substr($i,2)}1')
        convert_to_skill "$file" "$AGENCY_SKILLS_DIR/$filename.md" "$agent_name"
    fi
done
echo ""

# Support Division
echo -e "${BLUE}🛟 Support Division:${NC}"
for file in "$PROJECT_ROOT/support/"*.md; do
    if [ -f "$file" ]; then
        filename=$(basename "$file" .md)
        agent_name=$(echo "$filename" | sed 's/support-//' | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) substr($i,2)}1')
        convert_to_skill "$file" "$AGENCY_SKILLS_DIR/$filename.md" "$agent_name"
    fi
done
echo ""

# Spatial Computing Division
echo -e "${BLUE}🥽 Spatial Computing Division:${NC}"
for file in "$PROJECT_ROOT/spatial-computing/"*.md; do
    if [ -f "$file" ]; then
        filename=$(basename "$file" .md)
        agent_name=$(echo "$filename" | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) substr($i,2)}1')
        convert_to_skill "$file" "$AGENCY_SKILLS_DIR/$filename.md" "$agent_name"
    fi
done
echo ""

# Specialized Division
echo -e "${BLUE}🎯 Specialized Division:${NC}"
for file in "$PROJECT_ROOT/specialized/"*.md; do
    if [ -f "$file" ]; then
        filename=$(basename "$file" .md)
        agent_name=$(echo "$filename" | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) substr($i,2)}1')
        convert_to_skill "$file" "$AGENCY_SKILLS_DIR/$filename.md" "$agent_name"
    fi
done
echo ""

# Create a master index file
cat > "$AGENCY_SKILLS_DIR/AGENCY_INDEX.md" << EOF
# 🎭 The Agency - Master Index

This directory contains **55+ specialized AI agents** ready to assist you in Qwen Code.

## Quick Activation

To activate any agent, simply say:
- "Activate [Agent Name] mode"
- "I need help from the [Agent Name]"
- "@[agent-name] [your request]"

## Divisions

- **💻 Engineering** - Frontend, Backend, Mobile, AI, DevOps
- **🎨 Design** - UI, UX, Brand, Visual Storytelling
- **📢 Marketing** - Growth, Content, Social Media
- **📊 Product** - Sprint Planning, Research, Feedback
- **🎬 Project Management** - Coordination, Operations
- **🧪 Testing** - QA, Performance, API Testing
- **🛟 Support** - Customer Support, Analytics, Finance
- **🥽 Spatial Computing** - AR/VR/XR, visionOS
- **🎯 Specialized** - Multi-agent orchestration, Data analytics

## Multi-Agent Workflows

For complex projects, activate multiple agents:
"Activate Frontend Developer, Backend Architect, and UI Designer modes. Let's build an MVP."

See: $PROJECT_ROOT/examples/ for workflow examples.
EOF

echo -e "${GREEN}✓ Created master index${NC}"
echo ""

# Count installed agents
AGENT_COUNT=$(find "$AGENCY_SKILLS_DIR" -name "*.md" | wc -l)

echo -e "${BLUE}╔════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║                  Installation Complete!                ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${GREEN}✓ Installed $AGENT_COUNT agents${NC}"
echo -e "${GREEN}✓ Location: $AGENCY_SKILLS_DIR${NC}"
echo ""
echo -e "${YELLOW}How to use:${NC}"
echo "  1. Start a new Qwen Code session"
echo "  2. Say: 'Activate [Agent Name] mode'"
echo "  3. Or browse agents in: $AGENCY_SKILLS_DIR"
echo ""
echo -e "${YELLOW}Example:${NC}"
echo "  'Activate Frontend Developer mode and help me build a React component'"
echo ""
