// App State
let currentProblem = null;
let score = 0;
let problemsSolved = 0;
let timeRemaining = 300; // 5 minutes in seconds
let timerInterval = null;
let canSubmit = true;

// Audio Context for sound effects
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// Sound Effects
const sounds = {
    success: () => playTone(800, 0.1, 'sine'),
    error: () => playTone(200, 0.2, 'sawtooth'),
    tick: () => playTone(400, 0.05, 'square'),
    complete: () => playMelody([400, 500, 600, 700], 0.1)
};

function playTone(frequency, duration, type = 'sine') {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

function playMelody(frequencies, duration) {
    frequencies.forEach((freq, index) => {
        setTimeout(() => playTone(freq, duration, 'sine'), index * 150);
    });
}

// Screen Management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Timer Functions
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeRemaining--;
        document.getElementById('timer').textContent = formatTime(timeRemaining);
        
        // Warning at 1 minute
        if (timeRemaining === 60) {
            document.querySelector('.timer-display').classList.add('warning');
            sounds.tick();
        }
        
        // Play tick sound for last 10 seconds
        if (timeRemaining <= 10 && timeRemaining > 0) {
            sounds.tick();
        }
        
        // Time's up
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            sounds.complete();
            showResults();
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Problem Management
async function loadProblem() {
    try {
        const response = await fetch('/get_problem');
        const data = await response.json();
        
        currentProblem = data;
        
        document.getElementById('problem-title').textContent = data.title;
        document.getElementById('problem-description').textContent = data.description;
        document.getElementById('example-input').textContent = data.example_input;
        document.getElementById('example-output').textContent = data.example_output;
        
        // Set initial code template
        const template = `def ${data.function_name}(${getParameters(data.function_name)}):\n    # Write your code here\n    pass`;
        document.getElementById('code-editor').value = template;
        
        // Hide previous result and solution
        document.getElementById('result-message').style.display = 'none';
        document.getElementById('solution-display').style.display = 'none';
        
        canSubmit = true;
        document.getElementById('submit-btn').disabled = false;
        
    } catch (error) {
        console.error('Error loading problem:', error);
    }
}

function getParameters(functionName) {
    const params = {
        'reverse_string': 's',
        'check_even_odd': 'n',
        'sum_to_n': 'n',
        'count_vowels': 's',
        'find_max': 'numbers',
        'is_palindrome': 's',
        'factorial': 'n',
        'calculate_average': 'numbers'
    };
    return params[functionName] || 'arg';
}

// Submit Solution
async function submitSolution() {
    if (!canSubmit) return;
    
    const code = document.getElementById('code-editor').value;
    const resultMessage = document.getElementById('result-message');
    const solutionDisplay = document.getElementById('solution-display');
    const submitBtn = document.getElementById('submit-btn');
    
    submitBtn.disabled = true;
    canSubmit = false;
    
    try {
        const response = await fetch('/submit_solution', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                code: code,
                problem_id: currentProblem.id
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Success
            resultMessage.className = 'result-message success';
            resultMessage.textContent = 'Correct ✅ ' + data.message;
            resultMessage.style.display = 'block';
            
            sounds.success();
            confetti.launch(80);
            
            // Update score
            score += 100;
            problemsSolved++;
            document.getElementById('score').textContent = score;
            document.getElementById('problems-solved').textContent = problemsSolved;
            
        } else {
            // Error
            resultMessage.className = 'result-message error';
            resultMessage.textContent = 'Try Again ❌ ' + data.message;
            resultMessage.style.display = 'block';
            
            sounds.error();
        }
        
        // Show solution
        if (data.solution) {
            document.getElementById('solution-code').textContent = data.solution;
            solutionDisplay.style.display = 'block';
        }
        
    } catch (error) {
        console.error('Error submitting solution:', error);
        resultMessage.className = 'result-message error';
        resultMessage.textContent = 'Error submitting solution. Please try again.';
        resultMessage.style.display = 'block';
        sounds.error();
    }
}

// Next Problem
function nextProblem() {
    loadProblem();
}

// Show Results
function showResults() {
    stopTimer();
    
    document.getElementById('final-score').textContent = score;
    document.getElementById('final-problems').textContent = problemsSolved;
    
    showScreen('results-screen');
    sounds.complete();
}

// Submit Score to Leaderboard
async function submitScore() {
    const playerName = document.getElementById('player-name').value.trim() || 'Anonymous';
    
    try {
        const response = await fetch('/submit_score', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: playerName,
                score: score,
                problems_solved: problemsSolved
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayLeaderboard(data.leaderboard, playerName);
            document.getElementById('leaderboard-section').style.display = 'block';
            document.querySelector('.name-input-section').style.display = 'none';
            sounds.success();
        }
        
    } catch (error) {
        console.error('Error submitting score:', error);
    }
}

// Display Leaderboard
function displayLeaderboard(leaderboard, highlightName = null) {
    const leaderboardList = document.getElementById('leaderboard-list');
    leaderboardList.innerHTML = '';
    
    leaderboard.forEach((entry, index) => {
        const entryDiv = document.createElement('div');
        entryDiv.className = 'leaderboard-entry';
        
        if (entry.name === highlightName) {
            entryDiv.classList.add('highlight');
        }
        
        const rankDiv = document.createElement('div');
        rankDiv.className = 'entry-rank';
        rankDiv.textContent = `#${index + 1}`;
        
        const nameDiv = document.createElement('div');
        nameDiv.className = 'entry-name';
        nameDiv.textContent = entry.name;
        
        const problemsDiv = document.createElement('div');
        problemsDiv.className = 'entry-problems';
        problemsDiv.textContent = `${entry.problems_solved} solved`;
        
        const scoreDiv = document.createElement('div');
        scoreDiv.className = 'entry-score';
        scoreDiv.textContent = entry.score;
        
        entryDiv.appendChild(rankDiv);
        entryDiv.appendChild(nameDiv);
        entryDiv.appendChild(problemsDiv);
        entryDiv.appendChild(scoreDiv);
        
        leaderboardList.appendChild(entryDiv);
    });
}

// Load Leaderboard Preview
async function loadLeaderboardPreview() {
    try {
        const response = await fetch('/get_leaderboard');
        const data = await response.json();
        
        const previewList = document.getElementById('preview-list');
        previewList.innerHTML = '';
        
        const topEntries = data.leaderboard.slice(0, 5);
        
        if (topEntries.length === 0) {
            previewList.innerHTML = '<div style="color: var(--text-muted); padding: 1rem;">No entries yet. Be the first!</div>';
            return;
        }
        
        topEntries.forEach((entry, index) => {
            const entryDiv = document.createElement('div');
            entryDiv.className = 'preview-entry';
            
            const rankSpan = document.createElement('span');
            rankSpan.className = 'rank';
            rankSpan.textContent = `#${index + 1}`;
            
            const nameSpan = document.createElement('span');
            nameSpan.className = 'name';
            nameSpan.textContent = entry.name;
            
            const scoreSpan = document.createElement('span');
            scoreSpan.className = 'score';
            scoreSpan.textContent = entry.score;
            
            entryDiv.appendChild(rankSpan);
            entryDiv.appendChild(nameSpan);
            entryDiv.appendChild(scoreSpan);
            
            previewList.appendChild(entryDiv);
        });
        
    } catch (error) {
        console.error('Error loading leaderboard preview:', error);
    }
}

// Start Challenge
function startChallenge() {
    score = 0;
    problemsSolved = 0;
    timeRemaining = 300;
    
    document.getElementById('score').textContent = score;
    document.getElementById('problems-solved').textContent = problemsSolved;
    document.getElementById('timer').textContent = formatTime(timeRemaining);
    document.querySelector('.timer-display').classList.remove('warning');
    
    showScreen('challenge-screen');
    loadProblem();
    startTimer();
    sounds.tick();
}

// Restart Challenge
function restartChallenge() {
    location.reload();
}

// Quit Challenge (go back to welcome screen)
function quitChallenge() {
    if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
        stopTimer();
        score = 0;
        problemsSolved = 0;
        timeRemaining = 300;
        showScreen('welcome-screen');
        loadLeaderboardPreview();
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Load leaderboard preview
    loadLeaderboardPreview();
    
    // Start button
    document.getElementById('start-btn').addEventListener('click', startChallenge);
    
    // Quit button
    document.getElementById('quit-btn').addEventListener('click', quitChallenge);
    
    // Submit button
    document.getElementById('submit-btn').addEventListener('click', submitSolution);
    
    // Next problem button
    document.getElementById('next-problem-btn').addEventListener('click', nextProblem);
    
    // Submit score button
    document.getElementById('submit-score-btn').addEventListener('click', submitScore);
    
    // Restart button
    document.getElementById('restart-btn').addEventListener('click', restartChallenge);
    
    // Home button (from results screen)
    document.getElementById('home-btn').addEventListener('click', () => {
        showScreen('welcome-screen');
        loadLeaderboardPreview();
    });
    
    // Enter key in player name
    document.getElementById('player-name').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            submitScore();
        }
    });
    
    // Keyboard shortcut for submit (Ctrl/Cmd + Enter)
    document.getElementById('code-editor').addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            if (canSubmit) {
                submitSolution();
            }
        }
    });
});