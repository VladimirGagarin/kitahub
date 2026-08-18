export const treeAlgorithms = [
  {
    slug: "binary-search-tree",
    name: "Binary Search Tree",
    category: "tree",
    source: "known",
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
  },
];
