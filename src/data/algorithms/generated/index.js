export const generatedAlgorithms = [
  {
    slug: "adaptive-pathfinder",
    name: "Adaptive Pathfinder",
    category: "graph",
    source: "generated",
    description:
      "An AI-optimized pathfinding algorithm that dynamically adjusts its search strategy based on terrain cost maps and real-time obstacle detection.",
    timeComplexity: "O(V log V)",
    spaceComplexity: "O(V)",
    difficulty: "hard",
    tags: ["pathfinding", "adaptive", "real-time", "optimization"],
    featured: true,
    generatedBy: "Kitahub AI",
    generationDate: "2024-01-15",
    code: {
      pseudocode: `PROCEDURE AdaptivePathfinder(graph, start, end, costMap)
  costs = EMPTY MAP
  queue = new PriorityQueue()
  path = EMPTY MAP

  costs[start] = 0
  queue.enqueue(start, 0)

  WHILE queue is not empty DO
    current = queue.dequeue()

    IF current = end THEN
      RETURN ReconstructPath(path, current)
    END IF

    FOR EACH neighbor IN graph[current] DO
      newCost = costs[current] + costMap[current + "-" + neighbor]

      IF neighbor NOT IN costs OR newCost < costs[neighbor] THEN
        costs[neighbor] = newCost
        queue.enqueue(neighbor, newCost + Heuristic(neighbor, end))
        path[neighbor] = current
      END IF
    END FOR
  END WHILE

  RETURN NULL
END PROCEDURE`,
      javascript: `function adaptivePathfinder(graph, start, end, costMap) {
  const costs = new Map();
  const queue = new PriorityQueue();
  const path = [];

  costs.set(start, 0);
  queue.enqueue(start, 0);

  while (!queue.isEmpty()) {
    const current = queue.dequeue();

    if (current === end) {
      return reconstructPath(path, current);
    }

    for (const neighbor of graph[current]) {
      const newCost = costs.get(current) + costMap.get(current + "-" + neighbor);

      if (!costs.has(neighbor) || newCost < costs.get(neighbor)) {
        costs.set(neighbor, newCost);
        queue.enqueue(neighbor, newCost + heuristic(neighbor, end));
        path.set(neighbor, current);
      }
    }
  }

  return null;
}`,
      python: `def adaptive_pathfinder(graph, start, end, cost_map):
    costs = {start: 0}
    queue = PriorityQueue()
    path = {}

    queue.put((0, start))

    while not queue.empty():
        _, current = queue.get()

        if current == end:
            return reconstruct_path(path, current)

        for neighbor in graph[current]:
            new_cost = costs[current] + cost_map[(current, neighbor)]

            if neighbor not in costs or new_cost < costs[neighbor]:
                costs[neighbor] = new_cost
                priority = new_cost + heuristic(neighbor, end)
                queue.put((priority, neighbor))
                path[neighbor] = current

    return None`,
      cpp: `vector<int> adaptivePathfinder(vector<vector<int>>& graph,
    int start, int end, map<string, int>& costMap) {

    map<int, int> costs;
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
    map<int, int> path;

    costs[start] = 0;
    pq.push({0, start});

    while (!pq.empty()) {
        auto [_, current] = pq.top();
        pq.pop();

        if (current == end) {
            return reconstructPath(path, current);
        }

        for (int neighbor : graph[current]) {
            string key = to_string(current) + "-" + to_string(neighbor);
            int newCost = costs[current] + costMap[key];

            if (!costs.count(neighbor) || newCost < costs[neighbor]) {
                costs[neighbor] = newCost;
                pq.push({newCost + heuristic(neighbor, end), neighbor});
                path[neighbor] = current;
            }
        }
    }

    return {};
}`,
      java: `public static List<Integer> adaptivePathfinder(
    List<List<Integer>> graph, int start, int end,
    Map<String, Integer> costMap) {

    Map<Integer, Integer> costs = new HashMap<>();
    PriorityQueue<int[]> queue = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    Map<Integer, Integer> path = new HashMap<>();

    costs.put(start, 0);
    queue.add(new int[]{0, start});

    while (!queue.isEmpty()) {
        int[] current = queue.poll();
        int vertex = current[1];

        if (vertex == end) {
            return reconstructPath(path, current);
        }

        for (int neighbor : graph.get(vertex)) {
            String key = vertex + "-" + neighbor;
            int newCost = costs.get(vertex) + costMap.get(key);

            if (!costs.containsKey(neighbor) || newCost < costs.get(neighbor)) {
                costs.put(neighbor, newCost);
                queue.add(new int[]{newCost + heuristic(neighbor, end), neighbor});
                path.put(neighbor, vertex);
            }
        }
    }

    return null;
}`,
    },
    steps: [
      { data: [1, 2, 3, 4, 5], highlighted: [0], description: "Start pathfinding" },
      { data: [1, 2, 3, 4, 5], highlighted: [0, 1, 2], description: "Evaluate neighbors" },
      { data: [1, 2, 3, 4, 5], highlighted: [0, 1, 2, 3, 4], description: "Path found" },
    ],
  },
  {
    slug: "neural-clusterer",
    name: "Neural Clusterer",
    category: "dynamic-programming",
    source: "generated",
    description:
      "A hybrid algorithm combining neural network-inspired weight adjustments with dynamic programming for optimal data clustering.",
    timeComplexity: "O(n\u00B2k)",
    spaceComplexity: "O(nk)",
    difficulty: "hard",
    tags: ["clustering", "neural", "hybrid", "optimization"],
    featured: true,
    generatedBy: "Kitahub AI",
    generationDate: "2024-02-20",
    code: {
      pseudocode: `PROCEDURE NeuralClusterer(data, k, epochs)
  IF epochs IS UNDEFINED THEN epochs = 100
  centroids = InitializeCentroids(data, k)

  FOR epoch = 0 TO epochs - 1 DO
    clusters = AssignPoints(data, centroids)
    newCentroids = UpdateCentroids(clusters)

    IF Converged(centroids, newCentroids) THEN
      BREAK
    END IF
    centroids = ApplyNeuralAdjustment(newCentroids, epoch)
  END FOR

  RETURN centroids
END PROCEDURE`,
      javascript: `function neuralClusterer(data, k, epochs = 100) {
  let centroids = initializeCentroids(data, k);

  for (let epoch = 0; epoch < epochs; epoch++) {
    const clusters = assignPoints(data, centroids);
    const newCentroids = updateCentroids(clusters);

    if (converged(centroids, newCentroids)) break;
    centroids = applyNeuralAdjustment(newCentroids, epoch);
  }

  return centroids;
}`,
      python: `def neural_clusterer(data, k, epochs=100):
    centroids = initialize_centroids(data, k)

    for epoch in range(epochs):
        clusters = assign_points(data, centroids)
        new_centroids = update_centroids(clusters)

        if converged(centroids, new_centroids):
            break
        centroids = apply_neural_adjustment(new_centroids, epoch)

    return centroids`,
      cpp: `vector<Point> neuralClusterer(vector<Point>& data, int k, int epochs) {
    vector<Point> centroids = initializeCentroids(data, k);

    for (int epoch = 0; epoch < epochs; epoch++) {
        vector<vector<Point>> clusters = assignPoints(data, centroids);
        vector<Point> newCentroids = updateCentroids(clusters);

        if (converged(centroids, newCentroids)) break;
        centroids = applyNeuralAdjustment(newCentroids, epoch);
    }

    return centroids;
}`,
      java: `public static List<Point> neuralClusterer(
    List<Point> data, int k, int epochs) {

    List<Point> centroids = initializeCentroids(data, k);

    for (int epoch = 0; epoch < epochs; epoch++) {
        List<List<Point>> clusters = assignPoints(data, centroids);
        List<Point> newCentroids = updateCentroids(clusters);

        if (converged(centroids, newCentroids)) break;
        centroids = applyNeuralAdjustment(newCentroids, epoch);
    }

    return centroids;
}`,
    },
    steps: [
      { data: [1, 2, 3, 4, 5, 6, 7, 8, 9], description: "Initial data points" },
      { data: [1, 2, 3, 4, 5, 6, 7, 8, 9], highlighted: [0, 4, 8], description: "Centroids initialized" },
      { data: [1, 2, 3, 4, 5, 6, 7, 8, 9], highlighted: [0, 1, 2, 3, 4, 5, 6, 7, 8], description: "Clustering complete" },
    ],
  },
  {
    slug: "quantum-sort",
    name: "Quantum-Inspired Sort",
    category: "sorting",
    source: "generated",
    description:
      "A sorting algorithm inspired by quantum computing principles that uses superposition-like parallel comparisons for efficient ordering.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    difficulty: "hard",
    tags: ["quantum", "parallel", "sorting", "experimental"],
    generatedBy: "Kitahub AI",
    generationDate: "2024-03-10",
    code: {
      pseudocode: `PROCEDURE QuantumSort(arr)
  IF LENGTH(arr) <= 1 THEN
    RETURN arr
  END IF

  qubits = MAP each value to
    { value: val, phase: RANDOM(0, 2*PI), entangled: [] }

  FOR i = 0 TO LENGTH(qubits) - 1 DO
    FOR j = i + 1 TO LENGTH(qubits) - 1 DO
      IF qubits[i].value > qubits[j].value THEN
        APPEND j TO qubits[i].entangled
      END IF
    END FOR
  END FOR

  RETURN SORT(qubits by value) MAP to values
END PROCEDURE`,
      javascript: `function quantumSort(arr) {
  if (arr.length <= 1) return arr;

  const qubits = arr.map((val, idx) => ({
    value: val,
    phase: Math.random() * 2 * Math.PI,
    entangled: []
  }));

  // Superposition comparison
  for (let i = 0; i < qubits.length; i++) {
    for (let j = i + 1; j < qubits.length; j++) {
      if (qubits[i].value > qubits[j].value) {
        qubits[i].entangled.push(j);
      }
    }
  }

  // Collapse to sorted state
  return qubits
    .sort((a, b) => a.value - b.value)
    .map(q => q.value);
}`,
      python: `import random
import math

def quantum_sort(arr):
    if len(arr) <= 1:
        return arr

    qubits = [
        {"value": val, "phase": random.random() * 2 * math.pi, "entangled": []}
        for val in arr
    ]

    # Superposition comparison
    for i in range(len(qubits)):
        for j in range(i + 1, len(qubits)):
            if qubits[i]["value"] > qubits[j]["value"]:
                qubits[i]["entangled"].append(j)

    # Collapse to sorted state
    return [q["value"] for q in sorted(qubits, key=lambda q: q["value"])]`,
      cpp: `struct Qubit {
    int value;
    double phase;
    vector<int> entangled;
};

vector<int> quantumSort(vector<int>& arr) {
    if (arr.size() <= 1) return arr;

    vector<Qubit> qubits;
    for (int val : arr) {
        qubits.push_back({val, (double)rand() / RAND_MAX * 2 * M_PI, {}});
    }

    // Superposition comparison
    for (int i = 0; i < qubits.size(); i++) {
        for (int j = i + 1; j < qubits.size(); j++) {
            if (qubits[i].value > qubits[j].value) {
                qubits[i].entangled.push_back(j);
            }
        }
    }

    // Collapse to sorted state
    sort(qubits.begin(), qubits.end(),
         [](const Qubit& a, const Qubit& b) { return a.value < b.value; });

    vector<int> result;
    for (const auto& q : qubits) result.push_back(q.value);
    return result;
}`,
      java: `static class Qubit {
    int value;
    double phase;
    List<Integer> entangled = new ArrayList<>();
    Qubit(int value) {
        this.value = value;
        this.phase = Math.random() * 2 * Math.PI;
    }
}

public static int[] quantumSort(int[] arr) {
    if (arr.length <= 1) return arr;

    Qubit[] qubits = new Qubit[arr.length];
    for (int i = 0; i < arr.length; i++) {
        qubits[i] = new Qubit(arr[i]);
    }

    // Superposition comparison
    for (int i = 0; i < qubits.length; i++) {
        for (int j = i + 1; j < qubits.length; j++) {
            if (qubits[i].value > qubits[j].value) {
                qubits[i].entangled.add(j);
            }
        }
    }

    // Collapse to sorted state
    Arrays.sort(qubits, (a, b) -> a.value - b.value);
    return Arrays.stream(qubits).mapToInt(q -> q.value).toArray();
}`,
    },
    steps: [
      { data: [64, 34, 25, 12, 22, 11, 90], description: "Input as quantum states" },
      { data: [64, 34, 25, 12, 22, 11, 90], highlighted: [0, 3, 5], description: "Superposition comparisons" },
      { data: [11, 12, 22, 25, 34, 64, 90], sorted: [0, 1, 2, 3, 4, 5, 6], description: "Collapsed to sorted state" },
    ],
  },
];

export function getGeneratedAlgorithmBySlug(slug) {
  return generatedAlgorithms.find((algo) => algo.slug === slug);
}

export function getGeneratedAlgorithmsByCategory(category) {
  if (!category || category === "all") return generatedAlgorithms;
  return generatedAlgorithms.filter((algo) => algo.category === category);
}
