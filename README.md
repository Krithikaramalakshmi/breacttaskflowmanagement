# BTaskFlow - Modern Task Management Application

BTaskFlow is a comprehensive task management application built with React, TypeScript, and Supabase. It features a modern UI, intelligent chatbot assistant, and real-time updates.

## Features

### 🔐 Authentication
- Secure JWT-based authentication with Supabase
- Modern login and signup forms with validation
- Password visibility toggle and loading states

### 📝 Task Management
- Create, edit, delete, and mark tasks as complete
- Task categorization and priority levels
- Due date tracking with overdue notifications
- Advanced filtering and search capabilities

### 📊 Analytics Dashboard
- Real-time task statistics
- Completion rate tracking
- Priority and category breakdowns
- Visual progress indicators

### 🤖 Intelligent Chatbot
- AI-powered task assistant
- Natural language queries about your tasks
- Real-time responses and suggestions
- Contextual task information

### 🎨 Modern Design
- Responsive design for all devices
- Glass morphism effects and smooth animations
- Professional color system and typography
- Intuitive user experience

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Supabase (Database, Auth, Real-time)
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom animations

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- A Supabase account

### Setup Instructions

1. **Clone and Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Supabase**
   - Click the "Connect to Supabase" button in the top right corner
   - This will set up your Supabase project and configure environment variables

3. **Run Database Migrations**
   - The database schema will be automatically applied when you connect to Supabase
   - This creates the necessary tables and security policies

4. **Start Development Server**
   ```bash
   npm run dev
   ```

### Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── AuthPage.tsx      # Main authentication page
│   │   ├── LoginForm.tsx     # Login form component
│   │   └── SignupForm.tsx    # Signup form component
│   ├── Dashboard/
│   │   ├── Dashboard.tsx     # Main dashboard component
│   │   ├── Header.tsx        # Navigation header
│   │   ├── TaskCard.tsx      # Individual task display
│   │   ├── TaskModal.tsx     # Task creation/editing modal
│   │   ├── TaskFilters.tsx   # Task filtering controls
│   │   └── StatsCard.tsx     # Statistics display cards
│   └── Chatbot/
│       └── ChatBot.tsx       # Intelligent task assistant
├── hooks/
│   ├── useAuth.ts           # Authentication logic
│   └── useTasks.ts          # Task management logic
├── lib/
│   └── supabase.ts          # Supabase client configuration
├── types/
│   └── index.ts             # TypeScript type definitions
├── App.tsx                  # Main application component
└── main.tsx                # Application entry point

supabase/
└── migrations/
    └── create_tasks_schema.sql  # Database schema and security
```

## Key Features Explained

### Authentication System
- Email/password authentication with Supabase Auth
- Automatic session management and token refresh
- Secure user data storage with row-level security

### Task Management
- CRUD operations with real-time updates
- Task categorization (Personal, Work, Shopping, etc.)
- Priority levels (Low, Medium, High)
- Due date tracking with status indicators
- Advanced filtering by category, priority, and status

### Chatbot Assistant
The intelligent chatbot can answer queries like:
- "What tasks are pending today?"
- "Show me completed tasks"
- "What are my high priority tasks?"
- "Show me task statistics"
- "What tasks are overdue?"

### Database Schema
- Secure PostgreSQL database with Supabase
- Row Level Security (RLS) for data protection
- Optimized indexes for performance
- Automatic timestamp updates

## Security Features

- **Row Level Security**: Users can only access their own data
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Client and server-side validation
- **HTTPS**: Secure data transmission
- **Environment Variables**: Sensitive data protection

## Performance Optimizations

- **Code Splitting**: Lazy loading for better performance
- **Database Indexes**: Optimized queries
- **Caching**: Efficient data fetching and updates
- **Responsive Images**: Optimized for all devices

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository or contact the development team.