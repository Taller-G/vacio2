# 📚 Documentation Index - testeo nuevo

Welcome! This index helps you navigate the project documentation based on your needs.

## 🚀 I want to...

### ...get started quickly
→ **[QUICKSTART.md](QUICKSTART.md)** - Get up and running in 2 minutes

### ...understand what this project does
→ **[README.md](README.md)** - Full project overview and features

### ...understand the architecture
→ **[ARCHITECTURE_SUMMARY.md](ARCHITECTURE_SUMMARY.md)** - Complete architecture explanation with examples

### ...see the file structure
→ **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Detailed breakdown of every file and folder

### ...contribute code
→ **[CONTRIBUTING.md](CONTRIBUTING.md)** - Guidelines for maintaining clean architecture

### ...understand layer rules
→ **CLAUDE.md files** in each layer (`src/domain/`, `src/application/`, etc.)

---

## 📖 Reading Order for Different Audiences

### 🎓 New to the Project?

1. [QUICKSTART.md](QUICKSTART.md) - Get it running
2. [README.md](README.md) - Understand the features
3. [ARCHITECTURE_SUMMARY.md](ARCHITECTURE_SUMMARY.md) - Learn the architecture
4. Start exploring the code!

### 🏗️ Want to Understand Clean Architecture?

1. [ARCHITECTURE_SUMMARY.md](ARCHITECTURE_SUMMARY.md) - High-level overview
2. [CLAUDE.md](CLAUDE.md) - Global architecture contract
3. [src/domain/CLAUDE.md](src/domain/CLAUDE.md) - Domain layer rules
4. [src/application/CLAUDE.md](src/application/CLAUDE.md) - Application layer rules
5. [src/infrastructure/CLAUDE.md](src/infrastructure/CLAUDE.md) - Infrastructure layer rules
6. [src/interfaces/CLAUDE.md](src/interfaces/CLAUDE.md) - Interfaces layer rules
7. [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - See it all in practice

### 👨‍💻 Ready to Code?

1. [CONTRIBUTING.md](CONTRIBUTING.md) - Contribution guidelines
2. [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Navigate the codebase
3. Layer-specific CLAUDE.md files - Understand the rules
4. Existing code - Follow established patterns

### 🧪 Want to Extend the Project?

1. [ARCHITECTURE_SUMMARY.md](ARCHITECTURE_SUMMARY.md) - Design patterns used
2. [CONTRIBUTING.md](CONTRIBUTING.md) - How to add features
3. [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Where things go
4. Start coding!

---

## 📄 All Documentation Files

### Core Documentation

| File | Purpose | Read Time |
|------|---------|-----------|
| [README.md](README.md) | Project overview, setup, features | 5 min |
| [QUICKSTART.md](QUICKSTART.md) | Quick setup guide | 2 min |
| [ARCHITECTURE_SUMMARY.md](ARCHITECTURE_SUMMARY.md) | Architecture deep-dive | 10 min |
| [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) | File structure breakdown | 8 min |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution guidelines | 7 min |

### Architecture Contracts

| File | Purpose | Read Time |
|------|---------|-----------|
| [CLAUDE.md](CLAUDE.md) | Global architecture rules | 3 min |
| [src/domain/CLAUDE.md](src/domain/CLAUDE.md) | Domain layer contract | 2 min |
| [src/application/CLAUDE.md](src/application/CLAUDE.md) | Application layer contract | 2 min |
| [src/infrastructure/CLAUDE.md](src/infrastructure/CLAUDE.md) | Infrastructure layer contract | 2 min |
| [src/interfaces/CLAUDE.md](src/interfaces/CLAUDE.md) | Interfaces layer contract | 2 min |

### Configuration & Legal

| File | Purpose |
|------|---------|
| [package.json](package.json) | Project metadata and scripts |
| [.gitignore](.gitignore) | Git ignore patterns |
| [.eslintrc.json](.eslintrc.json) | Linting rules |
| [.prettierrc.json](.prettierrc.json) | Code formatting rules |
| [.editorconfig](.editorconfig) | Editor configuration |
| [LICENSE](LICENSE) | MIT License |

---

## 🗂️ Source Code Navigation

### Domain Layer (`src/domain/`)
**Business logic with zero dependencies**

- `entities/Task.js` - Task entity with business rules
- `value-objects/TaskStatus.js` - Status value object
- `value-objects/Priority.js` - Priority value object
- `repositories/ITaskRepository.js` - Repository interface
- `services/TaskValidator.js` - Validation service

### Application Layer (`src/application/`)
**Use cases that orchestrate domain objects**

- `use-cases/CreateTask.js` - Create new task
- `use-cases/GetAllTasks.js` - Retrieve all tasks
- `use-cases/UpdateTaskStatus.js` - Update task status
- `use-cases/DeleteTask.js` - Delete a task
- `dtos/TaskDTO.js` - Data transfer objects
- `mappers/TaskMapper.js` - Entity/DTO mapping

### Infrastructure Layer (`src/infrastructure/`)
**External system implementations**

- `persistence/LocalStorageAdapter.js` - Storage wrapper
- `persistence/TaskRepositoryImpl.js` - Repository implementation
- `config/StorageConfig.js` - Configuration

### Interfaces Layer (`src/interfaces/`)
**UI and entry points**

- `main.js` - Application bootstrap
- `controllers/TaskController.js` - UI event handling
- `renderers/TaskRenderer.js` - DOM manipulation

---

## 🎯 Quick Links by Topic

### Understanding Clean Architecture
- [ARCHITECTURE_SUMMARY.md](ARCHITECTURE_SUMMARY.md) - Overview
- [CLAUDE.md](CLAUDE.md) - Dependency rules
- [Layer-specific CLAUDE.md files](src/) - Detailed rules

### Getting Started
- [QUICKSTART.md](QUICKSTART.md) - Setup
- [README.md](README.md) - Features
- [package.json](package.json) - Available scripts

### Development
- [CONTRIBUTING.md](CONTRIBUTING.md) - How to contribute
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Where things go
- [.eslintrc.json](.eslintrc.json) - Code style rules

### Architecture Patterns
- Repository Pattern - See `ITaskRepository.js` and `TaskRepositoryImpl.js`
- Value Objects - See `TaskStatus.js` and `Priority.js`
- DTOs - See `TaskDTO.js`
- Use Cases - See files in `use-cases/`
- Dependency Injection - See `main.js`

---

## 🔍 Finding Specific Information

### "Where do I put new business rules?"
→ Domain layer (`src/domain/entities/` or `src/domain/services/`)  
→ See [ARCHITECTURE_SUMMARY.md](ARCHITECTURE_SUMMARY.md) - Domain Layer section

### "How do I add a new feature?"
→ [CONTRIBUTING.md](CONTRIBUTING.md) - Common Contribution Patterns section

### "What's the difference between layers?"
→ [ARCHITECTURE_SUMMARY.md](ARCHITECTURE_SUMMARY.md) - Layer Responsibilities section

### "Why can't I import X from Y?"
→ [CLAUDE.md](CLAUDE.md) - Dependency Rule section  
→ Layer-specific CLAUDE.md files

### "How do I swap out localStorage?"
→ [ARCHITECTURE_SUMMARY.md](ARCHITECTURE_SUMMARY.md) - Real-World Benefits section

### "Where does validation happen?"
→ [ARCHITECTURE_SUMMARY.md](ARCHITECTURE_SUMMARY.md) - Domain Layer section  
→ [src/domain/services/TaskValidator.js](src/domain/services/TaskValidator.js)

---

## 💡 Pro Tips

1. **Start with QUICKSTART.md** - Get hands-on experience first
2. **Read ARCHITECTURE_SUMMARY.md** - Understand the "why" behind the structure
3. **Check CLAUDE.md files** - Know the rules before coding
4. **Follow existing patterns** - Consistency matters
5. **Ask questions** - Create an issue if something is unclear

---

## 🎓 Learning Resources

### In This Project
- Live code examples in `src/`
- Architecture explanations in markdown files
- Comments in source code (JSDoc)

### External Resources
- [Clean Architecture by Uncle Bob](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Domain-Driven Design Fundamentals](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)

---

## 📞 Need Help?

1. Check this index for relevant documentation
2. Read the specific documentation file
3. Look at code examples in `src/`
4. Check browser console for errors (F12)
5. Review [CONTRIBUTING.md](CONTRIBUTING.md) for common patterns

---

**Happy learning and coding! 🚀**

*This project demonstrates production-ready Clean Architecture with HTML, CSS, and vanilla JavaScript.*
