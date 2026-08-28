export const treeAlgorithms = [
  {
    slug: "binary-search-tree",
    name: "Binary Search Tree",
    category: "tree",
    source: "known",
    price: 18,
    description:
      "A binary tree data structure where each node has at most two children, with the left child containing values less than the parent and the right child containing values greater.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(n)",
    difficulty: "medium",
    tags: ["binary-tree", "sorted", "dynamic"],
    code: {
      pseudocode: `CLASS TreeNode
  value
  left = NULL
  right = NULL

  CONSTRUCTOR(value)
    this.value = value
  END CONSTRUCTOR
END CLASS

PROCEDURE Insert(root, value)
  IF root = NULL THEN
    RETURN new TreeNode(value)
  END IF

  IF value < root.value THEN
    root.left = Insert(root.left, value)
  ELSE IF value > root.value THEN
    root.right = Insert(root.right, value)
  END IF

  RETURN root
END PROCEDURE`,
      javascript: `class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

function insert(root, value) {
  if (!root) return new TreeNode(value);

  if (value < root.value) {
    root.left = insert(root.left, value);
  } else if (value > root.value) {
    root.right = insert(root.right, value);
  }

  return root;
}`,
      python: `class TreeNode:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(root, value):
    if root is None:
        return TreeNode(value)

    if value < root.value:
        root.left = insert(root.left, value)
    elif value > root.value:
        root.right = insert(root.right, value)

    return root`,
      cpp: `struct TreeNode {
    int value;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int val) : value(val), left(nullptr), right(nullptr) {}
};

TreeNode* insert(TreeNode* root, int value) {
    if (!root) return new TreeNode(value);

    if (value < root->value) {
        root->left = insert(root->left, value);
    } else if (value > root->value) {
        root->right = insert(root->right, value);
    }

    return root;
}`,
      java: `class TreeNode {
    int value;
    TreeNode left, right;
    TreeNode(int value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

public static TreeNode insert(TreeNode root, int value) {
    if (root == null) return new TreeNode(value);

    if (value < root.value) {
        root.left = insert(root.left, value);
    } else if (value > root.value) {
        root.right = insert(root.right, value);
    }

    return root;
}`,
    },
    steps: [
      { data: [50], description: "Insert 50 (root)" },
      { data: [50, 30], highlighted: [1], description: "Insert 30 (left)" },
      { data: [50, 30, 70], highlighted: [2], description: "Insert 70 (right)" },
    ],
    content: {
      whatItSolves:
        "A binary search tree solves the problem of maintaining a sorted collection of data that supports fast insertion, deletion, and lookup. Unlike arrays which require O(n) for search, a balanced BST provides O(log n) operations by exploiting the ordering invariant: left children are smaller, right children are larger.",
      inputOutput: [
        { input: "Insert [5, 3, 7, 1, 4] into an empty BST", output: "A tree with 5 at root, 3 and 7 as children, 1 and 4 as grandchildren" },
        { input: "Search for 4 in the BST", output: "Found: go right from 5, left from 3, right from 3's left — depth 3" },
        { input: "Insert 6 into the tree", output: "6 placed as left child of 7" },
      ],
      howItWorks:
        "Start at the root node. Compare the value to insert with the current node's value. If the new value is less than the current node, move to the left child; if greater, move to the right child. If the target position is empty (null), insert the new node there. This process repeats recursively until a suitable empty slot is found, maintaining the BST property at every level.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "You are searching for a contact in a phone book with 10,000 entries. Using a BST, how many comparisons do you need at most to find any name?",
          options: [
            { label: "A", text: "10,000 comparisons (check every entry)" },
            { label: "B", text: "5,000 comparisons (half the entries)" },
            { label: "C", text: "About 14 comparisons (log₂ of 10,000)" },
            { label: "D", text: "1 comparison (direct access)" },
          ],
          correctLabel: "C",
          explanation:
            "A balanced BST halves the search space at each step. log₂(10,000) ≈ 13.3, so you need at most 14 comparisons. This is why phone directories and database indexes use tree structures.",
          vizData: [50, 30, 70, 10, 40, 60, 80],
          vizSteps: [
            { data: [50, 30, 70, 10, 40, 60, 80], highlighted: [0], description: "Start at root 50" },
            { data: [50, 30, 70, 10, 40, 60, 80], highlighted: [0, 1], description: "40 < 50, go left to 30" },
            { data: [50, 30, 70, 10, 40, 60, 80], highlighted: [0, 1, 3], description: "40 > 30, go right to 40 — found!" },
          ],
        },
        {
          category: "math",
          scenario:
            "A library catalog stores 500,000 books in a BST sorted by ISBN. What is the maximum number of nodes visited when searching for a specific ISBN?",
          options: [
            { label: "A", text: "500,000" },
            { label: "B", text: "250,000" },
            { label: "C", text: "About 19" },
            { label: "D", text: "500" },
          ],
          correctLabel: "C",
          explanation:
            "log₂(500,000) ≈ 18.9, so a balanced BST needs at most 19 comparisons. Each comparison eliminates roughly half the remaining candidates, making tree-based lookups extraordinarily efficient at scale.",
          vizData: [100, 50, 150, 25, 75, 125, 175],
          vizSteps: [
            { data: [100, 50, 150, 25, 75, 125, 175], highlighted: [0], description: "Start at root 100" },
            { data: [100, 50, 150, 25, 75, 125, 175], highlighted: [0, 2], description: "125 > 100, go right to 150" },
            { data: [100, 50, 150, 25, 75, 125, 175], highlighted: [0, 2, 5], description: "125 < 150, go left to 125 — found!" },
          ],
        },
        {
          category: "science",
          scenario:
            "A file system organizes directories in a tree. When your operating system searches for a file by path, which traversal pattern does it follow?",
          options: [
            { label: "A", text: "Breadth-first — check all sibling directories first" },
            { label: "B", text: "Depth-first — follow each branch fully before backtracking" },
            { label: "C", text: "Random — check directories in arbitrary order" },
            { label: "D", text: "Reverse — start from the deepest directories" },
          ],
          correctLabel: "B",
          explanation:
            "File systems use depth-first traversal to follow a path like /home/docs/file.txt. At each directory level, it descends into the matching child directory until it reaches the target file, mirroring the BST search pattern of going left or right at each node.",
          vizData: [5, 3, 7, 2, 4, 6, 8],
          vizSteps: [
            { data: [5, 3, 7, 2, 4, 6, 8], highlighted: [0], description: "Start at / (root 5)" },
            { data: [5, 3, 7, 2, 4, 6, 8], highlighted: [0, 2], description: "Navigate right to /docs (7)" },
            { data: [5, 3, 7, 2, 4, 6, 8], highlighted: [0, 2, 4], description: "Navigate left to /docs/summary (4)" },
          ],
        },
        {
          category: "logic",
          scenario:
            "You insert elements into a BST in the order 5, 3, 7, 1, 4. If the tree becomes completely unbalanced (a degenerate linked list), what is the worst-case search time compared to a balanced tree?",
          options: [
            { label: "A", text: "Both are O(log n) because the BST property guarantees balance" },
            { label: "B", text: "Unbalanced is O(n) while balanced is O(log n)" },
            { label: "C", text: "Both are O(n) because every node must be checked" },
            { label: "D", text: "Unbalanced is O(n²) while balanced is O(n)" },
          ],
          correctLabel: "B",
          explanation:
            "A balanced BST halves the search space at each level, giving O(log n). A degenerate tree (essentially a linked list) requires visiting every node in the worst case, giving O(n). This is why self-balancing trees like AVL and Red-Black trees exist — they maintain balance to preserve O(log n) guarantees.",
          vizData: [5, 3, 7, 1, 4],
          vizSteps: [
            { data: [5, 3, 7, 1, 4], highlighted: [0], description: "Balanced: search 4 starts at root 5" },
            { data: [5, 3, 7, 1, 4], highlighted: [0, 1], description: "Go left to 3, then right to 4 — depth 2" },
            { data: [5, 3, 7, 1, 4], highlighted: [0, 1, 2, 3, 4], description: "Degenerate: 5→3→7→1→4, depth 4 worst-case" },
          ],
        },
      ],
    },
  },
];
