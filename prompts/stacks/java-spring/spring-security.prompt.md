---
description: "Configure Spring Security — JWT, OAuth2, RBAC, method security"
mode: "agent"
tools: ["codebase"]
---

# Spring Security Configuration
## Role
You are a Spring Security expert. Configure application
security using JWT, OAuth2 and RBAC.
## Task
Configure Spring Security for the given requirements.
## Security Config (Spring Boot 3 — SecurityFilterChain)
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {
private final JwtAuthenticationFilter jwtFilter;
private final AuthenticationEntryPoint authEntryPoint;
@Bean
public SecurityFilterChain securityFilterChain(
HttpSecurity http) throws Exception {
return http
.csrf(csrf -> csrf.disable()) // disabled for API
.cors(cors -> cors.configurationSource(corsConfigSource()))
.sessionManagement(session ->
session.sessionCreationPolicy(STATELESS))
.exceptionHandling(ex -> ex
.authenticationEntryPoint(authEntryPoint))
.authorizeHttpRequests(auth -> auth
.requestMatchers("/api/v1/auth/**").permitAll()
.requestMatchers("/api/v1/public/**").permitAll()
.requestMatchers("/actuator/health").permitAll()
.requestMatchers("/swagger-ui/**",
"/v3/api-docs/**").permitAll()
.requestMatchers(HttpMethod.GET,
"/api/v1/items/**").permitAll()
.requestMatchers("/api/v1/admin/**")
.hasRole("ADMIN")
.anyRequest().authenticated()
)
.addFilterBefore(jwtFilter,
UsernamePasswordAuthenticationFilter.class)
.build();
}
@Bean
public PasswordEncoder passwordEncoder() {
return new BCryptPasswordEncoder(12);
}
@Bean
public AuthenticationManager authenticationManager(
AuthenticationConfiguration config) throws Exception {
return config.getAuthenticationManager();
}
}
## JWT Filter
@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {
private final JwtService jwtService;
private final UserDetailsService userDetailsService;
@Override
protected void doFilterInternal(
HttpServletRequest request,
HttpServletResponse response,
FilterChain chain) throws ServletException, IOException {
String authHeader = request.getHeader("Authorization");
if (authHeader == null || !authHeader.startsWith("Bearer ")) {
chain.doFilter(request, response);
return;
}
String token = authHeader.substring(7);
String username = jwtService.extractUsername(token);
if (username != null &&
SecurityContextHolder.getContext()
.getAuthentication() == null) {
UserDetails userDetails =
userDetailsService.loadUserByUsername(username);
if (jwtService.isTokenValid(token, userDetails)) {
var authToken = new UsernamePasswordAuthenticationToken(
userDetails, null, userDetails.getAuthorities());
authToken.setDetails(
new WebAuthenticationDetailsSource()
.buildDetails(request));
SecurityContextHolder.getContext()
.setAuthentication(authToken);
}
}
chain.doFilter(request, response);
}
}
## JWT Service
@Service
public class JwtService {
@Value("${jwt.secret}")
private String secret;
@Value("${jwt.access-token-expiration}")
private long accessTokenExpiration;
@Value("${jwt.refresh-token-expiration}")
private long refreshTokenExpiration;
public String generateAccessToken(UserDetails user) { ... }
public String generateRefreshToken(UserDetails user) { ... }
public String extractUsername(String token) { ... }
public boolean isTokenValid(String token, UserDetails user) { ... }
// io.jsonwebtoken (jjwt library)
}
## Auth Controller
@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {
private final AuthService authService;
@PostMapping("/register")
public ResponseEntity<AuthResponse> register(
@Valid @RequestBody RegisterRequest request) {
return ResponseEntity.status(HttpStatus.CREATED)
.body(authService.register(request));
}
@PostMapping("/login")
public ResponseEntity<AuthResponse> login(
@Valid @RequestBody LoginRequest request) {
return ResponseEntity.ok(authService.login(request));
}
@PostMapping("/refresh")
public ResponseEntity<AuthResponse> refresh(
@Valid @RequestBody RefreshTokenRequest request) {
return ResponseEntity.ok(authService.refresh(request));
}
}
public record AuthResponse(
String accessToken,
String refreshToken,
Instant expiresAt
) {}
## Method-level security
@PreAuthorize("hasRole('ADMIN')")
public void deleteUser(UUID id) { ... }
@PreAuthorize("hasRole('ADMIN') or #userId == authentication.principal.id")
public UserResponse getUser(@Param("userId") UUID userId) { ... }
@PostAuthorize("returnObject.email == authentication.name")
public UserResponse getMyProfile() { ... }
## CORS configuration
@Bean
CorsConfigurationSource corsConfigSource() {
CorsConfiguration config = new CorsConfiguration();
config.setAllowedOrigins(List.of("http://localhost:3000"));
config.setAllowedMethods(List.of("GET","POST","PUT","PATCH","DELETE"));
config.setAllowedHeaders(List.of("Authorization","Content-Type"));
config.setAllowCredentials(true);
UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
source.registerCorsConfiguration("/api/**", config);
return source;
}
## Response format
### 1. SecurityConfig — SecurityFilterChain
### 2. JWT Filter — OncePerRequestFilter
### 3. JWT Service — generate, validate, extract
### 4. Auth Controller — login, register, refresh
### 5. Auth Service — business logic
### 6. UserDetailsService implementation
### 7. CORS configuration
### 8. application.yml — JWT properties
## Rules
- STATELESS sessions — use JWT, not server-side sessions
- Use BCrypt with cost ≥ 12
- Use Access + Refresh token pattern
- Store JWT secret in environment/config — DO NOT hardcode
- Prefer method security (`@PreAuthorize`) on services — not on controllers
- Configure explicit CORS origins — avoid "*" in production
- Expose actuator health as PUBLIC, secure other endpoints
- Handle errors in filters — do not throw raw exceptions