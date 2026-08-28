export const dpAlgorithms = [
  {
    slug: "fibonacci",
    name: "Fibonacci Sequence",
    category: "dynamic-programming",
    source: "known",
    price: 10,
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
    content: {
      whatItSolves:
        "The Fibonacci sequence appears throughout nature and mathematics, but naive recursive calculation is catastrophically slow — it recomputes the same subproblems exponentially many times. Dynamic programming with memoization stores previously computed results, reducing the time complexity from O(2ⁿ) to O(n) and making the algorithm practical for large inputs.",
      inputOutput: [
        { input: "fibonacci(0)", output: "0" },
        { input: "fibonacci(1)", output: "1" },
        { input: "fibonacci(10)", output: "55" },
        { input: "fibonacci(50)", output: "12586269025" },
      ],
      howItWorks:
        "Define base cases: F(0) = 0 and F(1) = 1. For any n > 1, the value is F(n-1) + F(n-2). Before computing F(n), check if it has already been stored in the memo table. If yes, return the cached value. Otherwise, compute it recursively, store the result in the memo table, and return it. This ensures each value F(k) is computed exactly once.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "A breeder starts with 1 pair of rabbits. Each month, every mature pair produces one new pair, and new pairs mature after one month. How many pairs are there after 7 months?",
          options: [
            { label: "A", text: "7 pairs" },
            { label: "B", text: "12 pairs" },
            { label: "C", text: "13 pairs" },
            { label: "D", text: "21 pairs" },
          ],
          correctLabel: "C",
          explanation:
            "This is the classic Fibonacci rabbit problem posed by Leonardo of Pisa. The sequence is 1, 1, 2, 3, 5, 8, 13 — each month's count equals the sum of the previous two months, because only pairs that existed two months ago are mature enough to reproduce.",
          vizData: [1, 1, 2, 3, 5, 8, 13],
          vizSteps: [
            { data: [1, 1, 2, 3, 5, 8, 13], highlighted: [0, 1], description: "Months 0-1: 1 pair, immature" },
            { data: [1, 1, 2, 3, 5, 8, 13], highlighted: [0, 1, 2], description: "Month 2: original pair matures → 2 pairs" },
            { data: [1, 1, 2, 3, 5, 8, 13], highlighted: [2, 3, 4], description: "Months 3-4: each month = sum of previous two" },
          ],
        },
        {
          category: "math",
          scenario:
            "Many flowers have petal counts that follow a Fibonacci number: lilies have 3, buttercups have 5, chicories have 21. If a flower has 89 petals, what is the next Fibonacci number that could appear as a petal count?",
          options: [
            { label: "A", text: "110" },
            { label: "B", text: "123" },
            { label: "C", text: "144" },
            { label: "D", text: "169" },
          ],
          correctLabel: "C",
          explanation:
            "The Fibonacci sequence is 55, 89, 144, 233... Each number is the sum of the two preceding ones. 89 + 55 = 144. The prevalence of Fibonacci numbers in botany is linked to the golden ratio and optimal packing of seeds and petals.",
          vizData: [34, 55, 89, 144, 233],
          vizSteps: [
            { data: [34, 55, 89, 144, 233], highlighted: [2], description: "Current petal count: 89" },
            { data: [34, 55, 89, 144, 233], highlighted: [1, 2], description: "Look at previous two: 55 + 89" },
            { data: [34, 55, 89, 144, 233], highlighted: [1, 2, 3], description: "Next Fibonacci number: 144" },
          ],
        },
        {
          category: "science",
          scenario:
            "A scientist models the population growth of honeybees in a hive. The number of workers added each generation follows a Fibonacci-like pattern because new workers come from two prior generations. If the sequence is 1, 1, 2, 3, 5, 8, what is the total population after 7 generations?",
          options: [
            { label: "A", text: "8" },
            { label: "B", text: "13" },
            { label: "C", text: "20" },
            { label: "D", text: "34" },
          ],
          correctLabel: "C",
          explanation:
            "The 7th Fibonacci number is 13 (the new generation), but the total population is the cumulative sum: 1+1+2+3+5+8+13 = 33, or approximately 34 including the queen. In hive dynamics, each generation's workers build on the workforce of the two preceding generations.",
          vizData: [1, 1, 2, 3, 5, 8, 13],
          vizSteps: [
            { data: [1, 1, 2, 3, 5, 8, 13], highlighted: [0, 1, 2], description: "Generations 0-2: 1+1+2 = 4 workers" },
            { data: [1, 1, 2, 3, 5, 8, 13], highlighted: [2, 3, 4], description: "Generations 3-4: adding 3+5 = 8 more" },
            { data: [1, 1, 2, 3, 5, 8, 13], highlighted: [4, 5, 6], description: "Generations 5-6: adding 8+13 = 21 more" },
          ],
        },
        {
          category: "logic",
          scenario:
            "A naive recursive Fibonacci function recomputes F(n-2) in both the F(n-1) and F(n) calls. For F(6), how many total function calls does the naive version make versus the memoized version?",
          options: [
            { label: "A", text: "Naive: 25 calls, Memoized: 7 calls" },
            { label: "B", text: "Naive: 6 calls, Memoized: 6 calls" },
            { label: "C", text: "Naive: 13 calls, Memoized: 13 calls" },
            { label: "D", text: "Naive: 25 calls, Memoized: 1 call" },
          ],
          correctLabel: "A",
          explanation:
            "The naive recursive Fibonacci makes 25 calls for F(6) due to exponential recomputation of the same subproblems. With memoization, each F(k) is computed exactly once, requiring only 7 calls (F(0) through F(6)). This demonstrates the power of DP: trading O(n) space for avoiding O(2ⁿ) redundant work.",
          vizData: [0, 1, 1, 2, 3, 5, 8],
          vizSteps: [
            { data: [0, 1, 1, 2, 3, 5, 8], highlighted: [0, 1], description: "F(0)=0, F(1)=1: base cases, 2 calls" },
            { data: [0, 1, 1, 2, 3, 5, 8], highlighted: [0, 1, 2, 3], description: "F(2)=1, F(3)=2: each computed once via memo" },
            { data: [0, 1, 1, 2, 3, 5, 8], highlighted: [0, 1, 2, 3, 4, 5, 6], description: "F(6)=8: 7 total calls with memoization" },
          ],
        },
      ],
    },
  },
  {
    slug: "knapsack",
    name: "0/1 Knapsack Problem",
    category: "dynamic-programming",
    source: "known",
    price: 24,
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
    content: {
      whatItSolves:
        "The 0/1 Knapsack Problem solves resource allocation under a capacity constraint. Given items with weights and values, choose a subset that maximizes total value without exceeding the weight limit. This models real decisions like packing luggage, choosing investments, or allocating limited resources across competing needs.",
      inputOutput: [
        { input: "weights=[1,2,3], values=[6,10,12], capacity=5", output: "22 (items with weights 2 and 3)" },
        { input: "weights=[2,3,4,5], values=[3,4,5,6], capacity=5", output: "7 (items with weights 2 and 3)" },
        { input: "weights=[10], values=[100], capacity=5", output: "0 (item too heavy to include)" },
      ],
      howItWorks:
        "Build a 2D table dp[i][w] where each cell represents the maximum value achievable using the first i items with capacity w. For each item, decide whether to include it: if the item's weight fits (weights[i-1] <= w), compare the value of including it (dp[i-1][w-weights[i-1]] + values[i-1]) versus skipping it (dp[i-1][w]). Take the maximum. The answer is in dp[n][capacity].",
      puzzles: [
        {
          category: "reality",
          scenario:
            "You have a suitcase with a 15 kg weight limit. You need to pack: a laptop (3kg, value 8), books (5kg, value 6), camera (4kg, value 5), jacket (2kg, value 4), and shoes (6kg, value 7). Which combination maximizes the value you can bring?",
          options: [
            { label: "A", text: "Laptop + camera + jacket = 17 value, 9 kg" },
            { label: "B", text: "Books + shoes + jacket = 17 value, 13 kg" },
            { label: "C", text: "Laptop + books + shoes = 21 value, 14 kg" },
            { label: "D", text: "Camera + shoes + jacket = 16 value, 12 kg" },
          ],
          correctLabel: "C",
          explanation:
            "Laptop (3kg, 8) + Books (5kg, 6) + Shoes (6kg, 7) = 14 kg, 21 value. This is the optimal combination under the 15 kg limit. The knapsack algorithm would evaluate all subsets and find this maximum.",
          vizData: [3, 5, 4, 2, 6],
          vizSteps: [
            { data: [3, 5, 4, 2, 6], highlighted: [0], description: "Consider laptop: 3kg, value 8" },
            { data: [3, 5, 4, 2, 6], highlighted: [0, 1], description: "Add books: 8kg total, value 14" },
            { data: [3, 5, 4, 2, 6], highlighted: [0, 1, 4], description: "Add shoes: 14kg total, value 21 ✓" },
          ],
        },
        {
          category: "math",
          scenario:
            "A factory has 10 hours of machine time. Project A takes 3 hours and earns $5K, Project B takes 5 hours and earns $9K, Project C takes 4 hours and earns $6K. Which projects maximize revenue?",
          options: [
            { label: "A", text: "A + B = $14K in 8 hours" },
            { label: "B", text: "A + C = $11K in 7 hours" },
            { label: "C", text: "B + C = $15K in 9 hours" },
            { label: "D", text: "A + B + C = $20K in 12 hours (exceeds limit)" },
          ],
          correctLabel: "C",
          explanation:
            "B + C uses 9 of 10 available hours for $15K, which is the maximum achievable. Project A + B ($14K) leaves 2 hours unused. All three together exceed the time limit. The knapsack DP table would show dp[3][10] = 15.",
          vizData: [3, 5, 4],
          vizSteps: [
            { data: [3, 5, 4], highlighted: [1], description: "Select B: 5 hours, $9K" },
            { data: [3, 5, 4], highlighted: [1, 2], description: "Add C: 9 hours, $15K" },
            { data: [3, 5, 4], highlighted: [1, 2], description: "9 ≤ 10 — fits! Max revenue = $15K" },
          ],
        },
        {
          category: "science",
          scenario:
            "A nutritionist must choose foods for a meal with a 600 calorie budget. Food A: 200 cal, 15g protein. Food B: 150 cal, 12g protein. Food C: 300 cal, 20g protein. Food D: 100 cal, 8g protein. Which combination maximizes protein?",
          options: [
            { label: "A", text: "A + B + D = 35g protein, 450 cal" },
            { label: "B", text: "A + C = 35g protein, 500 cal" },
            { label: "C", text: "B + C + D = 40g protein, 550 cal" },
            { label: "D", text: "A + B + C = 47g protein, 650 cal (exceeds budget)" },
          ],
          correctLabel: "C",
          explanation:
            "B + C + D = 12 + 20 + 8 = 40g protein in 550 calories, within the 600 cal budget. Option D would give 47g but exceeds 600 cal. The knapsack algorithm finds the protein-maximizing subset that respects the calorie constraint.",
          vizData: [200, 150, 300, 100],
          vizSteps: [
            { data: [200, 150, 300, 100], highlighted: [1], description: "Select B: 150 cal, 12g protein" },
            { data: [200, 150, 300, 100], highlighted: [1, 2], description: "Add C: 450 cal, 32g protein" },
            { data: [200, 150, 300, 100], highlighted: [1, 2, 3], description: "Add D: 550 cal, 40g protein ✓" },
          ],
        },
        {
          category: "logic",
          scenario:
            "A greedy algorithm always picks the item with the highest value-to-weight ratio first. For items with weights [2, 3, 4] and values [10, 12, 12], capacity = 5, does the greedy approach yield the optimal solution?",
          options: [
            { label: "A", text: "Yes — greedy picks item 1 (ratio 5) then item 3 (ratio 3), total 22" },
            { label: "B", text: "No — greedy picks item 1 then can only fit item 2, total 22, but items 2+3 = 24 is better" },
            { label: "C", text: "No — greedy picks item 1 (weight 2, value 10) then item 2 (weight 3, value 12) = 22, but items 2+3 don't fit" },
            { label: "D", text: "No — greedy picks item 3 then item 1, but optimal is items 1+2 = 22" },
          ],
          correctLabel: "C",
          explanation:
            "Greedy picks item 1 (ratio 5, weight 2, value 10) first, then the best remaining that fits is item 2 (ratio 4, weight 3, value 12) = 22 total. Items 2+3 (weight 7) exceed capacity 5. The DP approach confirms 22 is optimal here, but in other cases greedy can fail — which is why DP is needed for guaranteed optimality in 0/1 knapsack.",
          vizData: [2, 3, 4],
          vizSteps: [
            { data: [2, 3, 4], highlighted: [0], description: "Greedy: pick item 1 (ratio 5/1, weight 2)" },
            { data: [2, 3, 4], highlighted: [0, 1], description: "Add item 2 (ratio 4, weight 3) — total 5/5" },
            { data: [2, 3, 4], highlighted: [0, 1], description: "Capacity full: 10+12=22, same as DP optimal" },
          ],
        },
      ],
    },
  },
  {
    slug: "longest-common-subsequence",
    name: "Longest Common Subsequence",
    category: "dynamic-programming",
    source: "known",
    price: 20,
    description:
      "A dynamic programming algorithm that finds the longest subsequence present in both sequences in the same relative order, but not necessarily contiguous.",
    timeComplexity: "O(m \u00D7 n)",
    spaceComplexity: "O(m \u00D7 n)",
    difficulty: "medium",
    tags: ["dynamic-programming", "sequence-alignment", "string-matching"],
    featured: true,
    code: {
      pseudocode: `PROCEDURE LCS(X, Y)
  m = LENGTH(X), n = LENGTH(Y)
  CREATE table L[0..m][0..n]
  FOR i = 0 TO m DO L[i][0] = 0
  FOR j = 0 TO n DO L[0][j] = 0
  FOR i = 1 TO m DO
    FOR j = 1 TO n DO
      IF X[i] == Y[j] THEN
        L[i][j] = L[i-1][j-1] + 1
      ELSE
        L[i][j] = MAX(L[i-1][j], L[i][j-1])
      END IF
    END FOR
  END FOR
  RETURN L[m][n]
END PROCEDURE`,
      javascript: `function lcs(X, Y) {
  const m = X.length, n = Y.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (X[i - 1] === Y[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  return dp[m][n];
}`,
      python: `def lcs(X, Y):
    m, n = len(X), len(Y)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if X[i - 1] == Y[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
      cpp: `int lcs(string X, string Y) {
    int m = X.size(), n = Y.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (X[i-1] == Y[j-1])
                dp[i][j] = dp[i-1][j-1] + 1;
            else
                dp[i][j] = max(dp[i-1][j], dp[i][j-1]);
        }
    }
    return dp[m][n];
}`,
      java: `public static int lcs(String X, String Y) {
    int m = X.length(), n = Y.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (X.charAt(i-1) == Y.charAt(j-1))
                dp[i][j] = dp[i-1][j-1] + 1;
            else
                dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
        }
    }
    return dp[m][n];
}`,
    },
    steps: [
      { data: [3, 0, 0, 0, 0], description: "Build DP table row by row" },
      { data: [3, 1, 0, 0, 0], highlighted: [1], description: "Match found: X[0]=Y[0]" },
      { data: [3, 1, 1, 0, 0], highlighted: [1, 2], description: "Match found: X[2]=Y[1]" },
      { data: [3, 1, 1, 2, 0], highlighted: [1, 2, 3], description: "Match found: X[3]=Y[3]" },
      { data: [3, 1, 1, 2, 3], sorted: [1, 2, 3, 4], description: "LCS length = 3" },
    ],
    content: {
      whatItSolves: "LCS finds the longest subsequence common to two sequences. It is used in diff tools (comparing files), bioinformatics (DNA sequence alignment), version control systems (git diff), and spell checkers.",
      inputOutput: [
        { input: "X = 'ABCBDAB', Y = 'BDCAB'", output: "LCS length = 4 (BCAB)" },
        { input: "X = 'AGGTAB', Y = 'GXTXAYB'", output: "LCS length = 4 (GTAB)" },
      ],
      howItWorks: "Build a 2D table where dp[i][j] represents the LCS length of X[0..i-1] and Y[0..j-1]. If characters match, take diagonal + 1. Otherwise, take the maximum of the cell above or to the left. The bottom-right cell contains the final LCS length.",
      puzzles: [
        {
          category: "reality",
          scenario: "Git compares two versions of a file and shows which lines were added, removed, or changed. What algorithm does it fundamentally use?",
          options: [
            { label: "A", text: "Bubble Sort" },
            { label: "B", text: "Longest Common Subsequence" },
            { label: "C", text: "Dijkstra's Algorithm" },
            { label: "D", text: "Binary Search" },
          ],
          correctLabel: "B",
          explanation: "Git uses LCS (via the diff algorithm) to find the longest common subsequence between two file versions, then identifies the differences as additions and deletions.",
          vizData: [1, 0, 1, 1, 0],
          vizSteps: [
            { data: [1, 0, 1, 1, 0], highlighted: [0, 2, 3], description: "Common lines preserved" },
            { data: [1, 0, 1, 1, 0], highlighted: [1, 4], description: "Different lines flagged" },
            { data: [1, 0, 1, 1, 0], sorted: [0, 1, 2, 3, 4], description: "Diff complete" },
          ],
        },
        {
          category: "math",
          scenario: "Given strings X = 'ABCD' and Y = 'ACD', what is the length of their Longest Common Subsequence?",
          options: [
            { label: "A", text: "2" },
            { label: "B", text: "3" },
            { label: "C", text: "4" },
            { label: "D", text: "1" },
          ],
          correctLabel: "B",
          explanation: "The LCS is 'ACD' with length 3. A, C, and D all appear in both strings in the same relative order.",
          vizData: [1, 1, 0, 1],
          vizSteps: [
            { data: [1, 1, 0, 1], highlighted: [0], description: "A matches" },
            { data: [1, 1, 0, 1], highlighted: [0, 1], description: "C matches" },
            { data: [1, 1, 0, 1], sorted: [0, 1, 3], description: "D matches — LCS=3" },
          ],
        },
        {
          category: "science",
          scenario: "Bioinformatics researchers compare two DNA strands 'ATCGTAC' and 'TACGTA' to find conserved regions. This sequence alignment task uses which algorithm?",
          options: [
            { label: "A", text: "Quick Sort" },
            { label: "B", text: "Breadth-First Search" },
            { label: "C", text: "Longest Common Subsequence" },
            { label: "D", text: "N-Queens" },
          ],
          correctLabel: "C",
          explanation: "DNA sequence alignment uses LCS (and its variants like Smith-Waterman) to find conserved regions between two biological sequences, identifying evolutionary relationships.",
          vizData: [1, 0, 1, 1, 1],
          vizSteps: [
            { data: [1, 0, 1, 1, 1], highlighted: [0, 2, 3, 4], description: "Conserved bases: A,C,G,T" },
            { data: [1, 0, 1, 1, 1], highlighted: [1], description: "Variable region at position 1" },
            { data: [1, 0, 1, 1, 1], sorted: [0, 2, 3, 4], description: "LCS = 4 conserved bases" },
          ],
        },
        {
          category: "logic",
          scenario: "The LCS dynamic programming table for X='ACE' and Y='ABCDE' has dp[3][5] = 3. What does this value represent?",
          options: [
            { label: "A", text: "The number of matching characters at position (3,5)" },
            { label: "B", text: "The LCS length of X[0..2] and Y[0..4], which is 'ACE'" },
            { label: "C", text: "The total number of different characters" },
            { label: "D", text: "The index where the LCS ends" },
          ],
          correctLabel: "B",
          explanation: "dp[i][j] stores the LCS length of X[0..i-1] and Y[0..j-1]. So dp[3][5] = LCS('ACE', 'ABCDE') = 3, which is the subsequence 'ACE'.",
          vizData: [3, 5, 3],
          vizSteps: [
            { data: [3, 5, 3], highlighted: [0], description: "X length = 3" },
            { data: [3, 5, 3], highlighted: [1], description: "Y length = 5" },
            { data: [3, 5, 3], sorted: [2], description: "LCS = 3 ('ACE')" },
          ],
        },
      ],
    },
  },
];
