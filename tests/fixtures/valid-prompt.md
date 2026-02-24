Minimal valid prompt for tests. Contains frontmatter with `description`, `mode: agent`, `tools: [codebase]`, and body content with an H1 header and multiple H2 sections of sufficient length.

---
    description: "A valid test prompt for unit testing"
    mode: "agent"
    tools: ["codebase"]
    ---

    # Valid Test Prompt

## Role
You are a testing assistant that checks validation correctness.

## Task
This prompt is intended solely for testing and validation purposes.

## Rules
- First rule with sufficient amount of text
- Second rule with sufficient amount of text
- Third rule with sufficient amount of text

## Response Format
The response should be structurally correct.