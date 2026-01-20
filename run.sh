#!/usr/bin/env bash
set -euo pipefail

# Task Manager - Development & Production Runner
# Inspired by best practices: supports foreground mode, custom port, and DATABASE_URL
# Usage:
#   ./run.sh [foreground] [port] [database_url]
# Examples:
#   ./run.sh                                  # Default: dev mode, port 5000
#   ./run.sh foreground 8080                  # Foreground, port 8080, default DB
#   ./run.sh foreground 5000 postgresql://... # Custom database

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Parse arguments: support `foreground` keyword and numeric port
FOREGROUND=0
if [ "${1-}" = "foreground" ]; then
  FOREGROUND=1
  shift
fi

# Parse port (if present should be numeric)
if [[ "${1-}" =~ ^[0-9]+$ ]]; then
  PORT=$1
  shift
else
  PORT=5000
fi

# Database URL
DATABASE_URL=${1:-postgresql://localhost/postgres}

# Export environment
export PORT
export DATABASE_URL
export NODE_ENV=development

# Validate DATABASE_URL is set
if [ -z "$DATABASE_URL" ]; then
  echo -e "${RED}❌ ERROR: DATABASE_URL is not set!${NC}"
  echo ""
  echo "Please set it before running:"
  echo "  export DATABASE_URL=\"postgresql://localhost/postgres\""
  echo ""
  echo "Then run: ./run.sh"
  exit 1
fi

# Server config
SERVER_HOST="localhost"
SERVER_URL="http://${SERVER_HOST}:${PORT}"

# Display banner
echo ""
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}🚀 TASK MANAGER - DEV SERVER${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo ""
echo -e "${GREEN}✨ Server Configuration:${NC}"
echo -e "   🔗 URL:      ${SERVER_URL}"
echo -e "   🗄️  Database: ${DATABASE_URL}"
echo -e "   🔌 Port:     ${PORT}"
echo -e "   👤 Mode:     $([ $FOREGROUND -eq 1 ] && echo 'Foreground' || echo 'Background')"
echo ""
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo ""

# Function to check if port is listening
wait_for_server() {
  local host=$1
  local port=$2
  local max_attempts=60
  
  echo -e "${YELLOW}⏳ Waiting for server to start on ${host}:${port}...${NC}"
  
  for i in $(seq 1 $max_attempts); do
    if nc -z "$host" "$port" 2>/dev/null; then
      echo -e "${GREEN}✅ Server ready!${NC}"
      return 0
    fi
    
    sleep 0.5
  done
  
  echo -e "${RED}❌ Server failed to start within timeout${NC}"
  return 1
}

# Start server
if [ "$FOREGROUND" -eq 1 ]; then
  # Run in foreground (useful for debugging)
  echo -e "${YELLOW}Running in foreground mode (Ctrl+C to stop)${NC}"
  echo ""
  exec npm run dev
else
  # Run in background
  npm run dev &
  DEV_PID=$!
  
  # Setup cleanup trap
  cleanup() {
    if kill -0 "$DEV_PID" 2>/dev/null; then
      echo ""
      echo -e "${YELLOW}🛑 Shutting down dev server (PID $DEV_PID)...${NC}"
      kill "$DEV_PID" 2>/dev/null || true
      wait "$DEV_PID" 2>/dev/null || true
      echo -e "${GREEN}✅ Server stopped${NC}"
    fi
  }
  trap cleanup EXIT INT TERM
  
  # Wait for server to be ready
  if wait_for_server "$SERVER_HOST" "$PORT"; then
    sleep 1
    echo ""
    echo -e "${GREEN}🎉 Ready to go!${NC}"
    echo ""
    echo -e "   Open your browser: ${BLUE}${SERVER_URL}${NC}"
    echo ""
    echo -e "${YELLOW}Press Ctrl+C to stop the server${NC}"
    echo ""
  else
    echo ""
    echo -e "${RED}Server failed to start. Check the logs above.${NC}"
    exit 1
  fi
  
  # Keep the script running and forward logs
  wait "$DEV_PID"
fi
