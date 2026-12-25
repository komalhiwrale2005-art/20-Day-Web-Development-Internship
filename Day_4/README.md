# Day 4 – Reusable UI Components and Testing

## Project: TaskFlow – Task Management Application

### Overview
TaskFlow is a task management application built using React and TypeScript. It allows users to create, edit, delete, search, and filter tasks through a reusable and responsive dashboard.

### Technologies Used
- React
- TypeScript
- Vite
- HTML
- CSS
- Vitest
- React Testing Library

### Features
- Add new tasks
- Edit and delete tasks
- Search tasks by title
- Filter tasks by status
- Display task statistics
- Form validation
- Reusable UI components
- Responsive dashboard

### Reusable Components
1. Button
2. Input
3. SearchBar
4. TaskTable

### Testing
Used Vitest and React Testing Library.

| Test Component | Test Cases |
|---|---:|
| Button | 3 |
| Input | 3 |
| SearchBar | 3 |
| TaskTable | 5 |
| TaskDashboard | 4 |
| Task Filtering | 4 |
| **Total** | **22** |

### Run the Project

Navigate to the taskflow folder:

```bash
cd taskflow
npm install
npm run dev
```

### Run Tests

```bash
npm run test
```

### Production Build

```bash
npm run build
```

### Learning Outcomes
- Building reusable React components
- Working with TypeScript
- Writing component tests
- Testing form validation
- Testing search and filtering
- Improving UI accessibility