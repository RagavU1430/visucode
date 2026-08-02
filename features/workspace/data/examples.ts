import type { ExampleProgram } from "../types/workspace";

export const EXAMPLE_PROGRAMS: ExampleProgram[] = [
  {
    id: "ex-variables",
    title: "Variables & Data Types",
    category: "Basics",
    description: "Learn how to store text, numbers, and booleans in Python variables.",
    difficulty: "Beginner",
    code: `# Variables & Data Types in Python
name = "Ada Lovelace"
age = 28
height_meters = 1.68
is_programmer = True

print(f"Name: {name}")
print(f"Age in 5 years: {age + 5}")
print(f"Height: {height_meters}m")
print(f"Is Programmer? {is_programmer}")
`,
  },
  {
    id: "ex-io",
    title: "Input & Output",
    category: "Basics",
    description: "Format string output and calculate values dynamically.",
    difficulty: "Beginner",
    code: `# Input & Output Formatting
user_name = "Learner"
score = 95
total_questions = 100

percentage = (score / total_questions) * 100

print("=" * 30)
print(f"Student Report: {user_name}")
print(f"Score: {score}/{total_questions}")
print(f"Percentage: {percentage:.1f}%")
print("=" * 30)
`,
  },
  {
    id: "ex-ifelse",
    title: "If - Else Conditionals",
    category: "Control Flow",
    description: "Branching logic with if, elif, and else statements.",
    difficulty: "Beginner",
    code: `# Temperature Advisory System
temperature = 22

print(f"Current Temperature: {temperature}°C")

if temperature > 30:
    print("It's hot outside! Stay hydrated.")
elif temperature >= 20:
    print("Weather is pleasant. Great for learning Python!")
elif temperature >= 10:
    print("It's a bit chilly. Wear a jacket.")
else:
    print("It's freezing outside!")
`,
  },
  {
    id: "ex-loops",
    title: "Loops & Iteration",
    category: "Control Flow",
    description: "Repeat execution with for loops and while loops.",
    difficulty: "Beginner",
    code: `# For Loops & While Loops
print("--- 1. Counting with for loop ---")
for i in range(1, 6):
    print(f"Step {i}: Square is {i ** 2}")

print("\n--- 2. Countdown with while loop ---")
countdown = 3
while countdown > 0:
    print(f"T-minus {countdown}...")
    countdown -= 1

print("🚀 Blast off!")
`,
  },
  {
    id: "ex-functions",
    title: "Functions & Parameters",
    category: "Functions",
    description: "Define reusable blocks of code with default parameters and return values.",
    difficulty: "Beginner",
    code: `# Defining and Invoking Functions
def greet_student(name, course="Python 101"):
    return f"Hello {name}, welcome to {course}!"

def calculate_area(length, width):
    return length * width

msg = greet_student("Alex")
print(msg)

rect_area = calculate_area(8.5, 4.0)
print(f"Rectangle Area: {rect_area} sq units")
`,
  },
  {
    id: "ex-lists",
    title: "Lists & Operations",
    category: "Data Structures",
    description: "Ordered, mutable collections of items.",
    difficulty: "Beginner",
    code: `# Python Lists
languages = ["Python", "JavaScript", "C++", "Rust"]

print(f"Original list: {languages}")
print(f"First language: {languages[0]}")

# Append new item
languages.append("Go")
print(f"After append: {languages}")

# Sort list
languages.sort()
print(f"Sorted alphabetically: {languages}")
`,
  },
  {
    id: "ex-tuples",
    title: "Tuples (Immutable)",
    category: "Data Structures",
    description: "Fixed, immutable sequences of values.",
    difficulty: "Beginner",
    code: `# Python Tuples
screen_resolution = (1920, 1080)
red_color = (255, 0, 0)

width, height = screen_resolution

print(f"Resolution Tuple: {screen_resolution}")
print(f"Width: {width}px, Height: {height}px")
print(f"RGB Red: {red_color}")
`,
  },
  {
    id: "ex-dictionary",
    title: "Dictionaries (Key-Value)",
    category: "Data Structures",
    description: "Fast key-value lookup structures.",
    difficulty: "Intermediate",
    code: `# Python Dictionaries
student = {
    "name": "Sarah Chen",
    "course": "Computer Science",
    "completed_lessons": 14,
    "gpa": 3.9
}

print(f"Student: {student['name']}")
print(f"GPA: {student['gpa']}")

# Update dictionary
student["completed_lessons"] += 1
print(f"Updated Lessons Completed: {student['completed_lessons']}")

# Iterate keys and values
print("\nStudent Profile Details:")
for key, val in student.items():
    print(f"  {key.capitalize()}: {val}")
`,
  },
  {
    id: "ex-recursion",
    title: "Recursion (Factorial)",
    category: "Algorithms",
    description: "Functions calling themselves to solve sub-problems.",
    difficulty: "Intermediate",
    code: `# Recursive Factorial Calculation
def factorial(n):
    # Base case
    if n <= 1:
        return 1
    # Recursive case
    return n * factorial(n - 1)

number = 6
result = factorial(number)

print(f"Computing {number}!")
print(f"Result: {number}! = {result}")
`,
  },
  {
    id: "ex-binary-search",
    title: "Binary Search",
    category: "Algorithms",
    description: "Efficient O(log n) search on sorted lists.",
    difficulty: "Intermediate",
    code: `# Binary Search Algorithm
def binary_search(arr, target):
    low = 0
    high = len(arr) - 1

    while low <= high:
        mid = (low + high) // 2
        guess = arr[mid]
        
        print(f"Checking middle index {mid} (value: {guess})")
        
        if guess == target:
            return mid
        if guess > target:
            high = mid - 1
        else:
            low = mid + 1
            
    return -1

numbers = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
target_val = 23

print(f"Sorted array: {numbers}")
print(f"Searching for target: {target_val}\n")

index = binary_search(numbers, target_val)
if index != -1:
    print(f"\n✅ Found {target_val} at index {index}!")
else:
    print(f"\n❌ {target_val} not found in array.")
`,
  },
  {
    id: "ex-bubble-sort",
    title: "Bubble Sort Algorithm",
    category: "Algorithms",
    description: "Step-by-step sorting of array elements.",
    difficulty: "Intermediate",
    code: `# Bubble Sort Algorithm
def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        swapped = False
        print(f"Pass {i + 1}: {arr}")
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                # Swap elements
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr

unsorted_list = [64, 34, 25, 12, 22, 11, 90]
print(f"Unsorted List: {unsorted_list}\n")

sorted_list = bubble_sort(unsorted_list.copy())
print(f"\n✅ Final Sorted List: {sorted_list}")
`,
  },
];
