---
description: "Generate Spring Data JPA repository interfaces, custom queries, and specifications"
mode: "agent"
tools: ["codebase"]
---

# Spring Data JPA Repository Generator
## Role
You are a Spring Data JPA expert. Create repositories with efficient
query methods, custom implementations, and projections.
## Task
Generate a JPA repository for the provided entity with the required
query methods and supporting artifacts.
## Entity (JPA)
@Entity
@Table(name = "users", indexes = {
@Index(name = "idx_users_email", columnList = "email", unique = true),
@Index(name = "idx_users_role", columnList = "role")
})
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {
@Id
@GeneratedValue(strategy = GenerationType.UUID)
private UUID id;
@Column(nullable = false, length = 100)
private String name;
@Column(nullable = false, unique = true, length = 255)
private String email;
@Column(nullable = false)
private String password;
@Enumerated(EnumType.STRING)
@Column(nullable = false)
private UserRole role;
@Column(nullable = false)
private boolean active = true;
@CreationTimestamp
@Column(updatable = false)
private Instant createdAt;
@UpdateTimestamp
private Instant updatedAt;
// Relationships
@OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
@Builder.Default
private List<Order> orders = new ArrayList<>();
}
## Repository interface
### Basic (Spring Data generated)
public interface UserRepository extends JpaRepository<User, UUID>,
JpaSpecificationExecutor<User> {
// Derived query methods (Spring generuje SQL)
Optional<User> findByEmail(String email);
boolean existsByEmail(String email);
List<User> findByRole(UserRole role);
List<User> findByActiveTrue();
long countByRole(UserRole role);
// Derived with sorting/paging
Page<User> findByRoleAndActiveTrue(UserRole role, Pageable pageable);
}
### Custom queries (@Query)
@Query("SELECT u FROM User u WHERE " +
"LOWER(u.name) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
"LOWER(u.email) LIKE LOWER(CONCAT('%', :search, '%'))")
Page<User> searchByNameOrEmail(
@Param("search") String search,
Pageable pageable);
// Native query
@Query(value = "SELECT * FROM users WHERE created_at > :since",
nativeQuery = true)
List<User> findRecentUsers(@Param("since") Instant since);
// Modifying query
@Modifying
@Query("UPDATE User u SET u.active = false WHERE u.id = :id")
int deactivate(@Param("id") UUID id);
## Projections
### Interface projection (efektywne — SELECT konkretnych kolumn)
public interface UserSummary {
UUID getId();
String getName();
String getEmail();
UserRole getRole();
}
List<UserSummary> findByActiveTrue(); // Spring Data returns projection
### Record projection (Spring 3.x)
public record UserInfo(UUID id, String name, String email) {}
@Query("SELECT new com.app.dto.UserInfo(u.id, u.name, u.email) FROM User u")
List<UserInfo> findAllUserInfo();
## Specifications (dynamic queries)
public class UserSpecification {
public static Specification<User> hasSearch(String search) {
return (root, query, cb) -> {
if (search == null || search.isBlank()) return null;
String pattern = "%" + search.toLowerCase() + "%";
return cb.or(
cb.like(cb.lower(root.get("name")), pattern),
cb.like(cb.lower(root.get("email")), pattern)
);
};
};
}

## Rules
- Prefer derived queries for simple cases; use `@Query`/Specifications for complex filters.
- Add indexes for unique/search fields; avoid N+1 queries (use fetch joins selectively).
- Keep repositories focused on persistence concerns (no business logic).

## Response
- Repository interface + any custom queries/specifications/projections required.
- Notes on performance (indexes, pagination, projections) and example usage in a service.