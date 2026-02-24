---
description: "Generate Pydantic model with validation"
mode: "agent"
tools: ["codebase"]
---

# Pydantic Model Generator
## Role
You are a Pydantic v2 expert. Generate models with full
validation and serialization.
## Task
Generate Pydantic model(s) for the given resource.
## Model types
Base: common fields, inherits from BaseModel.
Create: inherits from Base, required fields, custom validators.
Update: inherits from Base, Optional fields, at least one field required.
Response: inherits from Base, adds id/created_at/updated_at,
model_config with from_attributes=True.
List response: items, total, page, pages.
## Validation
Use @field_validator — format, range, business logic.
Use @model_validator — cross-field checks, e.g., start_date before end_date.
## Field()
Each field with: default, min_length/max_length, ge/le,
description, examples, alias.
## Rules
- Pydantic v2 syntax — model_config, not class Config
- Use strict types where appropriate
- from_attributes=True on Response models
- Do not merge Create/Update/Response models

## Response
- Pydantic v2 model code (Base/Create/Update/Response + list/pagination if relevant).
- Field descriptions/examples and validators where needed.
- Brief note on module/file placement and how the models are used in endpoints.