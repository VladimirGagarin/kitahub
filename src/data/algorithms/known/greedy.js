export const greedyAlgorithms = [
  {
    slug: "activity-selection",
    name: "Activity Selection",
    category: "greedy",
    source: "known",
    price: 14,
    description: "Selects the maximum number of non-overlapping activities by always picking the next activity that finishes earliest.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(1)",
    difficulty: "easy",
    tags: ["greedy", "scheduling", "intervals"],
    code: {
      pseudocode: `PROCEDURE ActivitySelection(activities)
  SORT activities by finish time
  selected = [activities[0]]
  lastFinish = activities[0].finish
  FOR i = 1 TO n-1 DO
    IF activities[i].start >= lastFinish THEN
      APPEND activities[i] TO selected
      lastFinish = activities[i].finish
    END IF
  END FOR
  RETURN selected
END PROCEDURE`,
      javascript: `function activitySelection(activities) {
  const sorted = [...activities].sort((a,b)=>a.finish-b.finish);
  const selected = [sorted[0]];
  let lastFinish = sorted[0].finish;
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i].start >= lastFinish) {
      selected.push(sorted[i]);
      lastFinish = sorted[i].finish;
    }
  }
  return selected;
}`,
      python: `def activity_selection(activities):
    activities = sorted(activities, key=lambda x: x[1])
    selected = [activities[0]]
    last_finish = activities[0][1]
    for start, finish in activities[1:]:
        if start >= last_finish:
            selected.append((start, finish))
            last_finish = finish
    return selected`,
      cpp: `vector<pair<int,int>> activitySelection(vector<pair<int,int>> a){
  sort(a.begin(),a.end(),[](auto &x,auto &y){return x.second<y.second;});
  vector<pair<int,int>> sel; sel.push_back(a[0]); int last=a[0].second;
  for(int i=1;i<a.size();i++){ if(a[i].first>=last){ sel.push_back(a[i]); last=a[i].second; } }
  return sel; }`,
      java: `static List<int[]> activitySelection(int[][] acts){
  Arrays.sort(acts,(a,b)->a[1]-b[1]);
  List<int[]> sel=new ArrayList<>(); sel.add(acts[0]); int last=acts[0][1];
  for(int i=1;i<acts.length;i++){ if(acts[i][0]>=last){ sel.add(acts[i]); last=acts[i][1]; } }
  return sel; }`
    },
    steps: [
      { data: [1,3,0,5,5,8,8,9], highlighted:[0,1], description: "Pick earliest finishing activity" },
      { data: [1,3,0,5,5,8,8,9], highlighted:[2,3], description: "Skip overlapping, pick next compatible" },
      { data: [1,3,0,5,5,8,8,9], sorted:[0,1,2,3], description: "Maximum set selected" }
    ],
    content: {
      whatItSolves: "Activity Selection chooses the maximum number of non-overlapping activities that share a single resource (like a room). By always picking the activity that finishes earliest, you leave the most room for future activities. This is a classic greedy proof of optimality.",
      inputOutput: [
        { input: "[(1,3),(2,5),(4,7),(1,8),(5,9)]", output: "[(1,3),(4,7)] or 3 activities depending on set" },
        { input: "[(0,6),(1,4),(3,5),(5,7),(5,9),(8,9)]", output: "[(1,4),(5,7),(8,9)]" }
      ],
      howItWorks: "Sort activities by finish time. Select the first. Then scan the rest in order and select an activity only if its start time is at or after the last selected finish time. The earliest-finish choice is safe because it never blocks a better solution.",
      puzzles: [
        { category:"reality", scenario:"A conference room is free all day. You have talks with fixed start/end times and want to host as many as possible without overlaps. Which rule works?", options:[{label:"A",text:"Pick the shortest talks first"},{label:"B",text:"Pick the talks that start earliest"},{label:"C",text:"Pick the talks that finish earliest"},{label:"D",text:"Pick talks with fewest conflicts"}], correctLabel:"C", explanation:"Finishing earliest leaves maximum remaining time for other talks, which is the greedy-choice property for activity selection.", vizData:[1,4,3,5,0,6,5,7], vizSteps:[{data:[1,4,3,5,0,6,5,7],highlighted:[0,1],description:"Consider earliest-finishing interval"},{data:[1,4,3,5,0,6,5,7],highlighted:[2,3],description:"Skip overlaps, take next compatible"},{data:[1,4,3,5,0,6,5,7],sorted:[0,1,3],description:"Optimal non-overlapping set"}]},
        { category:"math", scenario:"Intervals sorted by finish: (1,2),(2,3),(3,4),(1,4). How many maximum non-overlapping intervals?", options:[{label:"A",text:"2"},{label:"B",text:"3"},{label:"C",text:"4"},{label:"D",text:"1"}], correctLabel:"B", explanation:"Pick (1,2), then (2,3) is compatible (starts at 2), then (3,4). Total 3.", vizData:[1,2,2,3,3,4,1,4], vizSteps:[{data:[1,2,2,3,3,4,1,4],highlighted:[0],description:"Select (1,2)"},{data:[1,2,2,3,3,4,1,4],highlighted:[1],description:"Select (2,3)"},{data:[1,2,2,3,3,4,1,4],sorted:[0,1,2],description:"Select (3,4) — total 3"}]},
        { category:"science", scenario:"A telescope can observe one target at a time. Observation windows are fixed by orbit. To maximize number of observations, what should you optimize?", options:[{label:"A",text:"Longest observation"},{label:"B",text:"Earliest end time"},{label:"C",text:"Highest scientific value only"},{label:"D",text:"Random order"}], correctLabel:"B", explanation:"This is the same as activity selection: choosing observations that end earliest maximizes how many can fit.", vizData:[2,5,1,3,4,6], vizSteps:[{data:[2,5,1,3,4,6],highlighted:[1],description:"Pick window ending earliest"},{data:[2,5,1,3,4,6],highlighted:[2],description:"Pick next compatible window"},{data:[2,5,1,3,4,6],sorted:[1,2],description:"Max observations scheduled"}]},
        { category:"logic", scenario:"Why does picking the shortest interval fail sometimes?", options:[{label:"A",text:"Shortest can overlap two compatible intervals"},{label:"B",text:"Shortest is always optimal"},{label:"C",text:"Sorting is impossible"},{label:"D",text:"Intervals must be equal length"}], correctLabel:"A", explanation:"A short interval in the middle can block two longer but non-overlapping intervals on either side, yielding a worse total.", vizData:[1,4,3,5,4,7], vizSteps:[{data:[1,4,3,5,4,7],highlighted:[1],description:"Shortest is (3,5)"},{data:[1,4,3,5,4,7],highlighted:[0,2],description:"But (1,4) and (4,7) give 2 activities"},{data:[1,4,3,5,4,7],sorted:[0,2],description:"Earliest-finish finds the better pair"}]}
      ]
    }
  },
  {
    slug: "huffman-coding",
    name: "Huffman Coding",
    category: "greedy",
    source: "known",
    price: 22,
    description: "Builds an optimal prefix-free binary code by repeatedly combining the two least frequent symbols.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    difficulty: "medium",
    tags: ["greedy", "compression", "prefix-code", "tree"],
    code: {
      pseudocode: `PROCEDURE Huffman(freqs)
  Q = min-priority queue of nodes(freq)
  WHILE SIZE(Q) > 1 DO
    left = EXTRACT_MIN(Q)
    right = EXTRACT_MIN(Q)
    parent = NODE(left.freq + right.freq, left, right)
    INSERT(Q, parent)
  END WHILE
  RETURN EXTRACT_MIN(Q)
END PROCEDURE`,
      javascript: `function huffman(freqMap) {
  const pq = Object.entries(freqMap).map(([ch,f])=>({ch,f}));
  pq.sort((a,b)=>a.f-b.f);
  while (pq.length > 1) {
    const left = pq.shift();
    const right = pq.shift();
    const parent = {ch:null,f:left.f+right.f,left,right};
    pq.push(parent); pq.sort((a,b)=>a.f-b.f);
  }
  return pq[0];
}`,
      python: `import heapq
def huffman(freqs):
    heap=[[f,[ch,""]] for ch,f in freqs.items()]
    heapq.heapify(heap)
    while len(heap)>1:
        lo=heapq.heappop(heap); hi=heapq.heappop(heap)
        for p in lo[1:]: p[1]='0'+p[1]
        for p in hi[1:]: p[1]='1'+p[1]
        heapq.heappush(heap,[lo[0]+hi[0]]+lo[1:]+hi[1:])
    return sorted(heap[0][1:], key=lambda p:(len(p[-1]),p))`,
      cpp: `// Build min-heap of nodes by frequency, merge two smallest until one root remains.
// Assign 0/1 on edges to form prefix codes.`,
      java: `// Use PriorityQueue<Node> ordered by frequency; poll two, merge, offer back.`
    },
    steps: [
      { data: [5,9,12,13,16,45], highlighted:[0,1], description: "Combine two smallest frequencies" },
      { data: [14,12,13,16,45], highlighted:[0,1], description: "Repeat with new combined node" },
      { data: [100], sorted:[0], description: "Tree complete; assign 0/1 codes" }
    ],
    content: {
      whatItSolves: "Huffman Coding compresses data by assigning shorter bit codes to frequent symbols and longer codes to rare ones, with no code being a prefix of another. It produces an optimal prefix code for a known frequency distribution.",
      inputOutput: [
        { input: "a:5 b:9 c:12 d:13 e:16 f:45", output: "f=0, c=100, d=101, a=1100, b=1101, e=111" },
        { input: "a:1 b:1 c:2 d:3", output: "prefix-free codes with shortest for d,c" }
      ],
      howItWorks: "Put all symbols in a min-priority queue by frequency. Repeatedly extract the two lowest-frequency nodes, merge them into a parent whose frequency is their sum, and insert back. When one node remains, it's the root. Traverse paths (left=0,right=1) to get codes.",
      puzzles: [
        { category:"reality", scenario:"You're designing a file compressor. The letter 'e' appears 1000 times and 'z' appears 2 times. How should their codes compare?", options:[{label:"A",text:"Same length"},{label:"B",text:"'e' gets shorter code than 'z'"},{label:"C",text:"'z' gets shorter code"},{label:"D",text:"Use random codes"}], correctLabel:"B", explanation:"Huffman assigns shorter codes to more frequent symbols to minimize total encoded size.", vizData:[1000,2,300,100], vizSteps:[{data:[1000,2,300,100],highlighted:[0],description:"'e' is most frequent"},{data:[1000,2,300,100],highlighted:[1],description:"'z' is rare"},{data:[1,4,2,3],sorted:[0],description:"Frequent gets shortest bit-length"}]},
        { category:"math", scenario:"Frequencies: A=50, B=25, C=15, D=10. Which symbol gets the 1-bit code?", options:[{label:"A",text:"D"},{label:"B",text:"C"},{label:"C",text:"B"},{label:"D",text:"A"}], correctLabel:"D", explanation:"The highest frequency symbol ends up nearest the root and gets the shortest code, here 1 bit.", vizData:[50,25,15,10], vizSteps:[{data:[50,25,15,10],highlighted:[3,2],description:"Merge D and C first"},{data:[50,25,25],highlighted:[1,2],description:"Merge B and combined node"},{data:[50,50],sorted:[0],description:"A gets one side of root (1 bit)"}]},
        { category:"science", scenario:"DNA sequences use 4 symbols (A,C,G,T). If frequencies are very uneven, what does Huffman do?", options:[{label:"A",text:"Uses 2 bits for all symbols always"},{label:"B",text:"Uses fewer average bits by shortening common symbols"},{label:"C",text:"Drops rare symbols"},{label:"D",text:"Converts to decimal"}], correctLabel:"B", explanation:"Even with 4 symbols, uneven frequencies allow Huffman to beat fixed-length coding on average.", vizData:[70,10,10,10], vizSteps:[{data:[70,10,10,10],highlighted:[0],description:"A is dominant"},{data:[70,10,10,10],highlighted:[1,2,3],description:"Others are rare"},{data:[1,3,3,3],sorted:[0],description:"A gets shortest code"}]},
        { category:"logic", scenario:"Why must Huffman codes be prefix-free?", options:[{label:"A",text:"To make encoding slower"},{label:"B",text:"So decoding is unambiguous"},{label:"C",text:"To use more bits"},{label:"D",text:"It is not required"}], correctLabel:"B", explanation:"If one code were a prefix of another, the decoder couldn't tell where one symbol ends and the next begins.", vizData:[0,10,11,110],vizSteps:[{data:[0,10,11,110],highlighted:[0,1],description:"'0' would be prefix of '01' (bad)"},{data:[0,10,110,111],highlighted:[0],description:"Prefix-free codes avoid ambiguity"},{data:[0,10,110,111],sorted:[0,1,2,3],description:"Every code is uniquely decodable"}]}
      ]
    }
  },
  {
    slug: "fractional-knapsack",
    name: "Fractional Knapsack",
    category: "greedy",
    source: "known",
    price: 15,
    description: "Maximizes value in a knapsack by taking items in order of value-to-weight ratio, allowing fractions of items.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(1)",
    difficulty: "easy",
    tags: ["greedy", "optimization", "knapsack"],
    code: {
      pseudocode: `PROCEDURE FractionalKnapsack(items, capacity)
  SORT items by value/weight DESC
  total = 0
  FOR each item IN items DO
    IF capacity >= item.weight THEN
      TAKE whole item; capacity -= item.weight; total += item.value
    ELSE
      TAKE fraction capacity/item.weight; total += item.value * capacity/item.weight
      BREAK
    END IF
  END FOR
  RETURN total
END PROCEDURE`,
      javascript: `function fractionalKnapsack(items, capacity) {
  const sorted = [...items].sort((a,b)=>(b.value/b.weight)-(a.value/a.weight));
  let total = 0;
  for (const it of sorted) {
    if (capacity >= it.weight) { capacity -= it.weight; total += it.value; }
    else { total += it.value * (capacity / it.weight); break; }
  }
  return total;
}`,
      python: `def fractional_knapsack(items, capacity):
    items = sorted(items, key=lambda x: x[0]/x[1], reverse=True)
    total = 0
    for value, weight in items:
        if capacity >= weight:
            capacity -= weight; total += value
        else:
            total += value * (capacity/weight); break
    return total`,
      cpp: `double fractionalKnapsack(vector<pair<double,double>>& items,double cap){
  sort(items.begin(),items.end(),[](auto&a,auto&b){return a.first/a.second>b.first/b.second;});
  double total=0; for(auto &it:items){ if(cap>=it.second){cap-=it.second; total+=it.first;} else {total+=it.first*(cap/it.second); break;} } return total; }`,
      java: `static double fractionalKnapsack(double[][] items,double cap){
  Arrays.sort(items,(a,b)->Double.compare(b[0]/b[1],a[0]/a[1]));
  double total=0; for(double[] it:items){ if(cap>=it[1]){cap-=it[1]; total+=it[0];} else {total+=it[0]*(cap/it[1]); break;} } return total; }`
    },
    steps: [
      { data: [60,100,120], highlighted:[0], description:"Sort by value/weight ratio" },
      { data: [60,100,120], highlighted:[0,1], description:"Take highest ratio items first" },
      { data: [60,100,120], sorted:[0,1,2], description:"Take fraction of last item if needed" }
    ],
    content: {
      whatItSolves: "Fractional Knapsack maximizes total value when you can take fractions of items (like gold dust or liquids). Unlike 0/1 knapsack, the greedy ratio strategy is optimal here.",
      inputOutput: [
        { input: "items=(60,10),(100,20),(120,30), cap=50", output: "240" },
        { input: "items=(500,30),(400,20), cap=10", output: "200 (half of second)" }
      ],
      howItWorks: "Compute value/weight ratio for each item. Sort descending by ratio. Take whole items while they fit; for the first item that doesn't fully fit, take the fraction that fills remaining capacity. Sum values.",
      puzzles: [
        { category:"reality", scenario:"A thief has a bag that holds 10kg and can scoop fractions of powders: gold dust ($60/kg), silver dust ($50/kg), bronze dust ($20/kg). What should they take first?", options:[{label:"A",text:"Bronze because it's lighter"},{label:"B",text:"Gold because highest value per kg"},{label:"C",text:"Silver because middle option"},{label:"D",text:"Equal amounts of each"}], correctLabel:"B", explanation:"With fractional items, the optimal greedy choice is highest value-to-weight ratio first.", vizData:[60,50,20], vizSteps:[{data:[60,50,20],highlighted:[0],description:"Gold has best ratio"},{data:[60,50,20],highlighted:[1],description:"Then silver"},{data:[60,50,20],sorted:[0,1,2],description:"Take in ratio order"}]},
        { category:"math", scenario:"Capacity 50. Items: (60,10),(100,20),(120,30). Total value?", options:[{label:"A",text:"220"},{label:"B",text:"240"},{label:"C",text:"180"},{label:"D",text:"280"}], correctLabel:"B", explanation:"Ratios are 6,5,4. Take all of first (10kg,60), all of second (20kg,100), and 20/30 of third (20kg,80). Total 240.", vizData:[60,100,80], vizSteps:[{data:[60,100,80],highlighted:[0],description:"Take item 1: +60"},{data:[60,100,80],highlighted:[1],description:"Take item 2: +100"},{data:[60,100,80],sorted:[0,1,2],description:"Take 2/3 of item 3: +80 = 240"}]},
        { category:"science", scenario:"A lab mixes chemicals with limited container volume to maximize reaction yield per ml. Some chemicals can be poured partially. Which strategy is optimal?", options:[{label:"A",text:"Highest yield-per-ml first"},{label:"B",text:"Largest volume first"},{label:"C",text:"Smallest volume first"},{label:"D",text:"Alphabetical order"}], correctLabel:"A", explanation:"This is fractional knapsack: maximize total yield under volume constraint by ratio.", vizData:[9,7,4], vizSteps:[{data:[9,7,4],highlighted:[0],description:"Best yield/ml first"},{data:[9,7,4],highlighted:[1],description:"Next best"},{data:[9,7,4],sorted:[0,1,2],description:"Fill by ratio"}]},
        { category:"logic", scenario:"Why doesn't this greedy strategy work for 0/1 knapsack?", options:[{label:"A",text:"Because you can't take fractions, a high-ratio big item may block a better combo"},{label:"B",text:"Because ratios can't be computed"},{label:"C",text:"0/1 knapsack is unsolvable"},{label:"D",text:"Greedy always works"}], correctLabel:"A", explanation:"In 0/1 you must take or leave whole items; the best ratio item might waste space that two other items could fill better.", vizData:[60,100,120],vizSteps:[{data:[60,100,120],highlighted:[0],description:"Greedy picks by ratio"},{data:[60,100,120],highlighted:[1,2],description:"But whole-item combos may differ"},{data:[60,100,120],sorted:[1,2],description:"0/1 needs DP, not greedy"}]}
      ]
    }
  }
];
