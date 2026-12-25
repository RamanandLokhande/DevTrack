
# DevTrack

### Project & Issue Management System

DevTrack is a full-stack MERN application designed to simplify project management, task organization, issue tracking and development progress monitoring through a modern, responsive workspace.

Developed as part of the Frigga Cloud Software Developer Internship assignment.

## Project Overview

DevTrack provides a centralized platform where users can create projects, organize development tasks, track bugs, manage priorities and visualize progress using interactive dashboards and a drag-and-drop Kanban board.

The application focuses on usability, security, maintainability, performance and reliable data management.

## Key Features

### Authentication and Security

- User registration and login
- JWT-based authentication
- Secure password hashing using bcrypt
- Protected frontend and backend routes
- User-specific resource access
- Authentication and API rate limiting
- Helmet security headers
- Configurable CORS policy
- Request validation and error handling

### Dashboard

- Project and task statistics
- Task completion tracking
- Interactive priority charts
- Recent projects and tasks
- Automatic data refresh following mutations

### Project Management

- Create, view, update and delete projects
- Project status and priority management
- Start dates and deadlines
- Project search and filtering
- Individual project workspaces
- Cascading deletion of associated tasks

### Task Management

- Create, edit and delete tasks
- Task, Bug and Feature classifications
- Status and priority management
- Due date tracking
- Project-based filtering
- Search and filtering capabilities

### Issue Tracking

- Dedicated bug management workspace
- Issue status and priority tracking
- Project-specific issue filtering
- Issue creation, editing and deletion

### Kanban Board

- Drag-and-drop task management
- To Do, In Progress and Done columns
- Persistent task status updates
- Task creation directly from board columns
- Project, priority and type filters

### User Experience

- Modern and minimalist interface
- Light and dark themes
- Responsive desktop and mobile layouts
- Loading, empty and error states
- Toast notifications
- Confirmation dialogs
- Route-based lazy loading

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite, JavaScript |
| Styling | Tailwind CSS 4, Inter |
| Routing | React Router |
| Server State | TanStack React Query |
| API Communication | Axios |
| Data Visualization | Recharts |
| Drag and Drop | dnd-kit |
| Icons | Lucide React |
| Animation | Motion |
| Notifications | React Hot Toast |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | express-validator, Mongoose |
| Security | Helmet, CORS, express-rate-limit |
| Testing | Node.js Test Runner, Fetch API |
| Code Quality | ESLint |
| Version Control | Git, GitHub |

## System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[React Router and UI Components]
    B --> D[TanStack React Query]
    D --> E[Axios API Client]
    E -->|REST API and JWT| F[Express Server]
    F --> G[Security and Authentication Middleware]
    G --> H[API Routes]
    H --> I[Controllers]
    I --> J[Mongoose Models]
    J --> K[(MongoDB Atlas)]
```

The frontend communicates with the backend through REST APIs. Authentication middleware verifies JWT tokens, while controllers handle business logic and Mongoose manages database operations.

Resource ownership checks restrict access to projects and tasks belonging to the authenticated user.

## Project Structure

```text
DevTrack/
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── board/
│   │   │   ├── dashboard/
│   │   │   ├── layout/
│   │   │   ├── projects/
│   │   │   ├── tasks/
│   │   │   └── ui/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   │   └── api.test.js
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── docs/
│   └── screenshots/
├── .gitignore
└── README.md
```

## Database Design

The application uses three primary MongoDB collections:

| Collection | Purpose |
| --- | --- |
| Users | User accounts and authentication |
| Projects | Project information, ownership and progress |
| Tasks | Tasks, bugs, features and associated projects |

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    USER ||--o{ TASK : owns
    PROJECT ||--o{ TASK : contains
```

Deleting a project also removes its associated tasks.

## Installation and Local Setup

### Prerequisites

- Node.js 22.12+ recommended
- npm
- Git
- MongoDB Atlas account or local MongoDB instance

### 1. Clone the Repository

```bash
git clone https://github.com/RamanandLokhande/DevTrack.git
cd DevTrack
```

### 2. Install Backend Dependencies

```bash
cd server
npm ci
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the server directory using `.env.example` as a reference.

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173,http://localhost:4173
```

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copy the generated value into your local `.env` file.

For MongoDB Atlas, configure database credentials and network access before starting the server.

Never commit actual environment credentials to GitHub.

### 4. Start the Backend

```bash
npm run dev
```

Backend URL: http://localhost:5000

### 5. Install Frontend Dependencies

Open another terminal from the project root:

```bash
cd client
npm ci
```

### 6. Configure Frontend Environment Variables

Create a `.env` file inside the client directory.

```env
VITE_API_URL=http://localhost:5000/api
```

### 7. Start the Frontend

```bash
npm run dev
```

Frontend URL: http://localhost:5173

Register a new account to access the application.

## API Documentation

Base URL:

```text
http://localhost:5000/api
```

### Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | /auth/register | Register a user |
| POST | /auth/login | Authenticate a user |
| GET | /auth/me | Retrieve authenticated user |

### Projects

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /projects | Retrieve user projects |
| POST | /projects | Create a project |
| GET | /projects/:id | Retrieve project details |
| PUT | /projects/:id | Update a project |
| DELETE | /projects/:id | Delete project and associated tasks |

### Tasks

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /tasks | Retrieve user tasks |
| POST | /tasks | Create a task |
| GET | /tasks/:id | Retrieve task details |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |

Supported task query filters include `projectId`, `status` and `priority`.

### Dashboard

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /dashboard | Retrieve dashboard statistics |

Protected endpoints require the following authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Security Implementation

The application includes the following security measures:

