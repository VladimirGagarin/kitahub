export const graphAlgorithms = [
  {
    slug: "bfs",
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
  },
  {
    slug: "dfs",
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
  },
];
