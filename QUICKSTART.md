# 🚀 Quick Start Guide - testeo nuevo

Get up and running in 2 minutes!

## Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- Optional: Node.js (for linting tools) or Python (for local server)

## Option 1: Direct Browser Access (Easiest)

1. **Navigate to the project directory**:
   ```bash
   cd testeo-nuevo
   ```

2. **Open in browser**:
   - Simply open `public/index.html` in your web browser
   - Or drag and drop the file into your browser window

3. **Start using**:
   - Create your first task
   - Tasks are saved automatically to browser localStorage
   - No backend required!

## Option 2: Local Development Server (Recommended)

### Using Python (if installed):

```bash
# Navigate to project root
cd testeo-nuevo

# Start server on port 8000
python -m http.server 8000

# Open browser
# Navigate to: http://localhost:8000
```

### Using Node.js (if installed):

```bash
# Navigate to project root
cd testeo-nuevo

# Install dependencies (one time only)
npm install

# Start server
npm start

# Open browser
# Navigate to: http://localhost:8000
```

### Using VS Code Live Server:

1. Install "Live Server" extension in VS Code
2. Right-click on `public/index.html`
3. Select "Open with Live Server"

## Features to Try

### 1. Create a Task
- Fill in the title (required)
- Add an optional description
- Select priority (Low, Medium, High)
- Click "Create Task"

### 2. Update Task Status
- Click on the status badge to cycle through:
  - Pending → In Progress → Completed → Pending

### 3. Delete a Task
- Click the 🗑️ delete button
- Confirm deletion

### 4. Persistence
- All tasks are saved automatically
- Close and reopen the browser - your tasks are still there!
- Data is stored in browser localStorage

## Project Structure Overview

```
testeo-nuevo/
├── public/          # HTML and CSS files
│   ├── index.html   # Main page
│   └── css/         # Stylesheets
│
└── src/             # JavaScript (Clean Architecture)
    ├── domain/              # Business logic
    ├── application/         # Use cases
    ├── infrastructure/      # Storage implementation
    └── interfaces/          # UI controllers
```

## Development Tools (Optional)

If you installed Node.js dependencies:

```bash
# Check code style
npm run lint

# Auto-fix linting issues
npm run lint:fix

# Format code
npm run format

# Check formatting
npm run format:check
```

## Common Issues

### Issue: Module not found errors
**Solution**: Make sure you're using a local server (Option 2), not opening the file directly. ES6 modules require a server due to CORS restrictions.

### Issue: Tasks not persisting
**Solution**: Check if localStorage is enabled in your browser. Some privacy modes disable it.

### Issue: Blank page
**Solution**: Open browser console (F12) to see error messages. Ensure all JavaScript files are loaded.

## Architecture Quick Tour

Want to understand the code? Start here:

1. **Entry Point**: `src/interfaces/main.js` - See how everything is wired together
2. **Task Entity**: `src/domain/entities/Task.js` - See business rules in action
3. **Create Task**: `src/application/use-cases/CreateTask.js` - See how use cases work
4. **Controller**: `src/interfaces/controllers/TaskController.js` - See UI orchestration

## Next Steps

- Read `README.md` for full project documentation
- Check `PROJECT_STRUCTURE.md` for detailed architecture explanation
- Review `CLAUDE.md` files in each layer to understand architectural rules
- Modify the code and see clean architecture in action!

## Key Commands Reference

| Command | Description |
|---------|-------------|
| `npm install` | Install dev dependencies (one time) |
| `npm start` | Start development server |
| `npm run lint` | Check code quality |
| `npm run format` | Format code |

## Browser Requirements

- **Chrome/Edge**: Version 88+
- **Firefox**: Version 78+
- **Safari**: Version 14+

All modern browsers with ES6 module support.

## Data Storage

- Location: Browser localStorage
- Key: `testeo_nuevo_tasks`
- Format: JSON
- Persistence: Survives page refresh, not browser clear data

To clear all data:
```javascript
// Open browser console (F12) and run:
localStorage.removeItem('testeo_nuevo_tasks');
location.reload();
```

## Support

For issues or questions:
1. Check browser console for errors (F12)
2. Ensure using a local server (not file://)
3. Verify localStorage is enabled
4. Check browser compatibility

---

**Happy coding! 🎉**

*Built with Clean Architecture principles - Domain, Application, Infrastructure, and Interfaces layers working in harmony.*
