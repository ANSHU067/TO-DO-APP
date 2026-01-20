# Task Manager - Setup & Usage Guide

A full-stack task management application built with React, Express.js, and PostgreSQL.

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 12+ (local or cloud)

### 1. Set Database URL

```bash
export DATABASE_URL="postgresql://localhost/postgres"
```

Or use a cloud database:
```bash
export DATABASE_URL="postgresql://user:password@host:5432/database"
```

### 2. Run the Project

```bash
./run.sh
```

Server starts at: **http://localhost:5000**

---

## Run Script Usage

The `run.sh` script supports flexible options:

```bash
# Default: background mode, port 5000
./run.sh

# Foreground mode (useful for debugging)
./run.sh foreground

# Custom port
./run.sh foreground 8080

# Custom port and database
./run.sh foreground 5000 "postgresql://localhost/mydb"
```

### Options:
- **foreground** - Run in foreground (shows all logs, Ctrl+C to stop)
- **port** - Custom port (default: 5000)
- **DATABASE_URL** - Custom database connection string

---

## Setting Up PostgreSQL

### Option A: Docker (Easiest)
```bash
docker run --name taskdb \
  -e POSTGRES_PASSWORD=password \
  -p 5432:5432 \
  -d postgres

export DATABASE_URL="postgresql://postgres:password@localhost:5432/postgres"
```

### Option B: Homebrew (macOS)
```bash
brew install postgresql@15
brew services start postgresql@15

export DATABASE_URL="postgresql://localhost/postgres"
```

### Option C: Cloud Services
- [Supabase](https://supabase.com) - Free PostgreSQL hosting
- [Railway](https://railway.app) - Simple database deployment
- [AWS RDS](https://aws.amazon.com/rds/) - Enterprise option

Get the connection string from your provider and set it:
```bash
export DATABASE_URL="your_cloud_connection_string"
```

---

## Available npm Commands

```bash
npm run dev       # Start development server with hot reload
npm run build     # Build for production
npm run start     # Run production build
npm run check     # Validate TypeScript types
npm run db:push   # Push database schema changes
```

---

## Project Structure

```
Task-Manager/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── pages/       # Page routes
│   │   └── lib/         # Utilities
│   └── dist/            # Built frontend
├── server/              # Express backend
│   ├── index.ts         # Server entry point
│   ├── routes.ts        # API routes
│   ├── storage.ts       # Database operations
│   ├── db.ts            # Database connection
│   ├── static.ts        # Static file serving
│   └── vite.ts          # Vite dev server setup
├── shared/              # Shared code
│   ├── routes.ts        # API definitions with Zod
│   └── schema.ts        # Drizzle ORM schema
├── script/
│   └── build.ts         # Production build script
├── run.sh               # Development runner (MAIN SCRIPT)
├── quick-start.sh       # Fast dev startup
├── setup-postgres.sh    # PostgreSQL setup helper
└── package.json         # Dependencies
```

---

## Features

- ✅ Full-stack TypeScript
- ✅ React 18 with Vite
- ✅ Express.js backend
- ✅ PostgreSQL database
- ✅ Drizzle ORM
- ✅ Hot reload development
- ✅ Type-safe API with Zod
- ✅ Tailwind CSS + shadcn/ui
- ✅ React Query for state management

---

## Troubleshooting

### "DATABASE_URL not set" Error
```bash
export DATABASE_URL="postgresql://localhost/postgres"
./run.sh
```

### "Connection refused" Error
PostgreSQL is not running. Check your setup:
```bash
# Docker
docker ps | grep taskdb

# Homebrew
brew services list | grep postgresql

# Linux
sudo systemctl status postgresql
```

### Port Already in Use
Use a different port:
```bash
./run.sh foreground 8080
```

### TypeScript Errors
```bash
npm run check
```

### Reset Dependencies
```bash
rm -rf node_modules package-lock.json
npm install
./run.sh
```

---

## Environment Variables

**Required:**
- `DATABASE_URL` - PostgreSQL connection string

**Optional:**
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode (default: development)

---

## Development Workflow

1. Set DATABASE_URL:
   ```bash
   export DATABASE_URL="postgresql://localhost/postgres"
   ```

2. Start dev server:
   ```bash
   ./run.sh
   ```

3. Server opens at http://localhost:5000
4. Make changes → Hot reload automatic
5. Press Ctrl+C to stop

---

## Production Deployment

Build for production:
```bash
npm run build
```

Start production server:
```bash
export NODE_ENV=production
export DATABASE_URL="your_production_db"
npm run start
```

Or with custom settings:
```bash
./run.sh foreground 5000 "postgresql://..."
```

---

## Need Help?

- Check logs in the terminal
- Verify DATABASE_URL is set: `echo $DATABASE_URL`
- Ensure PostgreSQL is running
- Run TypeScript check: `npm run check`
- Review this README

---

**Last Updated:** January 16, 2026  
**Status:** Production Ready ✅
