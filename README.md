# Task Tracker Application

A full-stack task management application built with Next.js (frontend) and Spring Boot (backend).

## Features

- ✅ Create new tasks with title and description
- ✅ View all tasks in a clean, organized list
- ✅ Edit existing tasks inline
- ✅ Delete tasks with confirmation
- ✅ Responsive design with dark mode support
- ✅ Real-time API integration

## Architecture

- **Frontend**: Next.js 16 with TypeScript and Tailwind CSS
- **Backend**: Spring Boot with REST API (runs on localhost:8080)
- **API**: RESTful endpoints following the provided specification

## API Endpoints

The application consumes the following Spring Boot API endpoints:

- `GET /api/v1/tasks` - Get all tasks
- `POST /api/v1/tasks` - Create a new task
- `PUT /api/v1/tasks/{id}` - Update a task (with query parameters)
- `DELETE /api/v1/tasks/{id}` - Delete a task

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Spring Boot backend running on localhost:8080

### Running the Frontend

1. Install dependencies:

```bash
npm install

```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Backend Requirements

Make sure your Spring Boot backend is running on localhost:8080 with the following endpoints implemented:

- Task model with `id`, `taskTitle`, and `taskDescription` fields
- CORS configured to allow requests from localhost:3000
- All CRUD operations as per the API specification

## Project Structure

```
task-tracker/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Home page
├── components/            # React components
│   ├── EmptyState.tsx       # Empty state display
│   ├── EmptyTaskList.tsx    # Empty task list component
│   ├── ErrorDisplay.tsx     # Error message display
│   ├── MobileBackButton.tsx # Mobile navigation button
│   ├── TaskDetail.tsx       # Right panel for task creation/editing
│   ├── TaskForm.tsx         # Form for creating/editing tasks
│   ├── TaskListHeader.tsx   # Header with actions for task list
│   ├── TaskListItem.tsx     # Individual task item in sidebar
│   ├── TaskManager.tsx      # Main container component
│   └── TaskSidebar.tsx      # Left panel with task list
├── services/             # API service layer
│   └── taskService.ts    # Task API calls
├── types/                # TypeScript type definitions
│   └── task.ts          # Task-related types
└── next.config.ts        # Next.js configuration
```

## Usage

1. **Create Tasks**: Use the form at the top to add new tasks
2. **View Tasks**: All tasks are displayed in a card layout below the form
3. **Edit Tasks**: Click the edit button on any task to modify it inline
4. **Delete Tasks**: Click the delete button and confirm to remove tasks
5. **Refresh**: Use the refresh button to reload tasks from the server

## Development

The frontend automatically proxies API calls to the backend through Next.js rewrites configuration in `next.config.ts`. This handles CORS issues during development.

## Error Handling

The application includes comprehensive error handling:

- Network errors are displayed with retry options
- Form validation prevents empty submissions
- Loading states provide user feedback
- Confirmation dialogs prevent accidental deletions

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
