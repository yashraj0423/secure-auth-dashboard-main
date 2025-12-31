# TaskFlow - Task Management Application

A modern, scalable task management web application built with React and a cloud-based backend. This application demonstrates best practices in frontend development, authentication, and database management.

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for utility-first styling
- **React Router v6** for client-side routing
- **React Hook Form** with Zod for form validation
- **TanStack Query** for server state management
- **shadcn/ui** for accessible UI components

### Backend
- **PostgreSQL** database with Row Level Security (RLS)
- **JWT-based authentication** with secure session management
- **RESTful API** architecture
- **Edge Functions** for serverless backend logic

## Features

### Authentication
- User registration with email and password
- Secure login with JWT tokens
- Protected routes requiring authentication
- Automatic session persistence
- Password hashing with bcrypt

### Dashboard
- Overview statistics (total, pending, in-progress, completed tasks)
- Real-time task list with filtering and search
- Responsive design for all screen sizes

### Task Management (CRUD)
- **Create**: Add new tasks with title, description, status, and priority
- **Read**: View all tasks with search and filter capabilities
- **Update**: Edit task details and change status with one click
- **Delete**: Remove tasks with optimistic UI updates

### User Profile
- View and edit personal information
- Profile data synced with backend

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, Input, etc.)
│   ├── DashboardLayout.tsx
│   ├── ProtectedRoute.tsx
│   ├── TaskCard.tsx
│   ├── TaskDialog.tsx
│   └── TaskFiltersBar.tsx
├── hooks/              # Custom React hooks
│   ├── useAuth.tsx     # Authentication context and methods
│   ├── useProfile.ts   # Profile data management
│   └── useTasks.ts     # Task CRUD operations
├── lib/                # Utility functions and validations
│   ├── utils.ts
│   └── validations.ts  # Zod schemas for form validation
├── pages/              # Page components
│   ├── Auth.tsx        # Login/Register page
│   ├── Dashboard.tsx   # Main dashboard
│   ├── Profile.tsx     # User profile page
│   └── NotFound.tsx    # 404 page
└── integrations/       # Backend integration
    └── supabase/       # Database client
```

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd taskflow
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

## API Overview

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/signin` | Login with credentials |
| POST | `/auth/signout` | Logout current user |
| GET | `/auth/session` | Get current session |

### Task Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Fetch all user tasks |
| POST | `/tasks` | Create a new task |
| PATCH | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

#### Task Object Schema

```json
{
  "id": "uuid",
  "user_id": "uuid",
  "title": "string",
  "description": "string | null",
  "status": "pending | in_progress | completed",
  "priority": "low | medium | high",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

### Profile Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/profiles` | Get user profile |
| PATCH | `/profiles` | Update user profile |

#### Profile Object Schema

```json
{
  "id": "uuid",
  "user_id": "uuid",
  "email": "string",
  "full_name": "string | null",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

## Security Practices

- **Password Hashing**: All passwords are hashed using bcrypt before storage
- **JWT Authentication**: Secure token-based authentication with automatic refresh
- **Row Level Security**: Database-level security ensuring users only access their own data
- **Input Validation**: Client and server-side validation using Zod schemas
- **Protected Routes**: Authentication-required routes redirect to login
- **HTTPS**: All API communications are encrypted

## Database Schema

### Tables

#### profiles
| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| id | uuid | No | gen_random_uuid() |
| user_id | uuid | No | - |
| email | text | No | - |
| full_name | text | Yes | - |
| created_at | timestamptz | No | now() |
| updated_at | timestamptz | No | now() |

#### tasks
| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| id | uuid | No | gen_random_uuid() |
| user_id | uuid | No | - |
| title | text | No | - |
| description | text | Yes | - |
| status | text | No | 'pending' |
| priority | text | No | 'medium' |
| created_at | timestamptz | No | now() |
| updated_at | timestamptz | No | now() |

## Scalability Notes

This application is designed with scalability in mind:

### Current Architecture
1. **Component Architecture**: Modular components allow for easy feature additions
2. **Custom Hooks**: Business logic is abstracted into reusable hooks
3. **Type Safety**: TypeScript ensures type consistency across the codebase
4. **Database Design**: PostgreSQL with proper indexing supports high query loads
5. **RLS Policies**: Row Level Security enables multi-tenant architecture
6. **Optimistic Updates**: UI updates immediately while syncing with backend
7. **Code Splitting**: Vite automatically splits code for optimal loading

### Production Scaling Recommendations

1. **Caching Layer**: Implement Redis for frequently accessed data
2. **CDN Integration**: Use CloudFlare or similar for static assets
3. **Database Optimization**:
   - Add indexes on frequently queried columns
   - Implement connection pooling
   - Consider read replicas for heavy read workloads
4. **Pagination**: Implement cursor-based pagination for large task lists
5. **Real-time Updates**: Add WebSocket connections for collaborative features
6. **Horizontal Scaling**: Deploy to containerized environments (Docker/Kubernetes)
7. **Monitoring**: Integrate APM tools (DataDog, New Relic) for performance insights

### Future Feature Considerations
- Task categories and tags
- Team collaboration and sharing
- File attachments
- Due dates and reminders
- Recurring tasks
- Activity logs and audit trails

## Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

### Code Style

This project uses ESLint and Prettier for code formatting. Configuration can be found in:
- `eslint.config.js`
- `.prettierrc` (if applicable)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - feel free to use this project for learning or building your own applications.
