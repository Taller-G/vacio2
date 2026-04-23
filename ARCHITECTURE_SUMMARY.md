# Architecture Summary - testeo nuevo

## Overview

This project is a **production-ready task management application** built with **Clean Architecture** principles using vanilla HTML, CSS, and JavaScript. No frameworks, no build tools required - just clean, maintainable code organized into distinct layers.

## What Makes This "Clean Architecture"?

### The Core Principle

**Dependencies only point inward.** The business logic (domain) knows nothing about databases, UI frameworks, or external APIs. This makes the code:

- ✅ **Testable** - Business logic can be tested in isolation
- ✅ **Flexible** - Swap localStorage for an API without changing business logic
- ✅ **Maintainable** - Each layer has a single, clear responsibility
- ✅ **Independent** - UI, database, and business logic are decoupled

### The Four Layers

```
    ┌─────────────────────────────────────┐
    │         INTERFACES LAYER            │  ← UI Controllers, Event Handlers
    │   (Controllers, Renderers, Views)   │
    └──────────────┬──────────────────────┘
                   │ calls
                   ▼
    ┌─────────────────────────────────────┐
    │        APPLICATION LAYER            │  ← Use Cases, Orchestration
    │  (Use Cases, DTOs, App Services)    │
    └──────────────┬──────────────────────┘
                   │ uses
                   ▼
    ┌─────────────────────────────────────┐
    │          DOMAIN LAYER               │  ← Business Rules (Imports NOTHING)
    │  (Entities, Value Objects, Rules)   │
    └─────────────────────────────────────┘
                   ▲
                   │ implements
                   │
    ┌──────────────┴──────────────────────┐
    │      INFRASTRUCTURE LAYER           │  ← External Systems (DB, APIs)
    │  (Repositories, Storage, APIs)      │
    └─────────────────────────────────────┘
```

## Layer Responsibilities

### 🔵 Domain Layer - The Heart

**Location**: `src/domain/`

**What it contains**:
- `Task` entity with business rules
- `TaskStatus` and `Priority` value objects
- `ITaskRepository` interface (abstraction)
- `TaskValidator` domain service

**Key characteristic**: **Imports NOTHING from outside**

**Example business rule**:
```javascript
// In Task entity
updateStatus(newStatus) {
  if (!newStatus || !newStatus.isValid()) {
    throw new Error('Invalid status'); // Business rule enforced here
  }
  this.#status = newStatus;
}
```

**Why it matters**: Business rules are isolated and easy to test. No dependencies on UI or database means they can evolve independently.

---

### 🟢 Application Layer - The Orchestrator

**Location**: `src/application/`

**What it contains**:
- `CreateTask`, `GetAllTasks`, `UpdateTaskStatus`, `DeleteTask` use cases
- `TaskDTO` data transfer objects
- `TaskMapper` for entity ↔ DTO conversion

**Key characteristic**: **Only imports from domain**

**Example use case**:
```javascript
// CreateTask use case
async execute(dto) {
  // 1. Validate using domain service
  TaskValidator.validateForCreation(dto);
  
  // 2. Create domain objects
  const status = TaskStatus.pending();
  const priority = new Priority(dto.priority);
  const task = new Task({ /* ... */ });
  
  // 3. Persist via repository interface
  const savedTask = await this.taskRepository.save(task);
  
  // 4. Return DTO (not domain entity)
  return TaskMapper.toDTO(savedTask);
}
```

**Why it matters**: Use cases are testable by mocking the repository interface. They coordinate domain objects without knowing about storage details.

---

### 🟡 Infrastructure Layer - The Implementor

**Location**: `src/infrastructure/`

**What it contains**:
- `TaskRepositoryImpl` implements `ITaskRepository`
- `LocalStorageAdapter` wraps browser storage
- `StorageConfig` for configuration

**Key characteristic**: **Implements interfaces defined in domain/application**

**Example implementation**:
```javascript
// TaskRepositoryImpl
async save(task) {
  const persistenceData = TaskMapper.toPersistence(task);
  this.storage.setItem(task.id, persistenceData);
  return task;
}
```

**Why it matters**: All I/O lives here. Want to swap localStorage for a REST API? Just create a new implementation. The rest of the app doesn't change.

---

### 🔴 Interfaces Layer - The Adapter

**Location**: `src/interfaces/`

**What it contains**:
- `TaskController` handles UI events
- `TaskRenderer` manipulates the DOM
- `main.js` bootstraps the app (dependency injection)

**Key characteristic**: **Thin layer that delegates to use cases**

**Example controller**:
```javascript
// TaskController
async createTask(formData) {
  const dto = new CreateTaskDTO(formData);  // 1. Create DTO
  await this.createTaskUseCase.execute(dto); // 2. Call use case
  await this.loadTasks();                    // 3. Refresh UI
  this.renderer.showNotification('Success'); // 4. Show feedback
}
```

