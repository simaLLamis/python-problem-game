# 🚀 Python Problem Solving Challenge

A fun, interactive web app to test your Python skills!

## ⚡ Quick Start

```bash
# 1. Make scripts executable
chmod +x setup.sh run.sh

# 2. Run setup (one time only)
./setup.sh

# 3. Start the app
./run.sh

# 4. Open browser: http://localhost:5000
```

## 📁 Simple Structure

All files are in one folder - no subfolders needed!

```
python-problem-challenge/
├── app.py              ← Flask backend
├── index.html          ← Main page
├── style.css           ← Styling
├── app.js              ← Game logic
├── confetti.js         ← Animations
├── requirements.txt    ← Dependencies
├── setup.sh            ← Setup script
└── run.sh              ← Run script
```

## ✨ Features

- 🎯 **8 Beginner Python Problems**
- ⏱️ **5-Minute Timer**
- ✅ **Instant Validation**
- 🎵 **Sound Effects**
- 🎊 **Confetti Animations**
- 🏆 **Leaderboard**
- 🎨 **Dark Theme with Neon Blue Accents**

## 🎮 How to Play

1. Click **"Start Challenge"**
2. Read the problem and examples
3. Write your Python function
4. Click **"Submit"** (or press `Ctrl+Enter`)
5. Get instant feedback
6. Solve as many as you can in 5 minutes!

## 💯 Scoring

- **100 points** per correct solution
- **No penalty** for wrong answers
- **Unlimited attempts**
- **Top 10** on the leaderboard

## 🐍 Problems Included

1. Reverse a String
2. Check Even or Odd
3. Sum from 1 to N
4. Count Vowels
5. Find Maximum in List
6. Check Palindrome
7. Calculate Factorial
8. Calculate Average

## 🛠️ Requirements

- Python 3.7+
- Flask
- flask-cors

(Automatically installed by `setup.sh`)

## 🔧 Manual Setup

If you prefer to set up manually:

```bash
# Create virtual environment
python3 -m venv venv

# Activate it
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the app
python app.py
```

## ⚠️ Troubleshooting

### Port 5000 in use?
Edit `app.py`, change last line:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```
Then use: http://localhost:5001

### Permission denied?
```bash
chmod +x setup.sh run.sh
```

### Module not found?
```bash
./setup.sh
```

## 🎨 Design

- Dark background (#0a0e27)
- Neon blue accents (#00d9ff)
- Orbitron font for headers
- Fira Code font for code
- Animated gradient background
- Smooth transitions

## 🏆 Leaderboard

Scores are saved locally in `leaderboard.json` (auto-created).

## 💡 Tips

- Use Python's built-in functions
- Read examples carefully
- Test your logic before submitting
- Learn from the provided solutions

## 📝 License

Open source - free for educational use

---

**Made with 💙 for Python learners**

🐍✨ Happy Coding! ✨🐍
