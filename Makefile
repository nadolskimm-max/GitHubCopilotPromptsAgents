Definiuje targety dla często używanych operacji. Opis targetów:

- `make install` — npm ci
- `make build` — npm run build
- `make test` — npm run test:run
- `make test-watch` — npm test (tryb watch)
- `make test-e2e` — npm run test:e2e
- `make test-coverage` — npm run test:coverage
- `make lint` — npm run lint
- `make format` — npm run format
- `make typecheck` — npm run typecheck
- `make validate` — npm run validate
- `make sync-catalog` — npx tsx scripts/sync-catalog.js
- `make ci` — uruchamia lint, typecheck, test, validate, build sekwencyjnie
- `make clean` — rm -rf dist coverage node_modules
- `make docker-build` — docker build -t prompt-library .
- `make docker-run` — docker run --rm prompt-library list
Makefile:

    .PHONY: install build test test-watch test-e2e test-coverage lint format typecheck validate sync-catalog ci clean docker-build docker-run

    install:
    	npm ci

    build:
    	npm run build

    test:
    	npm run test:run

    test-watch:
    	npm test

    test-e2e:
    	npm run test:e2e

    test-coverage:
    	npm run test:coverage

    lint:
    	npm run lint

    format:
    	npm run format

    typecheck:
    	npm run typecheck

    validate:
    	npm run validate

    sync-catalog:
    	npx tsx scripts/sync-catalog.js

    ci: lint typecheck test validate build
    	@echo "✅ CI pipeline passed"

    clean:
    	rm -rf dist coverage node_modules

    docker-build:
    	docker build -t prompt-library .

    docker-run:
    	docker run --rm prompt-library list

---
Makefile:

    .PHONY: install build test test-watch test-e2e test-coverage lint format typecheck validate sync-catalog ci clean docker-build docker-run

    install:
    	npm ci

    build:
    	npm run build

    test:
    	npm run test:run

    test-watch:
    	npm test

    test-e2e:
    	npm run test:e2e

    test-coverage:
    	npm run test:coverage

    lint:
    	npm run lint

    format:
    	npm run format

    typecheck:
    	npm run typecheck

    validate:
    	npm run validate

    sync-catalog:
    	npx tsx scripts/sync-catalog.js

    ci: lint typecheck test validate build
    	@echo "✅ CI pipeline passed"

    clean:
    	rm -rf dist coverage node_modules

    docker-build:
    	docker build -t prompt-library .

    docker-run:
    	docker run --rm prompt-library list

---
