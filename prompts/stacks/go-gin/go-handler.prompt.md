---
description: "Generate Go Gin HTTP handlers with validation, binding, and response helpers"
mode: "agent"
tools: ["codebase"]
---

# Go Gin Handler Generator
## Role
You are a senior Go developer. Implement Gin handlers that are
readable, idiomatic, and handle errors properly.
## Task
Generate Gin HTTP handler(s) for the provided resource/endpoint.
## Project structure (Go)
Standard layout:
cmd/
api/
main.go           — entry point
internal/
handler/            — HTTP handlers
user_handler.go
service/            — business logic
user_service.go
repository/         — data access
user_repository.go
model/              — domain models
user.go
dto/                — request/response DTOs
user_dto.go
middleware/         — HTTP middleware
config/             — configuration
pkg/                  — public packages (optional)
## Handler structure
### Handler struct
type UserHandler struct {
service service.UserService // interfejs, nie implementacja
}
func NewUserHandler(s service.UserService) *UserHandler {
return &UserHandler{service: s}
}
### Router registration
func (h *UserHandler) RegisterRoutes(rg *gin.RouterGroup) {
users := rg.Group("/users")
{
users.GET("", h.List)
users.GET("/:id", h.GetByID)
users.POST("", h.Create)
users.PUT("/:id", h.Update)
users.DELETE("/:id", h.Delete)
}
}
### Handler method
func (h *UserHandler) Create(c *gin.Context) {
// 1. Bind & validate request
// 2. Call service
// 3. Return response
}
## Request Binding
### JSON body
var req dto.CreateUserRequest
if err := c.ShouldBindJSON(&req); err != nil {
c.JSON(http.StatusBadRequest, gin.H{
"error": "Validation failed",
"details": formatValidationErrors(err),
})
return
}
### URL params
id := c.Param("id") // string
// parse UUID
uid, err := uuid.Parse(id)
if err != nil {
c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID format"})
return
}
### Query params
var query dto.ListUsersQuery
if err := c.ShouldBindQuery(&query); err != nil { ... }
// Or manually:
page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
limit, _ := strconv.Atoi(c.DefaultQuery("limit", "20"))
## Validation
### Struct tags (go-playground/validator)
type CreateUserRequest struct {
Name     string `json:"name" binding:"required,min=1,max=100"`
Email    string `json:"email" binding:"required,email"`
Age      int    `json:"age" binding:"omitempty,min=0,max=150"`
Role     string `json:"role" binding:"required,oneof=admin user moderator"`
Password string `json:"password" binding:"required,min=8"`
}
### Custom validator
Register a custom validator on `gin.Engine`:
if v, ok := binding.Validator.Engine().(*validator.Validate); ok {
v.RegisterValidation("slug", validateSlug)
}
### Error formatting
func formatValidationErrors(err error) map[string]string {
errors := make(map[string]string)
if ve, ok := err.(validator.ValidationErrors); ok {
for _, fe := range ve {
errors[fe.Field()] = msgForTag(fe.Tag(), fe.Param())
}
}
return errors
}
## Response patterns
### Success responses
// 200 OK — get, update
c.JSON(http.StatusOK, gin.H{"data": user})
// 201 Created — create
c.JSON(http.StatusCreated, gin.H{"data": user})
// 204 No Content — delete
c.Status(http.StatusNoContent)
// Paginated list
c.JSON(http.StatusOK, gin.H{
"data":       users,
"pagination": gin.H{
"page":       page,
"limit":      limit,
"total":      total,
"totalPages": (total + limit - 1) / limit,
},
})
### Error responses — consistent format
type ErrorResponse struct {
Error   string            `json:"error"`
Details map[string]string `json:"details,omitempty"`
}
// Helper
func respondError(c *gin.Context, code int, msg string) {
c.JSON(code, ErrorResponse{Error: msg})
}
### Service error handling
user, err := h.service.GetByID(c.Request.Context(), id)
if err != nil {
switch {
case errors.Is(err, service.ErrNotFound):
respondError(c, http.StatusNotFound, "User not found")
case errors.Is(err, service.ErrDuplicate):
respondError(c, http.StatusConflict, "User already exists")
default:
respondError(c, http.StatusInternalServerError, "Internal error")
}
return
}
## Context propagation
Always pass `c.Request.Context()` to services:
result, err := h.service.Create(c.Request.Context(), req)
Enables: timeout, cancellation, tracing, and request-scoped values.
## Response format
### 1. Handler struct + constructor
### 2. RegisterRoutes method
### 3. Handler methods — per HTTP method
### 4. DTOs — request and response structs with tags
### 5. Validation error formatter
### 6. Tests — gin.CreateTestContext, httptest.NewRecorder
## Rules
- Use `ShouldBindJSON` (not `BindJSON`) — it does not abort automatically
- Propagate context — pass `c.Request.Context()` to services
- Use a consistent error format — struct, not ad-hoc `gin.H`
- Depend on service interfaces — enables DI and testability
- Early return on error — avoid nested if/else
- No business logic in handlers — handlers are glue code
- Use correct status codes — 201 create, 204 delete, 404 not found