# testeo nuevo

A production-ready HTML/CSS project built with Clean Architecture principles.

## Description

This is a task management application demonstrating clean architecture in a frontend context. The project showcases proper separation of concerns with business logic isolated from UI rendering and data persistence.

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS custom properties
- **Vanilla JavaScript** - No framework dependencies
- **Clean Architecture** - Proper layer separation

## Clean Architecture Layers

This project follows strict clean architecture principles with four distinct layers:

### 📦 Domain Layer (`src/domain/`)
The core business logic with zero external dependencies.
- **Entities**: Task entity with business rules
- **Value Objects**: TaskStatus, Priority
- **Repository Interfaces**: Abstract contracts for data operations
- **Domain Services**: Business logic that spans multiple entities

**Rule**: Domain imports NOTHING from outside itself.

### 🎯 Application Layer (`src/application/`)
Orchestrates domain objects to fulfill use cases.
- **Use Cases**: CreateTask, GetAllTasks, UpdateTaskStatus, DeleteTask
- **DTOs**: Data transfer objects for input/output
- **Mappers**: Transform between domain entities and DTOs

**Rule**: Application only imports from domain.

### 🔧 Infrastructure Layer (`src/infrastructure/`)
Implements interfaces defined in domain/application.
- **Repository Implementations**: LocalStorage-based task repository
- **Storage Adapters**: Browser storage abstraction

**Rule**: Infrastructure implements domain interfaces but never leaks implementation details.

### 🌐 Interfaces Layer (`src/interfaces/`)
Entry points and UI controllers.
- **Controllers**: TaskController orchestrates UI actions
- **UI Renderers**: DOM manipulation and rendering
- **Event Handlers**: User interaction handling

**Rule**: Interfaces are thin - validate input, call use cases, render output.

## Project Structure

```
testeo-nuevo/
├── src/
│   ├── domain/              # Business logic core
│   │   ├── entities/
│   │   │   └── Task.js
│   │   ├── value-objects/
│   │   │   ├── TaskStatus.js
│   │   │   └── Priority.js
│   │   ├── repositories/
│   │   │   └── ITaskRepository.js
│   │   └── services/
│   │       └── TaskValidator.js
│   ├── application/         # Use cases
│   │   ├── use-cases/
│   │   │   ├── CreateTask.js
│   │   │   ├── GetAllTasks.js
│   │   │   ├── UpdateTaskStatus.js
│   │   │   └── DeleteTask.js
│   │   ├── dtos/
│   │   │   └── TaskDTO.js
│   │   └── mappers/
│   │       └── TaskMapper.js
│   ├── infrastructure/      # External implementations
│   │   ├── persistence/
│   │   │   ├── LocalStorageAdapter.js
│   │   │   └── TaskRepositoryImpl.js
│   │   └── config/
│   │       └── StorageConfig.js
│   └── interfaces/          # UI and controllers
│       ├── controllers/
│       │   └── TaskController.js
│       ├── renderers/
│       │   └── TaskRenderer.js
│       └── main.js
├── public/
│   ├── index.html
│   ├── css/
│   │   ├── reset.css
│   │   ├── variables.css
│   │   ├── layout.css
│   │   └── components.css
│   └── assets/
│       └── .gitkeep
├── .gitignore
├── .editorconfig
├── .eslintrc.json
├── .prettierrc.json
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional but recommended)

### Installation

1. Clone or download this repository

2. No dependencies to install - this is vanilla HTML/CSS/JS!

3. Open the project:

   **Option A: Using a local server (recommended)**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Or using Node.js (if you have it)
   npx serve
   ```
   
   Then open `http://localhost:8000` in your browser.

   **Option B: Direct file access**
   Simply open `public/index.html` in your browser.

### Development

The project uses ES6 modules, so a local server is recommended for development to avoid CORS issues.

For linting (optional):
```bash
npm install  # Install dev dependencies
npm run lint # Run ESLint
npm run format # Run Prettier
```

## Usage

1. **Create a Task**: Use the form to add a new task with title, description, and priority
2. **View Tasks**: All tasks are displayed in a list with their current status
3. **Update Status**: Click status badges to cycle through: Pending → In Progress → Completed
4. **Delete Task**: Click the delete button to remove a task
5. **Persistence**: Tasks are automatically saved to browser localStorage

## Architecture Benefits

- ✅ **Testability**: Business logic is isolated and easy to unit test
- ✅ **Maintainability**: Clear separation of concerns
- ✅ **Flexibility**: Swap localStorage for a REST API by changing infrastructure only
- ✅ **Scalability**: Add new use cases without modifying existing code
- ✅ **Independence**: UI, database, and business logic are completely decoupled

## Dependency Flow

```
┌─────────────┐     ┌─────────────────┐
│ Interfaces  │────▶│  Application    │
└─────────────┘     └─────────────────┘
                            │
                            ▼
┌─────────────┐     ┌─────────────────┐
│Infrastructure│────▶│     Domain      │
└─────────────┘     └─────────────────┘
```

All dependencies point inward toward the domain.

## License

MIT

## Contributing

When contributing, please follow the clean architecture principles:
- Never import infrastructure into domain or application
- Keep business logic in the domain layer
- Keep controllers thin - they should only orchestrate
- All new features should start with a use case
