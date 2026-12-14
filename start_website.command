#!/bin/zsh

PROJECT_DIR="/Users/spoorthyreddy/Documents/AI Information Assistance System"
BACKEND_DIR="$PROJECT_DIR/backend"

echo "Starting AI Information Assistance System..."

# Start Python backend if it is not already running
if ! curl -fsS http://127.0.0.1:5000/ >/dev/null 2>&1; then
    (cd "$BACKEND_DIR" && source venv/bin/activate && nohup python3 app.py > "$HOME/yadgir_backend.log" 2>&1 &)
fi

# Make sure the frontend serves the correct project folder
if ! curl -fsS http://127.0.0.1:5500/index.html >/dev/null 2>&1; then

    FRONT_PID=$(lsof -ti tcp:5500 2>/dev/null)

    if [[ -n "$FRONT_PID" ]]; then
        kill $FRONT_PID
        sleep 1
    fi

    (cd "$PROJECT_DIR" && nohup python3 -m http.server 5500 --bind 127.0.0.1 > "$HOME/yadgir_frontend.log" 2>&1 &)
fi

sleep 3

open "http://127.0.0.1:5500/"

echo ""
echo "Your website is ready!"
echo "You can close this window. The servers will keep running."

read -k 1 "?Press any key to close this window..."