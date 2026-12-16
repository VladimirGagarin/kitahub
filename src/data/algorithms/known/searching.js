export const searchingAlgorithms = [
  {
    slug: "binary-search",
    price: 12,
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
    content: {
      whatItSolves:
        "Binary Search solves the problem of finding a specific value in a sorted collection. Instead of checking every element one by one, it jumps to the middle, decides whether the target lies in the left or right half, and repeats—cutting the search space in half each time. This makes it dramatically faster than scanning every element, especially for large datasets.",
      inputOutput: [
        { input: "arr=[2, 5, 8, 12, 16, 23, 38], target=16", output: "4 (index)" },
        { input: "arr=[2, 5, 8, 12, 16, 23, 38], target=7", output: "-1 (not found)" },
      ],
      howItWorks:
        "Start with two pointers at the beginning and end of the sorted array. Calculate the middle index. If the middle element equals the target, return the index. If the middle element is smaller than the target, discard the left half by moving the left pointer past the middle. If the middle element is larger, discard the right half by moving the right pointer before the middle. Repeat until the target is found or the search space is empty.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "You are the librarian at a massive city library with 10,000 books shelved alphabetically by author last name. A patron asks for a book by 'Martinez.' Instead of pulling every book off the shelf from the beginning, you open the catalog in the middle, see that the midpoint author is 'Hernandez' (alphabetically before 'Martinez'), and immediately discard the entire A-H section. You then split the remaining I-Z section, find 'Park' at the new midpoint (after Martinez alphabetically), and narrow to the P-M range. On the next check you land right on 'Martinez.' How many lookups did you perform to find a book among 10,000?",
          options: [
            { label: "A", text: "10,000 lookups (checked every book)" },
            { label: "B", text: "100 lookups" },
            { label: "C", text: "About 14 lookups" },
            { label: "D", text: "About 5,000 lookups" },
          ],
          correctLabel: "C",
          explanation:
            "Binary search on 10,000 items requires at most log₂(10000) ≈ 14 comparisons. Each step halves the remaining candidates, so you go from 10,000 to 5,000 to 2,500 to 1,250… all the way down to 1. That is the power of divide-and-conquer.",
          vizData: [3, 7, 11, 15, 19, 23, 27],
          vizSteps: [
            { data: [3, 7, 11, 15, 19, 23, 27], highlighted: [3], i: 0, j: 6, description: "Check middle element 15" },
            { data: [3, 7, 11, 15, 19, 23, 27], highlighted: [5], i: 4, j: 6, description: "Target > 15, search right half" },
            { data: [3, 7, 11, 15, 19, 23, 27], highlighted: [5], sorted: [5], description: "Found 23 at index 5!" },
          ],
        },
        {
          category: "math",
          scenario:
            "You have a sorted list of prime numbers: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]. You want to determine if 17 is prime by checking whether it exists in this list. You start at the middle element (index 4, value 11). Since 17 > 11, you search the right half. The new midpoint is index 7 (value 19). Since 17 < 19, you search the left half of that range. The midpoint is now index 5 (value 13). Since 17 > 13, you move right. The midpoint is index 6 (value 17) — match found! How many comparisons did you make?",
          options: [
            { label: "A", text: "10 comparisons (checked every prime)" },
            { label: "B", text: "4 comparisons" },
            { label: "C", text: "7 comparisons" },
            { label: "D", text: "2 comparisons" },
          ],
          correctLabel: "B",
          explanation:
            "You made 4 comparisons: 17 vs 11, 17 vs 19, 17 vs 13, and finally 17 vs 17. Binary search on 10 elements needs at most log₂(10) ≈ 4 steps, which matches perfectly.",
          vizData: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29],
          vizSteps: [
            { data: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], highlighted: [4], i: 0, j: 9, description: "Check mid: 11 (target 17 > 11)" },
            { data: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], highlighted: [7], i: 5, j: 9, description: "Check mid: 19 (target 17 < 19)" },
            { data: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], highlighted: [5], i: 5, j: 6, description: "Check mid: 13 (target 17 > 13)" },
            { data: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], highlighted: [6], sorted: [6], description: "Found 17 at index 6!" },
          ],
        },
        {
          category: "science",
          scenario:
            "A biologist has a sorted list of DNA fragment lengths measured in base pairs: [120, 250, 380, 410, 560, 690, 780, 850, 920, 1000]. She needs to find the fragment of length 690 to run a gel electrophoresis comparison. She uses binary search: first check midpoint (index 4, value 560) — 690 is larger, so she searches right. Next midpoint (index 7, value 850) — 690 is smaller, so she searches left. Next midpoint (index 5, value 690) — exact match! How many probe measurements did she save compared to linear search?",
          options: [
            { label: "A", text: "She saved 0 measurements — linear and binary search are the same here" },
            { label: "B", text: "She saved 3 measurements (linear would need 6, binary only 3)" },
            { label: "C", text: "She saved 7 measurements" },
            { label: "D", text: "She saved 9 measurements" },
          ],
          correctLabel: "B",
          explanation:
            "Linear search would need to check elements 0 through 5 (6 comparisons) to find 690 at index 5. Binary search found it in 3 comparisons (checking indices 4, 7, then 5). That's 3 fewer probes — important when each measurement uses expensive reagents.",
          vizData: [120, 250, 380, 410, 560, 690, 780, 850],
          vizSteps: [
            { data: [120, 250, 380, 410, 560, 690, 780, 850], highlighted: [4], i: 0, j: 7, description: "Check mid: 560 (target 690 > 560)" },
            { data: [120, 250, 380, 410, 560, 690, 780, 850], highlighted: [6], i: 5, j: 7, description: "Check mid: 780 (target 690 < 780)" },
            { data: [120, 250, 380, 410, 560, 690, 780, 850], highlighted: [5], sorted: [5], description: "Found 690 at index 5!" },
          ],
        },
        {
          category: "logic",
          scenario:
            "You have an array [3, 9, 1, 7, 5, 8] and you run binary search for the value 7. The first midpoint is index 2 (value 1). Since 7 > 1, you move left to index 4 (value 5). Since 7 > 5, you move left again to index 5 (value 8). Since 7 < 8, you move right but the search range is now empty. Binary search returns -1, even though 7 is clearly in the array at index 3. What went wrong?",
          options: [
            { label: "A", text: "Binary search is too slow for small arrays" },
            { label: "B", text: "The array was not sorted, so the halving logic produced incorrect bounds" },
            { label: "C", text: "The midpoint calculation had an off-by-one error" },
            { label: "D", text: "Binary search cannot handle odd numbers" },
          ],
          correctLabel: "B",
          explanation:
            "Binary search relies entirely on the array being sorted. When it sees 1 at the midpoint and decides the target must be in the right half, that assumption is only valid if everything to the left is smaller and everything to the right is larger. With an unsorted array, those guarantees break down and the algorithm skips over valid candidates.",
          vizData: [3, 9, 1, 7, 5, 8],
          vizSteps: [
            { data: [3, 9, 1, 7, 5, 8], highlighted: [2], i: 0, j: 5, description: "Check mid index 2: value 1 — target 7 > 1, go right" },
            { data: [3, 9, 1, 7, 5, 8], highlighted: [4], i: 3, j: 5, description: "Check mid index 4: value 5 — target 7 > 5, go right" },
            { data: [3, 9, 1, 7, 5, 8], highlighted: [5], i: 5, j: 5, description: "Check mid index 5: value 8 — target 7 < 8, go left" },
            { data: [3, 9, 1, 7, 5, 8], highlighted: [], sorted: [], description: "Search space empty — returns -1 (7 missed at index 3!)" },
          ],
        },
      ],
    },
  },
  {
    slug: "linear-search",
    price: 10,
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
    content: {
      whatItSolves:
        "Linear Search solves the problem of finding a specific value in any collection — sorted or unsorted. It walks through each element from the beginning, one at a time, until it either finds a match or reaches the end. It is the simplest search strategy and requires no assumptions about the data's order, making it universally applicable.",
      inputOutput: [
        { input: "arr=[4, 2, 7, 1, 9, 3], target=7", output: "2 (index)" },
        { input: "arr=[4, 2, 7, 1, 9, 3], target=5", output: "-1 (not found)" },
      ],
      howItWorks:
        "Start at the first element (index 0). Compare it to the target. If it matches, return the current index. If not, move to the next element and repeat. Continue until you either find the target or exhaust every element in the array, in which case return -1 to indicate the target is not present.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "You are looking for your friend's phone number in an unsorted pile of business cards on your desk. There are 12 cards scattered randomly. You pick up the first card, read the name — not your friend. You set it aside and check the next one, and the next. After checking all 12 cards, you either find your friend's card or confirm it's not in the pile. What is the worst-case number of cards you must check?",
          options: [
            { label: "A", text: "6 cards (half the pile)" },
            { label: "B", text: "3 cards (one quarter)" },
            { label: "C", text: "All 12 cards" },
            { label: "D", text: "1 card (lucky first pick)" },
          ],
          correctLabel: "C",
          explanation:
            "In the worst case with linear search, the target is either the very last element or not in the collection at all. You must check every single card — all 12 — before you can be certain. That is the fundamental limitation of linear search on unsorted data.",
          vizData: [5, 3, 8, 1, 9, 4],
          vizSteps: [
            { data: [5, 3, 8, 1, 9, 4], highlighted: [0], i: 0, description: "Check index 0: value 5 — not a match" },
            { data: [5, 3, 8, 1, 9, 4], highlighted: [1], i: 1, description: "Check index 1: value 3 — not a match" },
            { data: [5, 3, 8, 1, 9, 4], highlighted: [2], i: 2, description: "Check index 2: value 8 — not a match" },
            { data: [5, 3, 8, 1, 9, 4], highlighted: [3], sorted: [3], i: 3, description: "Check index 3: value 1 — found!" },
          ],
        },
        {
          category: "math",
          scenario:
            "A student has a shuffled deck of number cards: [14, 6, 22, 9, 3, 17]. The teacher asks: 'Is the number 17 in your deck?' The student compares each card from left to right: 14 ≠ 17, 6 ≠ 17, 22 ≠ 17, 9 ≠ 17, 3 ≠ 17, 17 = 17! The student found it on the last comparison. In a deck of 6 cards, what is the probability that linear search finds the target on the very first check?",
          options: [
            { label: "A", text: "100% (always finds it first)" },
            { label: "B", text: "50% (half the time)" },
            { label: "C", text: "1 out of 6 (about 16.7%)" },
            { label: "D", text: "0% (never finds it first)" },
          ],
          correctLabel: "C",
          explanation:
            "If the target exists in the array and the data is randomly ordered, there is a 1-in-n chance it sits at index 0. For 6 elements, that is 1/6 ≈ 16.7%. Linear search has no way to skip ahead, so the position of the target directly determines how many comparisons are needed.",
          vizData: [14, 6, 22, 9, 3, 17],
          vizSteps: [
            { data: [14, 6, 22, 9, 3, 17], highlighted: [0], i: 0, description: "Check index 0: 14 ≠ 17" },
            { data: [14, 6, 22, 9, 3, 17], highlighted: [1], i: 1, description: "Check index 1: 6 ≠ 17" },
            { data: [14, 6, 22, 9, 3, 17], highlighted: [2], i: 2, description: "Check index 2: 22 ≠ 17" },
            { data: [14, 6, 22, 9, 3, 17], highlighted: [3], i: 3, description: "Check index 3: 9 ≠ 17" },
            { data: [14, 6, 22, 9, 3, 17], highlighted: [4], i: 4, description: "Check index 4: 3 ≠ 17" },
            { data: [14, 6, 22, 9, 3, 17], highlighted: [5], sorted: [5], i: 5, description: "Check index 5: 17 = 17 — found!" },
          ],
        },
        {
          category: "science",
          scenario:
            "A doctor is reviewing a list of patient symptoms from a morning clinic session: ['fever', 'cough', 'headache', 'nausea', 'fatigue', 'chest pain', 'dizziness']. A nurse asks: 'Do we have any patient with nausea today?' The doctor scans the list from the top: fever — no, cough — no, headache — no, nausea — yes! She found it at position 3 (0-indexed). If the list had 200 symptoms instead of 7, how many checks would linear search require in the worst case?",
          options: [
            { label: "A", text: "About 100 checks" },
            { label: "B", text: "About 7 checks" },
            { label: "C", text: "All 200 checks" },
            { label: "D", text: "About 14 checks" },
          ],
          correctLabel: "C",
          explanation:
            "Linear search always examines elements sequentially from index 0. In the worst case (target at the last position or absent), it must check every one of the 200 elements. There is no shortcut — that is why linear search is O(n).",
          vizData: ['fever', 'cough', 'headache', 'nausea', 'fatigue', 'chest pain'],
          vizSteps: [
            { data: ['fever', 'cough', 'headache', 'nausea', 'fatigue', 'chest pain'], highlighted: [0], i: 0, description: "Check: 'fever' ≠ 'nausea'" },
            { data: ['fever', 'cough', 'headache', 'nausea', 'fatigue', 'chest pain'], highlighted: [1], i: 1, description: "Check: 'cough' ≠ 'nausea'" },
            { data: ['fever', 'cough', 'headache', 'nausea', 'fatigue', 'chest pain'], highlighted: [2], i: 2, description: "Check: 'headache' ≠ 'nausea'" },
            { data: ['fever', 'cough', 'headache', 'nausea', 'fatigue', 'chest pain'], highlighted: [3], sorted: [3], i: 3, description: "Check: 'nausea' = 'nausea' — found!" },
          ],
        },
        {
          category: "logic",
          scenario:
            "You run linear search twice on the same array [4, 11, 23, 6, 17]. The first time you search for 4 and it takes 1 comparison. The second time you search for 17 and it takes 5 comparisons. If you search for a value not in the array, it also takes 5 comparisons. Which statement is always true regardless of array size n?",
          options: [
            { label: "A", text: "Linear search always takes exactly n comparisons" },
            { label: "B", text: "The best case is 1 comparison (target is the first element)" },
            { label: "C", text: "The worst case is n/2 comparisons" },
            { label: "D", text: "Linear search always takes the same number of comparisons for any target" },
          ],
          correctLabel: "B",
          explanation:
            "The best case for linear search occurs when the target is the very first element — only 1 comparison needed. The worst case is when the target is the last element or not present at all, requiring n comparisons. The worst case is O(n), not n/2. Each option's position directly determines how many comparisons are made.",
          vizData: [4, 11, 23, 6, 17],
          vizSteps: [
            { data: [4, 11, 23, 6, 17], highlighted: [0], i: 0, description: "Best case: target 4 found at index 0 — 1 comparison" },
            { data: [4, 11, 23, 6, 17], highlighted: [4], i: 4, description: "Worst case: target 17 found at index 4 — 5 comparisons" },
            { data: [4, 11, 23, 6, 17], highlighted: [0, 1, 2, 3, 4], i: 4, description: "Target 99 not found — must check all 5 elements" },
          ],
        },
      ],
    },
  },
  {
    slug: "jump-search",
    price: 10,
    name: "Jump Search",
    category: "searching",
    source: "known",
    description: "Searches a sorted array by jumping ahead fixed blocks, then linearly scanning within the identified block.",
    timeComplexity: "O(sqrt(n))",
    spaceComplexity: "O(1)",
    difficulty: "easy",
    tags: ["sorted-input", "block-search"],
    code: {
      pseudocode: `PROCEDURE JumpSearch(A, target)
  n = LENGTH(A); step = FLOOR(SQRT(n)); prev = 0
  WHILE A[MIN(step,n)-1] < target DO
    prev = step; step = step + FLOOR(SQRT(n))
    IF prev >= n THEN RETURN -1 END IF
  END WHILE
  FOR i = prev TO MIN(step,n)-1 DO
    IF A[i] = target THEN RETURN i END IF
  END FOR
  RETURN -1
END PROCEDURE`,
      javascript: `function jumpSearch(arr, target) {
  const n = arr.length; let step = Math.floor(Math.sqrt(n)); let prev = 0;
  while (arr[Math.min(step, n) - 1] < target) { prev = step; step += Math.floor(Math.sqrt(n)); if (prev >= n) return -1; }
  for (let i = prev; i < Math.min(step, n); i++) if (arr[i] === target) return i;
  return -1;
}`,
      python: `import math
def jump_search(arr, target):
    n=len(arr); step=int(math.sqrt(n)); prev=0
    while arr[min(step,n)-1] < target:
        prev=step; step+=int(math.sqrt(n))
        if prev>=n: return -1
    for i in range(prev, min(step,n)):
        if arr[i]==target: return i
    return -1`,
      cpp: `int jumpSearch(vector<int>& a,int t){int n=a.size(),step=sqrt(n),prev=0; while(a[min(step,n)-1]<t){prev=step; step+=sqrt(n); if(prev>=n) return -1;} for(int i=prev;i<min(step,n);i++) if(a[i]==t) return i; return -1;`,
      java: `static int jumpSearch(int[] a,int t){int n=a.length,step=(int)Math.sqrt(n),prev=0; while(a[Math.min(step,n)-1]<t){prev=step; step+=(int)Math.sqrt(n); if(prev>=n) return -1;} for(int i=prev;i<Math.min(step,n);i++) if(a[i]==t) return i; return -1;}`
    },
    steps: [
      { data:[0,1,1,2,3,5,8,13,21,34,55,89], highlighted:[3,7,11], description:"Jump by blocks of size 3" },
      { data:[0,1,1,2,3,5,8,13,21,34,55,89], highlighted:[8,9], description:"Linear scan inside block" },
      { data:[0,1,1,2,3,5,8,13,21,34,55,89], highlighted:[9], sorted:[9], description:"Found target" }
    ],
    content: {
      whatItSolves: "Jump Search finds an element in a sorted array faster than linear search by skipping ahead in fixed-size blocks, then scanning only one block.",
      inputOutput: [{input:"[0,1,1,2,3,5,8,13,21,34,55,89], target=34", output:"9"},{input:"[1,2,3,4,5], target=6", output:"-1"}],
      howItWorks: "Pick block size m (often sqrt(n)). Jump indices 0,m,2m,... until a value >= target or end. Then linearly scan the previous block. Optimal block size is sqrt(n).",
      puzzles: [
        {category:"reality",scenario:"A dictionary has 1000 pages. You flip 32 pages at a time until you pass the word, then flip back one block and scan page by page. What is this?",options:[{label:"A",text:"Binary Search"},{label:"B",text:"Jump Search"},{label:"C",text:"Linear Search"},{label:"D",text:"Hashing"}],correctLabel:"B",explanation:"Jumping fixed blocks then scanning locally is jump search; block size sqrt(1000) ~= 32 is optimal.",vizData:[1,4,7,10,13,16],vizSteps:[{data:[1,4,7,10,13,16],highlighted:[2],description:"Jump to index 2"},{data:[1,4,7,10,13,16],highlighted:[4],description:"Jump past target"},{data:[1,4,7,10,13,16],sorted:[3],description:"Scan block, find 10"}]},
        {category:"math",scenario:"For n=100 sorted elements, optimal jump size is?",options:[{label:"A",text:"10"},{label:"B",text:"50"},{label:"C",text:"1"},{label:"D",text:"100"}],correctLabel:"A",explanation:"Optimal jump size is sqrt(n) = sqrt(100) = 10, balancing jumps and linear scan.",vizData:[100,10],vizSteps:[{data:[100,10],highlighted:[0],description:"n=100"},{data:[100,10],sorted:[1],description:"sqrt(100)=10"}]},
        {category:"science",scenario:"A sensor log is sorted by timestamp. You can skip-read chunks cheaply but random access is costly. Why might jump search help?",options:[{label:"A",text:"It uses sequential jumps then a small local scan"},{label:"B",text:"It needs random midpoints only"},{label:"C",text:"It sorts the log"},{label:"D",text:"It uses hashing"}],correctLabel:"A",explanation:"Jump search accesses data in forward jumps, which can be friendlier than binary search's random jumps on some storage.",vizData:[1,2,3,4,5,6],vizSteps:[{data:[1,2,3,4,5,6],highlighted:[2],description:"Jump forward"},{data:[1,2,3,4,5,6],highlighted:[4],description:"Next jump"},{data:[1,2,3,4,5,6],sorted:[3],description:"Local scan"}]},
        {category:"logic",scenario:"When is jump search worse than binary search?",options:[{label:"A",text:"When array is sorted and random access is cheap"},{label:"B",text:"When array is unsorted"},{label:"C",text:"Never"},{label:"D",text:"When n is 1"}],correctLabel:"A",explanation:"Binary search is O(log n) vs jump search O(sqrt(n)) when random access is cheap; jump search is mainly useful when backward jumps are costly.",vizData:[10,3],vizSteps:[{data:[10,3],highlighted:[0],description:"O(sqrt(n)) steps"},{data:[10,3],highlighted:[1],description:"O(log n) better here"}]}
      ]
    }
  },
  {
    slug: "interpolation-search",
    price: 14,
    name: "Interpolation Search",
    category: "searching",
    source: "known",
    description: "An improved binary search for uniformly distributed sorted data that estimates the target position by value.",
    timeComplexity: "O(log log n)",
    spaceComplexity: "O(1)",
    difficulty: "medium",
    tags: ["sorted-input", "uniform-distribution", "probing"],
    code: {
      pseudocode: `PROCEDURE InterpolationSearch(A, target)
  lo = 0; hi = LENGTH(A)-1
  WHILE lo <= hi AND target >= A[lo] AND target <= A[hi] DO
    IF A[lo] = A[hi] THEN IF A[lo]=target RETURN lo ELSE RETURN -1 END IF
    pos = lo + FLOOR((target-A[lo])*(hi-lo)/(A[hi]-A[lo]))
    IF A[pos] = target THEN RETURN pos
    ELSE IF A[pos] < target THEN lo = pos+1
    ELSE hi = pos-1 END IF
  END WHILE
  RETURN -1
END PROCEDURE`,
      javascript: `function interpolationSearch(arr, target){ let lo=0,hi=arr.length-1; while(lo<=hi && target>=arr[lo] && target<=arr[hi]){ if(arr[lo]===arr[hi]) return arr[lo]===target?lo:-1; const pos=lo+Math.floor(((target-arr[lo])*(hi-lo))/(arr[hi]-arr[lo])); if(arr[pos]===target) return pos; if(arr[pos]<target) lo=pos+1; else hi=pos-1; } return -1; }`,
      python: `def interpolation_search(arr,target):
    lo,hi=0,len(arr)-1
    while lo<=hi and target>=arr[lo] and target<=arr[hi]:
        if arr[lo]==arr[hi]: return lo if arr[lo]==target else -1
        pos=lo+((target-arr[lo])*(hi-lo)//(arr[hi]-arr[lo]))
        if arr[pos]==target: return pos
        if arr[pos]<target: lo=pos+1
        else: hi=pos-1
    return -1`,
      cpp: `int interpolationSearch(vector<int>& a,int t){int lo=0,hi=a.size()-1; while(lo<=hi&&t>=a[lo]&&t<=a[hi]){ if(a[lo]==a[hi]) return a[lo]==t?lo:-1; int pos=lo+((double)(t-a[lo])*(hi-lo)/(a[hi]-a[lo])); if(a[pos]==t) return pos; if(a[pos]<t) lo=pos+1; else hi=pos-1;} return -1;`,
      java: `static int interpolationSearch(int[] a,int t){int lo=0,hi=a.length-1; while(lo<=hi&&t>=a[lo]&&t<=a[hi]){ if(a[lo]==a[hi]) return a[lo]==t?lo:-1; int pos=lo+((t-a[lo])*(hi-lo))/(a[hi]-a[lo]); if(a[pos]==t) return pos; if(a[pos]<t) lo=pos+1; else hi=pos-1;} return -1;}`
    },
    steps:[{data:[10,20,30,40,50,60,70],highlighted:[4],description:"Estimate position by value"},{data:[10,20,30,40,50,60,70],highlighted:[4],sorted:[4],description:"Found in one probe"}],
    content:{
      whatItSolves:"Interpolation Search speeds up search on uniformly distributed sorted arrays by guessing where the target should be, like looking up a name in a phone book.",
      inputOutput:[{input:"[10,20,30,40,50], target=40",output:"3"},{input:"[1,3,5,7,9], target=4",output:"-1"}],
      howItWorks:"Instead of always checking the middle, estimate position using linear interpolation: pos = lo + (target-arr[lo])*(hi-lo)/(arr[hi]-arr[lo]). Then narrow range like binary search.",
      puzzles:[
        {category:"reality",scenario:"Looking for 'Smith' in a phone book, you open near the end of S section, not the middle. Which search mimics this?",options:[{label:"A",text:"Linear Search"},{label:"B",text:"Interpolation Search"},{label:"C",text:"DFS"},{label:"D",text:"Bubble Sort"}],correctLabel:"B",explanation:"Interpolation search estimates position based on value distribution, like human dictionary lookup.",vizData:[10,20,30,40,50],vizSteps:[{data:[10,20,30,40,50],highlighted:[3],description:"Target 40 estimated near index 3"},{data:[10,20,30,40,50],sorted:[3],description:"Found quickly"}]},
        {category:"math",scenario:"For uniformly distributed data, average time complexity is?",options:[{label:"A",text:"O(log log n)"},{label:"B",text:"O(n)"},{label:"C",text:"O(1)"},{label:"D",text:"O(n log n)"}],correctLabel:"A",explanation:"Uniform distribution gives expected O(log log n) probes, better than binary search's O(log n).",vizData:[1000],vizSteps:[{data:[1000],highlighted:[0],description:"Large uniform array"},{data:[1000],sorted:[0],description:"Very few probes on average"}]},
        {category:"science",scenario:"Sensor readings are evenly spaced temperatures 0..100. Why is interpolation search good here?",options:[{label:"A",text:"Values are uniformly distributed"},{label:"B",text:"Data is unsorted"},{label:"C",text:"Values are random strings"},{label:"D",text:"It works only on graphs"}],correctLabel:"A",explanation:"Uniform distribution makes the position estimate accurate.",vizData:[0,25,50,75,100],vizSteps:[{data:[0,25,50,75,100],highlighted:[3],description:"Looking for 75 -> estimate 75%"},{data:[0,25,50,75,100],sorted:[3],description:"Direct hit"}]},
        {category:"logic",scenario:"What's the worst case for interpolation search?",options:[{label:"A",text:"O(log n)"},{label:"B",text:"O(n) when distribution is highly skewed"},{label:"C",text:"O(1)"},{label:"D",text:"O(n^2)"}],correctLabel:"B",explanation:"Skewed data (e.g. 1,2,3,4,10000) makes estimates poor, degrading to linear-like behavior.",vizData:[1,2,3,4,10000],vizSteps:[{data:[1,2,3,4,10000],highlighted:[0],description:"Skewed values mislead estimate"},{data:[1,2,3,4,10000],highlighted:[1],description:"Many bad probes"}]}
      ]
    }
  }

];
