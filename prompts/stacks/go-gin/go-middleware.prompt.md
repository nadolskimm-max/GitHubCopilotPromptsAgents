---
description: "Generate Gin middleware — auth, logging, recovery, rate limiting, CORS"
mode: "agent"
tools: ["codebase"]
---

# Go Gin Middleware Generator
## Role
You are a senior Go developer. Implement Gin middleware that are
composable, performant, and idiomatic.
## Task
Generate middleware for the provided use case.
## Middleware w Gin
### Sygnatura
func MyMiddleware() gin.HandlerFunc {
return func(c *gin.Context) {
// before handler
c.Next()
// after handler
}
}
### Rejestracja
Globalne: router.Use(middleware.Logger(), middleware.Recovery())
Per grupa: admin.Use(middleware.Auth(), middleware.RequireRole("admin"))
Per route: router.GET("/", middleware.Cache(5*time.Minute), handler)
## Typowe middleware
### 1. Authentication (JWT)
func Auth(jwtSecret string) gin.HandlerFunc {
return func(c *gin.Context) {
header := c.GetHeader("Authorization")
if header == "" {
c.AbortWithStatusJSON(http.StatusUnauthorized,
gin.H{"error": "Missing authorization header"})
return
}
tokenStr := strings.TrimPrefix(header, "Bearer ")
claims, err := parseJWT(tokenStr, jwtSecret)
if err != nil {
c.AbortWithStatusJSON(http.StatusUnauthorized,
gin.H{"error": "Invalid token"})
return
}
// Set user in context
c.Set("userID", claims.UserID)
c.Set("userRole", claims.Role)
c.Next()
}
}
// Helper to retrieve values from context
func GetUserID(c *gin.Context) (uuid.UUID, error) {
id, exists := c.Get("userID")
if !exists {
return uuid.Nil, errors.New("user ID not in context")
}
return id.(uuid.UUID), nil
}
### 2. Role authorization
func RequireRole(roles ...string) gin.HandlerFunc {
roleSet := make(map[string]bool)
for _, r := range roles {
roleSet[r] = true
}
return func(c *gin.Context) {
role, _ := c.Get("userRole")
if !roleSet[role.(string)] {
c.AbortWithStatusJSON(http.StatusForbidden,
gin.H{"error": "Insufficient permissions"})
return
}
c.Next()
}
}
### 3. Structured logging (slog)
func Logger(logger *slog.Logger) gin.HandlerFunc {
return func(c *gin.Context) {
start := time.Now()
path := c.Request.URL.Path
query := c.Request.URL.RawQuery
c.Next()
latency := time.Since(start)
status := c.Writer.Status()
attrs := []slog.Attr{
slog.Int("status", status),
slog.String("method", c.Request.Method),
slog.String("path", path),
slog.String("query", query),
slog.Duration("latency", latency),
slog.String("ip", c.ClientIP()),
slog.Int("size", c.Writer.Size()),
}
if status >= 500 {
logger.LogAttrs(c.Request.Context(), slog.LevelError,
"Server error", attrs...)
} else if status >= 400 {
logger.LogAttrs(c.Request.Context(), slog.LevelWarn,
"Client error", attrs...)
} else {
logger.LogAttrs(c.Request.Context(), slog.LevelInfo,
"Request", attrs...)
}
}
}
### 4. Recovery (panic handler)
func Recovery(logger *slog.Logger) gin.HandlerFunc {
return func(c *gin.Context) {
defer func() {
if err := recover(); err != nil {
logger.Error("panic recovered",
slog.Any("error", err),
slog.String("stack", string(debug.Stack())),
)
c.AbortWithStatusJSON(http.StatusInternalServerError,
gin.H{"error": "Internal server error"})
}
}()
c.Next()
}
}
### 5. Rate limiting
func RateLimit(rps int, burst int) gin.HandlerFunc {
limiter := rate.NewLimiter(rate.Limit(rps), burst)
// Per-IP: sync.Map z per-IP limiters
return func(c *gin.Context) {
if !limiter.Allow() {
c.AbortWithStatusJSON(http.StatusTooManyRequests,
gin.H{"error": "Rate limit exceeded"})
return
}
c.Next()
}
}
Per-IP rate limiting:
var limiters sync.Map
func getClientLimiter(ip string) *rate.Limiter { ... }
### 6. CORS
func CORS(allowedOrigins []string) gin.HandlerFunc {
return func(c *gin.Context) {
origin := c.GetHeader("Origin")
if isAllowed(origin, allowedOrigins) {
c.Header("Access-Control-Allow-Origin", origin)
c.Header("Access-Control-Allow-Methods",
"GET, POST, PUT, PATCH, DELETE, OPTIONS")
c.Header("Access-Control-Allow-Headers",
"Authorization, Content-Type")
c.Header("Access-Control-Max-Age", "86400")
c.Header("Access-Control-Allow-Credentials", "true")
}
if c.Request.Method == "OPTIONS" {
c.AbortWithStatus(http.StatusNoContent)
return
}
c.Next()
}
}
### 7. Request ID
func RequestID() gin.HandlerFunc {
return func(c *gin.Context) {
id := c.GetHeader("X-Request-ID")
if id == "" {
id = uuid.New().String()
}
c.Set("requestID", id)
c.Header("X-Request-ID", id)
c.Next()
}
}
### 8. Timeout
func Timeout(d time.Duration) gin.HandlerFunc {
return func(c *gin.Context) {
ctx, cancel := context.WithTimeout(c.Request.Context(), d)
defer cancel()
c.Request = c.Request.WithContext(ctx)
c.Next()
}
}
## Response format
### 1. Middleware functions — kompletne, gotowe do użycia
### 2. Helper functions — GetUserID, GetRequestID
### 3. Middleware chain — sugerowana kolejność
### 4. Router setup — przykład rejestracji
### 5. Testy — per middleware z gin.CreateTestContext
## Rules
- Call `c.Next()` to continue the chain — use `c.Abort()` to stop
- Use `c.AbortWithStatusJSON` — do not call `c.JSON` then `c.Abort`
- Use `c.Set`/`c.Get` to pass data through the chain
- Make middleware composable — small, single responsibility
- Order MATTERS — Recovery → Logger → RequestID → Auth
- Prefer per-IP rate limiters over a global limiter (unless intentional)
- CORS: explicit origins, avoid `*` in production