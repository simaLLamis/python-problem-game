#!/bin/bash

# Python Problem Solving Challenge - Run Script
# This script activates the virtual environment and runs the app

echo "🚀 Starting Python Problem Solving Challenge..."
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "❌ Virtual environment not found!"
    echo "Please run setup.sh first: ./setup.sh"
    exit 1
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Check if Flask is installed
if ! python -c "import flask" &> /dev/null; then
    echo "❌ Flask is not installed!"
    echo "Please run setup.sh first: ./setup.sh"
    exit 1
fi

# Run the application
echo "🎮 Starting Flask server..."
echo ""
echo "=================================================="
echo "✨ App is running!"
echo "=================================================="
echo ""
echo "🌐 Open your browser and go to:"
echo "   http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

python app.py
