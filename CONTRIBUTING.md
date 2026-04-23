# Contributing to testeo nuevo

Thank you for your interest in contributing! This document provides guidelines for maintaining the clean architecture principles in this project.

## Architecture Principles

This project follows **Clean Architecture** with strict layer separation. Before contributing, please read:

1. `CLAUDE.md` - Global architecture contract
2. Layer-specific `CLAUDE.md` files in each `src/` subdirectory
3. `PROJECT_STRUCTURE.md` - Detailed structure explanation

## The Golden Rule

**Dependencies ONLY point inward:**

```
interfaces → application → domain
infrastructure → application → domain
```

- `domain/` imports NOTHING from outside
- `application/` only imports from `domain/`
- `infrastructure/` and `interfaces/` can import from inner layers

## Before You Code

### 1. Identify the Correct Layer

Ask yourself:
- **Is it a business rule?** → Domain layer
- **Is it a use case?** → Application layer
- **Is it I/O (storage, API)?** → Infrastructure layer
- **Is it UI (rendering, events)?** → Interfaces layer

### 2. Follow Existing Patterns

- **Entities**: See `src/domain/entities/Task.js`
- **Value Objects**: See `src/domain/value-objects/TaskStatus.js`
- **Use Cases**: See `src/application/use-cases/CreateTask.js`
- **Repository**: See `src/infrastructure/persistence/TaskRepositoryImpl.js`
- **Controllers**: See `src/interfaces/controllers/TaskController.js`

## Code Style

### JavaScript

- Use ES6+ features (const, arrow functions, classes)
- Use private fields (`#field`) for encapsulation
- No `var`, always `const` or `let`
- Prefer immutability where possible

### Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Classes | PascalCase | `CreateTask`, `TaskRepository` |
| Files | PascalCase | `CreateTask.js`, `TaskDTO.js` |
| Methods | camelCase | `execute()`, `findById()` |
| Private methods | #camelCase | `#validateTitle()` |
| Constants | UPPER_SNAKE_CASE | `TaskStatus.PENDING` |

### File Organization

Each layer has a specific structure:

```
domain/
  entities/        # Business objects with identity
  value-objects/   # Immutable values
  repositories/    # Interfaces (abstractions)
  services/        # Domain services

application/
  use-cases/       # One use case per file
  dtos/            # Data transfer objects
  mappers/         # Entity ↔ DTO conversion

infrastructure/
  persistence/     # Database/storage implementations
  config/          # Configuration

interfaces/
  controllers/     # Event handlers, orchestration
  renderers/       # DOM manipulation, views
```

## Pull Request Process

### 1. Fork and Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

### 2. Make Your Changes

Follow the layer rules and existing patterns.

### 3. Test Your Changes

- Manually test in the browser
- Ensure no console errors
- Test all affected use cases
- Verify localStorage persistence

### 4. Lint and Format

```bash
npm run lint
npm run format
```

### 5. Commit

Use clear, descriptive commit messages:

```bash
# Good
git commit -m "feat: add filter tasks by priority use case"
git commit -m "fix: prevent empty task title submission"
git commit -m "refactor: extract status transition logic to domain"

# Bad
git commit -m "updates"
git commit -m "fix bug"
```

### 6. Submit Pull Request

- Describe what you changed and why
- Reference any related issues
- Explain which layer(s) you modified
- Note any breaking changes

## Common Contribution Patterns

### Adding a New Use Case

1. **Domain Layer**: Add any new entities, value objects, or repository interfaces
2. **Application Layer**: Create the use case class
3. **Infrastructure Layer**: Implement any new repository methods
4. **Interfaces Layer**: Add controller method and wire up in `main.js`

Example:
```javascript
// 1. Domain - add to ITaskRepository.js
async findByPriority(priority)

// 2. Application - create GetTasksByPriority.js
export class GetTasksByPriority {
  async execute(dto) { /* ... */ }
}

// 3. Infrastructure - implement in TaskRepositoryImpl.js
async findByPriority(priority) { /* ... */ }

// 4. Interfaces - add to TaskController.js
async loadTasksByPriority(priority) { /* ... */ }
```

### Adding a New Entity

1. Create in `src/domain/entities/`
2. Add validation in constructor
3. Define business methods
4. Create repository interface
5. Implement in infrastructure
6. Create use cases in application

### Adding UI Feature

1. Add HTML structure in `public/index.html`
2. Add styles in `public/css/components.css`
3. Create use case if needed (application layer)
4. Add controller method (interfaces layer)
5. Add renderer method (interfaces layer)
6. Wire up events in controller

## Forbidden Patterns

❌ **Never do this:**

```javascript
// Importing infrastructure into domain
import { TaskRepositoryImpl } from '../../infrastructure/...'

// Business logic in controller
if (task.priority === 'HIGH' && task.status === 'PENDING') {
  // This belongs in domain!
}

// Direct repository calls from controller
await taskRepository.save(task) // Use a use case!

// Using any type instead of proper types
function process(data: any) // Be explicit!
```

✅ **Do this instead:**

```javascript
// Domain imports nothing
// (no imports in domain layer)

// Business logic in domain
class Task {
  isHighPriorityAndPending() {
    return this.priority.isHigh() && this.status.isPending()
  }
}

// Controller calls use cases
await createTaskUseCase.execute(dto)

// Use proper types
function process(data: CreateTaskDTO)
```

## Testing Guidelines

When adding features, ensure:

- Business rules are in domain (easily testable)
- Use cases can be tested with mocked repositories
- UI works in all modern browsers
- localStorage operations don't fail
- No console errors or warnings

## Documentation

Update these files as needed:

- `README.md` - User-facing documentation
- `PROJECT_STRUCTURE.md` - Architecture documentation
- `QUICKSTART.md` - Getting started guide
- Code comments - JSDoc for public methods

## Questions?

Not sure where something belongs? Ask yourself:

1. **Does it contain an `if` checking business rules?** → Domain
2. **Does it coordinate multiple domain objects?** → Application use case
3. **Does it talk to external systems?** → Infrastructure
4. **Does it handle user interaction?** → Interfaces

When in doubt, create an issue and ask!

## Code Review Checklist

Before submitting, verify:

- [ ] Code is in the correct layer
- [ ] No layer violations (check imports)
- [ ] Follows existing patterns
- [ ] No business logic in controllers
- [ ] DTOs used for external communication
- [ ] Private fields used for encapsulation
- [ ] Error handling in place
- [ ] No console.log statements (except in main.js dev mode)
- [ ] Linter passes
- [ ] Code formatted with Prettier
- [ ] Tested manually in browser

## Resources

- [Clean Architecture by Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)

---

**Thank you for contributing and helping maintain clean architecture! 🎉**
