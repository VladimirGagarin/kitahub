export const dpAlgorithms = [
  {
    slug: "fibonacci",
    name: "Fibonacci Sequence",
    category: "dynamic-programming",
    source: "known",
    description:
      "A classic dynamic programming example that calculates Fibonacci numbers using memoization to avoid redundant calculations.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    difficulty: "easy",
    tags: ["memoization", "recursion", "optimization"],
    code: {
      pseudocode: `PROCEDURE Fibonacci(n, memo)
  IF memo IS UNDEFINED THEN
    memo = EMPTY MAP
  END IF

  IF n IN memo THEN
    RETURN memo[n]
  END IF

  IF n <= 1 THEN
    RETURN n
  END IF

  memo[n] = Fibonacci(n - 1, memo) + Fibonacci(n - 2, memo)
  RETURN memo[n]
END PROCEDURE`,
      javascript: `function fibonacci(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;

  memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
  return memo[n];
}`,
      python: `def fibonacci(n, memo=None):
    if memo is None:
        memo = {}

    if n in memo:
        return memo[n]
    if n <= 1:
        return n

    memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo)
    return memo[n]`,
      cpp: `int fibonacci(int n, unordered_map<int, int>& memo) {
    if (memo.count(n)) return memo[n];
    if (n <= 1) return n;

    memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
    return memo[n];
}

int fibonacci(int n) {
    unordered_map<int, int> memo;
    return fibonacci(n, memo);
}`,
      java: `public static int fibonacci(int n, Map<Integer, Integer> memo) {
    if (memo.containsKey(n)) return memo.get(n);
    if (n <= 1) return n;

    memo.put(n, fibonacci(n - 1, memo) + fibonacci(n - 2, memo));
    return memo.get(n);
}

public static int fibonacci(int n) {
    return fibonacci(n, new HashMap<>());
}`,
    },
    steps: [
      { data: [0, 1, 1, 2, 3, 5, 8], description: "Fibonacci sequence" },
      { data: [0, 1, 1, 2, 3, 5, 8], highlighted: [0, 1, 2], description: "Base cases: F(0)=0, F(1)=1" },
      { data: [0, 1, 1, 2, 3, 5, 8], highlighted: [2, 3, 4], description: "F(2)=F(1)+F(0)=1" },
    ],
  },
  {
    slug: "knapsack",
    name: "0/1 Knapsack Problem",
    category: "dynamic-programming",
    source: "known",
    description:
      "Given a set of items, each with a weight and a value, determine which items to include in a collection so that the total weight is less than or equal to a given limit and the total value is as large as possible.",
    timeComplexity: "O(nW)",
    spaceComplexity: "O(nW)",
    difficulty: "medium",
    tags: ["optimization", "subset-selection", "tabulation"],
    code: {
      pseudocode: `PROCEDURE Knapsack(weights, values, capacity)
  n = LENGTH(weights)
  CREATE dp TABLE of size (n+1) x (capacity+1), filled with 0

  FOR i = 1 TO n DO
    FOR w = 0 TO capacity DO
      IF weights[i-1] <= w THEN
        dp[i][w] = MAX(dp[i-1][w],
                       dp[i-1][w - weights[i-1]] + values[i-1])
      ELSE
        dp[i][w] = dp[i-1][w]
      END IF
    END FOR
  END FOR

  RETURN dp[n][capacity]
END PROCEDURE`,
      javascript: `function knapsack(weights, values, capacity) {
  const n = weights.length;
  const dp = Array(n + 1).fill(null)
    .map(() => Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      if (weights[i-1] <= w) {
        dp[i][w] = Math.max(
          dp[i-1][w],
          dp[i-1][w - weights[i-1]] + values[i-1]
        );
      } else {
        dp[i][w] = dp[i-1][w];
      }
    }
  }

  return dp[n][capacity];
}`,
      python: `def knapsack(weights, values, capacity):
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for w in range(capacity + 1):
            if weights[i - 1] <= w:
                dp[i][w] = max(
                    dp[i - 1][w],
                    dp[i - 1][w - weights[i - 1]] + values[i - 1]
                )
            else:
                dp[i][w] = dp[i - 1][w]

    return dp[n][capacity]`,
      cpp: `int knapsack(vector<int>& weights, vector<int>& values, int capacity) {
    int n = weights.size();
    vector<vector<int>> dp(n + 1, vector<int>(capacity + 1, 0));

    for (int i = 1; i <= n; i++) {
        for (int w = 0; w <= capacity; w++) {
            if (weights[i-1] <= w) {
                dp[i][w] = max(
                    dp[i-1][w],
                    dp[i-1][w - weights[i-1]] + values[i-1]
                );
            } else {
                dp[i][w] = dp[i-1][w];
            }
        }
    }

    return dp[n][capacity];
}`,
      java: `public static int knapsack(int[] weights, int[] values, int capacity) {
    int n = weights.length;
    int[][] dp = new int[n + 1][capacity + 1];

    for (int i = 1; i <= n; i++) {
        for (int w = 0; w <= capacity; w++) {
            if (weights[i - 1] <= w) {
                dp[i][w] = Math.max(
                    dp[i - 1][w],
                    dp[i - 1][w - weights[i - 1]] + values[i - 1]
                );
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }

    return dp[n][capacity];
}`,
    },
    steps: [
      { data: [2, 3, 4, 5], description: "Weights: [2, 3, 4, 5]" },
      { data: [3, 4, 5, 6], description: "Values: [3, 4, 5, 6]" },
      { data: [0, 0, 3, 4, 5, 7], description: "DP table built" },
    ],
  },
];
