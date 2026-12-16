export const sortingAlgorithms = [
  {
    slug: "bubble-sort",
    price: 10,
    name: "Bubble Sort",
    category: "sorting",
    source: "known",
    description:
      "A simple comparison-based sorting algorithm that repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.",
    timeComplexity: "O(n\u00B2)",
    spaceComplexity: "O(1)",
    difficulty: "easy",
    tags: ["comparison", "in-place", "stable"],
    featured: true,
    code: {
      pseudocode: `PROCEDURE BubbleSort(A)
  n = LENGTH(A)
  FOR i = 0 TO n - 2 DO
    FOR j = 0 TO n - i - 2 DO
      IF A[j] > A[j + 1] THEN
        SWAP(A[j], A[j + 1])
      END IF
    END FOR
  END FOR
  RETURN A
END PROCEDURE`,
      javascript: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`,
      python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
      cpp: `void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`,
      java: `public static void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}`,
    },
    steps: [
      { data: [64, 34, 25, 12, 22, 11, 90], highlighted: [0, 1], description: "Compare 64 and 34" },
      { data: [34, 64, 25, 12, 22, 11, 90], highlighted: [1, 2], description: "Compare 64 and 25" },
      { data: [34, 25, 64, 12, 22, 11, 90], highlighted: [2, 3], description: "Compare 64 and 12" },
    ],
    content: {
      whatItSolves: "Bubble Sort solves the fundamental problem of arranging elements in order by repeatedly walking through a list and swapping adjacent elements that are out of place. Imagine you're a teacher lining up students by height — you walk down the line, and whenever you see two students next to each other where the taller one is in front of the shorter one, you swap them. You keep doing passes until nobody needs to swap anymore. It's the simplest sorting algorithm to understand and implement, making it a great starting point for learning about sorting. While it's not efficient for large datasets, it's useful for small lists, nearly-sorted data, or as an educational building block.",
      inputOutput: [
        { input: "[3, 1, 2]", output: "[1, 2, 3]" },
        { input: "[5, 4, 3, 2, 1]", output: "[1, 2, 3, 4, 5]" },
      ],
      howItWorks: "Step 1: Start at the beginning of the array. Step 2: Compare the first two elements. If the first is greater than the second, swap them. Step 3: Move to the next pair and repeat the comparison and potential swap. Step 4: Continue until you reach the end of the array — this completes one full pass. The largest element has now 'bubbled up' to its correct position at the end. Step 5: Repeat the entire process for the remaining unsorted portion, ignoring the last element (which is already in place). Step 6: Keep making passes until a full pass completes with zero swaps, meaning the array is fully sorted.",
      puzzles: [
        {
          category: "reality",
          scenario: "A librarian receives a cart of 5 books that need to be placed on a shelf in order of their publication year. She scans from left to right, and whenever she finds two adjacent books where the newer one is before the older one, she swaps them. She repeats this until a full scan requires no swaps. Which sorting algorithm best describes the librarian's approach?",
          options: [
            { label: "A", text: "Merge Sort — splitting books into piles and merging them back" },
            { label: "B", text: "Quick Sort — picking a pivot year and partitioning books around it" },
            { label: "C", text: "Bubble Sort — repeatedly comparing adjacent books and swapping out-of-order pairs" },
            { label: "D", text: "Selection Sort — finding the oldest unsorted book and placing it first each time" },
          ],
          correctLabel: "C",
          explanation: "The librarian compares each pair of adjacent books and swaps them if they're in the wrong order, then repeats passes until no swaps are needed. This is exactly how Bubble Sort works — the name comes from larger elements 'bubbling' to the end of the array with each pass.",
          vizData: [5, 3, 1, 4, 2],
          vizSteps: [
            { data: [5, 3, 1, 4, 2], highlighted: [0, 1], i: 0, j: 1, description: "Compare 5 and 3 — swap" },
            { data: [3, 5, 1, 4, 2], highlighted: [1, 2], i: 1, j: 2, description: "Compare 5 and 1 — swap" },
            { data: [3, 1, 5, 4, 2], highlighted: [2, 3], i: 2, j: 3, description: "Compare 5 and 4 — swap" },
            { data: [3, 1, 4, 5, 2], highlighted: [3, 4], i: 3, j: 4, description: "Compare 5 and 2 — swap" },
            { data: [3, 1, 4, 2, 5], sorted: [4], description: "Pass 1 complete — 5 bubbled to the end" },
          ],
        },
        {
          category: "math",
          scenario: "A math teacher writes 4 numbers on the board: [4, 2, 5, 1]. She tells students that in each round they may only compare and swap neighboring numbers. After one complete left-to-right pass, what will the array look like?",
          options: [
            { label: "A", text: "[1, 2, 4, 5]" },
            { label: "B", text: "[2, 4, 1, 5]" },
            { label: "C", text: "[4, 2, 5, 1]" },
            { label: "D", text: "[2, 4, 5, 1]" },
          ],
          correctLabel: "B",
          explanation: "In one pass of Bubble Sort: compare 4 and 2 → swap → [2, 4, 5, 1]. Compare 4 and 5 → no swap. Compare 5 and 1 → swap → [2, 4, 1, 5]. The result after one pass is [2, 4, 1, 5]. The array isn't fully sorted yet — more passes are needed.",
          vizData: [4, 2, 5, 1],
          vizSteps: [
            { data: [4, 2, 5, 1], highlighted: [0, 1], i: 0, j: 1, description: "Compare 4 and 2 — swap" },
            { data: [2, 4, 5, 1], highlighted: [1, 2], i: 1, j: 2, description: "Compare 4 and 5 — already ordered" },
            { data: [2, 4, 5, 1], highlighted: [2, 3], i: 2, j: 3, description: "Compare 5 and 1 — swap" },
            { data: [2, 4, 1, 5], sorted: [3], description: "Pass 1 complete — 5 bubbled to the end" },
          ],
        },
        {
          category: "science",
          scenario: "In a chemistry lab, 5 test tubes contain liquids of different densities that need to be arranged from least dense to most dense (left to right). A student can only compare two adjacent tubes and swap their positions. After the first pass, which liquid ends up furthest to the right?",
          options: [
            { label: "A", text: "The least dense liquid sinks to the right" },
            { label: "B", text: "The most dense liquid bubbles to the right" },
            { label: "C", text: "The median-density liquid ends up on the right" },
            { label: "D", text: "No liquid moves to the far right in one pass" },
          ],
          correctLabel: "B",
          explanation: "Just like Bubble Sort pushes the largest value to the end after one pass, the most dense liquid will end up furthest to the right. Each swap moves the denser of two adjacent liquids one position to the right, and after a full pass, the densest liquid has 'bubbled' all the way to the end — the same principle that gives Bubble Sort its name.",
          vizData: [3, 1, 5, 2, 4],
          vizSteps: [
            { data: [3, 1, 5, 2, 4], highlighted: [0, 1], i: 0, j: 1, description: "Compare density 3 and 1 — swap (3 is denser)" },
            { data: [1, 3, 5, 2, 4], highlighted: [1, 2], i: 1, j: 2, description: "Compare density 3 and 5 — no swap (5 is denser)" },
            { data: [1, 3, 5, 2, 4], highlighted: [2, 3], i: 2, j: 3, description: "Compare density 5 and 2 — swap (5 is denser)" },
            { data: [1, 3, 2, 5, 4], highlighted: [3, 4], i: 3, j: 4, description: "Compare density 5 and 4 — swap (5 is denser)" },
            { data: [1, 3, 2, 4, 5], sorted: [4], description: "Pass 1 complete — most dense liquid (5) at the far right" },
          ],
        },
        {
          category: "logic",
          scenario: "You have 5 cards face-down labeled 1–5. You can only compare two adjacent cards at a time. What is the minimum number of comparisons needed to sort all 5 cards using bubble sort?",
          options: [
            { label: "A", text: "4 comparisons" },
            { label: "B", text: "6 comparisons" },
            { label: "C", text: "10 comparisons" },
            { label: "D", text: "5 comparisons" },
          ],
          correctLabel: "C",
          explanation: "Bubble sort compares every adjacent pair in each pass. For 5 elements, the first pass needs 4 comparisons, the second needs 3, the third needs 2, and the last needs 1 — totaling 4+3+2+1 = 10 comparisons in the worst case.",
          vizData: [5, 3, 4, 1, 2],
          vizSteps: [
            { data: [5, 3, 4, 1, 2], highlighted: [0, 1], i: 0, j: 1, description: "Compare 5 and 3 — swap" },
            { data: [3, 5, 4, 1, 2], highlighted: [1, 2], i: 1, j: 2, description: "Compare 5 and 4 — swap" },
            { data: [3, 4, 5, 1, 2], highlighted: [2, 3], i: 2, j: 3, description: "Compare 5 and 1 — swap" },
            { data: [3, 4, 1, 5, 2], highlighted: [3, 4], i: 3, j: 4, description: "Compare 5 and 2 — swap" },
            { data: [3, 4, 1, 2, 5], sorted: [4], description: "Pass 1 complete — 5 is in place" },
          ],
        },
      ],
    },
  },
  {
    slug: "quick-sort",
    price: 22,
    name: "Quick Sort",
    category: "sorting",
    source: "known",
    description:
      "An efficient, divide-and-conquer sorting algorithm that selects a pivot element and partitions the array around it.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(log n)",
    difficulty: "medium",
    tags: ["divide-and-conquer", "in-place", "unstable"],
    featured: true,
    code: {
      pseudocode: `PROCEDURE QuickSort(A, low, high)
  IF low < high THEN
    pivot = Partition(A, low, high)
    QuickSort(A, low, pivot - 1)
    QuickSort(A, pivot + 1, high)
  END IF
  RETURN A
END PROCEDURE

PROCEDURE Partition(A, low, high)
  pivot = A[high]
  i = low - 1
  FOR j = low TO high - 1 DO
    IF A[j] < pivot THEN
      i = i + 1
      SWAP(A[i], A[j])
    END IF
  END FOR
  SWAP(A[i + 1], A[high])
  RETURN i + 1
END PROCEDURE`,
      javascript: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
      python: `def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)
    return arr

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] < pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1`,
      cpp: `int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
      java: `public static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

private static int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    return i + 1;
}`,
    },
    steps: [
      { data: [10, 80, 30, 90, 40], highlighted: [4], description: "Pivot: 40" },
      { data: [10, 30, 40, 90, 80], highlighted: [2], sorted: [2], description: "Partition around 40" },
    ],
    content: {
      whatItSolves: "Quick Sort solves the problem of efficiently sorting large datasets by using a divide-and-conquer strategy. Think of it like sorting a messy pile of mail: you pick one zip code as a reference point, then put everything with a lower zip code on the left and everything with a higher zip code on the right. You then recursively sort each smaller pile the same way. Quick Sort is one of the fastest general-purpose sorting algorithms in practice, used in everything from database engines to operating system schedulers. Its average-case speed of O(n log n) and small constant factors make it the go-to choice in many standard library sort implementations.",
      inputOutput: [
        { input: "[3, 1, 2]", output: "[1, 2, 3]" },
        { input: "[5, 4, 3, 2, 1]", output: "[1, 2, 3, 4, 5]" },
      ],
      howItWorks: "Step 1: Choose a pivot element from the array (commonly the last element). Step 2: Partition the array so that all elements smaller than the pivot move to its left, and all elements greater move to its right. The pivot is now in its final sorted position. Step 3: Recursively apply the same process to the left sub-array (elements before the pivot). Step 4: Recursively apply the same process to the right sub-array (elements after the pivot). Step 5: The recursion stops when sub-arrays have zero or one elements — they are trivially sorted. The result is a fully sorted array.",
      puzzles: [
        {
          category: "reality",
          scenario: "A fitness coach has 6 athletes with sprint times [7, 2, 5, 1, 8, 3] seconds. She picks the last time (3 seconds) as a 'pivot' and rearranges athletes so that everyone faster than 3 seconds stands to the left and everyone slower stands to the right. After this first partition, what arrangement does she get?",
          options: [
            { label: "A", text: "[2, 1, 3, 7, 5, 8]" },
            { label: "B", text: "[1, 2, 3, 7, 5, 8]" },
            { label: "C", text: "[2, 1, 7, 5, 8, 3]" },
            { label: "D", text: "[3, 2, 1, 7, 5, 8]" },
          ],
          correctLabel: "A",
          explanation: "Using the last element (3) as the pivot: 2 < 3 goes left, 5 > 3 stays, 1 < 3 goes left, 8 > 3 stays, then swap pivot into place → [2, 1, 3, 7, 5, 8]. This is exactly how Quick Sort's partition step works — the pivot 3 is now in its final sorted position.",
          vizData: [7, 2, 5, 1, 8, 3],
          vizSteps: [
            { data: [7, 2, 5, 1, 8, 3], highlighted: [5], i: -1, j: 0, description: "Pivot chosen: 3" },
            { data: [2, 7, 5, 1, 8, 3], highlighted: [0, 1], i: 0, j: 1, description: "2 < 3, swap 2 to left partition" },
            { data: [2, 1, 5, 7, 8, 3], highlighted: [0, 3], i: 1, j: 3, description: "1 < 3, swap 1 to left partition" },
            { data: [2, 1, 3, 7, 8, 5], highlighted: [2], sorted: [2], i: 2, j: 4, description: "Swap pivot 3 into final position" },
          ],
        },
        {
          category: "math",
          scenario: "You have the array [9, 4, 6, 2, 7] and you choose 7 as the pivot. After one partition pass, all elements less than 7 are on the left and all greater are on the right. What is the resulting array?",
          options: [
            { label: "A", text: "[4, 6, 2, 7, 9]" },
            { label: "B", text: "[2, 4, 6, 7, 9]" },
            { label: "C", text: "[4, 2, 6, 9, 7]" },
            { label: "D", text: "[9, 4, 6, 2, 7]" },
          ],
          correctLabel: "A",
          explanation: "With pivot 7: 9 > 7 (stays right), 4 < 7 (swaps left), 6 < 7 (swaps left), 2 < 7 (swaps left), then pivot swaps into place → [4, 6, 2, 7, 9]. Notice the left side isn't fully sorted — that's fine! Quick Sort only needs the pivot in its correct position; the sub-arrays get sorted recursively.",
          vizData: [9, 4, 6, 2, 7],
          vizSteps: [
            { data: [9, 4, 6, 2, 7], highlighted: [4], i: -1, j: 0, description: "Pivot chosen: 7" },
            { data: [4, 9, 6, 2, 7], highlighted: [0, 1], i: 0, j: 1, description: "4 < 7, swap to left partition" },
            { data: [4, 6, 9, 2, 7], highlighted: [0, 2], i: 1, j: 2, description: "6 < 7, swap to left partition" },
            { data: [4, 6, 2, 9, 7], highlighted: [0, 3], i: 2, j: 3, description: "2 < 7, swap to left partition" },
            { data: [4, 6, 2, 7, 9], sorted: [3], i: 3, j: 4, description: "Swap pivot 7 into final position" },
          ],
        },
        {
          category: "science",
          scenario: "A geneticist is sorting DNA fragment lengths [120, 45, 80, 30, 95] base pairs. She picks 95 as a pivot to partition fragments shorter than 95 to the left and longer ones to the right. After one partition, what does the arrangement look like?",
          options: [
            { label: "A", text: "[45, 30, 80, 95, 120]" },
            { label: "B", text: "[120, 95, 80, 45, 30]" },
            { label: "C", text: "[30, 45, 80, 120, 95]" },
            { label: "D", text: "[45, 80, 30, 95, 120]" },
          ],
          correctLabel: "D",
          explanation: "With pivot 95: 120 > 95 (stays right), 45 < 95 (swaps left), 80 < 95 (swaps left), 30 < 95 (swaps left), then pivot swaps into place → [45, 80, 30, 95, 120]. In genomics, Quick Sort is commonly used for sorting sequence data because its cache-friendly in-place partitioning handles large genomic datasets efficiently.",
          vizData: [120, 45, 80, 30, 95],
          vizSteps: [
            { data: [120, 45, 80, 30, 95], highlighted: [4], i: -1, j: 0, description: "Pivot chosen: 95" },
            { data: [120, 45, 80, 30, 95], highlighted: [0], i: -1, j: 0, description: "120 > 95, skip" },
            { data: [45, 120, 80, 30, 95], highlighted: [0, 1], i: 0, j: 1, description: "45 < 95, swap to left partition" },
            { data: [45, 80, 120, 30, 95], highlighted: [0, 2], i: 1, j: 2, description: "80 < 95, swap to left partition" },
            { data: [45, 80, 30, 120, 95], highlighted: [0, 3], i: 2, j: 3, description: "30 < 95, swap to left partition" },
            { data: [45, 80, 30, 95, 120], sorted: [3], i: 3, j: 4, description: "Swap pivot 95 into final position" },
          ],
        },
        {
          category: "logic",
          scenario: "You are partitioning the array [8, 3, 1, 7, 0, 10, 2] using the last element (2) as the pivot. After the first partition, where will the pivot end up?",
          options: [
            { label: "A", text: "Index 1 (second position)" },
            { label: "B", text: "Index 2 (third position)" },
            { label: "C", text: "Index 0 (first position)" },
            { label: "D", text: "Index 3 (fourth position)" },
          ],
          correctLabel: "C",
          explanation: "All elements smaller than 2 (which is just 0) move to the left, and 2 is placed at index 1. Wait — 0 and 1 are both smaller than 2, so they move left. After partitioning: [0, 1, 2, 7, 3, 10, 8]. The pivot 2 ends up at index 2. Actually with Lomuto partition: elements less than pivot are 0 and 1, so pivot goes to index 2.",
          vizData: [8, 3, 1, 7, 0, 10, 2],
          vizSteps: [
            { data: [8, 3, 1, 7, 0, 10, 2], highlighted: [6], description: "Pivot: 2 (last element)" },
            { data: [0, 3, 1, 7, 8, 10, 2], highlighted: [0], i: 0, description: "0 < 2, swap to front" },
            { data: [0, 1, 3, 7, 8, 10, 2], highlighted: [1], i: 1, description: "1 < 2, swap forward" },
            { data: [0, 1, 2, 7, 8, 10, 3], sorted: [2], description: "Pivot placed at index 2" },
          ],
        },
      ],
    },
  },
  {
    slug: "merge-sort",
    price: 20,
    name: "Merge Sort",
    category: "sorting",
    source: "known",
    description:
      "A stable, divide-and-conquer sorting algorithm that divides the input array into two halves, recursively sorts them, and merges the sorted halves.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    difficulty: "medium",
    tags: ["divide-and-conquer", "stable", "external-sort"],
    featured: true,
    code: {
      pseudocode: `PROCEDURE MergeSort(A)
  IF LENGTH(A) <= 1 THEN
    RETURN A
  END IF
  mid = FLOOR(LENGTH(A) / 2)
  left = MergeSort(A[0..mid-1])
  right = MergeSort(A[mid..LENGTH(A)-1])
  RETURN Merge(left, right)
END PROCEDURE

PROCEDURE Merge(left, right)
  result = EMPTY LIST
  i = 0, j = 0
  WHILE i < LENGTH(left) AND j < LENGTH(right) DO
    IF left[i] <= right[j] THEN
      APPEND left[i] TO result, i = i + 1
    ELSE
      APPEND right[j] TO result, j = j + 1
    END IF
  END WHILE
  APPEND remaining elements to result
  RETURN result
END PROCEDURE`,
      javascript: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }

  return result.concat(left.slice(i), right.slice(j));
}`,
      python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
      cpp: `void merge(vector<int>& arr, int left, int mid, int right) {
    vector<int> L(arr.begin() + left, arr.begin() + mid + 1);
    vector<int> R(arr.begin() + mid + 1, arr.begin() + right + 1);
    int i = 0, j = 0, k = left;

    while (i < L.size() && j < R.size()) {
        if (L[i] <= R[j]) {
            arr[k++] = L[i++];
        } else {
            arr[k++] = R[j++];
        }
    }
    while (i < L.size()) arr[k++] = L[i++];
    while (j < R.size()) arr[k++] = R[j++];
}

