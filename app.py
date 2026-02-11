from flask import Flask, render_template, request, jsonify, session, send_from_directory
from flask_cors import CORS
import json
import os
from datetime import datetime
import uuid
import io
import sys
from contextlib import redirect_stdout, redirect_stderr

app = Flask(__name__, template_folder='.', static_folder='.')
app.secret_key = 'python-challenge-secret-key-2026'
CORS(app)

# Store leaderboard in JSON file
LEADERBOARD_FILE = 'leaderboard.json'

# Programming problems with test cases
PROBLEMS = [
    {
        "id": 1,
        "title": "Reverse a String",
        "description": "Write a function that takes a string as input and returns the reversed string.",
        "example_input": '"hello"',
        "example_output": '"olleh"',
        "function_name": "reverse_string",
        "test_cases": [
            (["hello"], "olleh"),
            (["world"], "dlrow"),
            (["Python"], "nohtyP"),
            ([""], ""),
            (["a"], "a")
        ],
        "solution": 'def reverse_string(s):\n    return s[::-1]'
    },
    {
        "id": 2,
        "title": "Check Even or Odd",
        "description": "Write a function that takes a number and returns 'even' if the number is even, or 'odd' if it's odd.",
        "example_input": "4",
        "example_output": '"even"',
        "function_name": "check_even_odd",
        "test_cases": [
            ([4], "even"),
            ([7], "odd"),
            ([0], "even"),
            ([100], "even"),
            ([999], "odd")
        ],
        "solution": 'def check_even_odd(n):\n    return "even" if n % 2 == 0 else "odd"'
    },
    {
        "id": 3,
        "title": "Sum from 1 to N",
        "description": "Write a function that takes a number N and returns the sum of all numbers from 1 to N.",
        "example_input": "5",
        "example_output": "15",
        "function_name": "sum_to_n",
        "test_cases": [
            ([5], 15),
            ([10], 55),
            ([1], 1),
            ([100], 5050),
            ([0], 0)
        ],
        "solution": 'def sum_to_n(n):\n    return sum(range(1, n + 1))'
    },
    {
        "id": 4,
        "title": "Count Vowels",
        "description": "Write a function that takes a string and returns the count of vowels (a, e, i, o, u) in it.",
        "example_input": '"hello"',
        "example_output": "2",
        "function_name": "count_vowels",
        "test_cases": [
            (["hello"], 2),
            (["world"], 1),
            (["Python"], 1),
            (["aeiou"], 5),
            (["xyz"], 0)
        ],
        "solution": 'def count_vowels(s):\n    return sum(1 for c in s.lower() if c in "aeiou")'
    },
    {
        "id": 5,
        "title": "Find Maximum",
        "description": "Write a function that takes a list of numbers and returns the maximum number.",
        "example_input": "[1, 5, 3, 9, 2]",
        "example_output": "9",
        "function_name": "find_max",
        "test_cases": [
            ([[1, 5, 3, 9, 2]], 9),
            ([[10, 20, 30]], 30),
            ([[-5, -1, -10]], -1),
            ([[100]], 100),
            ([[7, 7, 7]], 7)
        ],
        "solution": 'def find_max(numbers):\n    return max(numbers)'
    },
    {
        "id": 6,
        "title": "Check Palindrome",
        "description": "Write a function that checks if a string is a palindrome (reads same forwards and backwards). Return True or False.",
        "example_input": '"racecar"',
        "example_output": "True",
        "function_name": "is_palindrome",
        "test_cases": [
            (["racecar"], True),
            (["hello"], False),
            (["madam"], True),
            (["python"], False),
            (["a"], True)
        ],
        "solution": 'def is_palindrome(s):\n    return s == s[::-1]'
    },
    {
        "id": 7,
        "title": "Factorial Calculator",
        "description": "Write a function that calculates the factorial of a number N (N!).",
        "example_input": "5",
        "example_output": "120",
        "function_name": "factorial",
        "test_cases": [
            ([5], 120),
            ([3], 6),
            ([0], 1),
            ([1], 1),
            ([7], 5040)
        ],
        "solution": 'def factorial(n):\n    if n == 0:\n        return 1\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result'
    },
    {
        "id": 8,
        "title": "List Average",
        "description": "Write a function that calculates the average of numbers in a list. Return the result as a float.",
        "example_input": "[10, 20, 30]",
        "example_output": "20.0",
        "function_name": "calculate_average",
        "test_cases": [
            ([[10, 20, 30]], 20.0),
            ([[5, 5, 5, 5]], 5.0),
            ([[1, 2, 3, 4, 5]], 3.0),
            ([[100]], 100.0),
            ([[2, 4, 6, 8]], 5.0)
        ],
        "solution": 'def calculate_average(numbers):\n    return sum(numbers) / len(numbers)'
    }
]

