#!/bin/bash

# Quick start - Install deps and run dev server immediately
set -e

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

echo "🚀 Task Manager Quick Start"
echo "================================"
echo ""

# Check if DATABASE_URL is set
if [ -z "$DATABASE_URL" ]; then
    echo "❌ ERROR: DATABASE_URL environment variable is not set!"
    echo ""
    echo "You need to set it before running the project."
    echo ""
    echo "Example:"
    echo "  export DATABASE_URL=\"postgresql://user:password@localhost:5432/taskdb\""
    echo "  ./quick-start.sh"
    echo ""
    echo "Or if you have PostgreSQL running locally with default settings:"
    echo "  export DATABASE_URL=\"postgresql://localhost/taskdb\""
    echo "  ./quick-start.sh"
    echo ""
    exit 1
fi

# Install dependencies if not present
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install > /dev/null 2>&1
    echo "✓ Dependencies installed"
else
    echo "✓ Dependencies already installed"
fi

# Validate TypeScript
echo "🔍 Validating TypeScript..."
npm run check > /dev/null 2>&1
echo "✓ TypeScript valid"

echo ""
echo "🎯 Starting development server..."
echo "📍 Database: $DATABASE_URL"
echo "📍 Server will run on http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop"
echo ""

npm run dev
