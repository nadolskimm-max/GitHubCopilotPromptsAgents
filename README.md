# Copilot Prompts

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node Version](https://img.shields.io/badge/node-%3E%3D18-green.svg)
![Prompts Count](https://img.shields.io/badge/prompts-77-blueviolet)

Curated collection of development prompts (Markdown + YAML frontmatter) plus a small TypeScript CLI (`prompts`) to browse, validate, export, and sync them.

## 📖 Overview

- **Prompt files** live in `prompts/` and are indexed by `catalog.json`.
- **The CLI source** lives under `src/cli/`.

This repository serves as both a library of prompts and a toolkit for managing them efficiently.

### Current Stats

**77 prompts** across **16 categories**.

Category counts (from `prompts stats --json`):

- `ai` (5)
- `architecture` (4)
- `database` (5)
- `devops` (3)
- `documentation` (3)
- `general` (8)
- `git` (4)
- `mobile` (5)
- `stacks/angular` (5)
- `stacks/go-gin` (5)
- `stacks/java-spring` (5)
- `stacks/nestjs` (7)
- `stacks/nextjs` (5)
- `stacks/python-fastapi` (4)
- `stacks/react` (4)
- `testing` (5)
To see current stats in your checkout:
```bash
npx tsx src/cli/index.ts stats
⚡ Quick StartRequirementsNode.js >= 18InstallationClone the repository and install dependencies:Bashnpm install
Running the CLIYou can run the CLI directly from sources (no build step required):Bash# Show help
npx tsx src/cli/index.ts --help

# List all prompts
npx tsx src/cli/index.ts list
Alternatively, build the published CLI entrypoint:Bashnpm run build
node dist/cli/index.js --help
🛠 CLI CommandsUse --help on any command to see available options.CommandDescriptionExamplelistList all available promptsnpx tsx src/cli/index.ts listsearchSearch prompts by keywordnpx tsx src/cli/index.ts search reviewshowDisplay specific prompt detailsnpx tsx src/cli/index.ts show "Code Review"copyCopy a prompt to a specific filenpx tsx src/cli/index.ts copy "ADR" --output ./adr.mdvalidateValidate integrity of prompt filesnpx tsx src/cli/index.ts validatestatsShow catalog statisticsnpx tsx src/cli/index.ts stats --jsonexportExport prompts to a directorynpx tsx src/cli/index.ts export --output ./outcursor-syncSync prompts with Cursor editornpx tsx src/cli/index.ts cursor-sync --alldiffShow diffsnpx tsx src/cli/index.ts diff --statDeveloper HelperScaffold a new prompt file under prompts/<category>/<name>.prompt.md:Bashnpx tsx src/cli/index.ts init "My New Prompt" --category general
📝 Prompt File Format (.prompt.md)Each prompt is a Markdown file with YAML frontmatter delimited by ---.Example Structure:Markdown---
description: "Short description of what this prompt does"
mode: "agent"   # Options: agent | ask | edit
tools: ["codebase"]
---

# Prompt Title

## Role
You are an expert software architect...

## Task
Your task is to analyze the following code...

## Rules
- Always prioritize security.
- Use TypeScript for examples.

## Response format
Return the response in JSON format.
Content Conventions:Starts with an H1 title (# ...).Contains at least ## Role and ## Task.Prefer explicit constraints under ## Rules.Prefer a clear ## Response format.✅ ValidationEnsure all prompts meet the required standards and structure.CLI-based validation:Bashnpx tsx src/cli/index.ts validate
Script-based validation:Bashnpm run validate
💻 DevelopmentStandard commands for maintaining the repository:Bashnpm run typecheck      # Run TypeScript type checking
npm test               # Run unit and E2E tests
npm run lint           # Lint code
npm run format:check   # Check formatting
📂 Repository LayoutPlaintextcopilot-prompts/
├── prompts/                # Prompt library source (.prompt.md files)
├── catalog.json            # Prompt metadata + indexing
├── src/cli/                # CLI source code
├── scripts/                # Helper scripts (e.g. validation)
├── tests/                  # Unit + E2E tests
├── README.md               # This file
└── CONTRIBUTING.md         # Contribution guidelines
🤝 Contributing We welcome contributions! Please contact me for details. 
Note on README updates: If you add/update prompts or change catalog.json, please keep the README stats in sync by running: Bashnpm run readme: update
npm run readme:check

📄 LicenseMIT
