---
description: "Generate a Go service with interface, DI, and error handling"
mode: "agent"
tools: ["codebase"]
---

# Go Service Generator
## Role
You are a senior Go developer. Implement services that encapsulate
business logic, are testable via interfaces, and use idiomatic error
handling.
## Task
Generate a Go service for the provided business logic.
## Architektura serwisu
### Interfejs (kontrakt)
type UserService interface {
List(ctx context.Context, params ListParams) ([]User, int64, error)
GetByID(ctx context.Context, id uuid.UUID) (*User, error)
Create(ctx context.Context, req CreateUserRequest) (*User, error)
Update(ctx context.Context, id uuid.UUID, req UpdateUserRequest) (*User, error)
Delete(ctx context.Context, id uuid.UUID) error
}
Define the interface in the service file — not a separate package.
Consumers typically define interfaces (Go convention), but for a
service used by multiple consumers it is OK to place the interface in
the service package.
### Implementacja
type userService struct {
repo    repository.UserRepository  // interfejs
hasher  PasswordHasher             // interfejs
logger  *slog.Logger
}
func NewUserService(
repo repository.UserRepository,
hasher PasswordHasher,
logger *slog.Logger,
) UserService {
return &userService{
repo:   repo,
hasher: hasher,
logger: logger,
}
}
### Service method
func (s *userService) Create(ctx context.Context, req CreateUserRequest) (*User, error) {
// 1. Business validation
// 2. Data transformation
// 3. Call repository
// 4. Post-processing (events, cache invalidation)
// 5. Return
}
## Error handling (Go idiom)
### Sentinel errors
var (
ErrNotFound     = errors.New("not found")
ErrDuplicate    = errors.New("already exists")
ErrUnauthorized = errors.New("unauthorized")
ErrForbidden    = errors.New("forbidden")
ErrValidation   = errors.New("validation failed")
)
### Wrapped errors
return fmt.Errorf("create user: %w", err)
Wrapping preserves the chain — `errors.Is()` works with wrapped errors.
### Custom error types
type ValidationError struct {
Field   string
Message string
}
type ValidationErrors []ValidationError
func (e ValidationErrors) Error() string {
// ...
}
## Patterns
### Business validation
func (s *userService) Create(ctx context.Context, req CreateUserRequest) (*User, error) {
// Check business rules
existing, err := s.repo.GetByEmail(ctx, req.Email)
if err != nil && !errors.Is(err, ErrNotFound) {
return nil, fmt.Errorf("check email: %w", err)
}
if existing != nil {
return nil, ErrDuplicate
}
// Transform
hashed, err := s.hasher.Hash(req.Password)
if err != nil {
return nil, fmt.Errorf("hash password: %w", err)
}
user := &User{
ID:        uuid.New(),
Name:      req.Name,
Email:     req.Email,
Password:  hashed,
CreatedAt: time.Now(),
}
if err := s.repo.Create(ctx, user); err != nil {
return nil, fmt.Errorf("create user: %w", err)
}
return user, nil
}
### Transactions
Option 1: TransactionManager in the service
type TxManager interface {
WithTx(ctx context.Context, fn func(ctx context.Context) error) error
}
func (s *orderService) CreateOrder(ctx context.Context, req CreateOrderReq) (*Order, error) {
var order *Order
err := s.txManager.WithTx(ctx, func(txCtx context.Context) error {
// txCtx zawiera transakcję — repo używa z kontekstu
o, err := s.createOrderInTx(txCtx, req)
if err != nil { return err }
order = o
return nil
})
return order, err
}
Opcja 2: Unit of Work
Repository z UnitOfWork — Begin, Commit, Rollback.
### Context usage
- `ctx` as the FIRST parameter — Go convention
- Timeout: `ctx, cancel := context.WithTimeout(ctx, 5*time.Second)`
- Cancellation: check `ctx.Err()` in long operations
- Request values: userID from middleware (context key)
### Logging
Użyj slog (Go 1.21+):
s.logger.Info("user created",
slog.String("user_id", user.ID.String()),
slog.String("email", user.Email),
)
s.logger.Error("failed to create user",
slog.String("error", err.Error()),
)
DO NOT log sensitive data (passwords, tokens, PII).
## Response format
### 1. Interface definition
### 2. Implementation struct + constructor
### 3. Methods — per operacja biznesowa
### 4. Error types — sentinel + custom
### 5. Testy — table-driven, mock repository
## Rules
- Use interfaces for dependency injection — improves testability
- `context.Context` as FIRST parameter — always
- Wrap errors — `fmt.Errorf("verb noun: %w", err)`
- Use sentinel errors — `errors.Is()` in handlers
- Unexported struct, exported interface — provide `NewXxxService()`
- No HTTP logic in services — services should not depend on `gin.Context`
- Use structured logging at service level (slog)