**Why it matters**: Controllers are thin. All they do is validate input, call a use case, and render output. No business logic here.

---

## Dependency Injection

The `main.js` file wires everything together:

```javascript
// 1. Create infrastructure
const storageAdapter = new LocalStorageAdapter();
const taskRepository = new TaskRepositoryImpl(storageAdapter);

// 2. Create use cases with dependencies injected
const createTask = new CreateTask(taskRepository);
const getAllTasks = new GetAllTasks(taskRepository);

// 3. Create controller with use cases injected
const controller = new TaskController({
  createTaskUseCase: createTask,
  getAllTasksUseCase: getAllTasks,
  // ...
});

// 4. Initialize
await controller.initialize();
```

**No magic frameworks** - just manual dependency injection. Simple and explicit.

---

## Key Design Patterns Used

### 1. **Repository Pattern**
- `ITaskRepository` defines the interface (domain)
- `TaskRepositoryImpl` provides the implementation (infrastructure)
- Use cases depend on the interface, not the implementation

### 2. **Data Transfer Object (DTO)**
- `TaskDTO` transfers data between layers
- Prevents domain entities from leaking to the UI
- Provides a stable API contract

### 3. **Value Objects**
- `TaskStatus` and `Priority` are immutable
- Equality by value, not reference
- Encapsulate validation logic

### 4. **Use Case / Interactor**
- Each use case is a single class
- One public method: `execute(dto)`
- Receives dependencies via constructor

### 5. **Mapper Pattern**
- `TaskMapper` converts between formats
- Domain ↔ DTO ↔ Persistence
- Keeps layers decoupled

---

## Real-World Benefits

### Want to add a feature?

**Example: Add task filtering by priority**

1. **Domain**: Interface already has `findByPriority(priority)`
2. **Application**: Create `GetTasksByPriority` use case
3. **Infrastructure**: Implementation already exists
4. **Interfaces**: Add filter UI and controller method

**Result**: Most work is wiring, not changing existing code. Open/closed principle in action.

---

### Want to change storage?

**Example: Switch from localStorage to REST API**

1. Create `TaskRepositoryRestImpl` in infrastructure
2. Update `main.js` to use new implementation
3. **That's it.** Domain, application, and interfaces don't change.

```javascript
// Before
const taskRepository = new TaskRepositoryImpl(storageAdapter);

// After
const taskRepository = new TaskRepositoryRestImpl(apiClient);
```

---

### Want to change UI?

**Example: Switch from vanilla JS to React**

1. Keep domain, application, and infrastructure as-is
2. Replace interfaces layer with React components
3. React components call the same use cases

**Result**: 75% of the codebase is reusable.

---

## What This Architecture Prevents

❌ **Spaghetti code** - Each layer has clear boundaries  
❌ **Testing nightmares** - Business logic is isolated  
❌ **Framework lock-in** - UI and storage are swappable  
❌ **God objects** - Single responsibility everywhere  
❌ **Hidden dependencies** - Everything is explicit  

---

## When to Use Clean Architecture

### ✅ Good fit:
- Projects expected to last years
- Applications with complex business rules
- Systems where requirements change frequently
- Projects where testing is critical
- Teams that need clear code organization

### ⚠️ Overkill for:
- Quick prototypes or throwaway code
- Simple CRUD with no business logic
- Scripts or one-time utilities
- Projects with a single developer and short lifespan

---

## Learning Path

**New to Clean Architecture?** Read in this order:

1. `QUICKSTART.md` - Get the app running
2. `README.md` - Understand what the app does
3. `ARCHITECTURE_SUMMARY.md` - You are here!
4. `PROJECT_STRUCTURE.md` - See the detailed structure
5. `CLAUDE.md` files - Learn the layer rules
6. Source code - See patterns in action

**Want to contribute?**

Read `CONTRIBUTING.md` for guidelines.

---

## Key Takeaways

1. **Dependencies point inward** - Domain has zero dependencies
2. **Use cases orchestrate** - They don't contain business rules
3. **Entities enforce rules** - Validation happens in constructors
4. **Repositories are abstractions** - Interfaces in domain, implementations in infrastructure
5. **Controllers are thin** - They validate, call use cases, render
6. **DTOs cross boundaries** - Never expose domain entities directly

---

## Further Reading

- [Clean Architecture by Uncle Bob](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Domain-Driven Design](https://martinfowler.com/tags/domain%20driven%20design.html)
- [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/)
- [The Dependency Rule](https://khalilstemmler.com/articles/software-design-architecture/organizing-app-logic/)

---

**This isn't just a todo app. It's a demonstration of software architecture principles that scale from hobby projects to enterprise systems.**

🎯 **The goal**: Write code that lasts, adapts, and makes sense 6 months from now.
