export const searchingAlgorithms = [
  {
    slug: "binary-search",
    name: "Binary Search",
    category: "searching",
    source: "known",
    description:
      "An efficient algorithm for finding an item from a sorted list of items by repeatedly dividing the search interval in half.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    difficulty: "easy",
    tags: ["divide-and-conquer", "sorted-input"],
    featured: true,
    code: {
      pseudocode: `PROCEDURE BinarySearch(A, target)
  left = 0
  right = LENGTH(A) - 1

  WHILE left <= right DO
    mid = FLOOR((left + right) / 2)

    IF A[mid] = target THEN
      RETURN mid
    ELSE IF A[mid] < target THEN
      left = mid + 1
    ELSE
      right = mid - 1
    END IF
  END WHILE

  RETURN -1
END PROCEDURE`,
      javascript: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}`,
      python: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1`,
      cpp: `int binarySearch(vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size() - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}`,
      java: `public static int binarySearch(int[] arr, int target) {
    int left = 0;
    int right = arr.length - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}`,
    },
    steps: [
      { data: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], highlighted: [4], description: "Target: 16, Check mid" },
      { data: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], highlighted: [2], description: "Found at index 4" },
    ],
  },
  {
    slug: "linear-search",
    name: "Linear Search",
    category: "searching",
    source: "known",
    description:
      "The simplest search algorithm that checks every element in the list sequentially until the desired element is found or the list is exhausted.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    difficulty: "easy",
    tags: ["sequential", "unsorted-input"],
    code: {
      pseudocode: `PROCEDURE LinearSearch(A, target)
  FOR i = 0 TO LENGTH(A) - 1 DO
    IF A[i] = target THEN
      RETURN i
    END IF
  END FOR
  RETURN -1
END PROCEDURE`,
      javascript: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}`,
      python: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1`,
      cpp: `int linearSearch(vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}`,
      java: `public static int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}`,
    },
    steps: [
      { data: [4, 2, 7, 1, 9, 3], highlighted: [0], description: "Check index 0" },
      { data: [4, 2, 7, 1, 9, 3], highlighted: [1], description: "Check index 1" },
      { data: [4, 2, 7, 1, 9, 3], highlighted: [3], sorted: [3], description: "Found 1 at index 3" },
    ],
  },
];
