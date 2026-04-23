# testeo nuevo - Project Structure

## Overview
This document provides a complete overview of the project structure and explains how each file fits into the Clean Architecture pattern.

## Directory Tree

```
testeo-nuevo/
├── CLAUDE.md                          # Global architecture contract
├── architecture.json                  # Machine-readable layer rules
├── README.md                          # Project documentation
├── PROJECT_STRUCTURE.md              # This file
├── package.json                       # Project metadata and scripts
├── .gitignore                        # Git ignore patterns
├── .editorconfig                     # Editor configuration
├── .eslintrc.json                    # ESLint configuration
├── .prettierrc.json                  # Prettier configuration
│
├── public/                           # Static assets and HTML
│   ├── index.html                    # Main HTML entry point
│   ├── css/
│   │   ├── reset.css                # CSS reset
│   │   ├── variables.css            # CSS custom properties
│   │   ├── layout.css               # Layout styles
│   │   └── components.css           # Component styles
│   └── assets/
│       └── .gitkeep
│
└── src/                              # Source code (Clean Architecture layers)
    │
    ├── domain/                       # 🔵 DOMAIN LAYER
    │   ├── CLAUDE.md                # Domain layer rules
    │   ├── entities/
    │   │   └── Task.js              # Task entity with business rules
    │   ├── value-objects/
    │   │   ├── TaskStatus.js        # TaskStatus value object
    │   │   └── Priority.js          # Priority value object
    │   ├── repositories/
    │   │   └── ITaskRepository.js   # Repository interface (abstraction)
    │   └── services/
    │       └── TaskValidator.js     # Domain validation service
    │
    ├── application/                  # 🟢 APPLICATION LAYER
    │   ├── CLAUDE.md                # Application layer rules
    │   ├── use-cases/
    │   │   ├── CreateTask.js        # Create task use case
    │   │   ├── GetAllTasks.js       # Get all tasks use case
    │   │   ├── UpdateTaskStatus.js  # Update status use case
    │   │   └── DeleteTask.js        # Delete task use case
    │   ├── dtos/
    │   │   └── TaskDTO.js           # Data transfer objects
    │   └── mappers/
    │       └── TaskMapper.js        # Domain ↔ DTO mapping
    │
    ├── infrastructure/               # 🟡 INFRASTRUCTURE LAYER
    │   ├── CLAUDE.md                # Infrastructure layer rules
    │   ├── persistence/
    │   │   ├── LocalStorageAdapter.js    # Storage abstraction
    │   │   └── TaskRepositoryImpl.js     # Repository implementation
    │   └── config/
    │       └── StorageConfig.js     # Configuration settings
    │
    └── interfaces/                   # 🔴 INTERFACES LAYER
        ├── CLAUDE.md                # Interfaces layer rules
        ├── main.js                  # Application bootstrap & DI
        ├── controllers/
        │   └── TaskController.js    # Handles UI events
        └── renderers/
            └── TaskRenderer.js      # DOM manipulation
```

## Layer Breakdown

### 🔵 Domain Layer (`src/domain/`)
**Responsibility**: Core business logic and rules

**Files**:
- `entities/Task.js` - The Task entity that encapsulates task data and behavior
- `value-objects/TaskStatus.js` - Immutable status value (PENDING, IN_PROGRESS, COMPLETED)
- `value-objects/Priority.js` - Immutable priority value (LOW, MEDIUM, HIGH)
- `repositories/ITaskRepository.js` - Interface defining persistence operations
- `services/TaskValidator.js` - Domain validation logic

**Dependencies**: NONE - Domain imports nothing from outside itself

**Key Principles**:
- All business rules live here
- Entities protect their own invariants
- Zero knowledge of databases, UI, or external services

---

### 🟢 Application Layer (`src/application/`)
**Responsibility**: Orchestrates domain objects to fulfill use cases

**Files**:
- `use-cases/CreateTask.js` - Creates a new task
- `use-cases/GetAllTasks.js` - Retrieves all tasks
- `use-cases/UpdateTaskStatus.js` - Updates task status
- `use-cases/DeleteTask.js` - Deletes a task
- `dtos/TaskDTO.js` - Data transfer objects for external communication
- `mappers/TaskMapper.js` - Converts between domain entities and DTOs

**Dependencies**: Only imports from `domain/`

**Key Principles**:
- Each use case is a single class with an `execute()` method
- Use cases receive dependencies via constructor (DI)
- Never exposes domain entities directly - uses DTOs
- Contains no business logic (delegates to domain)

---

### 🟡 Infrastructure Layer (`src/infrastructure/`)
**Responsibility**: Implements external-facing interfaces

**Files**:
- `persistence/LocalStorageAdapter.js` - Wraps browser localStorage API
- `persistence/TaskRepositoryImpl.js` - Implements ITaskRepository using localStorage
- `config/StorageConfig.js` - Configuration and environment variables

**Dependencies**: Imports from `domain/` and `application/`, plus external libraries

**Key Principles**:
- Implements interfaces defined in domain/application
- All I/O operations live here
- Never contains business logic
- Maps between external formats and domain objects

---

### 🔴 Interfaces Layer (`src/interfaces/`)
**Responsibility**: Entry points and adapters to the outside world

