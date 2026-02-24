    prompt-library/
    ├── .github/
    │   ├── workflows/
    │   │   ├── ci.yml
    │   │   ├── release.yml
    │   │   └── validate-prompts.yml
    │   ├── PULL_REQUEST_TEMPLATE.md
    │   └── ISSUE_TEMPLATE/
    │       └── bug_report.md
    ├── scripts/
    │   ├── setup.sh
    │   ├── validate-prompts.js
    │   ├── validate-single-prompt.js
    │   ├── sync-catalog.js
    │   ├── generate-changelog.js
    │   ├── benchmark.js
    │   └── verify-completeness.js
    ├── src/
    │   └── cli/
    │       ├── index.ts
    │       ├── types/
    │       │   ├── index.ts
    │       │   └── prompt.ts
    │       ├── utils/
    │       │   ├── config.ts
    │       │   ├── frontmatter.ts
    │       │   ├── catalog.ts
    │       │   ├── formatter.ts
    │       │   └── fs.ts
    │       ├── commands/
    │       │   ├── list.ts
    │       │   ├── search.ts
    │       │   ├── show.ts
    │       │   ├── copy.ts
    │       │   ├── validate.ts
    │       │   ├── init.ts
    │       │   ├── stats.ts
    │       │   ├── interactive.ts
    │       │   ├── export.ts
    │       │   ├── cursor-sync.ts
    │       │   └── diff.ts
    │       └── validators/
    │           ├── index.ts
    │           ├── frontmatter.validator.ts
    │           ├── structure.validator.ts
    │           ├── naming.validator.ts
    │           └── content.validator.ts
    ├── tests/
    │   ├── unit/
    │   │   ├── validators/
    │   │   │   ├── frontmatter.validator.test.ts
    │   │   │   ├── structure.validator.test.ts
    │   │   │   ├── naming.validator.test.ts
    │   │   │   └── content.validator.test.ts
    │   │   ├── utils/
    │   │   │   ├── frontmatter.test.ts
    │   │   │   └── formatter.test.ts
    │   │   └── commands/
    │   │       ├── list.test.ts
    │   │       ├── search.test.ts
    │   │       ├── show.test.ts
    │   │       ├── validate.test.ts
    │   │       ├── stats.test.ts
    │   │       ├── init.test.ts
    │   │       ├── copy.test.ts
    │   │       ├── interactive.test.ts
    │   │       ├── export.test.ts
    │   │       ├── cursor-sync.test.ts
    │   │       └── diff.test.ts
    │   ├── e2e/
    │   │   └── cli-integration.test.ts
    │   └── fixtures/
    │       ├── valid-prompt.md
    │       ├── invalid-frontmatter.md
    │       ├── missing-sections.md
    │       ├── invalid-mode.md
    │       └── catalog.fixture.json
    ├── .eslintrc.json
    ├── .prettierrc
    ├── .editorconfig
    ├── .gitignore
    ├── .husky/
    │   ├── pre-commit
    │   └── pre-push
    ├── Dockerfile
    ├── .dockerignore
    ├── docker-compose.yml
    ├── Makefile
    ├── vitest.config.ts
    ├── vitest.config.e2e.ts
    ├── package.json
    ├── tsconfig.json
    ├── catalog.json
    ├── README.md
    └── CONTRIBUTING.md
