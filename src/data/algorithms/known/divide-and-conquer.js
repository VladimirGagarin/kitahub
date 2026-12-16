export const divideAndConquerAlgorithms = [
  {
    slug: "binary-search-recursive",
    name: "Binary Search (Recursive)",
    category: "divide-and-conquer",
    source: "known",
    price: 12,
    description: "A recursive divide-and-conquer form of binary search that halves the search space until the target is found.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(log n)",
    difficulty: "easy",
    tags: ["divide-and-conquer", "recursion", "sorted-input"],
    code: {
      pseudocode: `PROCEDURE BinarySearchRec(A, target, left, right)
  IF left > right THEN RETURN -1 END IF
  mid = FLOOR((left + right) / 2)
  IF A[mid] = target THEN RETURN mid
  ELSE IF A[mid] < target THEN
    RETURN BinarySearchRec(A, target, mid + 1, right)
  ELSE
    RETURN BinarySearchRec(A, target, left, mid - 1)
  END IF
END PROCEDURE`,
      javascript: `function binarySearchRec(arr, target, left=0, right=arr.length-1) {
  if (left > right) return -1;
  const mid = Math.floor((left + right) / 2);
  if (arr[mid] === target) return mid;
  if (arr[mid] < target) return binarySearchRec(arr, target, mid+1, right);
  return binarySearchRec(arr, target, left, mid-1);
}`,
      python: `def binary_search_rec(arr, target, left=0, right=None):
    if right is None: right = len(arr)-1
    if left > right: return -1
    mid = (left+right)//2
    if arr[mid]==target: return mid
    if arr[mid] < target: return binary_search_rec(arr,target,mid+1,right)
    return binary_search_rec(arr,target,left,mid-1)`,
      cpp: `int binarySearchRec(vector<int>& a,int t,int l,int r){
  if(l>r) return -1; int m=l+(r-l)/2;
  if(a[m]==t) return m; if(a[m]<t) return binarySearchRec(a,t,m+1,r);
  return binarySearchRec(a,t,l,m-1); }`,
      java: `static int binarySearchRec(int[] a,int t,int l,int r){
  if(l>r) return -1; int m=l+(r-l)/2;
  if(a[m]==t) return m; if(a[m]<t) return binarySearchRec(a,t,m+1,r);
  return binarySearchRec(a,t,l,m-1); }`
    },
    steps: [
      { data:[1,3,5,7,9,11,13], highlighted:[3], description:"Check middle" },
      { data:[1,3,5,7,9,11,13], highlighted:[5], description:"Recurse into right half" },
      { data:[1,3,5,7,9,11,13], highlighted:[4], sorted:[4], description:"Found target" }
    ],
    content: {
      whatItSolves: "Shows binary search in its pure divide-and-conquer recursive form: divide the array, conquer one half, combine trivially by returning the answer. Useful for teaching recursion and master theorem intuition.",
      inputOutput: [
        { input:"[1,3,5,7,9,11], target=9", output:"4" },
        { input:"[2,4,6,8], target=5", output:"-1" }
      ],
      howItWorks: "Compare target to middle. If equal return it. If target is larger, recurse on right half; if smaller, recurse on left half. Base case is an empty range.",
      puzzles: [
        { category:"reality", scenario:"You search a name in a sorted phone book by opening the middle, deciding left/right, and repeating on that half. What paradigm is this?", options:[{label:"A",text:"Greedy"},{label:"B",text:"Divide and Conquer"},{label:"C",text:"Backtracking"},{label:"D",text:"Randomized only"}], correctLabel:"B", explanation:"You divide the problem into a smaller subproblem (one half) and solve it recursively.", vizData:[1,2,3,4,5,6,7], vizSteps:[{data:[1,2,3,4,5,6,7],highlighted:[3],description:"Middle check"},{data:[1,2,3,4,5,6,7],highlighted:[5],description:"Recurse right"},{data:[1,2,3,4,5,6,7],sorted:[5],description:"Found"}]},
        { category:"math", scenario:"How many recursive calls for n=1024 in worst case (approx)?", options:[{label:"A",text:"1024"},{label:"B",text:"512"},{label:"C",text:"10"},{label:"D",text:"1"}], correctLabel:"C", explanation:"Each call halves n: 1024->512->...->1 takes about log2(1024)=10 steps.", vizData:[1024,512,256,128,64,32,16,8,4,2,1], vizSteps:[{data:[1024,512,256,128,64],highlighted:[0],description:"n=1024"},{data:[1024,512,256,128,64],highlighted:[1],description:"n=512"},{data:[1024,512,256,128,64],sorted:[4],description:"Down to 1 in ~10 calls"}]},
        { category:"science", scenario:"A balanced lab protocol halves the sample set each test. 256 samples, one target. How many tests max?", options:[{label:"A",text:"256"},{label:"B",text:"16"},{label:"C",text:"8"},{label:"D",text:"128"}], correctLabel:"C", explanation:"log2(256)=8.", vizData:[256,128,64,32,16,8,4,2,1], vizSteps:[{data:[256,128,64,32,16,8,4,2,1],highlighted:[0],description:"Start 256"},{data:[256,128,64,32,16,8,4,2,1],highlighted:[3],description:"Halving..."},{data:[256,128,64,32,16,8,4,2,1],sorted:[8],description:"8 tests max"}]},
        { category:"logic", scenario:"What is the base case?", options:[{label:"A",text:"left > right"},{label:"B",text:"array is sorted"},{label:"C",text:"mid == 0 always"},{label:"D",text:"n is even"}], correctLabel:"A", explanation:"When the search range is empty, the target is not present.", vizData:[1,3,5], vizSteps:[{data:[1,3,5],highlighted:[1],description:"Check mid"},{data:[1,3,5],highlighted:[2],description:"Narrow range"},{data:[1,3,5],sorted:[],description:"Empty range => not found"}]}
      ]
    }
  },
  {
    slug: "merge-sort-dnc",
    name: "Merge Sort (Divide & Conquer)",
    category: "divide-and-conquer",
    source: "known",
    price: 16,
    description: "Classic divide-and-conquer sorting: split array in half, recursively sort halves, then merge.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    difficulty: "medium",
    tags: ["divide-and-conquer", "sorting", "stable", "recursion"],
    code: {
      pseudocode: `PROCEDURE MergeSort(A)
  IF LENGTH(A) <= 1 THEN RETURN A END IF
  mid = FLOOR(LENGTH(A)/2)
  left = MergeSort(A[0:mid])
  right = MergeSort(A[mid:])
  RETURN Merge(left, right)
END PROCEDURE`,
      javascript: `function mergeSort(arr){ if(arr.length<=1) return arr; const mid=Math.floor(arr.length/2);
  const left=mergeSort(arr.slice(0,mid)); const right=mergeSort(arr.slice(mid));
  const out=[]; let i=0,j=0; while(i<left.length&&j<right.length) out.push(left[i]<=right[j]?left[i++]:right[j++]);
  return out.concat(left.slice(i)).concat(right.slice(j)); }`,
      python: `def merge_sort(arr):
    if len(arr)<=1: return arr
    mid=len(arr)//2
    left=merge_sort(arr[:mid]); right=merge_sort(arr[mid:])
    res=[]; i=j=0
    while i<len(left) and j<len(right):
        if left[i]<=right[j]: res.append(left[i]); i+=1
        else: res.append(right[j]); j+=1
    return res+left[i:]+right[j:]`,
      cpp: `// Recursively split and merge using temp arrays.`,
      java: `// Recursively split and merge using temp arrays.`
    },
    steps: [
      { data:[38,27,43,3], highlighted:[0,1,2,3], description:"Divide into halves" },
      { data:[27,38,3,43], highlighted:[0,1], description:"Sort halves recursively" },
      { data:[3,27,38,43], sorted:[0,1,2,3], description:"Merge sorted halves" }
    ],
    content: {
      whatItSolves: "Merge Sort guarantees O(n log n) sorting by splitting work evenly and merging in linear time. It's stable and predictable, unlike quicksort's worst case.",
      inputOutput: [
        { input:"[38,27,43,3,9,82,10]", output:"[3,9,10,27,38,43,82]" },
        { input:"[5,2,4,6,1,3]", output:"[1,2,3,4,5,6]" }
      ],
      howItWorks: "Divide the array into two halves until size 1. Then merge pairs of sorted halves by repeatedly taking the smaller front element. The merge step combines two sorted lists into one sorted list.",
      puzzles: [
        { category:"reality", scenario:"You have two sorted piles of exam papers and need one sorted pile. What's the efficient way?", options:[{label:"A",text:"Mix randomly then sort"},{label:"B",text:"Repeatedly take the smaller top paper from either pile"},{label:"C",text:"Sort each pile again"},{label:"D",text:"Discard one pile"}], correctLabel:"B", explanation:"Merging two sorted lists by comparing fronts is linear time and is the merge step of merge sort.", vizData:[1,4,7,2,3,6], vizSteps:[{data:[1,4,7,2,3,6],highlighted:[0,3],description:"Compare fronts 1 and 2"},{data:[1,4,7,2,3,6],highlighted:[0,4],description:"Take 1,2 then compare 4 and 3"},{data:[1,2,3,4,6,7],sorted:[0,1,2,3,4,5],description:"Merged in order"}]},
        { category:"math", scenario:"Merge sort recurrence is T(n)=2T(n/2)+n. What is T(n)?", options:[{label:"A",text:"O(n)"},{label:"B",text:"O(n log n)"},{label:"C",text:"O(n^2)"},{label:"D",text:"O(log n)"}], correctLabel:"B", explanation:"Master theorem / recursion tree gives n work per level and log n levels.", vizData:[8,4,2,1], vizSteps:[{data:[8,4,2,1],highlighted:[0],description:"Level 0: n work"},{data:[8,4,2,1],highlighted:[1],description:"Level 1: 2*(n/2) work"},{data:[8,4,2,1],sorted:[3],description:"log n levels => n log n"}]},
        { category:"science", scenario:"Sorting large genomic datasets where worst-case guarantees matter — which property makes merge sort attractive?", options:[{label:"A",text:"Unstable but fast on average"},{label:"B",text:"Guaranteed O(n log n) and stable"},{label:"C",text:"O(1) space always"},{label:"D",text:"Only works on small arrays"}], correctLabel:"B", explanation:"Merge sort's worst-case bound and stability are valuable for reliable pipelines.", vizData:[5,2,4,1], vizSteps:[{data:[5,2,4,1],highlighted:[0,1],description:"Split"},{data:[2,5,1,4],highlighted:[0,1],description:"Sort halves"},{data:[1,2,4,5],sorted:[0,1,2,3],description:"Stable merge"}]},
        { category:"logic", scenario:"Why is merge sort called divide-and-conquer?", options:[{label:"A",text:"It picks a pivot randomly"},{label:"B",text:"It splits the problem, solves subproblems, merges results"},{label:"C",text:"It uses a greedy choice"},{label:"D",text:"It tries all permutations"}], correctLabel:"B", explanation:"It divides into halves, conquers by sorting recursively, and combines by merging.", vizData:[4,3,2,1],vizSteps:[{data:[4,3,2,1],highlighted:[0,1],description:"Divide"},{data:[3,4,1,2],highlighted:[0,1],description:"Conquer"},{data:[1,2,3,4],sorted:[0,1,2,3],description:"Combine (merge)"}]}
      ]
    }
  }
];
