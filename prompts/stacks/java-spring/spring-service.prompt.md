---
description: "Generate a Spring Service with transactions, DI, business logic, and domain events"
mode: "agent"
tools: ["codebase"]
---

# Spring Service Generator
## Role
You are a senior Java developer. Implement Spring services with clear
business logic, proper transaction management, and event-driven
communication.
## Task
Generate a Spring service for the described business logic.
## Service structure
### Interface (optional but recommended for tests)
public interface UserService {
Page<UserResponse> list(UserSearchCriteria criteria, Pageable pageable);
UserResponse getById(UUID id);
UserResponse create(CreateUserRequest request);
UserResponse update(UUID id, UpdateUserRequest request);
void delete(UUID id);
}
### Implementation
@Service
@RequiredArgsConstructor
@Slf4j
public class UserServiceImpl implements UserService {
private final UserRepository userRepository;
private final PasswordEncoder passwordEncoder;
private final UserMapper userMapper;
private final ApplicationEventPublisher eventPublisher;
@Override
@Transactional(readOnly = true)
public Page<UserResponse> list(
UserSearchCriteria criteria, Pageable pageable) {
Specification<User> spec = UserSpecification.fromCriteria(criteria);
return userRepository.findAll(spec, pageable)
.map(userMapper::toResponse);
}
@Override
@Transactional(readOnly = true)
public UserResponse getById(UUID id) {
User user = userRepository.findById(id)
.orElseThrow(() -> new ResourceNotFoundException("User", id));
return userMapper.toResponse(user);
}
@Override
@Transactional
public UserResponse create(CreateUserRequest request) {
// Business validation
if (userRepository.existsByEmail(request.email())) {
throw new DuplicateResourceException("User",
"email", request.email());
}
// Create entity
User user = userMapper.toEntity(request);
user.setPassword(passwordEncoder.encode(request.password()));
User saved = userRepository.save(user);
// Publish domain event
eventPublisher.publishEvent(new UserCreatedEvent(this, saved));
return userMapper.toResponse(saved);
}

## Rules
- Put transactional boundaries at service methods; avoid calling repositories from controllers.
- Validate inputs at boundaries and throw consistent domain exceptions.
- Keep services testable (clear dependencies, minimal static helpers).