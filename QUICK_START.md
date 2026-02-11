# 🚀 QUICK START

## Get Started in 3 Steps!

### Step 1: Make Scripts Executable
```bash
chmod +x setup.sh run.sh
```

### Step 2: Run Setup (One Time Only)
```bash
./setup.sh
```

### Step 3: Start the App
```bash
./run.sh
```

### Step 4: Open Browser
Navigate to: **http://localhost:5000**

---

## 🎮 How to Play

1. Click **"Start Challenge"**
2. Solve Python problems
3. Get instant feedback
4. Beat the 5-minute timer!

---

## 📁 All Files in One Folder

No subfolders needed - everything is in the root directory:

```
python-problem-challenge/
├── app.py
├── index.html
├── style.css
├── app.js
├── confetti.js
├── requirements.txt
├── setup.sh
└── run.sh
```

---

## ⚠️ Troubleshooting

**Port 5000 in use?**
```bash
# Edit app.py, change last line to:
app.run(debug=True, host='0.0.0.0', port=5001)
# Then use: http://localhost:5001
```

**Permission denied?**
```bash
chmod +x setup.sh run.sh
```

**Module not found?**
```bash
./setup.sh
```

---

**Happy Coding! 🐍✨**