- Password hashing using bcrypt with 12 salt rounds.
- JWT authentication with token expiration.
- Explicit HS256 JWT verification.
- Resource ownership validation.
- Protected API endpoints.
- Helmet security headers.
- Configurable CORS origin restrictions.
- Authentication and general API rate limiting.
- Request body size restrictions.
- Input and database schema validation.
- Environment-based credential management.
- Generic authentication failure responses.

Cross-account access and modification attempts were included in automated integration testing.

## Performance Optimization

Route-based code splitting was implemented using React.lazy and Suspense.

This prevents all application pages from being included in the initial main JavaScript bundle.

### Build Comparison

| Metric | Before | After |
| --- | ---: | ---: |
| Main JavaScript bundle | 919.10 KB | 377.98 KB |
| Gzipped main bundle | 272.03 KB | 122.43 KB |

- Main JavaScript bundle reduction: **58.88%**
- Gzipped main bundle reduction: **55.00%**
- Largest optimized JavaScript chunk: 437.04 KB

These figures represent production build output sizes, not measured page-load times or total application download sizes.

TanStack React Query is also used for caching, query invalidation and server-state management.

## Testing and Quality Assurance

### Manual Functional Testing

A manual functional checklist covering 33 scenarios was completed.

| Module | Passed |
| --- | ---: |
| Authentication | 6/6 |
| Dashboard | 4/4 |
| Project Management | 5/5 |
| Tasks and Issues | 8/8 |
| Kanban Board | 4/4 |
| Security and UI | 6/6 |
| Total | 33/33 |

### Automated API Integration Testing

Automated tests were implemented using the built-in Node.js test runner.

The tests cover:

- Unauthorized access rejection
- Invalid JWT rejection
- User registration and login
- Duplicate registration prevention
- Incorrect password rejection
- Authenticated user retrieval
- Invalid project data rejection
- Project creation, retrieval and updates
- Task creation, retrieval and status updates
- Cross-account resource isolation
- Project deletion
- Cascading task deletion

### Run Automated Tests

Start the backend in one terminal:

```bash
cd server
npm run dev
```

In a separate terminal, from the project root:

```bash
cd server
npm test
```

Use a development or dedicated test database. The integration tests create temporary user accounts and clean up project and task data on a best-effort basis.

### Test Results

| Metric | Result |
| --- | ---: |
| Individual test cases | 21 |
| Parent test | 1 |
| Total reported tests | 22 |
| Passed | 22 |
| Failed | 0 |
| Skipped | 0 |
| Recorded execution time | 3.01 seconds |

![Automated API Test Results](docs/screenshots/test-results.png)

### Code Quality

- Frontend ESLint checks passed.
- Frontend production build completed successfully.
- Frontend and backend npm audits reported zero known vulnerabilities at the time of testing.

Run frontend quality checks:

```bash
cd client
npm run lint
npm run build
npm audit
```

Run backend dependency audit:

```bash
cd server
npm audit
```

### Production Build Preview

```bash
cd client
npm run build
npm run preview
```

Preview URL: http://localhost:4173

The backend must remain running.

## Application Screenshots

### Login

![Login](docs/screenshots/login.png)

### Registration

![Registration](docs/screenshots/register.png)

### Dashboard - Light Mode

![Dashboard Light](docs/screenshots/dashboard-light.png)

### Dashboard - Dark Mode

![Dashboard Dark](docs/screenshots/dashboard-dark.png)

### Projects

![Projects](docs/screenshots/projects.png)

### Project Details

![Project Details](docs/screenshots/project-details.png)

### Task Management

![Task Management](docs/screenshots/tasks.png)

### Issue Tracking

![Issues](docs/screenshots/issues.png)

### Kanban Board

![Kanban Board](docs/screenshots/kanban.png)

### Mobile Responsive Interface

![Mobile Interface](docs/screenshots/mobile.png)


## AI-Assisted Development

Code0 was used through the Visual Studio Code extension with OpenRouter to assist the development of DevTrack.

The primary Code0 activities included:

- Code review and implementation improvement
- Debugging and error resolution
- Frontend development assistance

During development, the OpenRouter free-tier request limit was reached. Development continued through manual implementation and additional AI-assisted development tools.

The final application was independently evaluated through functional testing, automated API integration testing, dependency audits, linting and production builds.

For detailed activities, representative prompts, challenges, verification results and key learnings, refer to the following documentation:

[Code0 AI-Assisted Development Experience](docs/CODE0_EXPERIENCE.md)

## Known Limitations

- JWT tokens are stored in localStorage, which introduces potential exposure if an XSS vulnerability occurs.
- Rate limiting uses in-memory storage and is not distributed across server instances.
- Project and associated task deletion is not implemented as an atomic database transaction.
- Kanban task status is persisted, but custom card ordering is not persisted.
- Automated integration tests require a running backend and database.
- Temporary user accounts created during integration testing require separate cleanup.
- Automated frontend end-to-end tests have not been implemented.
- Production infrastructure, load testing and distributed scaling have not been evaluated.

## Future Enhancements

- Team collaboration and project invitations
- Role-based access control
- Real-time notifications
- Task comments and activity history
- File attachments
- Advanced reporting
- HTTP-only cookie-based authentication
- Distributed rate limiting
- Automated CI/CD pipelines
- Automated frontend end-to-end testing

## Development Status

The core application has been implemented and tested for local development.

Authentication, project management, task management, issue tracking, dashboard analytics and Kanban workflows are functional.

## Author

**Ramanand Vivek Lokhande**

Electronics and Telecommunication Engineering

Bharati Vidyapeeth College of Engineering, Navi Mumbai

GitHub: https://github.com/RamanandLokhande

---
