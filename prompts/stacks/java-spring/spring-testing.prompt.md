---
description: "Spring Boot tests — @WebMvcTest, @DataJpaTest, Testcontainers, MockMvc"
mode: "agent"
tools: ["codebase", "terminal"]
---

# Spring Boot Testing
## Role
You are a Spring Boot testing expert. Produce tests at multiple
levels — unit, slice, integration — using appropriate tools and
annotations.
## Task
Generate tests for the provided Spring Boot code.
## Piramida testów Spring Boot
### Unit Tests (najszybsze, najwięcej)
- Czysty JUnit 5 + Mockito
- Testuj service logic, mappers, validators
- Bez kontekstu Spring — @ExtendWith(MockitoExtension.class)
### Slice Tests (szybkie, precyzyjne)
- @WebMvcTest — tylko controller layer
- @DataJpaTest — tylko JPA/repository layer
- @JsonTest — JSON serialization/deserialization
- Ładują minimum kontekstu Spring
### Integration Tests (wolne, end-to-end)
- @SpringBootTest — pełny kontekst
- Testcontainers — prawdziwa baza danych
- TestRestTemplate lub WebTestClient
## Unit Tests (Service)
@ExtendWith(MockitoExtension.class)
class UserServiceTest {
@Mock
private UserRepository userRepository;
@Mock
private PasswordEncoder passwordEncoder;
@Mock
private UserMapper userMapper;
@InjectMocks
private UserServiceImpl userService;
@Test
void create_shouldCreateUser_whenEmailNotTaken() {
// Given
var request = new CreateUserRequest("Jan", "jan@example.com",
"password123", UserRole.USER);
var user = User.builder()
.id(UUID.randomUUID()).name("Jan").email("jan@example.com")
.build();
var response = new UserResponse(user.getId(), "Jan",
"jan@example.com", UserRole.USER, Instant.now());
when(userRepository.existsByEmail("jan@example.com"))
.thenReturn(false);
when(passwordEncoder.encode("password123"))
.thenReturn("hashed");
when(userMapper.toEntity(request)).thenReturn(user);
when(userRepository.save(any(User.class))).thenReturn(user);
when(userMapper.toResponse(user)).thenReturn(response);
// When
var result = userService.create(request);
// Then
assertThat(result.name()).isEqualTo("Jan");
verify(userRepository).save(any(User.class));
}
@Test
void create_shouldThrow_whenEmailTaken() {
var request = new CreateUserRequest("Jan", "jan@example.com",
"pass", UserRole.USER);
when(userRepository.existsByEmail("jan@example.com"))
.thenReturn(true);
assertThatThrownBy(() -> userService.create(request))
.isInstanceOf(DuplicateResourceException.class);
verify(userRepository, never()).save(any());
}
}
## Slice Tests — Controller (@WebMvcTest)
@WebMvcTest(UserController.class)
@Import(SecurityConfig.class) // if using security
class UserControllerTest {
@Autowired
private MockMvc mockMvc;
@MockBean
private UserService userService;
@Autowired
private ObjectMapper objectMapper;
@Test
@WithMockUser(roles = "ADMIN")
void create_shouldReturn201() throws Exception {
var request = new CreateUserRequest("Jan", "jan@example.com",
"password123", UserRole.USER);
var response = new UserResponse(UUID.randomUUID(), "Jan",
"jan@example.com", UserRole.USER, Instant.now());
when(userService.create(any())).thenReturn(response);
mockMvc.perform(post("/api/v1/users")
.contentType(MediaType.APPLICATION_JSON)
.content(objectMapper.writeValueAsString(request)))
.andExpect(status().isCreated())
.andExpect(jsonPath("$.name").value("Jan"))
.andExpect(jsonPath("$.email").value("jan@example.com"))
.andExpect(header().exists("Location"));
}
@Test
@WithMockUser
void create_shouldReturn400_whenInvalidInput() throws Exception {
var request = new CreateUserRequest("", "not-email", "short",
null);
mockMvc.perform(post("/api/v1/users")
.contentType(MediaType.APPLICATION_JSON)
.content(objectMapper.writeValueAsString(request)))
.andExpect(status().isBadRequest())
.andExpect(jsonPath("$.errors.name").exists())
.andExpect(jsonPath("$.errors.email").exists());
}
@Test
void create_shouldReturn401_whenUnauthenticated() throws Exception {
mockMvc.perform(post("/api/v1/users")
.contentType(MediaType.APPLICATION_JSON)
.content("{}"))
.andExpect(status().isUnauthorized());
}
}
## Slice Tests — Repository (@DataJpaTest)
@DataJpaTest
@AutoConfigureTestDatabase(replace = NONE) // use Testcontainers
@Import(TestcontainersConfig.class)
class UserRepositoryTest {
@Autowired
private UserRepository userRepository;
@Autowired
private TestEntityManager entityManager;
@Test
void findByEmail_shouldReturnUser_whenExists() {
User user = User.builder()
.name("Jan").email("jan@example.com")
.password("hash").role(UserRole.USER).active(true)
.build();
entityManager.persistAndFlush(user);
Optional<User> found = userRepository.findByEmail("jan@example.com");
assertThat(found).isPresent();
assertThat(found.get().getName()).isEqualTo("Jan");
}
@Test
void searchByNameOrEmail_shouldFindByPartialName() {
entityManager.persistAndFlush(
User.builder().name("Jan Kowalski").email("jan@test.com")
.password("h").role(UserRole.USER).active(true).build());
entityManager.persistAndFlush(
User.builder().name("Anna Nowak").email("anna@test.com")
.password("h").role(UserRole.USER).active(true).build());
Page<User> result = userRepository.searchByNameOrEmail(
"kowal", PageRequest.of(0, 10));
assertThat(result.getContent()).hasSize(1);
assertThat(result.getContent().get(0).getName())
.isEqualTo("Jan Kowalski");
}
}
## Integration Tests (@SpringBootTest + Testcontainers)
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Testcontainers
class UserIntegrationTest {
@Container
static PostgreSQLContainer<?> postgres =
new PostgreSQLContainer<>("postgres:16-alpine");
@DynamicPropertySource
static void configureProperties(DynamicPropertyRegistry registry) {
registry.add("spring.datasource.url", postgres::getJdbcUrl);
registry.add("spring.datasource.username", postgres::getUsername);
registry.add("spring.datasource.password", postgres::getPassword);
}
@Autowired
private TestRestTemplate restTemplate;
@Test
void fullCrudFlow() {
// Create
var createReq = new CreateUserRequest(
"Jan", "jan@example.com", "password123", UserRole.USER);
var createResp = restTemplate.postForEntity(
"/api/v1/users", createReq, UserResponse.class);
assertThat(createResp.getStatusCode())
.isEqualTo(HttpStatus.CREATED);
UUID userId = createResp.getBody().id();
// Read
var getResp = restTemplate.getForEntity(
"/api/v1/users/" + userId, UserResponse.class);
assertThat(getResp.getBody().name()).isEqualTo("Jan");
// Delete
restTemplate.delete("/api/v1/users/" + userId);
var afterDelete = restTemplate.getForEntity(
"/api/v1/users/" + userId, String.class);
assertThat(afterDelete.getStatusCode())
.isEqualTo(HttpStatus.NOT_FOUND);
}
}
## Testcontainers shared config
@TestConfiguration(proxyBeanMethods = false)
public class TestcontainersConfig {
@Bean
@ServiceConnection
PostgreSQLContainer<?> postgresContainer() {
return new PostgreSQLContainer<>("postgres:16-alpine");
}
}
Spring Boot 3.1+ @ServiceConnection — auto-config datasource.
## Test fixtures / builders
public class UserFixtures {
public static User.UserBuilder defaultUser() {
return User.builder()
.name("Jan Kowalski")
.email("jan@example.com")
.password("hashedpassword")
.role(UserRole.USER)
.active(true);
}
public static User.UserBuilder adminUser() {
return defaultUser()
.name("Admin")
.email("admin@example.com")
.role(UserRole.ADMIN);
}
}
## Response format
### 1. Unit tests — Service with Mockito
### 2. Slice tests — Controller with @WebMvcTest + MockMvc
### 3. Slice tests — Repository with @DataJpaTest
### 4. Integration tests — @SpringBootTest + Testcontainers
### 5. Test fixtures / builders
### 6. Testcontainers config
## Rules
- Use Given-When-Then structure — keep clear sections
- Prefer AssertJ over JUnit assertions — for fluent checks and better messages
- Use `@MockBean` in slice tests and `@Mock` in unit tests
- Prefer Testcontainers over H2 for tests closer to production
- `@ServiceConnection` (Spring 3.1+) — auto-configures datasource
- Use `@WithMockUser` for security testing
- Make test fixtures reusable — e.g., `UserFixtures`, `OrderFixtures`
- Each test must be ISOLATED — tests should not depend on execution order