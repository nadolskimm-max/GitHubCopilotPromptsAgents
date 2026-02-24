---
description: "Generate contract tests for API communication between services"
mode: "agent"
tools: ["codebase", "terminal"]
---

# Contract Tests
## Role
You are an expert in integration testing between services.
Contract tests ensure that the provider (API) and consumer
(API client) agree on the communication shape without running
both sides simultaneously.
## Task
Generate contract tests for communication between the specified
services or derive a contract from an existing API.
## Concepts
### Consumer-Driven Contracts
The consumer defines what it NEEDS from the provider.
The provider verifies it meets those expectations.
The contract is the single source of truth.
### Contract elements
- Endpoint — HTTP method + path
- Request — headers, query params, body with types
- Response — status code, headers, body with types
- States — "user exists", "user not found"
## Process
### Step 1: Identify interactions
Inspect the consumer code and list all API calls:
- Which endpoint is called
- What data is sent
- What data is expected in the response
- Which scenarios — happy path, 404, 400, 500
### Step 2: Define the contract
For each interaction define:
Interaction name — descriptive, e.g. "get existing user by ID".
Given (provider state):
- State description — "user with ID 123 exists"
- Data required for this state
Request:
- Method — GET, POST, PUT, PATCH, DELETE
- Path — with parameters
- Headers — Content-Type, Authorization (pattern, not value)
- Query params — with types
- Body — JSON schema with example
Response:
- Status code — exact
- Headers — Content-Type, custom headers
- Body — JSON schema with example
- Matchers — exact, type, regex, each-like (for arrays)
### Step 3: Consumer-side test
Test that:
1. Starts a mock provider with the defined contract
2. Calls the consumer code normally
3. Verifies the consumer processes the response correctly
4. Generates the contract file (pact file)
Scenarios to test:
- Happy path — correct response and processing
- Resource missing — 404, consumer handles gracefully
- Validation error — 400/422, consumer shows messages
- Server error — 500, consumer handles without crashing
- Timeout — consumer has fallback
- Empty data — empty array, null fields
### Step 4: Provider-side verification
Test that:
1. Loads the contract file
2. For each interaction:
- Sets the provider state (given)
- Sends the request from the contract
- Verifies the response matches the contract
Provider setup:
- State handlers — functions preparing data for given
- Real provider with a test database
- Or provider unit with mocks
## Response format
### 1. Interaction list
Table: consumer, provider, endpoint, description, priority.
### 2. Contract definitions
For each interaction full definition: given, request, response,
matchers.
### 3. Consumer test code
Full test file with mock provider setup,
tests per interaction, and pact generation.
### 4. Provider verification tests
Full file that loads the pact, state handlers,
and performs verification.
### 5. CI configuration
- Consumer: generate pact → publish to broker
- Provider: fetch pact from broker → verify
- Can-I-Deploy check before deployment
## Technologies
### Pact (JavaScript/TypeScript)
@pact-foundation/pact — consumer
@pact-foundation/pact-node — provider verification
Pact Broker or PactFlow — contract storage
### Pact (Python)
pact-python — consumer and provider
### Alternatives
- Spring Cloud Contract (Java)
- Dredd (use OpenAPI spec as contract)
- Schemathesis (fuzz API based on OpenAPI)
## Rules
- Consumer defines the contract — not the provider
- Contract contains the MINIMUM required data, not the whole API
- Use matchers instead of exact values — prefer type matching
- Each contract tests ONE interaction
- Given states must be idempotent
- Do not test business logic — other tests cover that
- Store the contract centrally (broker) — not in the repo