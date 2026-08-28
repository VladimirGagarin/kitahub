export const shufflingAlgorithms = [
  {
    slug: "fisher-yates-shuffle",
    name: "Fisher-Yates Shuffle",
    category: "shuffling",
    source: "known",
    price: 12,
    description:
      "An algorithm for generating a random permutation of a finite sequence, producing an unbiased shuffle where every permutation is equally likely.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    difficulty: "easy",
    tags: ["randomized", "in-place", "permutation"],
    featured: true,
    code: {
      pseudocode: `PROCEDURE FisherYatesShuffle(A)
  n = LENGTH(A)
  FOR i = n - 1 DOWN TO 1 DO
    j = RANDOM(0, i)
    SWAP(A[i], A[j])
  END FOR
  RETURN A
END PROCEDURE`,
      javascript: `function fisherYatesShuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}`,
      python: `import random

def fisher_yates_shuffle(arr):
    n = len(arr)
    for i in range(n - 1, 0, -1):
        j = random.randint(0, i)
        arr[i], arr[j] = arr[j], arr[i]
    return arr`,
      cpp: `void fisherYatesShuffle(vector<int>& arr) {
    random_device rd;
    mt19937 gen(rd());
    for (int i = arr.size() - 1; i > 0; i--) {
        uniform_int_distribution<> dist(0, i);
        swap(arr[i], arr[dist(gen)]);
    }
}`,
      java: `public static void fisherYatesShuffle(int[] arr) {
    Random rand = new Random();
    for (int i = arr.length - 1; i > 0; i--) {
        int j = rand.nextInt(i + 1);
        int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
    }
}`,
    },
    steps: [
      { data: [1, 2, 3, 4, 5], highlighted: [4], description: "Swap index 4 with random" },
      { data: [1, 2, 3, 5, 4], highlighted: [3, 4], description: "Swap index 3 with random" },
      { data: [1, 5, 3, 2, 4], highlighted: [1, 3], description: "Swap index 2 with random" },
      { data: [1, 5, 3, 2, 4], sorted: [0, 1, 2, 3, 4], description: "Shuffled!" },
    ],
    content: {
      whatItSolves: "Fisher-Yates Shuffle generates an unbiased random permutation of a sequence — every possible arrangement is equally likely. Used in card shuffling, randomized algorithms, Monte Carlo simulations, and randomized testing.",
      inputOutput: [
        { input: "[1, 2, 3, 4, 5]", output: "[3, 1, 5, 2, 4] (random)" },
        { input: "[A, B, C]", output: "[C, A, B] (random)" },
      ],
      howItWorks: "Start from the last element. For each position i (going backwards from n-1 to 1), pick a random index j from 0 to i. Swap the elements at positions i and j. After processing all positions, the array is uniformly shuffled.",
      puzzles: [
        { category: "reality", scenario: "You are building a quiz app that randomly reorders answer choices for each student. You need every possible order to be equally likely. Which algorithm should you use?", options: [{ label: "A", text: "Bubble Sort with random comparisons" }, { label: "B", text: "Fisher-Yates Shuffle" }, { label: "C", text: "Quick Sort with random pivot" }, { label: "D", text: "Selection Sort with random picks" }], correctLabel: "B", explanation: "Fisher-Yates Shuffle produces every permutation with equal probability (1/n!). Other sorting-based approaches introduce bias toward certain orderings.", vizData: [1, 2, 3, 4], vizSteps: [{ data: [1, 2, 3, 4], highlighted: [3], description: "Pick random from [0..3]" }, { data: [1, 4, 3, 2], highlighted: [2, 3], description: "Pick random from [0..2]" }, { data: [1, 4, 2, 3], sorted: [0, 1, 2, 3], description: "Shuffled!" }] },
        { category: "math", scenario: "How many possible permutations exist for a deck of 52 cards?", options: [{ label: "A", text: "52 \u00D7 52 = 2,704" }, { label: "B", text: "52! \u2248 8.07 \u00D7 10^67" }, { label: "C", text: "2^52 \u2248 4.5 \u00D7 10^15" }, { label: "D", text: "52^2 = 2,704" }], correctLabel: "B", explanation: "52! (52 factorial) = 52 \u00D7 51 \u00D7 ... \u00D7 1 \u2248 8.07 \u00D7 10^67. This is an astronomically large number — more than the number of atoms on Earth.", vizData: [52, 67], vizSteps: [{ data: [52, 67], highlighted: [0], description: "52 cards" }, { data: [52, 67], sorted: [1], description: "52! \u2248 8\u00D710^67 permutations" }] },
        { category: "science", scenario: "Clinical trials randomly assign patients to treatment or control groups. The assignment must be truly random with no bias. Which method is appropriate?", options: [{ label: "A", text: "Sort patients by ID then alternate groups" }, { label: "B", text: "Use a pseudo-random generator with Fisher-Yates" }, { label: "C", text: "Assign based on arrival order" }, { label: "D", text: "Let patients choose their group" }], correctLabel: "B", explanation: "Fisher-Yates with a cryptographically secure PRNG ensures unbiased random assignment, which is critical for valid clinical trial results.", vizData: [1, 0, 1, 0, 1, 0], vizSteps: [{ data: [1, 0, 1, 0, 1, 0], highlighted: [0, 1], description: "Randomly assign first patient" }, { data: [1, 0, 1, 0, 1, 0], highlighted: [0, 1, 2, 3], description: "Continue for all patients" }, { data: [1, 0, 1, 0, 1, 0], sorted: [0, 1, 2, 3, 4, 5], description: "Unbiased assignment!" }] },
        { category: "logic", scenario: "A common mistake is shuffling by swapping each element with a random element from the ENTIRE array (not just the unshuffled portion). Why is this biased?", options: [{ label: "A", text: "It doesn't produce enough swaps" }, { label: "B", text: "Some permutations get more representation than others" }, { label: "C", text: "It only shuffles the first few elements" }, { label: "D", text: "It requires O(n\u00B2) time" }], correctLabel: "B", explanation: "Swapping with any index (not just 0..i) means some permutations can be reached in multiple ways, giving them higher probability. Fisher-Yates limits j to 0..i to ensure each permutation has exactly probability 1/n!.", vizData: [1, 2, 3, 4], vizSteps: [{ data: [1, 2, 3, 4], highlighted: [0, 3], description: "Biased: swap with any index" }, { data: [4, 2, 3, 1], highlighted: [0, 2], description: "Some outcomes more likely" }, { data: [4, 2, 1, 3], sorted: [0, 1, 2, 3], description: "Not truly random!" }] },
      ],
    },
  },
];
