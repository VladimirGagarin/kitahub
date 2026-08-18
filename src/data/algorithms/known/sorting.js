export const sortingAlgorithms = [
  {
    slug: "bubble-sort",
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
  },
  {
    slug: "quick-sort",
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
  },
  {
    slug: "merge-sort",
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
  },
];