def load_leaderboard():
    """Load leaderboard from JSON file"""
    if os.path.exists(LEADERBOARD_FILE):
        with open(LEADERBOARD_FILE, 'r') as f:
            return json.load(f)
    return []

def save_leaderboard(leaderboard):
    """Save leaderboard to JSON file"""
    with open(LEADERBOARD_FILE, 'w') as f:
        json.dump(leaderboard, f, indent=2)

@app.route('/')
def index():
    """Serve the main page"""
    return render_template('index.html')

@app.route('/style.css')
def serve_css():
    """Serve CSS file"""
    return send_from_directory(os.path.dirname(os.path.abspath(__file__)), 'style.css', mimetype='text/css')

@app.route('/app.js')
def serve_app_js():
    """Serve main JavaScript file"""
    return send_from_directory(os.path.dirname(os.path.abspath(__file__)), 'app.js', mimetype='application/javascript')

@app.route('/confetti.js')
def serve_confetti_js():
    """Serve confetti JavaScript file"""
    return send_from_directory(os.path.dirname(os.path.abspath(__file__)), 'confetti.js', mimetype='application/javascript')

@app.route('/get_problem', methods=['GET'])
def get_problem():
    """Get a random problem"""
    import random
    problem = random.choice(PROBLEMS)
    
    # Don't send test cases or solution to client
    return jsonify({
        'id': problem['id'],
        'title': problem['title'],
        'description': problem['description'],
        'example_input': problem['example_input'],
        'example_output': problem['example_output'],
        'function_name': problem['function_name']
    })

@app.route('/submit_solution', methods=['POST'])
def submit_solution():
    """Validate submitted solution"""
    data = request.json
    code = data.get('code', '')
    problem_id = data.get('problem_id')
    
    # Find the problem
    problem = next((p for p in PROBLEMS if p['id'] == problem_id), None)
    if not problem:
        return jsonify({'success': False, 'message': 'Problem not found'})
    
    # Execute the code safely
    try:
        # Create a restricted namespace
        namespace = {'__builtins__': __builtins__}
        
        # Execute user's code
        exec(code, namespace)
        
        # Check if function exists
        if problem['function_name'] not in namespace:
            return jsonify({
                'success': False,
                'message': f'Function {problem["function_name"]} not found',
                'solution': problem['solution']
            })
        
        user_function = namespace[problem['function_name']]
        
        # Test all test cases
        all_passed = True
        failed_case = None
        
        for test_input, expected_output in problem['test_cases']:
            try:
                # Capture stdout and stderr
                f_out = io.StringIO()
                f_err = io.StringIO()
                
                with redirect_stdout(f_out), redirect_stderr(f_err):
                    result = user_function(*test_input)
                
                if result != expected_output:
                    all_passed = False
                    failed_case = {
                        'input': test_input,
                        'expected': expected_output,
                        'got': result
                    }
                    break
            except Exception as e:
                all_passed = False
                failed_case = {
                    'input': test_input,
                    'error': str(e)
                }
                break
        
        if all_passed:
            return jsonify({
                'success': True,
                'message': 'All test cases passed! 🎉',
                'solution': problem['solution']
            })
        else:
            return jsonify({
                'success': False,
                'message': f'Test case failed: {failed_case}',
                'solution': problem['solution']
            })
            
    except SyntaxError as e:
        return jsonify({
            'success': False,
            'message': f'Syntax Error: {str(e)}',
            'solution': problem['solution']
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Error: {str(e)}',
            'solution': problem['solution']
        })

@app.route('/submit_score', methods=['POST'])
def submit_score():
    """Submit score to leaderboard"""
    data = request.json
    name = data.get('name', 'Anonymous')
    score = data.get('score', 0)
    problems_solved = data.get('problems_solved', 0)
    
    # Load leaderboard
    leaderboard = load_leaderboard()
    
    # Add new entry
    entry = {
        'id': str(uuid.uuid4()),
        'name': name,
        'score': score,
        'problems_solved': problems_solved,
        'timestamp': datetime.now().isoformat()
    }
    
    leaderboard.append(entry)
    
    # Sort by score (descending)
    leaderboard.sort(key=lambda x: x['score'], reverse=True)
    
    # Keep top 10
    leaderboard = leaderboard[:10]
    
    # Save leaderboard
    save_leaderboard(leaderboard)
    
    return jsonify({'success': True, 'leaderboard': leaderboard})

@app.route('/get_leaderboard', methods=['GET'])
def get_leaderboard():
    """Get current leaderboard"""
    leaderboard = load_leaderboard()
    return jsonify({'leaderboard': leaderboard})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)