**Files**:
- `main.js` - Application bootstrap and dependency injection
- `controllers/TaskController.js` - Orchestrates UI events and use case calls
- `renderers/TaskRenderer.js` - Handles DOM manipulation and rendering

**Dependencies**: Imports from `application/` (and transitively `domain/`)

**Key Principles**:
- Controllers are thin - validate → call use case → render
- No business logic
- No direct domain entity manipulation
- Input validation only (not business validation)

---

## Dependency Flow

```
┌─────────────────┐
│   Interfaces    │  (UI Controllers, Renderers)
│   (Web/CLI)     │
└────────┬────────┘
         │ imports
         ▼
┌─────────────────┐
│   Application   │  (Use Cases, DTOs, Mappers)
│  (Use Cases)    │
└────────┬────────┘
         │ imports
         ▼
┌─────────────────┐
│     Domain      │  (Entities, Value Objects, Interfaces)
│ (Business Logic)│  ◄── Imports NOTHING
└─────────────────┘
         ▲
         │ implements
         │
┌────────┴────────┐
│ Infrastructure  │  (Repository Impls, Storage, APIs)
│ (External I/O)  │
└─────────────────┘
```

**Rule**: Dependencies ONLY point inward. The domain has zero dependencies.

---

## File Purposes

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Project metadata, scripts, and dev dependencies |
| `.eslintrc.json` | JavaScript linting rules |
| `.prettierrc.json` | Code formatting rules |
| `.editorconfig` | Editor settings for consistent formatting |
| `.gitignore` | Files to exclude from version control |

### HTML & CSS

| File | Purpose |
|------|---------|
| `public/index.html` | Main HTML structure and UI layout |
| `public/css/reset.css` | Browser CSS reset for consistency |
| `public/css/variables.css` | CSS custom properties (colors, spacing, etc.) |
| `public/css/layout.css` | Page layout and responsive grid |
| `public/css/components.css` | UI component styles (buttons, forms, cards) |

### JavaScript Modules

| Layer | File | Purpose |
|-------|------|---------|
| Domain | `Task.js` | Task entity with business rules and validation |
| Domain | `TaskStatus.js` | Status value object (immutable) |
| Domain | `Priority.js` | Priority value object with comparison logic |
| Domain | `ITaskRepository.js` | Repository contract (interface) |
| Domain | `TaskValidator.js` | Shared validation logic |
| Application | `CreateTask.js` | Use case: Create a new task |
| Application | `GetAllTasks.js` | Use case: Retrieve all tasks |
| Application | `UpdateTaskStatus.js` | Use case: Update task status |
| Application | `DeleteTask.js` | Use case: Delete a task |
| Application | `TaskDTO.js` | Data transfer objects for external use |
| Application | `TaskMapper.js` | Maps entities ↔ DTOs ↔ persistence |
| Infrastructure | `LocalStorageAdapter.js` | Browser localStorage wrapper |
| Infrastructure | `TaskRepositoryImpl.js` | Repository implementation |
| Infrastructure | `StorageConfig.js` | Storage configuration |
| Interfaces | `main.js` | App bootstrap and dependency injection |
| Interfaces | `TaskController.js` | UI event handling and orchestration |
| Interfaces | `TaskRenderer.js` | DOM manipulation and rendering |

---

## How to Add New Features

### Adding a new use case:
1. Create use case in `src/application/use-cases/`
2. Define any new DTOs in `src/application/dtos/`
3. Add controller method in `src/interfaces/controllers/`
4. Update renderer if UI changes needed

### Adding a new domain concept:
1. Create entity or value object in `src/domain/`
2. Add repository interface if persistence needed
3. Implement repository in `src/infrastructure/`
4. Create use cases in `src/application/`
5. Wire up in controller

### Swapping storage (e.g., localStorage → REST API):
1. Create new repository implementation in `src/infrastructure/`
2. Update `src/interfaces/main.js` to inject new implementation
3. No changes needed to domain or application layers!

---

## Testing Strategy (Future)

```
Domain Layer:      Pure unit tests (no mocks needed)
Application Layer: Test use cases with mocked repositories
Infrastructure:    Integration tests with real storage
Interfaces:        E2E tests with DOM interactions
```

---

## Key Architectural Benefits

✅ **Testability**: Business logic isolated and easy to test  
✅ **Maintainability**: Clear separation of concerns  
✅ **Flexibility**: Swap implementations without changing business logic  
✅ **Independence**: UI, storage, and business logic are decoupled  
✅ **Scalability**: Add features without modifying existing code  

---

## Development Workflow

1. **Start local server**: `npm start` or `python -m http.server 8000`
2. **Open browser**: Navigate to `http://localhost:8000`
3. **Make changes**: Edit files in appropriate layer
4. **Refresh browser**: See changes immediately
5. **Lint code**: `npm run lint` (optional)
6. **Format code**: `npm run format` (optional)

---

## Production Deployment

This is a static site that can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

Simply deploy the entire project directory. The entry point is `public/index.html`.

---

*This project demonstrates Clean Architecture principles in a frontend context using vanilla HTML, CSS, and JavaScript.*
