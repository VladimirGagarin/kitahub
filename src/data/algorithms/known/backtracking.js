export const backtrackingAlgorithms = [
  {
    slug: "n-queens",
    name: "N-Queens",
    category: "backtracking",
    source: "known",
    price: 15,
    description:
      "A backtracking algorithm that places N chess queens on an N\u00D7N chessboard such that no two queens threaten each other — no two queens share the same row, column, or diagonal.",
    timeComplexity: "O(N!)",
    spaceComplexity: "O(N\u00B2)",
    difficulty: "hard",
    constraints: "2 \u2264 N \u2264 12",
    tags: ["backtracking", "constraint-satisfaction", "combinatorics"],
    featured: true,
    code: {
      pseudocode: `PROCEDURE SolveNQueens(N)
  board = N \u00D7 N grid initialized to 0
  solutions = EMPTY LIST
  CALL Backtrack(board, 0, N, solutions)
  RETURN solutions
END PROCEDURE

PROCEDURE Backtrack(board, row, N, solutions)
  IF row == N THEN
    APPEND copy of board to solutions
    RETURN
  END IF
  FOR col = 0 TO N - 1 DO
    IF IsSafe(board, row, col, N) THEN
      board[row][col] = 1
      CALL Backtrack(board, row + 1, N, solutions)
      board[row][col] = 0
    END IF
  END FOR
END PROCEDURE`,
      javascript: `function solveNQueens(n) {
  const solutions = [];
  const board = Array.from({ length: n }, () => Array(n).fill(0));

  function isSafe(row, col) {
    for (let i = 0; i < row; i++) {
      if (board[i][col]) return false;
      if (col - (row - i) >= 0 && board[i][col - (row - i)]) return false;
      if (col + (row - i) < n && board[i][col + (row - i)]) return false;
    }
    return true;
  }

  function backtrack(row) {
    if (row === n) {
      solutions.push(board.map(r => [...r]));
      return;
    }
    for (let col = 0; col < n; col++) {
      if (isSafe(row, col)) {
        board[row][col] = 1;
        backtrack(row + 1);
        board[row][col] = 0;
      }
    }
  }

  backtrack(0);
  return solutions;
}`,
      python: `def solve_n_queens(n):
    solutions = []
    board = [[0] * n for _ in range(n)]

    def is_safe(row, col):
        for i in range(row):
            if board[i][col]: return False
            if col - (row - i) >= 0 and board[i][col - (row - i)]: return False
            if col + (row - i) < n and board[i][col + (row - i)]: return False
        return True

    def backtrack(row):
        if row == n:
            solutions.append([r[:] for r in board])
            return
        for col in range(n):
            if is_safe(row, col):
                board[row][col] = 1
                backtrack(row + 1)
                board[row][col] = 0

    backtrack(0)
    return solutions`,
      cpp: `vector<vector<string>> solveNQueens(int n) {
    vector<vector<string>> solutions;
    vector<string> board(n, string(n, '.'));

    auto isSafe = [&](int row, int col) {
        for (int i = 0; i < row; i++) {
            if (board[i][col] == 'Q') return false;
            if (col-(row-i) >= 0 && board[i][col-(row-i)] == 'Q') return false;
            if (col+(row-i) < n && board[i][col+(row-i)] == 'Q') return false;
        }
        return true;
    };

    function<void(int)> backtrack = [&](int row) {
        if (row == n) { solutions.push_back(board); return; }
        for (int col = 0; col < n; col++) {
            if (isSafe(row, col)) {
                board[row][col] = 'Q';
                backtrack(row + 1);
                board[row][col] = '.';
            }
        }
    };
    backtrack(0);
    return solutions;
}`,
      java: `public static List<List<String>> solveNQueens(int n) {
    List<List<String>> solutions = new ArrayList<>();
    char[][] board = new char[n][n];
    for (char[] row : board) Arrays.fill(row, '.');
    backtrack(board, 0, n, solutions);
    return solutions;
}
private static void backtrack(char[][] board, int row, int n, List<List<String>> solutions) {
    if (row == n) {
        List<String> sol = new ArrayList<>();
        for (char[] r : board) sol.add(new String(r));
        solutions.add(sol);
        return;
    }
    for (int col = 0; col < n; col++) {
        if (isSafe(board, row, col, n)) {
            board[row][col] = 'Q';
            backtrack(board, row + 1, n, solutions);
            board[row][col] = '.';
        }
    }
}
private static boolean isSafe(char[][] board, int row, int col, int n) {
    for (int i = 0; i < row; i++) {
        if (board[i][col] == 'Q') return false;
        if (col-(row-i) >= 0 && board[i][col-(row-i)] == 'Q') return false;
        if (col+(row-i) < n && board[i][col+(row-i)] == 'Q') return false;
    }
    return true;
}`,
    },
    steps: [
      { data: [1, 0, 0, 0, 0, 0, 0, 0], highlighted: [0], description: "Place queen in row 0, col 0" },
      { data: [1, 0, 0, 0, 2, 0, 0, 0], highlighted: [0, 4], description: "Place queen in row 1, col 4" },
      { data: [1, 0, 0, 0, 2, 0, 3, 0], highlighted: [0, 4, 6], description: "Place queen in row 2, col 6" },
      { data: [1, 0, 0, 0, 2, 0, 3, 0, 4, 0, 0, 0, 5, 0, 0, 0], highlighted: [0, 4, 6, 12], description: "Place queen in row 3, col 5 (backtrack if stuck)" },
      { data: [1, 0, 0, 0, 2, 0, 3, 0, 4, 0, 0, 0, 5, 0, 0, 7, 6, 0, 0, 0, 0, 0, 7, 0], sorted: [0, 4, 6, 9, 11, 14, 15], description: "All 4 queens placed — solution found!" },
    ],
    content: {
      whatItSolves: "N-Queens solves the constraint satisfaction problem of placing N chess queens on an N\u00D7N board so no two queens threaten each other. It is a classic backtracking problem used to teach recursion, pruning, and constraint propagation. Applications include puzzle solving, circuit board routing, and parallel memory allocation.",
      inputOutput: [
        { input: "N = 4", output: "2 solutions: [[0,1,1,0],[1,0,0,1],[0,0,0,0],[0,0,0,0]]..." },
        { input: "N = 1", output: "1 solution: [[1]]" },
      ],
      howItWorks: "Place queens one row at a time. For each row, try placing a queen in each column. Check if the position is safe (no conflicts with previously placed queens in same column or diagonals). If safe, place the queen and recurse to the next row. If no valid position exists, backtrack and try the next column in the previous row.",
      puzzles: [
        {
          category: "reality",
          scenario: "You are designing a tournament schedule where 8 teams must each play every other team exactly once, and each round can have at most 4 games (one per team). This scheduling problem is similar to:",
          options: [
            { label: "A", text: "Binary Search" },
            { label: "B", text: "Merge Sort" },
            { label: "C", text: "N-Queens (constraint satisfaction)" },
            { label: "D", text: "Breadth-First Search" },
          ],
          correctLabel: "C",
          explanation: "Tournament scheduling is a constraint satisfaction problem — each team can play at most once per round, and pairings must satisfy certain constraints. This is analogous to N-Queens where each queen must not conflict with others.",
          vizData: [1, 0, 0, 0],
          vizSteps: [
            { data: [1, 0, 0, 0], highlighted: [0], description: "Team 1 plays round 1" },
            { data: [1, 0, 0, 0], highlighted: [0, 2], description: "Team 2 plays round 2" },
            { data: [1, 0, 1, 0], sorted: [0, 2], description: "Constraint: no conflicts" },
          ],
        },
        {
          category: "math",
          scenario: "How many solutions exist for the 8-Queens problem on a standard 8\u00D78 chessboard?",
          options: [
            { label: "A", text: "8" },
            { label: "B", text: "64" },
            { label: "C", text: "92" },
            { label: "D", text: "40,320" },
          ],
          correctLabel: "C",
          explanation: "There are 92 distinct solutions to the 8-Queens problem. If you exclude rotations and reflections, there are only 12 fundamental solutions. The total permutations of 8 queens is 8! = 40,320, but most violate the diagonal constraint.",
          vizData: [8, 92, 12],
          vizSteps: [
            { data: [8, 92, 12], highlighted: [0], description: "8 queens on 8\u00D78 board" },
            { data: [8, 92, 12], highlighted: [1], description: "92 total solutions" },
            { data: [8, 92, 12], sorted: [2], description: "12 fundamental solutions" },
          ],
        },
        {
          category: "science",
          scenario: "In VLSI chip design, components must be placed on a circuit board without signal interference. This is a real-world application of which algorithmic technique?",
          options: [
            { label: "A", text: "Divide and Conquer" },
            { label: "B", text: "Backtracking (like N-Queens)" },
            { label: "C", text: "Greedy Algorithm" },
            { label: "D", text: "Dynamic Programming" },
          ],
          correctLabel: "B",
          explanation: "Circuit board component placement is a constraint satisfaction problem — each component must be placed without interference with others. Backtracking (as used in N-Queens) systematically explores placements and backtracks when constraints are violated.",
          vizData: [1, 0, 1, 0],
          vizSteps: [
            { data: [1, 0, 1, 0], highlighted: [0, 2], description: "Place components" },
            { data: [1, 0, 1, 0], highlighted: [0, 2], description: "Check interference" },
            { data: [1, 0, 1, 0], sorted: [0, 2], description: "Valid placement!" },
          ],
        },
        {
          category: "logic",
          scenario: "In the N-Queens backtracking algorithm, when you place a queen and find no valid position in the next row, what do you do?",
          options: [
            { label: "A", text: "Restart from scratch" },
            { label: "B", text: "Skip that row entirely" },
            { label: "C", text: "Backtrack — remove the last queen and try the next column" },
            { label: "D", text: "Place two queens in the same row" },
          ],
          correctLabel: "C",
          explanation: "Backtracking means undoing the last choice and trying the next option. When stuck, you remove the queen from the current row's position and try the next column. If all columns fail, you backtrack further to the previous row.",
          vizData: [1, 0, 0, 0, 0, 0, 0, 0],
          vizSteps: [
            { data: [1, 0, 0, 0, 0, 0, 0, 0], highlighted: [0], description: "Queen at col 0 — stuck in row 2" },
            { data: [0, 1, 0, 0, 0, 0, 0, 0], highlighted: [1], description: "Backtrack: try col 1" },
            { data: [0, 1, 0, 0, 2, 0, 0, 0], highlighted: [1, 4], description: "New path works!" },
          ],
        },
      ],
    },
  },
];
