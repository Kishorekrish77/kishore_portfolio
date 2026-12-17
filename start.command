#!/bin/bash
set -e
cd "$(dirname "$0")"

echo "Starting Kishore Portfolio setup..."

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required. Install the LTS version from https://nodejs.org and run this file again."
  read -r -p "Press Enter to close..."
  exit 1
fi

if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 is required. Install Python 3 and run this file again."
  read -r -p "Press Enter to close..."
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo "Installing frontend packages (first run only)..."
  npm install
fi

if [ ! -d "backend/.venv" ]; then
  echo "Creating Django virtual environment (first run only)..."
  python3 -m venv backend/.venv
fi

echo "Installing/checking backend packages..."
backend/.venv/bin/python -m pip install -r backend/requirements.txt

echo "Preparing database..."
(
  cd backend
  .venv/bin/python manage.py makemigrations contact
  .venv/bin/python manage.py migrate
)

echo ""
echo "Starting Django at http://127.0.0.1:8000"
(
  cd backend
  .venv/bin/python manage.py runserver 127.0.0.1:8000
) &
DJANGO_PID=$!

echo "Starting React at http://localhost:5173"
npm run dev -- --host 127.0.0.1 &
VITE_PID=$!

cleanup() {
  echo ""
  echo "Stopping portfolio servers..."
  kill "$DJANGO_PID" "$VITE_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

sleep 3
open "http://localhost:5173/"
echo ""
echo "Portfolio is running. Keep this window open."
echo "Press Control+C here to stop both servers."
wait