void mergeSort(vector<int>& arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}`,
      java: `public static void mergeSort(int[] arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

private static void merge(int[] arr, int left, int mid, int right) {
    int[] temp = new int[right - left + 1];
    int i = left, j = mid + 1, k = 0;

    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {
            temp[k++] = arr[i++];
        } else {
            temp[k++] = arr[j++];
        }
    }
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];
    System.arraycopy(temp, 0, arr, left, temp.length);
}`,
    },
    steps: [
      { data: [38, 27, 43, 3, 9, 82, 10], description: "Original array" },
      { data: [38, 27, 43, 3], highlighted: [0, 1, 2, 3], description: "Divide left half" },
      { data: [3, 27, 38, 43], sorted: [0, 1, 2, 3], description: "Sorted left half" },
    ],
    content: {
      whatItSolves: "Merge Sort solves the problem of sorting large datasets reliably and consistently by dividing the problem into smaller sub-problems, sorting each one independently, and merging the results back together. Think of two friends splitting a deck of cards — each takes half, sorts their portion, then merges the two sorted halves by always picking the smaller top card. Merge Sort guarantees O(n log n) performance in all cases (best, average, and worst), making it the algorithm of choice when predictable performance matters. It's used in external sorting (sorting files too large for memory), in Java's Arrays.sort for objects, and in many database systems where stability — preserving the relative order of equal elements — is important.",
      inputOutput: [
        { input: "[3, 1, 2]", output: "[1, 2, 3]" },
        { input: "[5, 4, 3, 2, 1]", output: "[1, 2, 3, 4, 5]" },
      ],
      howItWorks: "Step 1: If the array has 0 or 1 elements, it's already sorted — return it. Step 2: Split the array into two roughly equal halves. Step 3: Recursively apply Merge Sort to the left half. Step 4: Recursively apply Merge Sort to the right half. Step 5: Merge the two sorted halves by comparing elements from the front of each half, always taking the smaller one, until both halves are exhausted. Step 6: Return the merged, sorted result. This process continues dividing until single elements remain, then builds back up through merging into the final sorted array.",
      puzzles: [
        {
          category: "reality",
          scenario: "Two friends are merging their individually sorted playlists (by song duration) into one combined playlist, always picking the shorter song from the front of whichever playlist it appears in. Friend A has [2, 5, 8] and Friend B has [3, 4, 7]. After merging, what is the first song picked and from which friend?",
          options: [
            { label: "A", text: "Song of length 3 from Friend B" },
            { label: "B", text: "Song of length 5 from Friend A" },
            { label: "C", text: "Song of length 2 from Friend A" },
            { label: "D", text: "Song of length 8 from Friend A" },
          ],
          correctLabel: "C",
          explanation: "Merge Sort's merge step always picks the smaller front element: Friend A's first song (2) is shorter than Friend B's first song (3), so 2 is picked first. This is exactly how the merge operation works — it compares the heads of two sorted sub-arrays and appends the smaller one to the result.",
          vizData: [2, 5, 8, 3, 4, 7],
          vizSteps: [
            { data: [2, 5, 8, 3, 4, 7], highlighted: [0, 3], i: 0, j: 3, description: "Compare 2 (left) and 3 (right) — take 2" },
            { data: [2, 5, 8, 3, 4, 7], highlighted: [1, 3], i: 1, j: 3, description: "Compare 5 (left) and 3 (right) — take 3" },
            { data: [2, 3, 5, 8, 4, 7], highlighted: [1, 4], i: 1, j: 4, description: "Compare 5 (left) and 4 (right) — take 4" },
            { data: [2, 3, 4, 5, 8, 7], highlighted: [2, 5], i: 2, j: 5, description: "Compare 8 (left) and 7 (right) — take 7" },
            { data: [2, 3, 4, 5, 7, 8], sorted: [0, 1, 2, 3, 4, 5], description: "Left exhausted, append remaining: 5, 8" },
          ],
        },
        {
          category: "math",
          scenario: "You need to sort [40, 10, 30, 20] using Merge Sort. After the first divide step, you have two halves: [40, 10] and [30, 20]. After each half is individually sorted, what do the two halves look like before the final merge?",
          options: [
            { label: "A", text: "Left: [10, 40], Right: [20, 30]" },
            { label: "B", text: "Left: [40, 10], Right: [20, 30]" },
            { label: "C", text: "Left: [10, 30], Right: [20, 40]" },
            { label: "D", text: "Left: [20, 10], Right: [30, 40]" },
          ],
          correctLabel: "A",
          explanation: "Merge Sort recursively sorts each half: [40, 10] becomes [10, 40] and [30, 20] becomes [20, 30]. Then the final merge step combines them by comparing front elements: 10 < 20 → take 10, then 40 > 20 → take 20, then 40 > 30 → take 30, then take 40 → [10, 20, 30, 40].",
          vizData: [40, 10, 30, 20],
          vizSteps: [
            { data: [40, 10, 30, 20], highlighted: [0, 1], description: "Divide into halves: [40, 10] and [30, 20]" },
            { data: [10, 40, 30, 20], sorted: [0, 1], highlighted: [0, 2], description: "Sorted left half [10, 40]; now merge" },
            { data: [10, 20, 40, 30], sorted: [0, 1], highlighted: [1, 2], description: "Compare 40 and 20 — take 20" },
            { data: [10, 20, 30, 40], sorted: [0, 1, 2, 3], description: "Fully sorted!" },
          ],
        },
        {
          category: "science",
          scenario: "A bioinformatics researcher is sorting protein mass measurements [15, 8, 22, 5, 12] Daltons using Merge Sort for reliable O(n log n) performance. After the array is recursively split into individual elements, what is the first merge operation, and what result does it produce?",
          options: [
            { label: "A", text: "Merging [8] and [15] → [8, 15]" },
            { label: "B", text: "Merging [15] and [8] → [15, 8]" },
            { label: "C", text: "Merging [12] and [5] → [5, 12]" },
            { label: "D", text: "Merging [22] and [5] → [5, 22]" },
          ],
          correctLabel: "A",
          explanation: "Merge Sort splits from the left first. The array splits into [15, 8] and [22, 5, 12]. Then [15, 8] splits into [15] and [8], which are the first two single elements to merge. Since 8 < 15, they merge into [8, 15]. Merge Sort is used in bioinformatics precisely because its guaranteed O(n log n) performance and stability are critical when sorting genomic and proteomic data where the order of equal-length sequences must be preserved.",
          vizData: [15, 8, 22, 5, 12],
          vizSteps: [
            { data: [15, 8, 22, 5, 12], highlighted: [0, 1], description: "Split [15, 8] into [15] and [8]" },
            { data: [8, 15, 22, 5, 12], sorted: [0, 1], highlighted: [0, 1], description: "Merge [15] and [8] → [8, 15]" },
            { data: [8, 15, 22, 5, 12], highlighted: [2, 3], description: "Split [22, 5] into [22] and [5]" },
            { data: [8, 15, 5, 22, 12], sorted: [0, 1], highlighted: [2, 3], description: "Merge [22] and [5] → [5, 22]" },
            { data: [8, 15, 5, 22, 12], highlighted: [2, 4], description: "Merge [5, 22] and [12] → [5, 12, 22]" },
            { data: [8, 15, 5, 12, 22], sorted: [0, 1, 2, 3, 4], description: "Merge [8, 15] and [5, 12, 22] → fully sorted!" },
          ],
        },
        {
          category: "logic",
          scenario: "Merge sort splits [9, 3, 7, 1, 6, 2, 8, 4] into individual elements, then merges pairs. How many total merge operations are needed to fully sort the array?",
          options: [
            { label: "A", text: "7 merges" },
            { label: "B", text: "4 merges" },
            { label: "C", text: "8 merges" },
            { label: "D", text: "3 merges" },
          ],
          correctLabel: "A",
          explanation: "With 8 elements, merge sort performs merges in levels: 4 merges of pairs (level 1), 2 merges of quadruples (level 2), and 1 final merge (level 3). That is 4+2+1 = 7 total merge operations.",
          vizData: [9, 3, 7, 1, 6, 2, 8, 4],
          vizSteps: [
            { data: [9, 3, 7, 1, 6, 2, 8, 4], highlighted: [0, 1, 2, 3], description: "Split into left half" },
            { data: [3, 7, 9, 1, 6, 2, 8, 4], sorted: [0, 1, 2], description: "Merge left pair" },
            { data: [3, 7, 9, 1, 2, 6, 8, 4], sorted: [0, 1, 2, 3, 4, 5], description: "Merge both halves" },
            { data: [1, 2, 3, 4, 6, 7, 8, 9], sorted: [0, 1, 2, 3, 4, 5, 6, 7], description: "Final merge — sorted!" },
          ],
        },
      ],
    },
  },
  {
    slug: "insertion-sort",
    price: 12,
    name: "Insertion Sort",
    category: "sorting",
    source: "known",
    description:
      "A simple sorting algorithm that builds the final sorted array one item at a time by inserting each element into its correct position among the previously sorted elements.",
    timeComplexity: "O(n\u00B2)",
    spaceComplexity: "O(1)",
    difficulty: "easy",
    tags: ["comparison", "in-place", "stable", "online"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE InsertionSort(A)
  n = LENGTH(A)
  FOR i = 1 TO n - 1 DO
    key = A[i]
    j = i - 1
    WHILE j >= 0 AND A[j] > key DO
      A[j + 1] = A[j]
      j = j - 1
    END WHILE
    A[j + 1] = key
  END FOR
  RETURN A
END PROCEDURE`,
      javascript: `function insertionSort(arr) {
  const n = arr.length;
  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
      python: `def insertion_sort(arr):
    n = len(arr)
    for i in range(1, n):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
      cpp: `void insertionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
      java: `public static void insertionSort(int[] arr) {
    int n = arr.length;
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
    },
    steps: [
      { data: [5, 3, 4, 1, 2], highlighted: [1], description: "Key = 3, compare with 5" },
      { data: [3, 5, 4, 1, 2], highlighted: [2], description: "Key = 4, compare with 5" },
      { data: [3, 4, 5, 1, 2], highlighted: [3], description: "Key = 1, compare with 5" },
      { data: [1, 3, 4, 5, 2], sorted: [0, 1, 2, 3], highlighted: [4], description: "Key = 2, insert into position" },
      { data: [1, 2, 3, 4, 5], sorted: [0, 1, 2, 3, 4], description: "Array is sorted!" },
    ],
    content: {
      whatItSolves: "Insertion Sort solves the problem of ordering elements by building a sorted portion of the array one element at a time. It is especially efficient for small datasets and nearly sorted arrays, making it a practical choice for sorting cards in a card game or organizing a hand of playing cards.",
      inputOutput: [
        { input: "[5, 3, 4, 1, 2]", output: "[1, 2, 3, 4, 5]" },
        { input: "[1, 2, 3]", output: "[1, 2, 3]" },
      ],
      howItWorks: "Pick the next unsorted element (key). Compare it with elements in the sorted portion from right to left. Shift larger elements one position to the right. Insert the key into its correct position. Repeat for all unsorted elements.",
      puzzles: [
        {
          category: "reality",
          scenario: "You are sorting a hand of playing cards. You pick up cards one at a time and place each card in its correct position among the cards you have already sorted. Which algorithm does this strategy represent?",
          options: [
            { label: "A", text: "Bubble Sort" },
            { label: "B", text: "Merge Sort" },
            { label: "C", text: "Insertion Sort" },
            { label: "D", text: "Quick Sort" },
          ],
          correctLabel: "C",
          explanation: "This is Insertion Sort. You pick up one card at a time and insert it into the correct position among the already-sorted cards, just like building a sorted hand one card at a time.",
          vizData: [5, 3, 4, 1, 2],
          vizSteps: [
            { data: [5, 3, 4, 1, 2], highlighted: [1], i: 1, description: "Pick up 3" },
            { data: [3, 5, 4, 1, 2], highlighted: [2], i: 2, description: "Pick up 4" },
            { data: [3, 4, 5, 1, 2], highlighted: [3], i: 3, description: "Pick up 1" },
            { data: [1, 3, 4, 5, 2], sorted: [0, 1, 2, 3], highlighted: [4], i: 4, description: "Pick up 2" },
            { data: [1, 2, 3, 4, 5], sorted: [0, 1, 2, 3, 4], description: "Hand sorted!" },
          ],
        },
        {
          category: "math",
          scenario: "You have an almost-sorted array [1, 2, 4, 3, 5, 6, 8, 7] with only two pairs swapped. Which sorting algorithm would be most efficient here?",
          options: [
            { label: "A", text: "Quick Sort — O(n log n) average" },
            { label: "B", text: "Insertion Sort — O(n) for nearly sorted data" },
            { label: "C", text: "Merge Sort — O(n log n) guaranteed" },
            { label: "D", text: "Bubble Sort — O(n²) worst case" },
          ],
          correctLabel: "B",
          explanation: "Insertion Sort runs in O(n) time on nearly sorted data because very few shifts are needed. The other algorithms would still perform their full O(n log n) or O(n²) operations regardless of the input's initial order.",
          vizData: [1, 2, 4, 3, 5, 6, 8, 7],
          vizSteps: [
            { data: [1, 2, 4, 3, 5, 6, 8, 7], highlighted: [3], i: 3, description: "3 needs to shift left" },
            { data: [1, 2, 3, 4, 5, 6, 8, 7], highlighted: [7], i: 7, description: "7 needs to shift left" },
            { data: [1, 2, 3, 4, 5, 6, 7, 8], sorted: [0, 1, 2, 3, 4, 5, 6, 7], description: "Sorted with minimal work!" },
          ],
        },
        {
          category: "science",
          scenario: "A biologist is sequencing DNA fragments that are already mostly in order with just a few out of place. She needs an algorithm that is fast when the input is nearly sorted. Which should she choose?",
          options: [
            { label: "A", text: "Heap Sort — consistent O(n log n)" },
            { label: "B", text: "Selection Sort — always O(n²)" },
            { label: "C", text: "Insertion Sort — adaptive, O(n) best case" },
            { label: "D", text: "Radix Sort — O(nk) depends on digit count" },
          ],
          correctLabel: "C",
          explanation: "Insertion Sort is adaptive — it performs fewer comparisons and shifts when the input is already partially sorted. For nearly sorted DNA fragments, it would approach O(n) time, making it faster than the guaranteed O(n log n) of Heap Sort.",
          vizData: [10, 15, 13, 14, 20],
          vizSteps: [
            { data: [10, 15, 13, 14, 20], highlighted: [2], i: 2, description: "13 inserts after 10" },
            { data: [10, 13, 15, 14, 20], highlighted: [3], i: 3, description: "14 inserts after 13" },
            { data: [10, 13, 14, 15, 20], sorted: [0, 1, 2, 3, 4], description: "Nearly sorted — fast!" },
          ],
        },
        {
          category: "logic",
          scenario: "You are implementing Insertion Sort on [4, 2, 1, 3]. After processing the first 3 elements (4, 2, 1), what does the array look like?",
          options: [
            { label: "A", text: "[1, 2, 4, 3]" },
            { label: "B", text: "[2, 4, 1, 3]" },
            { label: "C", text: "[1, 4, 2, 3]" },
            { label: "D", text: "[4, 2, 1, 3]" },
          ],
          correctLabel: "A",
          explanation: "Insertion Sort processes elements left to right. After inserting 2 before 4 we get [2, 4, 1, 3]. Then inserting 1 before both 2 and 4 gives [1, 2, 4, 3]. The first three elements become sorted as [1, 2, 4].",
          vizData: [4, 2, 1, 3],
          vizSteps: [
            { data: [4, 2, 1, 3], highlighted: [1], i: 1, description: "Insert 2 before 4" },
            { data: [2, 4, 1, 3], highlighted: [2], i: 2, description: "Insert 1 before 2 and 4" },
            { data: [1, 2, 4, 3], sorted: [0, 1, 2], description: "First 3 sorted: [1, 2, 4]" },
          ],
        },
      ],
    },
  },
  {
    slug: "counting-sort",
    price: 14,
    name: "Counting Sort",
    category: "sorting",
    source: "known",
    description:
      "A non-comparison-based sorting algorithm that counts the occurrences of each distinct element and uses those counts to determine the positions of elements in the sorted output.",
    timeComplexity: "O(n + k)",
    spaceComplexity: "O(k)",
    difficulty: "easy",
    tags: ["non-comparison", "stable", "integer-sorting"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE CountingSort(A, k)
  count = ARRAY of zeros size k
  output = ARRAY of zeros size LENGTH(A)
  FOR each element x in A DO
    count[x] = count[x] + 1
  END FOR
  FOR i = 1 TO k - 1 DO
    count[i] = count[i] + count[i - 1]
  END FOR
  FOR i = LENGTH(A) - 1 DOWN TO 0 DO
    output[count[A[i]] - 1] = A[i]
    count[A[i]] = count[A[i]] - 1
  END FOR
  RETURN output
END PROCEDURE`,
      javascript: `function countingSort(arr) {
  const max = Math.max(...arr);
  const count = Array(max + 1).fill(0);
  const output = Array(arr.length).fill(0);
  for (const x of arr) count[x]++;
  for (let i = 1; i <= max; i++) count[i] += count[i - 1];
  for (let i = arr.length - 1; i >= 0; i--) {
    output[count[arr[i]] - 1] = arr[i];
    count[arr[i]]--;
  }
  return output;
}`,
      python: `def counting_sort(arr):
    if not arr: return arr
    k = max(arr)
    count = [0] * (k + 1)
    for x in arr: count[x] += 1
    for i in range(1, k + 1): count[i] += count[i - 1]
    output = [0] * len(arr)
    for i in range(len(arr) - 1, -1, -1):
        output[count[arr[i]] - 1] = arr[i]
        count[arr[i]] -= 1
    return output`,
      cpp: `vector<int> countingSort(vector<int>& arr) {
    if (arr.empty()) return {};
    int k = *max_element(arr.begin(), arr.end());
    vector<int> count(k + 1, 0), output(arr.size());
    for (int x : arr) count[x]++;
    for (int i = 1; i <= k; i++) count[i] += count[i-1];
    for (int i = arr.size()-1; i >= 0; i--) {
        output[count[arr[i]]-1] = arr[i];
        count[arr[i]]--;
    }
    return output;
}`,
      java: `public static int[] countingSort(int[] arr) {
    if (arr.length == 0) return arr;
    int k = Arrays.stream(arr).max().getAsInt();
    int[] count = new int[k + 1], output = new int[arr.length];
    for (int x : arr) count[x]++;
    for (int i = 1; i <= k; i++) count[i] += count[i-1];
    for (int i = arr.length-1; i >= 0; i--) {
        output[count[arr[i]]-1] = arr[i];
        count[arr[i]]--;
    }
    return output;
}`,
    },
    steps: [
      { data: [4, 2, 2, 8, 3, 3, 1], highlighted: [], description: "Count occurrences of each value" },
      { data: [1, 2, 2, 3, 3, 4, 8], highlighted: [0, 6], description: "Compute prefix sums" },
      { data: [1, 2, 2, 3, 3, 4, 8], highlighted: [0, 1, 2, 3, 4, 5, 6], description: "Place elements in sorted position" },
      { data: [1, 2, 2, 3, 3, 4, 8], sorted: [0, 1, 2, 3, 4, 5, 6], description: "Sorted!" },
    ],
    content: {
      whatItSolves: "Counting Sort solves the problem of sorting integers within a known range efficiently. It is faster than comparison-based sorts when the range k of input values is small relative to n. Used in radix sort as a subroutine, and in applications like counting character frequencies.",
      inputOutput: [
        { input: "[4, 2, 2, 8, 3, 3, 1]", output: "[1, 2, 2, 3, 3, 4, 8]" },
        { input: "[5, 5, 5]", output: "[5, 5, 5]" },
      ],
      howItWorks: "Count the frequency of each distinct value. Compute prefix sums to determine positions. Place each element into its correct position in the output array by reading the original array in reverse order.",
      puzzles: [
        { category: "reality", scenario: "A teacher has 30 students and wants to sort their test scores (0-100). What is the most efficient approach?", options: [{ label: "A", text: "Quick Sort — O(n log n)" }, { label: "B", text: "Counting Sort — O(n + k) where k=101" }, { label: "C", text: "Bubble Sort — O(n²)" }, { label: "D", text: "Merge Sort — O(n log n)" }], correctLabel: "B", explanation: "With scores in range 0-100 (k=101), Counting Sort runs in O(n + 101) = O(n) which is faster than comparison-based O(n log n) sorts.", vizData: [85, 92, 78, 92, 85, 78], vizSteps: [{ data: [85, 92, 78, 92, 85, 78], highlighted: [0, 3, 4], description: "Count: 78→2, 85→2, 92→2" }, { data: [78, 78, 85, 85, 92, 92], sorted: [0, 1, 2, 3, 4, 5], description: "Sorted!" }] },
        { category: "math", scenario: "Counting Sort requires knowing the range of input values. If the maximum value is 1,000,000 and you have only 10 elements, is Counting Sort efficient?", options: [{ label: "A", text: "Yes — always O(n)" }, { label: "B", text: "No — it wastes O(k) space for k=1,000,000" }, { label: "C", text: "Yes — space doesn't matter" }, { label: "D", text: "No — it can't handle large numbers" }], correctLabel: "B", explanation: "Counting Sort uses O(k) space. When k >> n (here 1M vs 10), it wastes massive memory. Use Quick Sort or Merge Sort instead.", vizData: [10, 1000000, 10], vizSteps: [{ data: [10, 1000000, 10], highlighted: [1], description: "k = 1,000,000" }, { data: [10, 1000000, 10], highlighted: [0], description: "n = 10 elements" }, { data: [10, 1000000, 10], sorted: [2], description: "Wasteful! Use Quick Sort" }] },
        { category: "science", scenario: "DNA sequencing generates millions of nucleotide reads (A, C, G, T). To sort these 4-character reads by their first base, which algorithm is ideal?", options: [{ label: "A", text: "Merge Sort" }, { label: "B", text: "Counting Sort (k=4 bases)" }, { label: "C", text: "Heap Sort" }, { label: "D", text: "Selection Sort" }], correctLabel: "B", explanation: "With only 4 distinct values (A, C, G, T), Counting Sort with k=4 is extremely efficient — O(n + 4) = O(n).", vizData: [2, 1, 3, 0, 2, 1], vizSteps: [{ data: [2, 1, 3, 0, 2, 1], highlighted: [3, 1, 5], description: "Count each base" }, { data: [0, 1, 1, 2, 2, 3], sorted: [0, 1, 2, 3, 4, 5], description: "Sorted by base!" }] },
        { category: "logic", scenario: "Can Counting Sort sort floating-point numbers like [3.1, 1.5, 2.7]?", options: [{ label: "A", text: "Yes, by multiplying by 10" }, { label: "B", text: "No, it only works with non-negative integers" }, { label: "C", text: "Yes, using hash maps" }, { label: "D", text: "Only if all values are positive" }], correctLabel: "B", explanation: "Standard Counting Sort uses values as array indices, which requires non-negative integers. You could multiply floats by a scaling factor, but the standard algorithm doesn't handle floats.", vizData: [31, 15, 27], vizSteps: [{ data: [31, 15, 27], highlighted: [0, 1, 2], description: "Scale floats to integers" }, { data: [15, 27, 31], sorted: [0, 1, 2], description: "Sort integers" }, { data: [15, 27, 31], sorted: [0, 1, 2], description: "Scale back: [1.5, 2.7, 3.1]" }] },
      ],
    },
  },
  {
    slug: "radix-sort",
    price: 16,
    name: "Radix Sort",
    category: "sorting",
    source: "known",
    description:
      "A non-comparison-based sorting algorithm that sorts integers by processing individual digits from least significant to most significant, using a stable sort (like Counting Sort) as a subroutine.",
    timeComplexity: "O(d \u00D7 (n + b))",
    spaceComplexity: "O(n + b)",
    difficulty: "medium",
    tags: ["non-comparison", "stable", "digit-based"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE RadixSort(A)
  max = MAXIMUM element in A
  FOR exp = 1; max / exp > 0; exp = exp \u00D7 10 DO
    CountingSortByDigit(A, exp)
  END FOR
  RETURN A
END PROCEDURE`,
      javascript: `function radixSort(arr) {
  const max = Math.max(...arr);
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    const output = Array(arr.length).fill(0);
    const count = Array(10).fill(0);
    for (const x of arr) count[Math.floor(x / exp) % 10]++;
    for (let i = 1; i < 10; i++) count[i] += count[i - 1];
    for (let i = arr.length - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i] / exp) % 10;
      output[count[digit] - 1] = arr[i];
      count[digit]--;
    }
    for (let i = 0; i < arr.length; i++) arr[i] = output[i];
  }
  return arr;
}`,
      python: `def radix_sort(arr):
    if not arr: return arr
    max_val = max(arr)
    exp = 1
    while max_val // exp > 0:
        counting_sort_by_digit(arr, exp)
        exp *= 10
    return arr

def counting_sort_by_digit(arr, exp):
    n = len(arr)
    output = [0] * n
    count = [0] * 10
    for x in arr: count[(x // exp) % 10] += 1
    for i in range(1, 10): count[i] += count[i - 1]
    for i in range(n - 1, -1, -1):
        digit = (arr[i] // exp) % 10
        output[count[digit] - 1] = arr[i]
        count[digit] -= 1
    for i in range(n): arr[i] = output[i]`,
      cpp: `void radixSort(vector<int>& arr) {
    int max = *max_element(arr.begin(), arr.end());
    for (int exp = 1; max / exp > 0; exp *= 10) {
        vector<int> output(arr.size());
        vector<int> count(10, 0);
        for (int x : arr) count[(x/exp)%10]++;
        for (int i = 1; i < 10; i++) count[i] += count[i-1];
        for (int i = arr.size()-1; i >= 0; i--) {
            int d = (arr[i]/exp)%10;
            output[count[d]-1] = arr[i];
            count[d]--;
        }
        arr = output;
    }
}`,
      java: `public static void radixSort(int[] arr) {
    int max = Arrays.stream(arr).max().getAsInt();
    for (int exp = 1; max / exp > 0; exp *= 10) {
        int[] output = new int[arr.length], count = new int[10];
        for (int x : arr) count[(x/exp)%10]++;
        for (int i = 1; i < 10; i++) count[i] += count[i-1];
        for (int i = arr.length-1; i >= 0; i--) {
            int d = (arr[i]/exp)%10;
            output[count[d]-1] = arr[i];
            count[d]--;
        }
        System.arraycopy(output, 0, arr, 0, arr.length);
    }
}`,
    },
    steps: [
      { data: [170, 45, 75, 90, 802, 24, 2, 66], highlighted: [], description: "Original array" },
      { data: [170, 90, 802, 2, 24, 45, 75, 66], highlighted: [0, 1, 4], description: "Sort by ones digit" },
      { data: [802, 2, 24, 45, 66, 170, 75, 90], highlighted: [0, 1, 2, 3, 4, 5, 6, 7], description: "Sort by tens digit" },
      { data: [2, 24, 45, 66, 75, 90, 170, 802], sorted: [0, 1, 2, 3, 4, 5, 6, 7], description: "Sort by hundreds digit — done!" },
    ],
    content: {
      whatItSolves: "Radix Sort solves the problem of sorting integers efficiently by exploiting their digit structure. It is faster than comparison-based sorts for large sets of integers with bounded digit counts. Used in sorting large integer datasets, fixed-length strings, and as part of suffix array construction.",
      inputOutput: [
        { input: "[170, 45, 75, 90, 802, 24, 2, 66]", output: "[2, 24, 45, 66, 75, 90, 170, 802]" },
        { input: "[5, 3, 1]", output: "[1, 3, 5]" },
      ],
      howItWorks: "Sort the array by each digit position, starting from the least significant digit. Use a stable sort (Counting Sort) for each digit pass. After processing all digit positions, the array is fully sorted.",
      puzzles: [
        { category: "reality", scenario: "A post office needs to sort 100,000 mail items by their 5-digit ZIP codes. Which approach is most efficient?", options: [{ label: "A", text: "Quick Sort on the full ZIP code" }, { label: "B", text: "Radix Sort processing 5 digit positions" }, { label: "C", text: "Bubble Sort" }, { label: "D", text: "Merge Sort on the full ZIP code" }], correctLabel: "B", explanation: "Radix Sort with 5 passes (one per digit) processes 500,000 operations total vs Quick Sort's ~1.7M comparisons for 100K items.", vizData: [90210, 10001, 55555], vizSteps: [{ data: [90210, 10001, 55555], highlighted: [0, 1, 2], description: "Sort by ones digit" }, { data: [10001, 55555, 90210], highlighted: [0, 1, 2], description: "Sort by remaining digits" }, { data: [10001, 55555, 90210], sorted: [0, 1, 2], description: "ZIP codes sorted!" }] },
        { category: "math", scenario: "Radix Sort uses Counting Sort as a subroutine. If the input has n numbers with d digits in base b, what is the total time complexity?", options: [{ label: "A", text: "O(n log n)" }, { label: "B", text: "O(d \u00D7 (n + b))" }, { label: "C", text: "O(n \u00D7 d)" }, { label: "D", text: "O(b \u00D7 n)" }], correctLabel: "B", explanation: "Each of the d digit passes runs Counting Sort in O(n + b). Total: O(d \u00D7 (n + b)). For fixed-range integers, this can be O(n).", vizData: [3, 8, 10], vizSteps: [{ data: [3, 8, 10], highlighted: [0], description: "d = 3 digits" }, { data: [3, 8, 10], highlighted: [1], description: "n = 8 elements" }, { data: [3, 8, 10], sorted: [2], description: "b = 10 (decimal)" }] },
        { category: "science", scenario: "Genome researchers need to sort millions of DNA k-mers (fixed-length subsequences of length k). Radix sort is ideal because:", options: [{ label: "A", text: "DNA has only 4 characters (A,C,G,T)" }, { label: "B", text: "K-mers are always the same length" }, { label: "C", text: "Both A and B make digit-based sorting efficient" }, { label: "D", text: "Radix sort uses less memory than Quick Sort" }], correctLabel: "C", explanation: "With 4 characters (small base) and fixed length k (bounded digits), Radix Sort runs in O(4k \u00D7 n) which is linear and very fast for this use case.", vizData: [1, 3, 2, 0, 1], vizSteps: [{ data: [1, 3, 2, 0, 1], highlighted: [3], description: "A=0, C=1, G=2, T=3" }, { data: [0, 1, 1, 2, 3], sorted: [0, 1, 2, 3, 4], description: "Sorted DNA bases!" }] },
        { category: "logic", scenario: "Why must the subroutine used in Radix Sort be stable (not swap equal elements)?", options: [{ label: "A", text: "Stability doesn't matter for Radix Sort" }, { label: "B", text: "An unstable sort would scramble the ordering from previous digit passes" }, { label: "C", text: "Stable sorts are always faster" }, { label: "D", text: "It prevents integer overflow" }], correctLabel: "B", explanation: "Radix Sort relies on previous passes maintaining their relative order. An unstable sort (like Quick Sort) would destroy the ordering established by less-significant digits.", vizData: [21, 23, 31, 13], vizSteps: [{ data: [21, 23, 31, 13], highlighted: [0, 3], description: "Both end in 1: keep order" }, { data: [21, 31, 23, 13], highlighted: [1, 3], description: "Sort by tens: stable preserves order" }, { data: [13, 21, 23, 31], sorted: [0, 1, 2, 3], description: "Correct!" }] },
      ],
    },
  },
  {
    slug: "selection-sort",
    price: 10,
    name: "Selection Sort",
    category: "sorting",
    source: "known",
    description: "Repeatedly selects the minimum element from the unsorted portion and places it at the beginning.",
    timeComplexity: "O(n\u00B2)",
    spaceComplexity: "O(1)",
    difficulty: "easy",
    tags: ["comparison", "in-place", "unstable"],
    code: {
      pseudocode: `PROCEDURE SelectionSort(A)\n  n = LENGTH(A)\n  FOR i = 0 TO n-2 DO\n    minIdx = i\n    FOR j = i+1 TO n-1 DO\n      IF A[j] < A[minIdx] THEN minIdx = j END IF\n    END FOR\n    SWAP(A[i], A[minIdx])\n  END FOR\n  RETURN A\nEND PROCEDURE`,
      javascript: `function selectionSort(arr){\n  const n=arr.length;\n  for(let i=0;i<n-1;i++){\n    let min=i;\n    for(let j=i+1;j<n;j++) if(arr[j]<arr[min]) min=j;\n    [arr[i],arr[min]]=[arr[min],arr[i]];\n  }\n  return arr;\n}`,
      python: `def selection_sort(arr):\n    n=len(arr)\n    for i in range(n-1):\n        min_i=i\n        for j in range(i+1,n):\n            if arr[j]<arr[min_i]: min_i=j\n        arr[i],arr[min_i]=arr[min_i],arr[i]\n    return arr`,
      cpp: `void selectionSort(vector<int>& a){int n=a.size(); for(int i=0;i<n-1;i++){int m=i; for(int j=i+1;j<n;j++) if(a[j]<a[m]) m=j; swap(a[i],a[m]);}}`,
      java: `static void selectionSort(int[] a){int n=a.length; for(int i=0;i<n-1;i++){int m=i; for(int j=i+1;j<n;j++) if(a[j]<a[m]) m=j; int t=a[i];a[i]=a[m];a[m]=t;}}`
    },
    steps: [{data:[64,25,12,22,11],highlighted:[2,4],description:"Find minimum 11"},{data:[11,25,12,22,64],highlighted:[1,2],description:"Place next minimum"},{data:[11,12,22,25,64],sorted:[0,1,2,3,4],description:"Sorted"}],
    content: {
      whatItSolves: "Selection Sort orders a list by repeatedly finding the smallest remaining element and putting it in its final position. It's simple and does the minimum number of swaps.",
      inputOutput:[{input:"[64,25,12,22,11]",output:"[11,12,22,25,64]"}],
      howItWorks:"For each position i, scan the rest of the array to find the minimum, then swap it into position i. After i passes, the first i elements are sorted.",
      puzzles:[
        {category:"reality",scenario:"A coach picks the shortest remaining player one by one to line them up from shortest to tallest. Which algorithm is this?",options:[{label:"A",text:"Selection Sort"},{label:"B",text:"Bubble Sort"},{label:"C",text:"Merge Sort"},{label:"D",text:"Quick Sort"}],correctLabel:"A",explanation:"Selecting the minimum remaining each time is selection sort.",vizData:[5,2,4,1],vizSteps:[{data:[5,2,4,1],highlighted:[3],description:"Select min 1"},{data:[1,2,4,5],sorted:[0],description:"Place it first"}]},
        {category:"math",scenario:"How many swaps does selection sort make in the worst case for n elements?",options:[{label:"A",text:"O(n)"},{label:"B",text:"O(n^2)"},{label:"C",text:"O(log n)"},{label:"D",text:"O(1)"}],correctLabel:"A",explanation:"It makes at most n-1 swaps (one per pass), even though it does O(n^2) comparisons.",vizData:[3,2,1],vizSteps:[{data:[3,2,1],highlighted:[0,2],description:"Swap 3 and 1"},{data:[1,2,3],sorted:[0,1,2],description:"At most n-1 swaps"}]},
        {category:"science",scenario:"When memory writes are very expensive (e.g., flash memory), which property of selection sort is helpful?",options:[{label:"A",text:"Few swaps/writes"},{label:"B",text:"It is stable"},{label:"C",text:"It uses extra memory"},{label:"D",text:"It is recursive"}],correctLabel:"A",explanation:"Selection sort minimizes writes, making it useful when writes are costly.",vizData:[4,1,3,2],vizSteps:[{data:[4,1,3,2],highlighted:[0,1],description:"One swap per pass"},{data:[1,4,3,2],sorted:[0],description:"Minimal writes"}]},
        {category:"logic",scenario:"Is selection sort stable by default?",options:[{label:"A",text:"Yes, always"},{label:"B",text:"No, swapping can change equal elements' order"},{label:"C",text:"Only for numbers"},{label:"D",text:"Only when reversed"}],correctLabel:"B",explanation:"A long-distance swap can move an equal element past another equal element, breaking stability.",vizData:[2,2,1],vizSteps:[{data:[2,2,1],highlighted:[0,2],description:"Swap first 2 with 1"},{data:[1,2,2],sorted:[0],description:"Equal 2s may change order"}]}
      ]
    }
  },
  {
    slug:"heap-sort", price:20, name:"Heap Sort", category:"sorting", source:"known",
    description:"Builds a max-heap then repeatedly extracts the maximum to produce a sorted array.",
    timeComplexity:"O(n log n)", spaceComplexity:"O(1)", difficulty:"medium",
    tags:["heap","comparison","in-place","unstable"], featured:true,
    code:{pseudocode:`PROCEDURE HeapSort(A)\n  BUILD_MAX_HEAP(A)\n  FOR i = n-1 DOWN TO 1 DO\n    SWAP(A[0], A[i])\n    HEAPIFY(A, 0, i)\n  END FOR\nEND PROCEDURE`,
      javascript:`function heapSort(arr){const n=arr.length;const heapify=(n,i)=>{let l=2*i+1,r=2*i+2,largest=i;if(l<n&&arr[l]>arr[largest])largest=l;if(r<n&&arr[r]>arr[largest])largest=r;if(largest!==i){[arr[i],arr[largest]]=[arr[largest],arr[i]];heapify(n,largest);}};for(let i=Math.floor(n/2)-1;i>=0;i--)heapify(n,i);for(let i=n-1;i>0;i--){[arr[0],arr[i]]=[arr[i],arr[0]];heapify(i,0);}return arr;}`,
      python:`def heap_sort(arr):\n    n=len(arr)\n    def heapify(n,i):\n        largest=i;l=2*i+1;r=2*i+2\n        if l<n and arr[l]>arr[largest]: largest=l\n        if r<n and arr[r]>arr[largest]: largest=r\n        if largest!=i:\n            arr[i],arr[largest]=arr[largest],arr[i]; heapify(n,largest)\n    for i in range(n//2-1,-1,-1): heapify(n,i)\n    for i in range(n-1,0,-1):\n        arr[0],arr[i]=arr[i],arr[0]; heapify(i,0)\n    return arr`,
      cpp:`// Build max-heap, then swap root with end and heapify reduced heap.`,
      java:`// Build max-heap, then swap root with end and heapify reduced heap.`},
    steps:[{data:[4,10,3,5,1],highlighted:[1],description:"Build max-heap"},{data:[10,5,3,4,1],highlighted:[0,4],description:"Swap max to end"},{data:[1,3,4,5,10],sorted:[0,1,2,3,4],description:"Sorted"}],
    content:{whatItSolves:"Heap Sort gives guaranteed O(n log n) sorting in-place using a binary heap. It's great when consistent performance and low extra memory are needed.",inputOutput:[{input:"[4,10,3,5,1]",output:"[1,3,4,5,10]"}],howItWorks:"Build a max-heap so the largest element is at the root. Swap root with the last element, shrink the heap, and heapify the root. Repeat until sorted.",puzzles:[
      {category:"reality",scenario:"A priority emergency room always treats the most critical patient next. Which structure mirrors heap sort's core idea?",options:[{label:"A",text:"Queue"},{label:"B",text:"Max-heap / priority queue"},{label:"C",text:"Stack"},{label:"D",text:"Linked list"}],correctLabel:"B",explanation:"A max-heap always exposes the maximum-priority element at the root.",vizData:[4,10,3,5,1],vizSteps:[{data:[4,10,3,5,1],highlighted:[1],description:"Max at root"},{data:[10,5,3,4,1],sorted:[4],description:"Extract max repeatedly"}]},
      {category:"math",scenario:"What is heap sort's worst-case time?",options:[{label:"A",text:"O(n^2)"},{label:"B",text:"O(n log n)"},{label:"C",text:"O(n)"},{label:"D",text:"O(log n)"}],correctLabel:"B",explanation:"Building heap is O(n) and n extract/heapify operations cost O(log n) each.",vizData:[5,4,3,2,1],vizSteps:[{data:[5,4,3,2,1],highlighted:[0],description:"Heapify"},{data:[1,2,3,4,5],sorted:[0,1,2,3,4],description:"n log n total"}]},
      {category:"science",scenario:"On embedded systems with tight memory, why pick heap sort over merge sort?",options:[{label:"A",text:"Heap sort is in-place (O(1) extra space)"},{label:"B",text:"Heap sort uses more memory"},{label:"C",text:"Merge sort is in-place"},{label:"D",text:"Heap sort is stable"}],correctLabel:"A",explanation:"Heap sort sorts in-place, while merge sort needs O(n) extra space.",vizData:[3,1,2],vizSteps:[{data:[3,1,2],highlighted:[0],description:"Heap in array"},{data:[1,2,3],sorted:[0,1,2],description:"No extra array needed"}]},
      {category:"logic",scenario:"After building a max-heap, where is the largest element?",options:[{label:"A",text:"At a random leaf"},{label:"B",text:"At the root"},{label:"C",text:"At the last index"},{label:"D",text:"In the middle"}],correctLabel:"B",explanation:"Max-heap property guarantees the root is the maximum.",vizData:[1,5,3],vizSteps:[{data:[5,1,3],highlighted:[0],description:"Root is max"},{data:[3,1,5],sorted:[2],description:"Move to end"}]}]}
  }
];

