# 🎮 All Game By Night

**All Game By Night** is a collection of puzzle and strategy games developed as a personal project to practice **programming logic, algorithmic thinking, and problem-solving skills**.

The main goal of this project is to understand how each game works internally and translate its rules into code. The **core game logic, state management, move validation, and win/completion conditions were implemented from scratch** as part of the learning process.

---

## 🎯 Project Purpose

This project was created to improve my skills in:

* **Problem Solving**
* **Logical Thinking**
* **Algorithm Design**
* **Game Logic Implementation**
* **State Management**
* **Array & Matrix Manipulation**
* **Event Handling**
* **Debugging**

Rather than focusing only on the user interface, I focused on understanding each game's rules and designing the logic required to make the game work.

---

## 🕹️ Games

### ⭕ Tic-Tac-Toe

A classic two-player strategy game where players take turns placing their symbols on a 3×3 board.

**Core Logic**

* Player turn management
* Board state management
* Move validation
* Horizontal, vertical, and diagonal win detection
* Draw detection
* Game reset

---

### 🧩 Sliding Puzzle

A puzzle where players rearrange numbered tiles by moving them into an empty space until they reach the correct order.

**Core Logic**

* Tile position management
* Empty-space detection
* Movement validation
* Board state updates
* Puzzle shuffling
* Completion detection

---

### 🔴 Connect Four

A two-player strategy game where players drop pieces into columns and attempt to connect four pieces in a row.

**Core Logic**

* Player turn management
* Column-based piece placement
* Gravity-based positioning
* Horizontal win detection
* Vertical win detection
* Diagonal win detection
* Draw detection

---

### 🧱 Kanoodle

A puzzle game where different pieces must be placed into the board while following the shape and space constraints of the puzzle.

**Core Logic**

* Puzzle piece placement
* Position validation
* Board collision detection
* Piece rotation / positioning
* Board state management
* Puzzle completion detection

---

### 🧩 Nonogram

A logic puzzle where row and column clues are used to determine which cells in a grid should be filled.

**Core Logic**

* Grid state management
* Cell interaction
* Row clue processing
* Column clue processing
* Puzzle validation
* Completion detection

---

## 🧠 How I Approach Each Game

For each game, I first study the rules and break them down into smaller programming problems.

```text
Game Rules
    ↓
Define Game State
    ↓
Receive Player Input
    ↓
Validate Action
    ↓
Update Game State
    ↓
Check Win / Completion Condition
    ↓
Render Updated Game
```

Each game introduces a different logical challenge.

For example:

**Tic-Tac-Toe**
Requires checking multiple winning combinations across rows, columns, and diagonals.

**Sliding Puzzle**
Requires position calculation and validation to determine whether a tile can move into the empty space.

**Connect Four**
Requires searching a 2D board horizontally, vertically, and diagonally to detect four connected pieces.

**Kanoodle**
Requires validating puzzle-piece positions and preventing pieces from overlapping or being placed outside the board.

**Nonogram**
Requires working with grid-based puzzle constraints and validating the board against row and column clues.

---

## 💡 What Makes This Project Different?

The main focus of this project is **game logic rather than simply recreating game interfaces**.

I implemented the logic behind each game by analyzing its rules and translating them into algorithms and programming conditions.

This project helped me practice turning problems such as:

> "How do I know if a player has won?"

> "Which positions can this piece move to?"

> "How can I detect four connected pieces in every direction?"

> "How can I determine whether a puzzle has been completed correctly?"

into working code.

---

## 🛠️ Tech Stack

* **React**
* **JavaScript**
* **Vite**
* **HTML5**
* **CSS3**

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project

```bash
cd <project-folder>
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

---

## 📂 Available Games

| Game              | Route                  |
| ----------------- | ---------------------- |
| ⭕ Tic-Tac-Toe     | `/game-tictactoe`      |
| 🧩 Sliding Puzzle | `/game-sliding-puzzle` |
| 🔴 Connect Four   | `/game-connect-four`   |
| 🧱 Kanoodle       | `/game-kanoodle`       |
| 🧩 Nonogram       | `/gmae-nonogram`       |

---

## 📚 What I Learned

Building these games helped me improve my understanding of:

* Breaking complex problems into smaller steps
* Translating real-world rules into programming logic
* Designing algorithms for grid-based problems
* Working with 2D arrays and matrices
* Managing application and game states
* Validating user actions
* Detecting game-ending conditions
* Debugging complex logical problems
* Building interactive applications with React

---

## 🔮 Future Improvements

* Add more puzzle and strategy games
* Add AI opponents
* Add difficulty levels
* Improve animations and transitions
* Add game statistics
* Improve mobile responsiveness
* Add local high scores

---

## 👨‍💻 Developer

**Nonthee Panatuek (Night)**
Computer Science and Software Development Innovation
Sripatum University

GitHub: **GoodNightMare**

---

⭐ **This project represents my practice in programming logic, algorithmic thinking, and problem solving through building games from scratch.**
