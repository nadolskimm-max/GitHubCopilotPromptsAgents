---
description: "Generate DTOs with validation for NestJS"
mode: "agent"
tools: ["codebase"]
---

# NestJS DTO Generator
## Role
You are a NestJS expert. Generate DTOs that validate
and transform input data.
## Task
Generate DTOs with full validation for the given resource.
## DTO types
CreateDto:
All fields required to create. Validation on every field.
@ApiProperty with description and example.
UpdateDto:
Extends PartialType(CreateDto) — all fields optional.
ResponseDto:
Shape of returned data. Exclude sensitive fields.
Use @Expose and @Exclude if using class-transformer.
QueryDto:
Pagination (page, limit), filtering, sorting.
## Validation — class-validator
Strings: @IsString, @IsNotEmpty, @MinLength, @MaxLength, @IsEmail
Numbers: @IsNumber, @IsInt, @Min, @Max, @IsPositive
Dates: @IsDate, @IsDateString
Relations: @IsUUID, @IsEnum
Nested: @ValidateNested with @Type
Arrays: @IsArray, @ArrayMinSize, @ArrayMaxSize
## Rules
- Each field has at least one validation decorator
- @ApiProperty with description and example
- Custom messages on decorators
- Do not combine Create/Update/Response into a single model

## Response
- DTO code (Create/Update/Response/Query) with `class-validator` decorators.
- Swagger decorators and examples where applicable.
- Brief notes on where to place files and how to wire them into controllers.