export const graphAlgorithms = [
  {
    slug: "bfs",
    price: 18,
    name: "Breadth-First Search",
    category: "graph",
    source: "known",
    description:
      "A graph traversal algorithm that explores all vertices at the present depth level before moving to vertices at the next depth level.",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    difficulty: "medium",
    tags: ["traversal", "unweighted", "shortest-path"],
    featured: true,
    code: {
      pseudocode: `PROCEDURE BFS(graph, start)
  visited = EMPTY SET
  queue = [start]
  result = EMPTY LIST

  ADD start TO visited

  WHILE queue is not empty DO
    vertex = DEQUEUE(queue)
    APPEND vertex TO result

    FOR EACH neighbor IN graph[vertex] DO
      IF neighbor NOT IN visited THEN
        ADD neighbor TO visited
        ENQUEUE(queue, neighbor)
      END IF
    END FOR
  END WHILE

  RETURN result
END PROCEDURE`,
      javascript: `function bfs(graph, start) {
  const visited = new Set();
  const queue = [start];
  const result = [];

  visited.add(start);

  while (queue.length > 0) {
    const vertex = queue.shift();
    result.push(vertex);

    for (const neighbor of graph[vertex]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return result;
}`,
      python: `from collections import deque

def bfs(graph, start):
    visited = set()
    queue = deque([start])
    result = []

    visited.add(start)

    while queue:
        vertex = queue.popleft()
        result.append(vertex)

        for neighbor in graph[vertex]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return result`,
      cpp: `vector<int> bfs(vector<vector<int>>& graph, int start) {
    vector<bool> visited(graph.size(), false);
    queue<int> q;
    vector<int> result;

    visited[start] = true;
    q.push(start);

    while (!q.empty()) {
        int vertex = q.front();
        q.pop();
        result.push_back(vertex);

        for (int neighbor : graph[vertex]) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
        }
    }

    return result;
}`,
      java: `public static List<Integer> bfs(List<List<Integer>> graph, int start) {
    boolean[] visited = new boolean[graph.size()];
    Queue<Integer> queue = new LinkedList<>();
    List<Integer> result = new ArrayList<>();

    visited[start] = true;
    queue.add(start);

    while (!queue.isEmpty()) {
        int vertex = queue.poll();
        result.add(vertex);

        for (int neighbor : graph.get(vertex)) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                queue.add(neighbor);
            }
        }
    }

    return result;
}`,
    },
    steps: [
      { data: [0, 1, 2, 3, 4, 5], highlighted: [0], description: "Start at node 0" },
      { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 2], description: "Visit level 1 neighbors" },
      { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 2, 3, 4, 5], description: "Visit level 2 neighbors" },
    ],
    content: {
      whatItSolves: "Breadth-First Search finds the shortest path in an unweighted graph and explores a graph layer by layer, visiting all neighbors at the current depth before moving deeper. It guarantees the shortest path when all edges have equal weight, making it ideal for problems where you want the minimum number of steps between two points.",
      inputOutput: [
        { input: "graph={0:[1,2], 1:[3], 2:[], 3:[]}, start=0", output: "[0, 1, 2, 3]" },
        { input: "graph={0:[1,4], 1:[2], 2:[3], 3:[], 4:[5], 5:[]}, start=0", output: "[0, 1, 4, 2, 5, 3]" },
      ],
      howItWorks: "Start by adding the source node to a queue and marking it as visited. While the queue is not empty, dequeue the front node and record it in the result. Then enqueue all unvisited neighbors of that node, marking each as visited immediately. This process guarantees you explore all nodes at distance 1 before distance 2, and so on. The queue's FIFO order is what enforces the level-by-level exploration.",
      puzzles: [
        {
          category: "reality",
          scenario: "You are at a Wi-Fi hotspot mapping tool. Starting from your current access point (node 0), you want to discover all reachable hotspots in order of proximity. Each hop to a connected hotspot costs the same. Which traversal guarantees you find the closest hotspot first?",
          options: [
            { label: "A", text: "Depth-First Search — dive deep into one path" },
            { label: "B", text: "Breadth-First Search — visit all immediate neighbors first" },
            { label: "C", text: "Random walk — pick neighbors randomly" },
            { label: "D", text: "Greedy — always pick the neighbor with the most connections" },
          ],
          correctLabel: "B",
          explanation: "BFS explores layer by layer, so the first time a node is reached is always via the shortest path. This guarantees the closest hotspot is discovered before any farther one.",
          vizData: [0, 1, 2, 3, 4, 5],
          vizSteps: [
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0], description: "Start at access point 0" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 2], description: "Discover direct neighbors: 1 and 2" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 2, 3, 4], description: "Discover neighbors of neighbors: 3 and 4" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 2, 3, 4, 5], description: "Discover remaining node: 5" },
          ],
        },
        {
          category: "math",
          scenario: "In an unweighted graph with 6 nodes, you need to find the minimum number of edges to reach node 5 from node 0. BFS processes nodes by distance from the source. At which layer will node 5 be visited if the shortest path is 3 edges long?",
          options: [
            { label: "A", text: "Layer 2 — BFS skips layers for efficiency" },
            { label: "B", text: "Layer 3 — BFS visits nodes at distance 3 after distance 2" },
            { label: "C", text: "Layer 1 — BFS always finds paths in one step" },
            { label: "D", text: "It depends on the implementation, not on distance" },
          ],
          correctLabel: "B",
          explanation: "BFS processes all nodes at distance k before any node at distance k+1. A shortest path of 3 edges means node 5 is at distance 3 and will be visited in layer 3.",
          vizData: [0, 1, 2, 3, 4, 5],
          vizSteps: [
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0], description: "Layer 0: start node 0" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 2], description: "Layer 1: nodes at distance 1" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 2, 3, 4], description: "Layer 2: nodes at distance 2" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 2, 3, 4, 5], description: "Layer 3: node 5 reached at distance 3" },
          ],
        },
        {
          category: "science",
          scenario: "A flood fill algorithm colors all connected pixels of the same type starting from a seed pixel. If each pixel can connect to its 4 neighbors, BFS flood fill spreads like water filling a container. What property does BFS flood fill guarantee about the order pixels are colored?",
          options: [
            { label: "A", text: "Pixels farther from the seed are colored first" },
            { label: "B", text: "Pixels are colored in a spiral from the seed outward" },
            { label: "C", text: "All pixels at the same distance from the seed are colored before any farther pixel" },
            { label: "D", text: "Pixels are colored in a completely random order" },
          ],
          correctLabel: "C",
          explanation: "BFS flood fill colors pixels in concentric rings from the seed. Every pixel at distance d is colored before any pixel at distance d+1, spreading outward like a ripple in water.",
          vizData: [0, 1, 2, 3, 4, 5],
          vizSteps: [
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0], description: "Seed pixel 0 is colored" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 2], description: "Direct neighbors 1 and 2 are colored" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 2, 3, 4], description: "Next ring: pixels 3 and 4 colored" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 2, 3, 4, 5], description: "Outermost pixel 5 colored — flood complete" },
          ],
        },
        {
          category: "logic",
          scenario:
            "Consider this adjacency list: {0: [1, 3], 1: [0, 2], 2: [1, 4], 3: [0, 4], 4: [2, 3]}. You run BFS from node 0. The traversal visits nodes in the order 0, 1, 3, 2, 4. If you instead started BFS from node 2, what would the traversal order be?",
          options: [
            { label: "A", text: "2, 1, 4, 0, 3" },
            { label: "B", text: "2, 0, 4, 1, 3" },
            { label: "C", text: "2, 1, 3, 0, 4" },
            { label: "D", text: "0, 1, 2, 3, 4 (same as starting from 0)" },
          ],
          correctLabel: "A",
          explanation:
            "Starting from node 2: level 0 is {2}. Level 1 neighbors of 2 are {1, 4}, so they are visited next. Level 2 neighbors of {1, 4} are {0, 3} (skipping already-visited 2). So the order is 2, 1, 4, 0, 3. BFS always expands outward from the start node level by level.",
          vizData: [0, 1, 2, 3, 4],
          vizSteps: [
            { data: [0, 1, 2, 3, 4], highlighted: [2], description: "Level 0: start at node 2" },
            { data: [0, 1, 2, 3, 4], highlighted: [2, 1], description: "Level 1: visit neighbor 1" },
            { data: [0, 1, 2, 3, 4], highlighted: [2, 1, 4], description: "Level 1: visit neighbor 4" },
            { data: [0, 1, 2, 3, 4], highlighted: [2, 1, 4, 0, 3], description: "Level 2: visit neighbors 0 and 3" },
          ],
        },
      ],
    },
  },
  {
    slug: "dfs",
    price: 18,
    name: "Depth-First Search",
    category: "graph",
    source: "known",
    description:
      "A graph traversal algorithm that explores as far as possible along each branch before backtracking.",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    difficulty: "medium",
    tags: ["traversal", "backtracking", "cycle-detection"],
    code: {
      pseudocode: `PROCEDURE DFS(graph, start, visited)
  IF visited IS UNDEFINED THEN
    visited = EMPTY SET
  END IF

  ADD start TO visited
  result = [start]

  FOR EACH neighbor IN graph[start] DO
    IF neighbor NOT IN visited THEN
      APPEND DFS(graph, neighbor, visited) TO result
    END IF
  END FOR

  RETURN result
END PROCEDURE`,
      javascript: `function dfs(graph, start, visited = new Set()) {
  visited.add(start);
  const result = [start];

  for (const neighbor of graph[start]) {
    if (!visited.has(neighbor)) {
      result.push(...dfs(graph, neighbor, visited));
    }
  }

  return result;
}`,
      python: `def dfs(graph, start, visited=None):
    if visited is None:
        visited = set()

    visited.add(start)
    result = [start]

    for neighbor in graph[start]:
        if neighbor not in visited:
            result.extend(dfs(graph, neighbor, visited))

    return result`,
      cpp: `void dfs(vector<vector<int>>& graph, int start,
         vector<bool>& visited, vector<int>& result) {
    visited[start] = true;
    result.push_back(start);

    for (int neighbor : graph[start]) {
        if (!visited[neighbor]) {
            dfs(graph, neighbor, visited, result);
        }
    }
}

vector<int> dfs(vector<vector<int>>& graph, int start) {
    vector<bool> visited(graph.size(), false);
    vector<int> result;
    dfs(graph, start, visited, result);
    return result;
}`,
      java: `public static List<Integer> dfs(List<List<Integer>> graph, int start) {
    boolean[] visited = new boolean[graph.size()];
    List<Integer> result = new ArrayList<>();
    dfsHelper(graph, start, visited, result);
    return result;
}

private static void dfsHelper(List<List<Integer>> graph, int vertex,
                              boolean[] visited, List<Integer> result) {
    visited[vertex] = true;
    result.add(vertex);

    for (int neighbor : graph.get(vertex)) {
        if (!visited[neighbor]) {
            dfsHelper(graph, neighbor, visited, result);
        }
    }
}`,
    },
    steps: [
      { data: [0, 1, 2, 3, 4, 5], highlighted: [0], description: "Start at node 0" },
      { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3], description: "Go deep: 0 -> 1 -> 3" },
      { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3, 4], description: "Continue: 3 -> 4" },
    ],
    content: {
      whatItSolves: "Depth-First Search explores a graph by going as deep as possible along each branch before backtracking. It is essential for topological sorting, cycle detection, finding connected components, maze solving, and dependency resolution. DFS uses less memory than BFS in deep graphs because it only tracks the current path, not every node at the current level.",
      inputOutput: [
        { input: "graph={0:[1,2], 1:[3], 2:[], 3:[]}, start=0", output: "[0, 1, 3, 2]" },
        { input: "graph={0:[1,4], 1:[2], 2:[3], 3:[], 4:[5], 5:[]}, start=0", output: "[0, 1, 2, 3, 4, 5]" },
      ],
      howItWorks: "Start by pushing the source node onto a stack or using recursion. Mark the current node as visited and record it. Then pick the first unvisited neighbor and recurse into it. When a node has no unvisited neighbors, backtrack to the previous node and try its next neighbor. This process dives as deep as possible before retreating, producing a traversal that follows a single path to its end before exploring alternatives.",
      puzzles: [
        {
          category: "reality",
          scenario: "You are designing a maze-solving robot. The robot must explore corridors by going as far down each hallway as possible before turning back at dead ends. Which algorithm best models this behavior?",
          options: [
            { label: "A", text: "Breadth-First Search — explore all corridors at the same distance" },
            { label: "B", text: "Depth-First Search — go as deep as possible before backtracking" },
            { label: "C", text: "Dijkstra's — always take the shortest weighted path" },
            { label: "D", text: "Binary Search — divide the maze in half each time" },
          ],
          correctLabel: "B",
          explanation: "DFS naturally models maze exploration: the robot commits to one corridor and follows it to the end. If it hits a dead end, it backtracks to the last intersection and tries the next unexplored corridor.",
          vizData: [0, 1, 2, 3, 4, 5],
          vizSteps: [
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0], description: "Enter the maze at node 0" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1], description: "Dive deep: follow corridor to node 1" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3], description: "Keep going: 1 leads to node 3" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3, 4], description: "Dead end at 4, backtrack and explore 2" },
          ],
        },
        {
          category: "math",
          scenario: "A directed acyclic graph (DAG) represents prerequisites for university courses. DFS can produce a valid course order by visiting nodes and recording them when all descendants are processed. What is this ordering called?",
          options: [
            { label: "A", text: "BFS ordering — level by level" },
            { label: "B", text: "Topological sort — a linear ordering where every dependency comes first" },
            { label: "C", text: "Binary search order — halving the search space" },
            { label: "D", text: "Random permutation — any valid order" },
          ],
          correctLabel: "B",
          explanation: "Topological sort uses DFS to linearize a DAG so that for every directed edge (u, v), node u appears before node v. This is essential for scheduling tasks with dependencies.",
          vizData: [0, 1, 2, 3, 4, 5],
          vizSteps: [
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0], description: "Start DFS from course 0" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1], description: "Visit prerequisite 1" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3], description: "Visit leaf course 3 — no more prerequisites" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3, 2], description: "Backtrack, visit course 2" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3, 2, 4], description: "Backtrack, visit course 4" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3, 2, 4, 5], description: "Visit course 5 — topological order complete" },
          ],
        },
        {
          category: "science",
          scenario: "When resolving software dependencies, a package manager must install all transitive dependencies before a package. Circular dependencies cause infinite loops. DFS naturally detects cycles by tracking nodes on the current recursion stack. Why is this possible with DFS but not straightforward with BFS?",
          options: [
            { label: "A", text: "DFS uses less memory so it can afford cycle tracking" },
            { label: "B", text: "DFS maintains the current path on the call stack, making cycle detection natural" },
            { label: "C", text: "BFS cannot visit the same node twice" },
            { label: "D", text: "DFS is faster so it finishes before cycles matter" },
          ],
          correctLabel: "B",
          explanation: "During DFS recursion, the call stack implicitly represents the current path. If a node is encountered that is already on this path, a cycle exists. BFS would need explicit bookkeeping to track the path to each node.",
          vizData: [0, 1, 2, 3, 4, 5],
          vizSteps: [
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0], description: "Resolve package 0 — recurse into dependency 1" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1], description: "Resolve package 1 — recurse into dependency 3" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3], description: "Package 3 has no unresolved deps — return" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3, 2], description: "Resolve package 2 — no further deps" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3, 2, 4], description: "Back to 0, resolve dependency 4" },
            { data: [0, 1, 2, 3, 4, 5], highlighted: [0, 1, 3, 2, 4, 5], description: "All dependencies resolved" },
          ],
        },
        {
          category: "logic",
          scenario:
            "Consider this adjacency list: {0: [1, 2], 1: [3], 2: [4], 3: [], 4: []}. You run DFS from node 0. Depending on which neighbor you visit first, the traversal order could be 0, 1, 3, 2, 4 or 0, 2, 4, 1, 3. Both are valid DFS traversals. Which property do both valid DFS traversals share?",
          options: [
            { label: "A", text: "They both visit all nodes at the same depth before going deeper" },
            { label: "B", text: "They both produce a shortest-path ordering from node 0" },
            { label: "C", text: "They both fully explore one branch to its leaf before visiting any node on another branch" },
            { label: "D", text: "They both visit nodes in strictly increasing numerical order" },
          ],
          correctLabel: "C",
          explanation:
            "The defining characteristic of DFS is that it commits to a single path and follows it to a dead end (leaf) before backtracking. Whether it goes left first (0→1→3) or right first (0→2→4), in each case one complete branch is fully explored before the other is touched. This is fundamentally different from BFS, which alternates between branches at the same level.",
          vizData: [0, 1, 2, 3, 4],
          vizSteps: [
            { data: [0, 1, 2, 3, 4], highlighted: [0], description: "Start DFS at node 0" },
            { data: [0, 1, 2, 3, 4], highlighted: [0, 1], description: "Recurse into neighbor 1 (left branch)" },
            { data: [0, 1, 2, 3, 4], highlighted: [0, 1, 3], description: "Recurse into 3 — leaf, backtrack to 0" },
            { data: [0, 1, 2, 3, 4], highlighted: [0, 1, 3, 2], description: "Now explore right branch: visit 2" },
            { data: [0, 1, 2, 3, 4], highlighted: [0, 1, 3, 2, 4], description: "Recurse into 4 — leaf, all nodes visited" },
          ],
        },
      ],
    },
  },
  {
    slug: "dijkstras-algorithm",
    price: 25,
    name: "Dijkstra's Algorithm",
    category: "graph",
    source: "known",
    description:
      "A greedy algorithm that finds the shortest path from a source vertex to all other vertices in a weighted graph with non-negative edge weights.",
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V)",
    difficulty: "medium",
    tags: ["greedy", "shortest-path", "weighted-graph"],
    featured: true,
    code: {
      pseudocode: `PROCEDURE Dijkstra(graph, source)
  dist = ARRAY of INFINITY for all vertices
  dist[source] = 0
  pq = MIN-PRIORITY-QUEUE containing all vertices
  WHILE pq is NOT EMPTY DO
    u = EXTRACT-MIN(pq)
    FOR each neighbor v of u DO
      alt = dist[u] + weight(u, v)
      IF alt < dist[v] THEN
        dist[v] = alt
        DECREASE-KEY(pq, v, alt)
      END IF
    END FOR
  END WHILE
  RETURN dist
END PROCEDURE`,
      javascript: `function dijkstra(graph, source) {
  const dist = {};
  const visited = new Set();
  for (const v in graph) dist[v] = Infinity;
  dist[source] = 0;

  while (true) {
    let u = null;
    for (const v in dist) {
      if (!visited.has(v) && (u === null || dist[v] < dist[u])) u = v;
    }
    if (u === null) break;
    visited.add(u);
    for (const [v, w] of graph[u]) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }
  return dist;
}`,
      python: `import heapq

def dijkstra(graph, source):
    dist = {v: float('inf') for v in graph}
    dist[source] = 0
    pq = [(0, source)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
      cpp: `vector<int> dijkstra(vector<vector<pair<int,int>>>& graph, int src) {
    int n = graph.size();
    vector<int> dist(n, INT_MAX);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[src] = 0;
    pq.push({0, src});

    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : graph[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
      java: `public static int[] dijkstra(List<List<int[]>> graph, int src) {
    int n = graph.size();
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);
    pq.offer(new int[]{src, 0});

    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int u = curr[0], d = curr[1];
        if (d > dist[u]) continue;
        for (int[] edge : graph.get(u)) {
            int v = edge[0], w = edge[1];
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.offer(new int[]{v, dist[v]});
            }
        }
    }
    return dist;
}`,
    },
    steps: [
      { data: [0, 4, 0, 0, 0], highlighted: [0], description: "Start at source (distance 0)" },
      { data: [0, 4, 0, 0, 0], highlighted: [0, 1], description: "Relax edges from vertex 0" },
      { data: [0, 4, 8, 0, 0], highlighted: [0, 1, 2], description: "Update distances via vertex 1" },
      { data: [0, 4, 8, 7, 0], highlighted: [0, 1, 2, 3], description: "Update distances via vertex 3" },
      { data: [0, 4, 8, 7, 9], sorted: [0, 1, 2, 3, 4], description: "All shortest paths found!" },
    ],
    content: {
      whatItSolves: "Dijkstra's Algorithm solves the single-source shortest path problem — finding the shortest distance from one starting point to every other point in a weighted graph. It is used in GPS navigation, network routing protocols (OSPF), and finding the fastest route in maps.",
      inputOutput: [
        { input: "graph={0:[(1,4),(2,1)], 1:[(3,1)], 2:[(1,2),(3,5)], 3:[]}, source=0", output: "{0:0, 1:3, 2:1, 3:4}" },
        { input: "graph={A:[(B,2),(C,5)], B:[(C,1)], C:[]}, source=A", output: "{A:0, B:2, C:3}" },
      ],
      howItWorks: "Initialize all distances to infinity except the source (0). Use a priority queue to always process the closest unvisited vertex. For each neighbor, check if going through the current vertex gives a shorter path. If so, update the distance. Repeat until all vertices are visited.",
      puzzles: [
        {
          category: "reality",
          scenario: "You are using Google Maps to drive from home to work. The app finds the fastest route considering real-time traffic on each road segment. Which algorithm powers this?",
          options: [
            { label: "A", text: "Breadth-First Search" },
            { label: "B", text: "Dijkstra's Algorithm" },
            { label: "C", text: "Merge Sort" },
            { label: "D", text: "Binary Search" },
          ],
          correctLabel: "B",
          explanation: "Google Maps uses Dijkstra's Algorithm (or its variants like A*) to find the shortest path considering weighted edges (travel time on each road). BFS only works for unweighted graphs.",
          vizData: [0, 4, 1, 0, 0],
          vizSteps: [
            { data: [0, 4, 1, 0, 0], highlighted: [0], description: "Start at source" },
            { data: [0, 4, 1, 0, 0], highlighted: [0, 1, 2], description: "Explore neighbors" },
            { data: [0, 3, 1, 4, 0], highlighted: [0, 1, 2, 3], description: "Update shortest paths" },
            { data: [0, 3, 1, 4, 7], sorted: [0, 1, 2, 3, 4], description: "All paths found!" },
          ],
        },
        {
          category: "math",
          scenario: "In a graph with V vertices and E edges, what is the time complexity of Dijkstra's Algorithm when using a binary heap (priority queue)?",
          options: [
            { label: "A", text: "O(V²)" },
            { label: "B", text: "O(E log V)" },
            { label: "C", text: "O(V + E)" },
            { label: "D", text: "O(V log E)" },
          ],
          correctLabel: "B",
          explanation: "With a binary heap, each extract-min takes O(log V) and each decrease-key takes O(log V). We do V extract-min operations and at most E decrease-key operations, giving O((V + E) log V) = O(E log V) for connected graphs.",
          vizData: [4, 2, 1, 3],
          vizSteps: [
            { data: [4, 2, 1, 3], highlighted: [0], description: "V=4 vertices" },
            { data: [4, 2, 1, 3], highlighted: [0, 1], description: "E edges to process" },
            { data: [4, 2, 1, 3], sorted: [0, 1, 2, 3], description: "O(E log V) total" },
          ],
        },
        {
          category: "science",
          scenario: "A network engineer needs to find the lowest-latency path for data packets across a network of routers with different connection speeds. Which algorithm should she use?",
          options: [
            { label: "A", text: "Depth-First Search" },
            { label: "B", text: "Insertion Sort" },
            { label: "C", text: "Dijkstra's Algorithm" },
            { label: "D", text: "Fibonacci Sequence" },
          ],
          correctLabel: "C",
          explanation: "Dijkstra's Algorithm finds the shortest (lowest-latency) path in a weighted graph where edge weights represent connection delays. DFS explores paths deeply but doesn't guarantee the shortest path.",
          vizData: [0, 3, 0, 0],
          vizSteps: [
            { data: [0, 3, 0, 0], highlighted: [0], description: "Start at router 0" },
            { data: [0, 3, 7, 0], highlighted: [0, 1, 2], description: "Update via router 1" },
            { data: [0, 3, 5, 9], sorted: [0, 1, 2, 3], description: "All paths optimized!" },
          ],
        },
        {
          category: "logic",
          scenario: "Dijkstra's Algorithm does not work correctly with negative edge weights. Why?",
          options: [
            { label: "A", text: "It runs out of memory" },
            { label: "B", text: "Once a vertex is marked visited, its distance is assumed final — a negative edge could make it shorter later" },
            { label: "C", text: "Negative weights cause infinite loops" },
            { label: "D", text: "The priority queue cannot store negative numbers" },
          ],
          correctLabel: "B",
          explanation: "Dijkstra's greedy approach marks vertices as 'done' once visited. A negative edge could later provide a shorter path to an already-visited vertex, but Dijkstra won't revisit it. This is why Bellman-Ford is used for graphs with negative weights.",
          vizData: [0, 2, 0, 0],
          vizSteps: [
            { data: [0, 2, 0, 0], highlighted: [0, 1], description: "Mark vertex 1 as done (dist=2)" },
            { data: [0, 2, 5, 0], highlighted: [0, 1, 2], description: "Later: negative edge makes dist=1" },
            { data: [0, 1, 5, 0], sorted: [0, 1], description: "Too late — Dijkstra won't fix it!" },
          ],
        },
      ],
    },
  },
  {
    slug: "kruskals-algorithm",
    price: 25,
    name: "Kruskal's MST",
    category: "graph",
    source: "known",
    description:
      "A greedy algorithm that finds the Minimum Spanning Tree of a connected, weighted graph by sorting edges by weight and adding them if they don't form a cycle.",
    timeComplexity: "O(E log E)",
    spaceComplexity: "O(V)",
    difficulty: "medium",
    tags: ["greedy", "mst", "union-find"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE Kruskal(V, E)
  sort E by weight
  T = EMPTY SET
  parent = ARRAY [0..V-1]
  FOR i = 0 TO V-1 DO parent[i] = i
  FOR each edge (u, v, w) in sorted E DO
    IF FIND(u) != FIND(v) THEN
      ADD (u, v) to T
      UNION(u, v)
    END IF
  END FOR
  RETURN T
END PROCEDURE`,
      javascript: `function kruskal(V, edges) {
  edges.sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: V }, (_, i) => i);
  const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));
  const mst = [];
  for (const [u, v, w] of edges) {
    if (find(u) !== find(v)) {
      mst.push([u, v, w]);
      parent[find(u)] = find(v);
    }
  }
  return mst;
}`,
      python: `def kruskal(V, edges):
    edges.sort(key=lambda e: e[2])
    parent = list(range(V))
    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]
    mst = []
    for u, v, w in edges:
        if find(u) != find(v):
            mst.append((u, v, w))
            parent[find(u)] = find(v)
    return mst`,
      cpp: `vector<tuple<int,int,int>> kruskal(int V, vector<tuple<int,int,int>>& edges) {
    sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return get<2>(a) < get<2>(b); });
    vector<int> parent(V);
    iota(parent.begin(), parent.end(), 0);
    function<int(int)> find = [&](int x) {
        return parent[x] == x ? x : parent[x] = find(parent[x]);
    };
    vector<tuple<int,int,int>> mst;
    for (auto [u, v, w] : edges) {
        if (find(u) != find(v)) {
            mst.emplace_back(u, v, w);
            parent[find(u)] = find(v);
        }
    }
    return mst;
}`,
      java: `public static List<int[]> kruskal(int V, int[][] edges) {
    Arrays.sort(edges, (a, b) -> a[2] - b[2]);
    int[] parent = new int[V];
    for (int i = 0; i < V; i++) parent[i] = i;
    List<int[]> mst = new ArrayList<>();
    for (int[] e : edges) {
        int u = e[0], v = e[1], w = e[2];
        if (find(parent, u) != find(parent, v)) {
            mst.add(e);
            parent[find(parent, u)] = find(parent, v);
        }
    }
    return mst;
}
private static int find(int[] parent, int x) {
    if (parent[x] != x) parent[x] = find(parent, parent[x]);
    return parent[x];
}`,
    },
    steps: [
      { data: [1, 2, 3, 4, 5], highlighted: [0, 1], description: "Edge (1-2, weight 1): add to MST" },
      { data: [1, 2, 3, 4, 5], highlighted: [0, 1, 2], description: "Edge (2-3, weight 2): add to MST" },
      { data: [1, 2, 3, 4, 5], highlighted: [0, 1, 2, 3], description: "Edge (1-4, weight 3): add to MST" },
      { data: [1, 2, 3, 4, 5], sorted: [0, 1, 2, 3, 4], description: "MST complete!" },
    ],
    content: {
      whatItSolves: "Kruskal's Algorithm finds the Minimum Spanning Tree — the subset of edges that connects all vertices with the minimum total edge weight and no cycles. It is used in network design (connecting cities with minimum cable), clustering, and approximation algorithms.",
      inputOutput: [
        { input: "V=4, edges=[(0,1,10),(0,2,6),(0,3,5),(1,3,15),(2,3,4)]", output: "MST: [(2,3,4),(0,3,5),(0,1,10)] total=19" },
        { input: "V=3, edges=[(0,1,1),(1,2,2),(0,2,5)]", output: "MST: [(0,1,1),(1,2,2)] total=3" },
      ],
      howItWorks: "Sort all edges by weight from smallest to largest. Pick the smallest edge. If it doesn't form a cycle with the edges already chosen, add it to the MST. Use Union-Find to detect cycles efficiently. Repeat until V-1 edges are selected.",
      puzzles: [
        {
          category: "reality",
          scenario: "A telecommunications company needs to connect 5 cities with fiber optic cable. Each possible connection has a different cost. What is the minimum total cost to connect all cities?",
          options: [
            { label: "A", text: "Pick the cheapest 5 connections" },
            { label: "B", text: "Use Kruskal's to find the Minimum Spanning Tree" },
            { label: "C", text: "Connect every city to every other city" },
            { label: "D", text: "Use Dijkstra's shortest path" },
          ],
          correctLabel: "B",
          explanation: "Kruskal's Algorithm finds the Minimum Spanning Tree — the set of connections that links all cities at minimum total cost without any redundant connections (cycles).",
          vizData: [10, 6, 5, 15, 4],
          vizSteps: [
            { data: [10, 6, 5, 15, 4], highlighted: [4], description: "Cheapest: 4" },
            { data: [10, 6, 5, 15, 4], highlighted: [4, 2], description: "Next: 5" },
            { data: [10, 6, 5, 15, 4], highlighted: [4, 2, 1], description: "Next: 6" },
            { data: [10, 6, 5, 15, 4], sorted: [4, 2, 1], description: "MST total: 15" },
          ],
        },
        {
          category: "math",
          scenario: "A connected graph has 6 vertices and 10 edges. How many edges will the Minimum Spanning Tree contain?",
          options: [
            { label: "A", text: "10" },
            { label: "B", text: "5" },
            { label: "C", text: "6" },
            { label: "D", text: "4" },
          ],
          correctLabel: "B",
          explanation: "An MST always has exactly V-1 edges for V vertices. With 6 vertices, the MST contains 5 edges. This is true regardless of how many edges the original graph has.",
          vizData: [6, 10, 5],
          vizSteps: [
            { data: [6, 10, 5], highlighted: [0], description: "V = 6 vertices" },
            { data: [6, 10, 5], highlighted: [1], description: "E = 10 edges" },
            { data: [6, 10, 5], sorted: [2], description: "MST edges = V-1 = 5" },
          ],
        },
        {
          category: "science",
          scenario: "A biologist wants to cluster species by genetic similarity. She treats each species as a vertex and genetic distance as edge weight. Clustering by removing the most dissimilar connections is analogous to:",
          options: [
            { label: "A", text: "Building a Minimum Spanning Tree then removing the heaviest edges" },
            { label: "B", text: "Running BFS from each vertex" },
            { label: "C", text: "Applying Insertion Sort to the distances" },
            { label: "D", text: "Using Binary Search on the distance matrix" },
          ],
          correctLabel: "A",
          explanation: "Single-linkage clustering builds an MST and then removes the heaviest edges to form clusters. Species connected by lighter edges (more similar) stay in the same cluster.",
          vizData: [1, 3, 2, 4],
          vizSteps: [
            { data: [1, 3, 2, 4], highlighted: [0], description: "Connect closest pair" },
            { data: [1, 3, 2, 4], highlighted: [0, 2], description: "Next closest" },
            { data: [1, 3, 2, 4], sorted: [0, 1, 2], description: "Remove heaviest → clusters" },
          ],
        },
        {
          category: "logic",
          scenario: "Kruskal's Algorithm sorts edges by weight first. What would happen if you processed edges in random order instead?",
          options: [
            { label: "A", text: "It would always produce the same MST" },
            { label: "B", text: "It might include edges that form cycles or miss lighter edges" },
            { label: "C", text: "It would be faster but less accurate" },
            { label: "D", text: "It would crash due to stack overflow" },
          ],
          correctLabel: "B",
          explanation: "Without sorting, you might add a heavy edge early that creates a cycle, preventing a lighter edge from being added later. The greedy proof of correctness relies on always considering the lightest available edge first.",
          vizData: [15, 4, 6, 10],
          vizSteps: [
            { data: [15, 4, 6, 10], highlighted: [0], description: "Process 15 first — too heavy!" },
            { data: [15, 4, 6, 10], highlighted: [0, 1], description: "Then 4 — but cycle formed" },
            { data: [15, 4, 6, 10], sorted: [1, 2, 3], description: "Sort first for correctness" },
          ],
        },
      ],
    },
  },
  {
    slug: "topological-sort",
    price: 16,
    name: "Topological Sort",
    category: "graph",
    source: "known",
    description:
      "A linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge (u, v), vertex u comes before v in the ordering.",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    difficulty: "medium",
    tags: ["dag", "scheduling", "dependency-resolution"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE TopologicalSort(graph)
  inDegree = COUNT of incoming edges for each vertex
  queue = all vertices with inDegree 0
  result = EMPTY LIST
  WHILE queue is NOT EMPTY DO
    u = DEQUEUE(queue)
    APPEND u to result
    FOR each neighbor v of u DO
      inDegree[v] = inDegree[v] - 1
      IF inDegree[v] == 0 THEN ENQUEUE(v)
    END FOR
  END WHILE
  RETURN result
END PROCEDURE`,
      javascript: `function topologicalSort(V, edges) {
  const adj = Array.from({ length: V }, () => []);
  const inDeg = Array(V).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v);
    inDeg[v]++;
  }
  const queue = [];
  for (let i = 0; i < V; i++) if (inDeg[i] === 0) queue.push(i);
  const result = [];
  while (queue.length) {
    const u = queue.shift();
    result.push(u);
    for (const v of adj[u]) {
      inDeg[v]--;
      if (inDeg[v] === 0) queue.push(v);
    }
  }
  return result;
}`,
      python: `from collections import deque

def topological_sort(V, edges):
    adj = [[] for _ in range(V)]
    in_deg = [0] * V
    for u, v in edges:
        adj[u].append(v)
        in_deg[v] += 1
    queue = deque([i for i in range(V) if in_deg[i] == 0])
    result = []
    while queue:
        u = queue.popleft()
        result.append(u)
        for v in adj[u]:
            in_deg[v] -= 1
            if in_deg[v] == 0:
                queue.append(v)
    return result`,
      cpp: `vector<int> topologicalSort(int V, vector<pair<int,int>>& edges) {
    vector<vector<int>> adj(V);
    vector<int> inDeg(V, 0);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        inDeg[v]++;
    }
    queue<int> q;
    for (int i = 0; i < V; i++) if (inDeg[i] == 0) q.push(i);
    vector<int> result;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        result.push_back(u);
        for (int v : adj[u]) {
            if (--inDeg[v] == 0) q.push(v);
        }
    }
    return result;
}`,
      java: `public static List<Integer> topologicalSort(int V, int[][] edges) {
    List<List<Integer>> adj = new ArrayList<>();
    int[] inDeg = new int[V];
    for (int i = 0; i < V; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) { adj.get(e[0]).add(e[1]); inDeg[e[1]]++; }
    Queue<Integer> q = new LinkedList<>();
    for (int i = 0; i < V; i++) if (inDeg[i] == 0) q.offer(i);
    List<Integer> result = new ArrayList<>();
    while (!q.isEmpty()) {
        int u = q.poll();
        result.add(u);
        for (int v : adj.get(u)) if (--inDeg[v] == 0) q.offer(v);
    }
    return result;
}`,
    },
    steps: [
      { data: [0, 1, 2, 3, 4], highlighted: [0], description: "Vertex 0 has in-degree 0" },
      { data: [0, 1, 2, 3, 4], highlighted: [0, 1], description: "Process 0, reduce in-degree of neighbors" },
      { data: [0, 1, 2, 3, 4], highlighted: [0, 1, 2], description: "Vertex 2 now has in-degree 0" },
      { data: [0, 1, 2, 3, 4], sorted: [0, 1, 2, 3, 4], description: "Topological order complete!" },
    ],
    content: {
      whatItSolves: "Topological Sort solves the problem of ordering tasks with dependencies — finding a valid sequence where every task comes after its prerequisites. It is used in build systems (Make), package managers (npm), course scheduling, and spreadsheet formula evaluation.",
      inputOutput: [
        { input: "V=4, edges=[(0,1),(0,2),(1,3),(2,3)]", output: "[0, 1, 2, 3] or [0, 2, 1, 3]" },
        { input: "V=3, edges=[(0,1),(1,2)]", output: "[0, 1, 2]" },
      ],
      howItWorks: "Calculate the in-degree (number of incoming edges) for each vertex. Start with vertices that have in-degree 0 (no dependencies). Process them, reducing the in-degree of their neighbors. When a neighbor's in-degree reaches 0, it becomes available. Continue until all vertices are processed.",
      puzzles: [
        {
          category: "reality",
          scenario: "You need to get dressed but have dependencies: socks before shoes, pants before belt, shirt before tie. Which algorithm finds a valid order to get dressed?",
          options: [
            { label: "A", text: "Binary Search" },
            { label: "B", text: "Topological Sort" },
            { label: "C", text: "Bubble Sort" },
            { label: "D", text: "Fibonacci Sequence" },
          ],
          correctLabel: "B",
          explanation: "Topological Sort handles dependency ordering — it finds a valid sequence where every item comes after all its prerequisites. Perfect for scheduling tasks with constraints.",
          vizData: [0, 1, 2, 3, 4],
          vizSteps: [
            { data: [0, 1, 2, 3, 4], highlighted: [0, 2], description: "No deps: socks, shirt" },
            { data: [0, 1, 2, 3, 4], highlighted: [0, 2, 1], description: "Now: pants (after shirt)" },
            { data: [0, 1, 2, 3, 4], sorted: [0, 1, 2, 3, 4], description: "Order found!" },
          ],
        },
        {
          category: "math",
          scenario: "A DAG has a cycle. What happens when you run Topological Sort on it?",
          options: [
            { label: "A", text: "It returns a valid ordering" },
            { label: "B", text: "It returns fewer vertices than expected" },
            { label: "C", text: "It crashes with a stack overflow" },
            { label: "D", text: "It returns the cycle as the result" },
          ],
          correctLabel: "B",
          explanation: "Topological Sort only works on DAGs. If there's a cycle, vertices in the cycle will never reach in-degree 0, so they won't be included in the result. The result will have fewer vertices than the graph has.",
          vizData: [3, 2, 1],
          vizSteps: [
            { data: [3, 2, 1], highlighted: [0], description: "Process independent vertices" },
            { data: [3, 2, 1], highlighted: [0, 1], description: "Cycle vertices stuck" },
            { data: [3, 2, 1], sorted: [0], description: "Only 1 of 3 processed!" },
          ],
        },
        {
          category: "science",
          scenario: "A compiler needs to determine the order to evaluate spreadsheet cells where some cells reference others. Cell A1 = 5, B1 = A1+3, C1 = B1*2. What order should they be evaluated?",
          options: [
            { label: "A", text: "C1, B1, A1" },
            { label: "B", text: "A1, C1, B1" },
            { label: "C", text: "A1, B1, C1" },
            { label: "D", text: "Any order works" },
          ],
          correctLabel: "C",
          explanation: "Topological Sort gives A1, B1, C1 — each cell is evaluated after the cells it depends on. Evaluating in any other order would use stale/undefined values.",
          vizData: [5, 8, 16],
          vizSteps: [
            { data: [5, 8, 16], highlighted: [0], description: "Evaluate A1 = 5" },
            { data: [5, 8, 16], highlighted: [0, 1], description: "Evaluate B1 = 5+3 = 8" },
            { data: [5, 8, 16], sorted: [0, 1, 2], description: "Evaluate C1 = 8*2 = 16" },
          ],
        },
        {
          category: "logic",
          scenario: "In a valid Topological Sort of a DAG with 5 vertices, can vertex 3 appear before vertex 1 if there is an edge from 1 to 3?",
          options: [
            { label: "A", text: "Yes, if there are other paths" },
            { label: "B", text: "No, because 1 must come before 3" },
            { label: "C", text: "Only if the graph is a tree" },
            { label: "D", text: "It depends on the starting vertex" },
          ],
          correctLabel: "B",
          explanation: "By definition, in a Topological Sort, if there is an edge from u to v, then u must appear before v. Since there is an edge from 1 to 3, vertex 1 must come before vertex 3 in any valid topological order.",
          vizData: [1, 2, 3, 4, 5],
          vizSteps: [
            { data: [1, 2, 3, 4, 5], highlighted: [0], description: "Edge: 1→3" },
            { data: [1, 2, 3, 4, 5], highlighted: [0, 2], description: "1 must precede 3" },
            { data: [1, 2, 3, 4, 5], sorted: [0, 1, 2, 3, 4], description: "Valid order: 1 before 3" },
          ],
        },
      ],
    },
  },
  {
    slug: "bellman-ford",
    price: 20,
    name: "Bellman-Ford Algorithm",
    category: "graph",
    source: "known",
    description: "Computes shortest paths from a source in graphs that may have negative edge weights, and detects negative cycles.",
    timeComplexity: "O(V * E)",
    spaceComplexity: "O(V)",
    difficulty: "medium",
    tags: ["shortest-path", "negative-weights", "graphs"],
    code: {
      pseudocode: `_PROCEDURE BellmanFord(V, edges, src)
  dist = array of +INF; dist[src] = 0
  FOR i = 1 TO V-1 DO
    FOR EACH (u,v,w) IN edges DO
      IF dist[u] + w < dist[v] THEN dist[v] = dist[u] + w END IF
    END FOR
  END FOR
  FOR EACH (u,v,w) IN edges DO
    IF dist[u] + w < dist[v] THEN RETURN "Negative cycle" END IF
  END FOR
  RETURN dist
END PROCEDURE`,
      javascript: `function bellmanFord(V, edges, src) {
  const dist = Array(V).fill(Infinity);
  dist[src] = 0;
  for (let i = 0; i < V - 1; i++) {
    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }
  for (const [u, v, w] of edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) throw new Error('Negative cycle');
  }
  return dist;
}`,
      python: `def bellman_ford(V, edges, src):
    dist = [float('inf')] * V
    dist[src] = 0
    for _ in range(V - 1):
        for u, v, w in edges:
            if dist[u] != float('inf') and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    for u, v, w in edges:
        if dist[u] != float('inf') and dist[u] + w < dist[v]:
            raise ValueError('Negative cycle')
    return dist`,
      cpp: `vector<long long> bellmanFord(int V, vector<array<int,3>>& edges, int src) {
    vector<long long> dist(V, LLONG_MAX / 4);
    dist[src] = 0;
    for (int i = 0; i < V - 1; i++)
        for (auto &e : edges)
            if (dist[e[0]] < LLONG_MAX / 4 && dist[e[0]] + e[2] < dist[e[1]])
                dist[e[1]] = dist[e[0]] + e[2];
    return dist;
}`,
      java: `static int[] bellmanFord(int V, int[][] edges, int src) {
    int INF = 1000000000;
    int[] dist = new int[V];
    Arrays.fill(dist, INF);
    dist[src] = 0;
    for (int i = 0; i < V - 1; i++)
        for (int[] e : edges)
            if (dist[e[0]] < INF && dist[e[0]] + e[2] < dist[e[1]])
                dist[e[1]] = dist[e[0]] + e[2];
    return dist;
}`
    },
    steps:[{data:[0,'INF','INF','INF'],highlighted:[0],description:"Init distances from source"},{data:[0,4,5,'INF'],highlighted:[1,2],description:"Relax edges"},{data:[0,4,5,6],sorted:[0,1,2,3],description:"Shortest distances found"}],
    content:{
      whatItSolves:"Bellman-Ford finds shortest paths from one source even when edges can be negative, and it can detect negative cycles. Dijkstra fails with negative edges.",
      inputOutput:[{input:"V=4, edges=[(0,1,4),(0,2,5),(1,2,-3),(2,3,4)], src=0",output:"[0,4,1,5]"}],
      howItWorks:"Initialize source to 0 and others to infinity. Relax every edge V-1 times (a shortest simple path has at most V-1 edges). Do one more pass to detect negative cycles.",
      puzzles:[
        {category:"reality",scenario:"A currency exchange graph has some rates that effectively give negative-cost cycles (arbitrage). Which shortest-path algorithm can detect that?",options:[{label:"A",text:"Dijkstra's"},{label:"B",text:"Bellman-Ford"},{label:"C",text:"BFS only"},{label:"D",text:"Binary Search"}],correctLabel:"B",explanation:"Bellman-Ford handles negative edges and detects negative cycles, which maps to arbitrage detection.",vizData:[1,-2,1],vizSteps:[{data:[1,-2,1],highlighted:[0,1],description:"Relax edges with negatives"},{data:[1,-2,1],sorted:[],description:"Negative cycle detectable"}]},
        {category:"math",scenario:"Why run relaxation V-1 times?",options:[{label:"A",text:"Because a simple shortest path has at most V-1 edges"},{label:"B",text:"It is random"},{label:"C",text:"To sort edges"},{label:"D",text:"Because V-1 is always even"}],correctLabel:"A",explanation:"Each iteration guarantees shortest paths using i edges; maximum simple path length is V-1.",vizData:[5],vizSteps:[{data:[5],highlighted:[0],description:"V nodes => V-1 edges max"}]},
        {category:"science",scenario:"In a network with occasional negative delay adjustments, which is safer than Dijkstra?",options:[{label:"A",text:"Bellman-Ford"},{label:"B",text:"Bubble Sort"},{label:"C",text:"Linear Search"},{label:"D",text:"Counting Sort"}],correctLabel:"A",explanation:"Bellman-Ford supports negative weights; Dijkstra assumes non-negative.",vizData:[0,2,-1,3],vizSteps:[{data:[0,2,-1,3],highlighted:[2],description:"Negative edge exists"},{data:[0,2,-1,3],sorted:[0],description:"Bellman-Ford still works"}]},
        {category:"logic",scenario:"If a V-th relaxation still improves a distance, what does it mean?",options:[{label:"A",text:"There is a negative-weight cycle reachable from source"},{label:"B",text:"The graph is sorted"},{label:"C",text:"The answer is zero"},{label:"D",text:"Edges are undirected only"}],correctLabel:"A",explanation:"A path longer than V-1 edges that still improves implies a cycle with negative total weight.",vizData:[0,-1,-1],vizSteps:[{data:[0,-1,-1],highlighted:[1,2],description:"Can still relax after V-1"},{data:[0,-1,-1],sorted:[],description:"Negative cycle"}]}
      ]
    }
  },
  {
    slug: "prims-algorithm",
    price: 20,
    name: "Prim's MST",
    category: "graph",
    source: "known",
    description: "Builds a minimum spanning tree by growing it one cheapest edge at a time from a starting node.",
    timeComplexity: "O(E log V)",
    spaceComplexity: "O(V)",
    difficulty: "medium",
    tags: ["mst", "greedy", "graph"],
    code: {
      pseudocode: `PROCEDURE Prim(graph, start)
  mst = EMPTY SET
  visited = {start}
  pq = edges from start
  WHILE visited != all nodes DO
    (u,v,w) = EXTRACT_MIN(pq)
    IF v NOT IN visited THEN
      ADD (u,v,w) TO mst; ADD v TO visited
      ADD edges from v to pq
    END IF
  END WHILE
  RETURN mst
END PROCEDURE`,
      javascript: `function prim(graph, start = 0) {
  const visited = new Set([start]);
  const mst = [];
  const edges = graph[start].map(([v, w]) => [start, v, w]);
  while (visited.size < graph.length) {
    edges.sort((a, b) => a[2] - b[2]);
    const e = edges.shift();
    if (!e) break;
    const [u, v, w] = e;
    if (visited.has(v)) continue;
    visited.add(v);
    mst.push(e);
    for (const [nv, nw] of graph[v]) if (!visited.has(nv)) edges.push([v, nv, nw]);
  }
  return mst;
}`,
      python: `import heapq

def prim(graph, start=0):
    visited = {start}
    mst = []
    pq = [(w, start, v) for v, w in graph[start]]
    heapq.heapify(pq)
    while pq and len(visited) < len(graph):
        w, u, v = heapq.heappop(pq)
        if v in visited: continue
        visited.add(v)
        mst.append((u, v, w))
        for nv, nw in graph[v]:
            if nv not in visited: heapq.heappush(pq, (nw, v, nv))
    return mst`,
      cpp: `vector<tuple<int,int,int>> prim(vector<vector<pair<int,int>>>& graph, int start=0) {
    vector<char> visited(graph.size(), false);
    priority_queue<tuple<int,int,int>, vector<tuple<int,int,int>>, greater<>> pq;
    vector<tuple<int,int,int>> mst;
    visited[start] = true;
    for (auto [v,w] : graph[start]) pq.push({w,start,v});
    while (!pq.empty() && mst.size() < graph.size() - 1) {
        auto [w,u,v] = pq.top(); pq.pop();
        if (visited[v]) continue;
        visited[v] = true; mst.push_back({u,v,w});
        for (auto [nv,nw] : graph[v]) if (!visited[nv]) pq.push({nw,v,nv});
    }
    return mst;
}`,
      java: `static List<int[]> prim(List<int[]>[] graph, int start) {
    boolean[] visited = new boolean[graph.length];
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    List<int[]> mst = new ArrayList<>();
    visited[start] = true;
    for (int[] e : graph[start]) pq.offer(new int[]{e[1], start, e[0]});
    while (!pq.isEmpty() && mst.size() < graph.length - 1) {
        int[] e = pq.poll();
        if (visited[e[2]]) continue;
        visited[e[2]] = true;
        mst.add(e);
        for (int[] ne : graph[e[2]]) if (!visited[ne[0]]) pq.offer(new int[]{ne[1], e[2], ne[0]});
    }
    return mst;
}`
    },
    steps:[{data:[0,1,2,3,4],highlighted:[0],description:"Start at node A"},{data:[0,1,2,3,4],highlighted:[0,2],description:"Pick cheapest edge crossing cut"},{data:[0,1,2,3,4],sorted:[0,1,2,3,4],description:"MST built"}],
    content:{
      whatItSolves:"Prim's algorithm finds a minimum spanning tree: connects all nodes with minimum total edge weight and no cycles. Useful for network design (cables, roads, pipes).",
      inputOutput:[{input:"Connected weighted graph",output:"Set of edges forming MST"}],
      howItWorks:"Start from any node. Repeatedly add the cheapest edge that connects a visited node to an unvisited node (a cut edge). Continue until all nodes are included.",
      puzzles:[
        {category:"reality",scenario:"You need to connect 5 villages with roads using minimum total asphalt. Which algorithm fits?",options:[{label:"A",text:"Prim's / MST"},{label:"B",text:"Binary Search"},{label:"C",text:"Linear Search"},{label:"D",text:"Bubble Sort"}],correctLabel:"A",explanation:"Minimum Spanning Tree minimizes total connection cost while connecting all nodes.",vizData:[2,3,1,4],vizSteps:[{data:[2,3,1,4],highlighted:[2],description:"Pick cheapest edge (1)"},{data:[2,3,1,4],sorted:[0,2],description:"Grow MST greedily"}]},
        {category:"math",scenario:"Prim and Kruskal both produce an MST. What's a key difference?",options:[{label:"A",text:"Prim grows one connected tree; Kruskal picks global smallest edges"},{label:"B",text:"They solve different problems"},{label:"C",text:"Kruskal needs a start node"},{label:"D",text:"Prim works only on trees"}],correctLabel:"A",explanation:"Prim expands a single frontier from a start node; Kruskal sorts edges globally and unions components.",vizData:[1,2,3],vizSteps:[{data:[1,2,3],highlighted:[0],description:"Prim: grow from start"},{data:[1,2,3],highlighted:[1],description:"Kruskal: global edge order"}]},
        {category:"science",scenario:"Designing a low-cost power grid connecting labs with minimal wiring is an example of:",options:[{label:"A",text:"Minimum Spanning Tree"},{label:"B",text:"Shortest path from one source"},{label:"C",text:"Sorting"},{label:"D",text:"Hashing"}],correctLabel:"A",explanation:"Connecting all points with minimum total weight is exactly MST.",vizData:[5,2,6,1],vizSteps:[{data:[5,2,6,1],highlighted:[3],description:"Choose cheapest connection"},{data:[1,2,5],sorted:[0,1,2],description:"All connected cheaply"}]},
        {category:"logic",scenario:"Prim's greedy choice is safe because of which property?",options:[{label:"A",text:"Cut property"},{label:"B",text:"Randomness"},{label:"C",text:"Negative cycles"},{label:"D",text:"Sorting stability"}],correctLabel:"A",explanation:"The cut property says the minimum-weight edge crossing any cut is safe to include in some MST.",vizData:[1,4,2],vizSteps:[{data:[1,4,2],highlighted:[0],description:"Minimum edge across cut"},{data:[1,4,2],sorted:[0],description:"Safe to add"}]}
      ]
    }
  }

];
