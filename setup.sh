#!/bin/bash

# Python Problem Solving Challenge - Setup Script
# This script sets up the virtual environment and installs dependencies

echo "🐍 Python Problem Solving Challenge - Setup Script"
echo "=================================================="
echo ""

# Check if python3 is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Error: python3 is not installed"
    echo "Please install Python 3.7 or higher first"
    exit 1
fi

echo "✅ Python 3 found: $(python3 --version)"
echo ""

# Check if venv module is available
if ! python3 -c "import venv" &> /dev/null; then
    echo "⚠️  python3-venv is not installed"
    echo "Installing python3-venv..."
    echo ""
    sudo apt update
    sudo apt install -y python3-venv python3-full
fi

# Create virtual environment
echo "📦 Creating virtual environment..."
python3 -m venv venv

if [ $? -ne 0 ]; then
    echo "❌ Failed to create virtual environment"
    exit 1
fi

echo "✅ Virtual environment created"
echo ""

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Upgrade pip
echo "📦 Upgrading pip..."
pip install --upgrade pip

# Install requirements
echo "📦 Installing dependencies..."
pip install -r requirements.txt

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "=================================================="
echo "🎉 You're ready to go!"
echo "=================================================="
echo ""
echo "To start the application:"
echo "  1. Activate virtual environment: source venv/bin/activate"
echo "  2. Run the app: python app.py"
echo "  3. Open browser: http://localhost:5000"
echo ""
echo "Or simply run: ./run.sh"
echo ""
