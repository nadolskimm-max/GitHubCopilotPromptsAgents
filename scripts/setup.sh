#!/bin/bash
# One-time setup script. Verifies Node.js 18+, installs dependencies (`npm ci`),
# builds TypeScript, validates prompts, runs tests, configures Husky git hooks,
# and links the CLI globally.
   
set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m'

echo ""
echo -e "${BOLD}${CYAN}Prompt Library — Setup${NC}"
echo "══════════════════════════════════════"

# Check Node.js 18+
if ! command -v node &> /dev/null; then
  echo -e "${RED}✗ Node.js not found${NC}"
  exit 1
fi
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
  echo -e "${RED}✗ Node.js 18+ required (found: $(node -v))${NC}"
  exit 1
fi
echo -e "${GREEN}✓${NC} Node.js $(node -v)"

# Install dependencies
echo -e "${CYAN}Installing dependencies...${NC}"
npm ci

# Build
echo -e "${CYAN}Building TypeScript...${NC}"
npm run build

# Validate prompts
echo -e "${CYAN}Validating prompts...${NC}"
npm run validate

# Run tests
echo -e "${CYAN}Running tests...${NC}"
npm test -- --run

# Configure git hooks
echo -e "${CYAN}Setting up git hooks...${NC}"
npx husky || true

# Link CLI
echo -e "${CYAN}Linking CLI...${NC}"
npm link 2>/dev/null || echo "  (run 'sudo npm link' if needed)"

echo ""
echo -e "${BOLD}${GREEN}✅ Setup complete!${NC}"
echo ""
echo "  prompts list          — List all prompts"
echo "  prompts search \"...\"  — Search"
echo "  prompts validate      — Validate"
echo "  prompts interactive   — TUI mode"
