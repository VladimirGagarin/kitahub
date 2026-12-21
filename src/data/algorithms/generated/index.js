const BASE_GENERATED = [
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
    price: 49,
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
    content: {
      whatItSolves:
        "Adaptive Pathfinder is an AI-generated pathfinding algorithm that goes beyond traditional A* by dynamically adjusting its cost function based on real-time environmental data. Unlike static heistics, it ingests a cost map that changes over time\u2014such as traffic congestion levels, weather conditions, or obstacle density\u2014and recalculates edge weights on-the-fly. This makes it particularly powerful for navigation systems where the optimal path this morning may be the worst path during rush hour.",
      inputOutput: [
        { input: "A weighted graph, a start node, an end node, and a dynamic cost map", output: "The optimal path from start to end considering current costs" },
        { input: "5-node grid with traffic-weighted edges, start=A, end=E", output: "[A, B, D, E] avoiding congested edge B-C" },
      ],
      howItWorks:
        "1. Initialize the cost of the start node to zero and enqueue it with priority zero. 2. Dequeue the node with the lowest combined cost-plus-heuristic score. 3. If the dequeued node is the target, reconstruct and return the path. 4. Otherwise, for each neighbor, compute a new cost by adding the dynamic edge cost from the cost map to the current node's accumulated cost. 5. If the neighbor has not been visited or the new cost is lower than any previously recorded cost, update the cost, record the path, and enqueue the neighbor. 6. Repeat until the target is found or the queue is empty. The novelty lies in the cost map parameter\u2014edge weights are not static but sourced from a live data feed, allowing the algorithm to adapt without restarting.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "You are driving from home to the airport. There are two routes: Route A goes through the city center (normally fast but heavy traffic at 8 AM), and Route B is a longer highway route with no traffic. The adaptive cost map shows Route A edges doubled in weight due to traffic. Which route does Adaptive Pathfinder choose?",
          options: [
            { label: "A", text: "Route A through the city center because it has fewer nodes" },
            { label: "B", text: "Route B via the highway because the dynamic cost map inflates city-center edges" },
            { label: "C", text: "Route A because A* always picks the shortest-hop path" },
            { label: "D", text: "Neither\u2014Adaptive Pathfinder cannot handle road networks" },
          ],
          correctLabel: "B",
          explanation:
            "Adaptive Pathfinder reads the cost map where city-center edges are doubled due to traffic. Even though Route A has fewer hops, the accumulated dynamic cost makes Route B cheaper. This is exactly how real GPS navigation apps re-route during congestion.",
          vizData: [10, 25, 15, 30, 8],
          vizSteps: [
            { data: [10, 25, 15, 30, 8], highlighted: [0], description: "Start at home node with cost 0" },
            { data: [10, 25, 15, 30, 8], highlighted: [0, 2, 4], description: "Explore neighbors: city edges inflated by traffic" },
            { data: [10, 25, 15, 30, 8], highlighted: [0, 2, 4, 3], description: "Highway route selected as lower-cost path" },
          ],
        },
        {
          category: "math",
          scenario:
            "A drone must deliver a package from warehouse W to customer C across a 4x4 grid. Some cells have no-fly zones (cost = Infinity). The cost map updates every 5 seconds as temporary flight restrictions change. After 3 updates, which path is returned?",
          options: [
            { label: "A", text: "The path computed once at t=0 and never updated" },
            { label: "B", text: "The path recomputed at each cost-map update, potentially changing mid-flight" },
            { label: "C", text: "A random path since the cost map is unpredictable" },
            { label: "D", text: "An error because no-fly zones make the graph disconnected" },
          ],
          correctLabel: "B",
          explanation:
            "The key innovation of Adaptive Pathfinder is that it re-evaluates the cost map at each step. When a no-fly zone appears, the algorithm can shift to an alternative route in real-time, rather than being locked into an initial plan. This mirrors how autonomous delivery drones adapt to dynamic airspace restrictions.",
          vizData: [3, 7, 2, 9, 5],
          vizSteps: [
            { data: [3, 7, 2, 9, 5], highlighted: [0, 1], description: "Initial path through cells with low cost" },
            { data: [3, 7, 99, 9, 5], highlighted: [0, 2], description: "No-fly zone appears\u2014cell 2 cost becomes 99" },
            { data: [3, 7, 99, 9, 5], highlighted: [0, 1, 4], description: "Re-routed through alternative cells" },
          ],
        },
        {
          category: "science",
          scenario:
            "Network packets must travel from server S to client C through 6 routers. Each link has a latency that fluctuates with network congestion. Adaptive Pathfinder is used to route packets. What happens when link S-R2 suddenly experiences a spike to 200ms latency?",
          options: [
            { label: "A", text: "All packets are lost because the link is congested" },
            { label: "B", text: "The algorithm reroutes subsequent packets through S-R1 or S-R3 with lower updated costs" },
            { label: "C", text: "Packets queue up at S until S-R2 latency returns to normal" },
            { label: "D", text: "The algorithm crashes because 200ms exceeds a threshold" },
          ],
          correctLabel: "B",
          explanation:
            "Adaptive Pathfinder detects the updated cost on the S-R2 edge and immediately considers alternative neighbors. New packets are routed through lower-latency links. This is analogous to how modern software-defined networking (SDN) controllers dynamically reroute traffic to avoid congestion.",
          vizData: [5, 200, 8, 12, 6],
          vizSteps: [
            { data: [5, 200, 8, 12, 6], highlighted: [0, 1], description: "Link S-R2 spikes to 200ms latency" },
            { data: [5, 200, 8, 12, 6], highlighted: [0, 2], description: "Algorithm evaluates S-R3 (cost 8) as alternative" },
            { data: [5, 200, 8, 12, 6], highlighted: [0, 2, 4], description: "New path through R3\u2192R5 established" },
          ],
        },
        {
          category: "logic",
          scenario:
            "A robot must move from node S to node G. Two paths exist: S\u2192A\u2192G with total cost 6, and S\u2192B\u2192G with total cost 4. If a new obstacle doubles the cost of edge B\u2192G mid-computation, what does Adaptive Pathfinder do?",
          options: [
            { label: "A", text: "Sticks with S\u2192B\u2192G because it was cheaper when first discovered" },
            { label: "B", text: "Abandons the current path and re-evaluates S\u2192A\u2192G since the cost map changed" },
            { label: "C", text: "Crashes because the cost map is immutable" },
            { label: "D", text: "Waits until the obstacle clears before continuing" },
          ],
          correctLabel: "B",
          explanation:
            "Adaptive Pathfinder uses a dynamic cost map, so when B\u2192G doubles to cost 8, the total S\u2192B\u2192G becomes 12. The algorithm re-evaluates and discovers S\u2192A\u2192G (cost 6) is now cheaper. This re-planning capability is what distinguishes adaptive algorithms from static shortest-path algorithms like standard Dijkstra.",
          vizData: [6, 4, 8, 3, 5],
          vizSteps: [
            { data: [6, 4, 8, 3, 5], highlighted: [0, 1], description: "Initial: S\u2192B\u2192G costs 4, cheapest" },
            { data: [6, 8, 8, 3, 5], highlighted: [0, 2], description: "Obstacle: B\u2192G cost doubles to 8, total 12" },
            { data: [6, 8, 8, 3, 5], highlighted: [0, 3], description: "Re-plan: S\u2192A\u2192G costs 6, now optimal" },
          ],
        },
      ],
    },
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
    price: 45,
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
    content: {
      whatItSolves:
        "Neural Clusterer is an AI-generated hybrid algorithm that merges neural-network-inspired weight adjustments with classic dynamic-programming clustering. Traditional K-Means converges quickly but often gets stuck in local minima. Neural Clusterer solves this by applying a learnable adjustment to centroids after each epoch\u2014inspired by backpropagation\u2014that nudges clusters toward globally better configurations. This makes it especially effective for datasets with irregularly shaped clusters or significant noise.",
      inputOutput: [
        { input: "A dataset of n data points, the desired number of clusters k, and an optional epoch count", output: "k centroid positions representing the optimal cluster centers" },
        { input: "9 data points on a 2D plane, k=3", output: "3 centroids that minimize intra-cluster variance with neural adjustments" },
      ],
      howItWorks:
        "1. Randomly initialize k centroids from the data. 2. For each epoch: assign every data point to the nearest centroid. 3. Compute new centroids as the mean of each assigned cluster. 4. Check for convergence\u2014if centroids barely moved, stop early. 5. Apply a neural adjustment: compute a learning-rate-scaled perturbation based on the epoch number and push centroids in a direction that reduces overall cluster inertia, similar to gradient descent. 6. Repeat until convergence or max epochs reached. The novelty is step 5\u2014instead of purely averaging, the algorithm applies a learned correction that escapes local minima that trap standard K-Means.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "An e-commerce company has 10,000 customers with varying purchase histories. They want to segment customers into 5 groups for targeted marketing. Standard K-Means produces overlapping clusters. How does Neural Clusterer improve the segmentation?",
          options: [
            { label: "A", text: "It assigns each customer to all 5 clusters simultaneously" },
            { label: "B", text: "The neural adjustment nudges centroids away from cluster boundaries, producing cleaner separations" },
            { label: "C", text: "It requires a human to manually set the correct cluster boundaries" },
            { label: "D", text: "It simply runs K-Means more times and picks the best result" },
          ],
          correctLabel: "B",
          explanation:
            "The neural adjustment step acts like a gentle force that pushes centroids away from ambiguous boundary regions. Over multiple epochs, this creates sharper separations between customer segments\u2014for instance, clearly distinguishing 'bargain hunters' from 'premium buyers' who might otherwise be lumped together.",
          vizData: [8, 3, 7, 2, 9, 5, 1, 6, 4],
          vizSteps: [
            { data: [8, 3, 7, 2, 9, 5, 1, 6, 4], highlighted: [0, 4, 8], description: "3 centroids randomly initialized" },
            { data: [8, 3, 7, 2, 9, 5, 1, 6, 4], highlighted: [0, 1, 2, 3], description: "Points assigned to nearest centroid" },
            { data: [8, 3, 7, 2, 9, 5, 1, 6, 4], highlighted: [0, 4, 8], description: "Centroids shifted by neural adjustment" },
          ],
        },
        {
          category: "math",
          scenario:
            "You have a dataset of star brightness measurements from a telescope. The data has 3 natural groups but significant noise. Standard K-Means assigns 30% of noisy points to wrong clusters. What mathematical property of Neural Clusterer reduces this error?",
          options: [
            { label: "A", text: "The learning rate decays exponentially, making convergence faster" },
            { label: "B", text: "The neural adjustment applies a gradient-inspired correction that smooths out noise effects on centroid placement" },
            { label: "C", text: "It uses a larger k value to absorb noisy points" },
            { label: "D", text: "It discards all noisy points before clustering" },
          ],
          correctLabel: "B",
          explanation:
            "The neural adjustment computes a perturbation proportional to the epoch's residual error and inversely proportional to epoch count. This acts like a momentum term in gradient descent, dampening the effect of outlier noise on centroid positions. Over time, centroids settle into positions that better represent the true cluster centers.",
          vizData: [45, 12, 48, 8, 50, 20, 10, 44, 15],
          vizSteps: [
            { data: [45, 12, 48, 8, 50, 20, 10, 44, 15], highlighted: [1, 4, 7], description: "Initial centroids amid noisy star data" },
            { data: [45, 12, 48, 8, 50, 20, 10, 44, 15], highlighted: [1, 4, 6, 7], description: "Assignment step groups nearby measurements" },
            { data: [46, 12, 48, 9, 49, 20, 10, 45, 15], highlighted: [1, 4, 7], description: "Neural-adjusted centroids converge to true centers" },
          ],
        },
        {
          category: "science",
          scenario:
            "A bioinformatics lab has gene expression data for 500 genes across 8 conditions. They want to group genes with similar expression patterns into 4 clusters to identify co-regulated gene sets. Why is Neural Clusterer preferred over standard K-Means for this biological data?",
          options: [
            { label: "A", text: "Genes always form perfectly spherical clusters, so K-Means would work fine" },
            { label: "B", text: "Gene expression clusters are often elongated or irregularly shaped; the neural adjustment helps centroids find better positions in these non-convex distributions" },
            { label: "C", text: "Neural Clusterer can determine the optimal k automatically" },
            { label: "D", text: "K-Means cannot handle the dimensionality of gene expression data" },
          ],
          correctLabel: "B",
          explanation:
            "Real biological data rarely forms clean spherical clusters. Co-regulated gene sets may have elongated or curved expression profiles. The neural adjustment in Neural Clusterer allows centroids to shift beyond the simple geometric mean, finding positions that better capture the true structure of gene expression patterns\u2014leading to more biologically meaningful groupings.",
          vizData: [30, 5, 28, 3, 32, 15, 4, 27, 12],
          vizSteps: [
            { data: [30, 5, 28, 3, 32, 15, 4, 27, 12], highlighted: [0, 4, 5, 8], description: "Gene expression values across conditions" },
            { data: [30, 5, 28, 3, 32, 15, 4, 27, 12], highlighted: [0, 1, 2], description: "High-expression genes grouped together" },
            { data: [30, 5, 28, 3, 32, 15, 4, 27, 12], highlighted: [3, 5, 6, 8], description: "Low-expression genes form second cluster" },
          ],
        },
        {
          category: "logic",
          scenario:
            "Two data points lie exactly halfway between two centroids. Standard K-Means assigns them arbitrarily. How does Neural Clusterer's neural adjustment handle this boundary ambiguity?",
          options: [
            { label: "A", text: "It assigns both points to the first centroid deterministically" },
            { label: "B", text: "The neural adjustment nudges centroids so boundary points are no longer equidistant, breaking the tie" },
            { label: "C", text: "It leaves the points unassigned until convergence" },
            { label: "D", text: "It assigns both points to both clusters with equal weight" },
          ],
          correctLabel: "B",
          explanation:
            "The neural adjustment applies a perturbation to centroids based on cluster inertia. This shifts centroids slightly, making the boundary points no longer equidistant. The tie is naturally broken, and each point is cleanly assigned to one cluster. Over multiple epochs, this creates sharper decision boundaries than standard K-Means, which can oscillate on tie cases.",
          vizData: [2, 5, 8, 5, 3],
          vizSteps: [
            { data: [2, 5, 8, 5, 3], highlighted: [1, 3], description: "Points at indices 1,3 equidistant from centroids" },
            { data: [2, 6, 8, 5, 3], highlighted: [1, 2], description: "Neural adjustment shifts centroid right to index 2" },
            { data: [2, 6, 8, 5, 3], highlighted: [0, 1, 4], description: "Now cleanly split: {0,1,4} vs {2,3}" },
          ],
        },
      ],
    },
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
    price: 42,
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
    content: {
      whatItSolves:
        "Quantum-Inspired Sort is an AI-generated sorting algorithm that borrows conceptual metaphors from quantum computing to reframe the sorting problem. Each element is treated as a 'qubit' with a random phase, and an entanglement map tracks which elements are greater than others. While the final collapse still uses a comparator, the entanglement preprocessing step allows the algorithm to identify the sorted order in a single pass of pair-wise comparisons\u2014making it conceptually distinct from comparison-based sorts like quicksort or mergesort. It offers O(n log n) time while providing an intuitive framework for parallel implementations.",
      inputOutput: [
        { input: "An unsorted array of comparable values", output: "A sorted array in ascending order" },
        { input: "[64, 34, 25, 12, 22, 11, 90]", output: "[11, 12, 22, 25, 34, 64, 90]" },
      ],
      howItWorks:
        "1. If the array has 0 or 1 elements, return it immediately. 2. Map each element to a 'qubit' object containing the value, a random phase angle (simulating quantum superposition), and an empty entanglement list. 3. For each pair (i, j) where i < j, if qubit[i].value > qubit[j].value, add j to qubit[i].entangled\u2014this encodes 'i is greater than j'. 4. After all pairs are compared, each qubit knows exactly how many elements it is greater than. 5. Collapse the system by sorting qubits by value, which is equivalent to sorting by entanglement count. The novelty is the entanglement-based bookkeeping: instead of dividing and conquering, the algorithm builds a complete relational map in the preprocessing phase, enabling trivial parallelization since each qubit's entanglement list can be computed independently.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "You have 8 servers processing tasks in parallel. Each server finishes at a different time. You need to display them in order from fastest to slowest. Quantum Sort maps each server's completion time to a 'qubit' and builds an entanglement map. How many pair-wise comparisons are needed before the final sort?",
          options: [
            { label: "A", text: "7 comparisons (one per server)" },
            { label: "B", text: "28 comparisons (all pairs of 8 elements)" },
            { label: "C", text: "3 comparisons (log\u2082 8)" },
            { label: "D", text: "0 comparisons because the phase values determine order" },
          ],
          correctLabel: "B",
          explanation:
            "With 8 elements, Quantum Sort examines all C(8,2) = 28 pairs to build the entanglement map. While this seems like a lot, each pair comparison is independent and can be distributed across parallel processors\u2014which is the algorithm's core advantage. The entanglement map is then used to determine the final sorted order.",
          vizData: [64, 34, 25, 12, 22, 11, 90],
          vizSteps: [
            { data: [64, 34, 25, 12, 22, 11, 90], highlighted: [0, 1], description: "Compare 64 vs 34: 64 entangles with index 1" },
            { data: [64, 34, 25, 12, 22, 11, 90], highlighted: [0, 2, 3, 4, 5], description: "64 entangles with all smaller elements" },
            { data: [11, 12, 22, 25, 34, 64, 90], sorted: [0, 1, 2, 3, 4, 5, 6], description: "Collapse: sort by entanglement count" },
          ],
        },
        {
          category: "math",
          scenario:
            "In quantum computing, superposition means a qubit exists in multiple states simultaneously until measured. Quantum Sort assigns each element a random 'phase' angle. What mathematical role does this phase play in the sorting algorithm?",
          options: [
            { label: "A", text: "The phase determines the element's final position in the sorted array" },
            { label: "B", text: "The phase is metadata that does not affect the sort outcome\u2014it simulates quantum aesthetics for educational purposes" },
            { label: "C", text: "The phase is used to break ties when two elements have equal values" },
            { label: "D", text: "The phase controls the parallelism level of the comparisons" },
          ],
          correctLabel: "B",
          explanation:
            "The random phase is a conceptual artifact that makes the algorithm feel 'quantum-inspired.' In the actual implementation, sorting is determined entirely by the entanglement map and the final value comparison. The phase does not influence the output\u2014it exists to illustrate the metaphor of qubits in superposition before measurement collapses them to a definite state.",
          vizData: [3, 1, 4, 1, 5, 9, 2],
          vizSteps: [
            { data: [3, 1, 4, 1, 5, 9, 2], highlighted: [0, 1, 2], description: "Each element assigned a random phase angle" },
            { data: [3, 1, 4, 1, 5, 9, 2], highlighted: [0, 1, 2, 3, 4, 5, 6], description: "All pairwise entanglements computed" },
            { data: [1, 1, 2, 3, 4, 5, 9], sorted: [0, 1, 2, 3, 4, 5, 6], description: "Phases ignored\u2014sorted by value alone" },
          ],
        },
        {
          category: "science",
          scenario:
            "A genetics lab needs to sort DNA fragments by length. Fragments range from 100 to 50,000 base pairs. Quantum Sort's entanglement map can be computed across multiple sequencers in parallel. If you have 4 sequencers and 1000 fragments, how does the parallelization benefit compare to a sequential merge sort?",
          options: [
            { label: "A", text: "Merge sort is always faster because it has better cache performance" },
            { label: "B", text: "Quantum Sort's 28\%500 pair comparisons can be divided across 4 sequencers, achieving near 4x speedup on the comparison phase" },
            { label: "C", text: "Parallelization is impossible because DNA fragments must be compared sequentially" },
            { label: "D", text: "Quantum Sort cannot handle biological data types" },
          ],
          correctLabel: "B",
          explanation:
            "With 1000 fragments, Quantum Sort computes C(1000,2) = ~500,000 pair comparisons\u2014but crucially, each comparison is independent. With 4 sequencers, roughly 125,000 comparisons run on each, achieving near-linear speedup. Merge sort, by contrast, has sequential merge steps that limit parallelization. This makes Quantum Sort particularly attractive for high-throughput genomic sorting pipelines.",
          vizData: [1200, 340, 8900, 210, 5400, 150, 7600],
          vizSteps: [
            { data: [1200, 340, 8900, 210, 5400, 150, 7600], highlighted: [0, 2, 4, 6], description: "Long fragments identified via entanglement" },
            { data: [1200, 340, 8900, 210, 5400, 150, 7600], highlighted: [1, 3, 5], description: "Short fragments identified via entanglement" },
            { data: [150, 210, 340, 1200, 5400, 7600, 8900], sorted: [0, 1, 2, 3, 4, 5, 6], description: "Fragments sorted by length" },
          ],
        },
        {
          category: "logic",
          scenario:
            "Quantum Sort builds an entanglement map of all pair-wise comparisons before sorting. If two elements have the same value, neither gets entangled with the other. How does this affect their final relative order?",
          options: [
            { label: "A", text: "The one with the lower phase angle comes first" },
            { label: "B", text: "Their order is undefined — the algorithm treats them as equivalent since neither is 'greater'" },
            { label: "C", text: "The one that appears earlier in the input array comes first" },
            { label: "D", text: "The algorithm throws an error on duplicate values" },
          ],
          correctLabel: "B",
          explanation:
            "When two elements are equal, neither entangles with the other. During the final sort collapse, their relative order is not determined by the entanglement map — it depends on the underlying sort's stability. This means equal elements have no guaranteed order in Quantum Sort, making it effectively unstable for duplicates. The entanglement map only encodes strict 'greater than' relationships.",
          vizData: [3, 1, 4, 1, 5],
          vizSteps: [
            { data: [3, 1, 4, 1, 5], highlighted: [1, 3], description: "Elements at indices 1,3 both equal 1" },
            { data: [3, 1, 4, 1, 5], highlighted: [0, 2, 4], description: "Neither entangles with the other — equal values" },
            { data: [1, 1, 3, 4, 5], sorted: [0, 1, 2, 3, 4], description: "Final order of 1s depends on sort stability" },
          ],
        },
      ],
    },
  },
  {
    slug: "chess-minimax",
    name: "Chess Move Selector (Minimax)",
    category: "game-theory",
    source: "generated",
    description: "Chooses a chess move by simulating future move sequences and picking the line with the best guaranteed outcome.",
    timeComplexity: "O(b^d)",
    spaceComplexity: "O(d)",
    difficulty: "hard",
    tags: ["chess", "minimax", "game-ai", "search"],
    price: 39,
    generatedBy: "Kitahub AI",
    generationDate: "2026-12-16",
    code: {
      pseudocode: `PROCEDURE Minimax(state, depth, maximizing)
  IF depth == 0 OR IsTerminal(state) THEN RETURN Evaluate(state) END IF
  IF maximizing THEN
    best = -INF
    FOR EACH move IN LegalMoves(state) DO
      best = MAX(best, Minimax(Apply(state,move), depth-1, FALSE))
    END FOR
    RETURN best
  ELSE
    best = +INF
    FOR EACH move IN LegalMoves(state) DO
      best = MIN(best, Minimax(Apply(state,move), depth-1, TRUE))
    END FOR
    RETURN best
  END IF
END PROCEDURE`,
      javascript: `function minimax(state, depth, maximizing, evalFn, movesFn, applyFn, terminalFn) {
  if (depth === 0 || terminalFn(state)) return evalFn(state);
  const moves = movesFn(state);
  if (maximizing) {
    let best = -Infinity;
    for (const m of moves) best = Math.max(best, minimax(applyFn(state, m), depth - 1, false, evalFn, movesFn, applyFn, terminalFn));
    return best;
  }
  let best = Infinity;
  for (const m of moves) best = Math.min(best, minimax(applyFn(state, m), depth - 1, true, evalFn, movesFn, applyFn, terminalFn));
  return best;
}`,
      python: `def minimax(state, depth, maximizing, eval_fn, moves_fn, apply_fn, terminal_fn):
    if depth == 0 or terminal_fn(state):
        return eval_fn(state)
    moves = moves_fn(state)
    if maximizing:
        best = float('-inf')
        for m in moves:
            best = max(best, minimax(apply_fn(state,m), depth-1, False, eval_fn, moves_fn, apply_fn, terminal_fn))
        return best
    best = float('inf')
    for m in moves:
        best = min(best, minimax(apply_fn(state,m), depth-1, True, eval_fn, moves_fn, apply_fn, terminal_fn))
    return best`,
      cpp: `int minimax(State s,int depth,bool maxing){ if(depth==0||terminal(s)) return eval(s); int best=maxing?INT_MIN:INT_MAX; for(auto &m: moves(s)){ int val=minimax(apply(s,m),depth-1,!maxing); best=maxing?max(best,val):min(best,val);} return best; }`,
      java: `static int minimax(State s,int depth,boolean max){ if(depth==0||terminal(s)) return eval(s); int best=max?Integer.MIN_VALUE:Integer.MAX_VALUE; for(Move m:moves(s)){ int v=minimax(apply(s,m),depth-1,!max); best=max?Math.max(best,v):Math.min(best,v);} return best; }`
    },
    steps:[{data:[0,3,-2,5],highlighted:[1],description:"Evaluate candidate moves"},{data:[0,3,-2,5],highlighted:[3],description:"Pick best guaranteed line"},{data:[0,3,-2,5],sorted:[3],description:"Best move selected"}],
    content:{whatItSolves:"Chess engines must choose moves under an adversary. Minimax models both players: you maximize score, opponent minimizes it.",inputOutput:[{input:"Board state + depth",output:"Best move/score"}],howItWorks:"Generate legal moves, simulate replies recursively to a depth limit, evaluate leaf positions, and back up min/max scores.",puzzles:[
      {category:"reality",scenario:"In chess you can win a rook now but allow checkmate in 2 moves. What should the algorithm prefer?",options:[{label:"A",text:"Immediate material gain only"},{label:"B",text:"The move with best guaranteed outcome after opponent replies"},{label:"C",text:"A random legal move"},{label:"D",text:"The longest move notation"}],correctLabel:"B",explanation:"Minimax evaluates replies, not just immediate gain.",vizData:[3,-100],vizSteps:[{data:[3,-100],highlighted:[0],description:"Win rook (+3)"},{data:[3,-100],highlighted:[1],description:"But leads to mate (-100)"},{data:[3,-100],sorted:[0],description:"Avoid blunder line"}]},
      {category:"math",scenario:"If branching factor is b and depth is d, roughly how many nodes?",options:[{label:"A",text:"b+d"},{label:"B",text:"b^d"},{label:"C",text:"log b"},{label:"D",text:"d^b only when d<2"}],correctLabel:"B",explanation:"Each ply multiplies possibilities by b, giving exponential growth.",vizData:[2,4,8],vizSteps:[{data:[2,4,8],highlighted:[0],description:"Depth 1"},{data:[2,4,8],highlighted:[2],description:"Depth grows exponentially"}]},
      {category:"science",scenario:"Why limit depth in real chess engines?",options:[{label:"A",text:"Compute/time grows exponentially"},{label:"B",text:"Rules forbid deep search"},{label:"C",text:"Boards disappear"},{label:"D",text:"Evaluation becomes random"}],correctLabel:"A",explanation:"Exponential tree size forces depth limits and pruning.",vizData:[1,10,100],vizSteps:[{data:[1,10,100],highlighted:[2],description:"Nodes explode with depth"}]},
      {category:"logic",scenario:"Minimax assumes the opponent will...",options:[{label:"A",text:"Play optimally against you"},{label:"B",text:"Always blunder"},{label:"C",text:"Skip turns"},{label:"D",text:"Choose randomly"}],correctLabel:"A",explanation:"The min layer models an opponent minimizing your score.",vizData:[5,2,4],vizSteps:[{data:[5,2,4],highlighted:[1],description:"Opponent picks the worst for you (2)"}]}
    ]},
  },
  {
    slug:"rubiks-cube-solver",name:"Rubik's Cube Layer Solver",category:"puzzle",source:"generated",description:"Solves a Rubik's cube by staged goals: cross, first layer, middle edges, then last layer.",timeComplexity:"O(1) per scramble size",spaceComplexity:"O(1)",difficulty:"hard",tags:["rubik-cube","puzzle","state-space","heuristics"],price:35,generatedBy:"Kitahub AI",generationDate:"2026-12-16",
    code:{pseudocode:`PROCEDURE SolveCube(cube)
  SolveCross(cube)
  SolveFirstLayerCorners(cube)
  SolveMiddleEdges(cube)
  OrientLastLayer(cube)
  PermuteLastLayer(cube)
  RETURN cube
END PROCEDURE`,
      javascript:`function solveCube(cube){ solveCross(cube); solveFirstLayer(cube); solveMiddleEdges(cube); orientLastLayer(cube); permuteLastLayer(cube); return cube; }`,
      python:`def solve_cube(cube):
    solve_cross(cube); solve_first_layer(cube); solve_middle_edges(cube); orient_last_layer(cube); permute_last_layer(cube)
    return cube`,
      cpp:`Cube solveCube(Cube c){ solveCross(c); solveFirstLayer(c); solveMiddleEdges(c); orientLastLayer(c); permuteLastLayer(c); return c; }`,
      java:`static Cube solveCube(Cube c){ solveCross(c); solveFirstLayer(c); solveMiddleEdges(c); orientLastLayer(c); permuteLastLayer(c); return c; }`},
    steps:[{data:[1,2,3,4],highlighted:[0],description:"Make white cross"},{data:[1,2,3,4],highlighted:[1,2],description:"Complete first two layers"},{data:[1,2,3,4],sorted:[0,1,2,3],description:"Last layer solved"}],
    content:{whatItSolves:"Rubik's cube has huge state space; staged algorithms reduce it by solving subgoals without breaking previous progress.",inputOutput:[{input:"Scrambled cube state",output:"Solved cube"}],howItWorks:"Use human-friendly layer-by-layer method: build a cross, insert corners, place middle edges, orient/permutate last layer with known sequences.",puzzles:[
      {category:"reality",scenario:"Why solve a Rubik's cube in layers instead of random twists?",options:[{label:"A",text:"Random twists are unlikely to reach solved state efficiently"},{label:"B",text:"Cubes only allow layer moves"},{label:"C",text:"It changes cube colors"},{label:"D",text:"Random is optimal"}],correctLabel:"A",explanation:"State space is enormous (~43 quintillion states); guided subgoals are needed.",vizData:[43],vizSteps:[{data:[43],highlighted:[0],description:"Huge state space"}]},
      {category:"math",scenario:"A subgoal strategy is useful because it...",options:[{label:"A",text:"Reduces problem into manageable stages"},{label:"B",text:"Increases entropy"},{label:"C",text:"Removes constraints"},{label:"D",text:"Makes states unsolvable"}],correctLabel:"A",explanation:"Staging constrains search to manageable transitions.",vizData:[1,2,3],vizSteps:[{data:[1,2,3],sorted:[0,1,2],description:"Solve stepwise"}]},
      {category:"science",scenario:"Robot cube solvers use algorithms because...",options:[{label:"A",text:"They need deterministic move sequences from sensed state"},{label:"B",text:"Robots cannot rotate faces"},{label:"C",text:"Cubes solve themselves"},{label:"D",text:"Vision is impossible"}],correctLabel:"A",explanation:"Sensors map state to a known solver sequence.",vizData:[1,0,1],vizSteps:[{data:[1,0,1],highlighted:[0],description:"Sense state"},{data:[1,1,1],sorted:[2],description:"Apply moves"}]},
      {category:"logic",scenario:"What must a layer method avoid?",options:[{label:"A",text:"Breaking already-solved layers"},{label:"B",text:"Using algorithms"},{label:"C",text:"Looking at the cube"},{label:"D",text:"Solving corners"}],correctLabel:"A",explanation:"Later moves should preserve earlier invariants.",vizData:[1,1,0],vizSteps:[{data:[1,1,0],highlighted:[2],description:"Don't break solved parts"}]}
    ]},
  },
  {
    slug:"counting-direction-step",name:"Counting in Any Direction / Step",category:"math",source:"generated",description:"Generates a counting sequence from a start value using any step (+/-/fractional) and direction.",timeComplexity:"O(n)",spaceComplexity:"O(n)",difficulty:"easy",tags:["counting","math","sequence","education"],price:15,generatedBy:"Kitahub AI",generationDate:"2026-12-16",
    code:{pseudocode:`PROCEDURE Count(start, step, count)
  result = []
  value = start
  FOR i = 0 TO count-1 DO
    APPEND value TO result
    value = value + step
  END FOR
  RETURN result
END PROCEDURE`,
      javascript:`function countSequence(start, step, count){ const out=[]; let v=start; for(let i=0;i<count;i++){ out.push(v); v+=step; } return out; }`,
      python:`def count_sequence(start, step, count):
    out=[]; v=start
    for _ in range(count):
        out.append(v); v+=step
    return out`,
      cpp:`vector<double> countSeq(double start,double step,int count){ vector<double> out; double v=start; for(int i=0;i<count;i++){ out.push_back(v); v+=step; } return out; }`,
      java:`static List<Double> countSeq(double start,double step,int count){ List<Double> out=new ArrayList<>(); double v=start; for(int i=0;i<count;i++){ out.add(v); v+=step; } return out; }`},
    steps:[{data:[0,2,4,6],highlighted:[0],description:"Start at 0, step +2"},{data:[0,2,4,6],highlighted:[3],description:"Keep adding step"},{data:[0,2,4,6],sorted:[0,1,2,3],description:"Sequence generated"}],
    content:{whatItSolves:"Generalizes counting for teaching number lines: forward/backward, by 2s, 5s, 0.5s, or any step.",inputOutput:[{input:"start=10, step=-3, count=5",output:"[10,7,4,1,-2]"},{input:"start=0, step=0.5, count=4",output:"[0,0.5,1,1.5]"}],howItWorks:"Initialize value at start. Emit value and add step repeatedly. Negative step counts down.",puzzles:[
      {category:"reality",scenario:"A bus countdown goes 30, 25, 20... What are start and step?",options:[{label:"A",text:"start 30, step -5"},{label:"B",text:"start 30, step +5"},{label:"C",text:"start 5, step 30"},{label:"D",text:"start 20, step -10"}],correctLabel:"A",explanation:"It decreases by 5 each time.",vizData:[30,25,20,15],vizSteps:[{data:[30,25,20,15],highlighted:[0,1],description:"Down by 5"}]},
      {category:"math",scenario:"Count from 1 by 0.5, 4 terms. Result?",options:[{label:"A",text:"[1,1.5,2,2.5]"},{label:"B",text:"[1,2,3,4]"},{label:"C",text:"[0.5,1,1.5,2]"},{label:"D",text:"[1,0.5,0,-0.5]"}],correctLabel:"A",explanation:"Add 0.5 each step starting at 1.",vizData:[1,1.5,2,2.5],vizSteps:[{data:[1,1.5,2,2.5],sorted:[0,1,2,3],description:"+0.5 each time"}]},
      {category:"science",scenario:"A sensor samples every 2 seconds starting at t=0. First 4 timestamps?",options:[{label:"A",text:"[0,2,4,6]"},{label:"B",text:"[2,4,6,8]"},{label:"C",text:"[0,1,2,3]"},{label:"D",text:"[0,2,2,2]"}],correctLabel:"A",explanation:"Start 0, step 2.",vizData:[0,2,4,6],vizSteps:[{data:[0,2,4,6],sorted:[0,1,2,3],description:"Sample times"}]},
      {category:"logic",scenario:"Step 0 produces what behavior?",options:[{label:"A",text:"Constant sequence"},{label:"B",text:"Error always"},{label:"C",text:"Random numbers"},{label:"D",text:"Counts down"}],correctLabel:"A",explanation:"Adding 0 keeps value the same.",vizData:[5,5,5],vizSteps:[{data:[5,5,5],highlighted:[0,1,2],description:"No change"}]}
    ]},
  },
  {
    slug:"tic-tac-toe-minimax",name:"Tic-Tac-Toe Minimax",category:"game-theory",source:"generated",description:"Plays perfect tic-tac-toe by evaluating win/draw/loss outcomes for all possible moves.",timeComplexity:"O(b^d)",spaceComplexity:"O(d)",difficulty:"medium",tags:["tic-tac-toe","minimax","game-ai"],price:24,generatedBy:"Kitahub AI",generationDate:"2026-12-16",
    code:{pseudocode:`PROCEDURE BestMove(board)
  bestScore = -INF; move = NULL
  FOR EACH cell IN EmptyCells(board) DO
    score = Minimax(Place(board,cell,'X'), FALSE)
    IF score > bestScore THEN bestScore=score; move=cell END IF
  END FOR
  RETURN move
END PROCEDURE`,
      javascript:`function bestMove(board){ let best=-Infinity, move=null; for(const i of emptyCells(board)){ const score=minimax(place(board,i,'X'),false); if(score>best){best=score; move=i;} } return move; }`,
      python:`def best_move(board):
    best,move=-10**9,None
    for i in empty_cells(board):
        score=minimax(place(board,i,'X'), False)
        if score>best: best,move=score,i
    return move`,
      cpp:`int bestMove(vector<char> b){int best=-1e9,move=-1; for(int i:emptyCells(b)){int s=minimax(place(b,i,'X'),false); if(s>best){best=s; move=i;}} return move;}`,
      java:`static int bestMove(char[] b){int best=Integer.MIN_VALUE,move=-1; for(int i:emptyCells(b)){int s=minimax(place(b,i,'X'),false); if(s>best){best=s;move=i;}} return move;}`},
    steps:[{data:[1,0,-1],highlighted:[0],description:"Try winning move"},{data:[1,0,-1],highlighted:[2],description:"Avoid losing move"},{data:[1,0,-1],sorted:[0],description:"Pick best score"}],
    content:{whatItSolves:"Tic-tac-toe is small enough to solve perfectly. Minimax guarantees win or draw against any opponent.",inputOutput:[{input:"3x3 board",output:"Optimal move index"}],howItWorks:"Simulate all legal moves to terminal states (win/draw/loss), score them, and choose max score assuming opponent minimizes.",puzzles:[
      {category:"reality",scenario:"You can block opponent's winning move or make a non-blocking move. What does perfect play do?",options:[{label:"A",text:"Block immediately"},{label:"B",text:"Ignore threat"},{label:"C",text:"Random move"},{label:"D",text:"Give up"}],correctLabel:"A",explanation:"Blocking avoids a forced loss.",vizData:[0,-1],vizSteps:[{data:[0,-1],highlighted:[1],description:"Not blocking loses"},{data:[0,-1],sorted:[0],description:"Block => draw/win"}]},
      {category:"math",scenario:"Tic-tac-toe game tree is finite because...",options:[{label:"A",text:"Board fills in at most 9 moves"},{label:"B",text:"Pieces move forever"},{label:"C",text:"It has infinite states"},{label:"D",text:"No rules"}],correctLabel:"A",explanation:"Each move fills one cell; maximum depth 9.",vizData:[9,8,7],vizSteps:[{data:[9,8,7],highlighted:[0],description:"Max depth 9"}]},
      {category:"science",scenario:"Why is minimax perfect for tic-tac-toe but hard for chess?",options:[{label:"A",text:"Tic-tac-toe state space is tiny"},{label:"B",text:"Chess has no rules"},{label:"C",text:"Tic-tac-toe uses randomness"},{label:"D",text:"Minimax only works on 3x3"}],correctLabel:"A",explanation:"Small branching/depth makes full search feasible.",vizData:[9,1000000],vizSteps:[{data:[9,1000000],highlighted:[0],description:"Small vs huge"}]},
      {category:"logic",scenario:"If both players play perfectly, result is?",options:[{label:"A",text:"Draw"},{label:"B",text:"X always wins"},{label:"C",text:"O always wins"},{label:"D",text:"Random"}],correctLabel:"A",explanation:"Tic-tac-toe is a solved draw with optimal play.",vizData:[0],vizSteps:[{data:[0],sorted:[0],description:"Draw"}]}
    ]},
  },
  {
    slug:"grid-path-learner",name:"Grid Path Learning (Q-Learning)",category:"machine-learning",source:"generated",description:"Learns to navigate a grid by trial and error using rewards to update a Q-table.",timeComplexity:"O(episodes * steps)",spaceComplexity:"O(S*A)",difficulty:"medium",tags:["reinforcement-learning","grid","q-learning","ai"],price:30,generatedBy:"Kitahub AI",generationDate:"2026-12-16",
    code:{pseudocode:`PROCEDURE QLearn(env, episodes, alpha, gamma)
  Q = zeros(states, actions)
  FOR e = 1 TO episodes DO
    s = env.reset()
    WHILE not terminal(s) DO
      a = ChooseAction(Q,s)
      s2, r = env.step(a)
      Q[s,a] = Q[s,a] + alpha * (r + gamma*MAX(Q[s2,*]) - Q[s,a])
      s = s2
    END WHILE
  END FOR
  RETURN Q
END PROCEDURE`,
      javascript:`function qLearn(episodes, alpha=0.1, gamma=0.9){ const Q={}; for(let e=0;e<episodes;e++){ let s='0,0'; for(let t=0;t<50;t++){ const a=pickAction(Q,s); const {s2,r,done}=step(s,a); const maxNext=maxQ(Q,s2); Q[key(s,a)]=(Q[key(s,a)]||0)+alpha*(r+gamma*maxNext-(Q[key(s,a)]||0)); s=s2; if(done) break; } } return Q; }`,
      python:`def q_learn(episodes, alpha=0.1, gamma=0.9):
    Q = {}
    for _ in range(episodes):
        s = (0,0)
        for _ in range(50):
            a = pick_action(Q,s)
            s2,r,done = step(s,a)
            max_next = max(Q.get((s2,aa),0) for aa in actions)
            Q[(s,a)] = Q.get((s,a),0) + alpha*(r + gamma*max_next - Q.get((s,a),0))
            s = s2
            if done: break
    return Q`,
      cpp:`// Q-table update: Q(s,a) += alpha*(r + gamma*max_a' Q(s',a') - Q(s,a));`,
      java:`// Q-table update: Q[s][a] += alpha*(r + gamma*maxNext - Q[s][a]);`},
    steps:[{data:[0,0,0,1],highlighted:[3],description:"Reward at goal"},{data:[0,0,5,1],highlighted:[2],description:"Value propagates back"},{data:[2,4,5,1],sorted:[0,1,2,3],description:"Policy learned"}],
    content:{whatItSolves:"When you don't know the map/model, an agent can learn good actions from rewards.",inputOutput:[{input:"Grid env + episodes",output:"Q-table/policy"}],howItWorks:"Try actions, observe reward and next state, update Q-values using Bellman-style update. Over time values converge toward optimal.",puzzles:[
      {category:"reality",scenario:"A robot learns a maze by bumping into walls (-1) and reaching exit (+10). What is this?",options:[{label:"A",text:"Reinforcement learning"},{label:"B",text:"Sorting"},{label:"C",text:"Binary search"},{label:"D",text:"Compression"}],correctLabel:"A",explanation:"Learning from rewards/penalties is RL.",vizData:[-1,10],vizSteps:[{data:[-1,10],highlighted:[1],description:"Reward guides learning"}]},
      {category:"math",scenario:"Gamma (discount) close to 1 means?",options:[{label:"A",text:"Future rewards matter a lot"},{label:"B",text:"Only immediate reward matters"},{label:"C",text:"No learning"},{label:"D",text:"Random policy"}],correctLabel:"A",explanation:"Higher gamma values future returns.",vizData:[0.1,0.9],vizSteps:[{data:[0.1,0.9],highlighted:[1],description:"Gamma 0.9 values future"}]},
      {category:"science",scenario:"Why explore instead of always exploiting best known action?",options:[{label:"A",text:"To discover possibly better paths"},{label:"B",text:"To slow learning"},{label:"C",text:"Because Q-table is random"},{label:"D",text:"Exploration is not needed"}],correctLabel:"A",explanation:"Exploration prevents getting stuck in suboptimal policy.",vizData:[1,1,1],vizSteps:[{data:[1,1,1],highlighted:[0],description:"Try alternatives"}]},
      {category:"logic",scenario:"Q-learning updates use...",options:[{label:"A",text:"Reward + discounted best next Q"},{label:"B",text:"Only current reward"},{label:"C",text:"Sorting of actions"},{label:"D",text:"Random overwrite"}],correctLabel:"A",explanation:"The update bootstraps from next-state value.",vizData:[0,5],vizSteps:[{data:[0,5],highlighted:[1],description:"Bootstrap from future"}]}
    ]},
  },
  {
    slug:"nlp-bag-of-words",name:"NLP Bag-of-Words",category:"nlp",source:"generated",description:"Converts text into token-count vectors for simple NLP tasks like classification and search.",timeComplexity:"O(T)",spaceComplexity:"O(V)",difficulty:"easy",tags:["nlp","text","vectorization","ml"],price:20,generatedBy:"Kitahub AI",generationDate:"2026-12-16",
    code:{pseudocode:`PROCEDURE BagOfWords(text)
  tokens = TOKENIZE(LOWERCASE(text))
  counts = EMPTY MAP
  FOR EACH token IN tokens DO
    counts[token] = counts[token] + 1
  END FOR
  RETURN counts
END PROCEDURE`,
      javascript:`function bagOfWords(text){ const counts={}; for(const t of text.toLowerCase().match(/[a-z0-9']+/g)||[]){ counts[t]=(counts[t]||0)+1; } return counts; }`,
      python:`import re
def bag_of_words(text):
    counts={}
    for t in re.findall(r"[a-z0-9']+", text.lower()):
        counts[t]=counts.get(t,0)+1
    return counts`,
      cpp:`// tokenize lowercase text and increment unordered_map<string,int> counts[token]`,
      java:`// tokenize lowercase text and increment HashMap<String,Integer>`},
    steps:[{data:["i","love","nlp","love"],highlighted:[1,3],description:"Tokenize & count"},{data:[1,2,1],sorted:[0,1,2],description:"Vector/count map"}],
    content:{whatItSolves:"ML models need numbers. Bag-of-Words turns text into numeric features by word frequency.",inputOutput:[{input:"\"I love NLP, love AI\"",output:"{i:1,love:2,nlp:1,ai:1}"}],howItWorks:"Normalize case, tokenize, count occurrences per token. Optionally remove stopwords and stem.",puzzles:[
      {category:"reality",scenario:"A spam filter needs numeric input from email text. What's a simple first step?",options:[{label:"A",text:"Bag-of-Words counts"},{label:"B",text:"Bubble sort"},{label:"C",text:"Dijkstra"},{label:"D",text:"Binary tree rotation"}],correctLabel:"A",explanation:"Word counts are basic NLP features.",vizData:[2,1,1],vizSteps:[{data:[2,1,1],highlighted:[0],description:"Word frequencies"}]},
      {category:"math",scenario:"BoW ignores which information?",options:[{label:"A",text:"Word order"},{label:"B",text:"Word frequency"},{label:"C",text:"Token presence"},{label:"D",text:"Vocabulary"}],correctLabel:"A",explanation:"It is a multiset of words; order is lost.",vizData:[1,2,3],vizSteps:[{data:[1,2,3],highlighted:[0],description:"Order lost"}]},
      {category:"science",scenario:"Two documents share many same words but different order. BoW vectors will be...",options:[{label:"A",text:"Similar"},{label:"B",text:"Completely unrelated"},{label:"C",text:"Random"},{label:"D",text:"Impossible to compute"}],correctLabel:"A",explanation:"Same frequencies => similar vectors.",vizData:[1,1],vizSteps:[{data:[1,1],sorted:[0,1],description:"Similar counts"}]},
      {category:"logic",scenario:"Why lowercase before counting?",options:[{label:"A",text:"To treat 'NLP' and 'nlp' as same token"},{label:"B",text:"To encrypt text"},{label:"C",text:"To sort letters"},{label:"D",text:"To remove meaning"}],correctLabel:"A",explanation:"Normalization reduces accidental duplicates.",vizData:["NLP","nlp"],vizSteps:[{data:["NLP","nlp"],sorted:[0,1],description:"Normalize tokens"}]}
    ]},
  },
  {
    slug:"naive-bayes-text-classifier",name:"Naive Bayes Text Classifier",category:"nlp",source:"generated",description:"Classifies text by combining word likelihoods with class priors using Bayes' rule (naive independence).",timeComplexity:"O(T + V*C)",spaceComplexity:"O(V*C)",difficulty:"medium",tags:["nlp","classification","probability","ml"],price:28,generatedBy:"Kitahub AI",generationDate:"2026-12-16",
    code:{pseudocode:`PROCEDURE Classify(text, model)
  scores = {}
  FOR EACH class c IN model.classes DO
    scores[c] = LOG(model.prior[c])
    FOR EACH token IN TOKENIZE(text) DO
      scores[c] = scores[c] + LOG(model.likelihood[c][token] + eps)
    END FOR
  END FOR
  RETURN ARGMAX(scores)
END PROCEDURE`,
      javascript:`function classify(text, model){ let best=null,bestScore=-Infinity; const tokens=tokenize(text); for(const c of Object.keys(model.prior)){ let s=Math.log(model.prior[c]); for(const t of tokens){ s+=Math.log((model.like[c][t]||1e-6)); } if(s>bestScore){bestScore=s; best=c;} } return best; }`,
      python:`import math
def classify(text, model):
    best,best_score=None,-1e18
    for c in model['prior']:
        s=math.log(model['prior'][c])
        for t in tokenize(text):
            s+=math.log(model['like'][c].get(t,1e-6))
        if s>best_score: best,best_score=c,s
    return best`,
      cpp:`// sum log priors and log-likelihoods per class; return argmax`,
      java:`// sum log priors and log-likelihoods per class; return argmax`},
    steps:[{data:[0.7,0.3],highlighted:[0],description:"Start with priors"},{data:[0.9,0.1],highlighted:[0],description:"Update with word evidence"},{data:[0.9,0.1],sorted:[0],description:"Pick most probable class"}],
    content:{whatItSolves:"Fast baseline for spam detection/sentiment: computes which class most likely produced the words.",inputOutput:[{input:"\"win free money\"",output:"spam"}],howItWorks:"Use Bayes rule P(class|words) ∝ P(class)ΠP(word|class). Naive assumption: words independent given class. Logs avoid underflow.",puzzles:[
      {category:"reality",scenario:"Email contains 'free', 'win', 'prize'. Which class likely increases?",options:[{label:"A",text:"Spam"},{label:"B",text:"Inbox"},{label:"C",text:"Neither"},{label:"D",text:"Random"}],correctLabel:"A",explanation:"Those tokens have high likelihood under spam.",vizData:[0.2,0.8],vizSteps:[{data:[0.2,0.8],highlighted:[1],description:"Spam probability rises"}]},
      {category:"math",scenario:"Why use logs?",options:[{label:"A",text:"Products of tiny probabilities underflow"},{label:"B",text:"Logs sort words"},{label:"C",text:"To remove priors"},{label:"D",text:"No reason"}],correctLabel:"A",explanation:"Summing logs is numerically stable.",vizData:[0.0001],vizSteps:[{data:[0.0001],highlighted:[0],description:"Tiny values"}]},
      {category:"science",scenario:"The 'naive' assumption is...",options:[{label:"A",text:"Words are conditionally independent given class"},{label:"B",text:"Words are always dependent"},{label:"C",text:"No probabilities used"},{label:"D",text:"Classes are random"}],correctLabel:"A",explanation:"Independence simplifies computation.",vizData:[1],vizSteps:[{data:[1],highlighted:[0],description:"Independence assumption"}]},
      {category:"logic",scenario:"If a word never appears in a class, what helps?",options:[{label:"A",text:"Smoothing (add small epsilon)"},{label:"B",text:"Divide by zero"},{label:"C",text:"Ignore all words"},{label:"D",text:"Crash"}],correctLabel:"A",explanation:"Smoothing avoids zero probabilities.",vizData:[0,0.001],vizSteps:[{data:[0,0.001],highlighted:[1],description:"Use epsilon"}]}
    ]}
  }  ,
  {
    slug: "maze-solver-bfs",
    name: "Maze Solver (BFS Shortest Path)",
    category: "puzzle",
    source: "generated",
    description: "Finds the shortest path through a grid maze from S to E using Breadth-First Search.",
    timeComplexity: "O(R * C)",
    spaceComplexity: "O(R * C)",
    difficulty: "medium",
    tags: ["maze", "bfs", "grid", "pathfinding"],
    price: 28,
    generatedBy: "Kitahub AI",
    generationDate: "2026-12-18",
    code: {
      pseudocode: `PROCEDURE SolveMaze(grid)
  FIND start S and goal E
  queue = [S]; visited = {S}
  WHILE queue not empty DO
    cur = DEQUEUE(queue)
    IF cur == E THEN RETURN RECONSTRUCT_PATH(cur) END IF
    FOR each neighbor (up,down,left,right) DO
      IF inside grid AND not wall AND not visited THEN
        mark visited; parent[neighbor]=cur; ENQUEUE(neighbor)
      END IF
    END FOR
  END WHILE
  RETURN "No path"
END PROCEDURE`,
      javascript: `function solveMaze(grid, rows, cols) {
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  const key = (x,y) => x+','+y;
  let start, end;
  for (let y=0;y<rows;y++) for (let x=0;x<cols;x++) {
    if (grid[y][x]==='S') start={x,y};
    if (grid[y][x]==='E') end={x,y};
  }
  const q=[start], prev=new Map([[key(start.x,start.y), null]]);
  while (q.length) {
    const cur=q.shift();
    if (cur.x===end.x && cur.y===end.y) break;
    for (const [dx,dy] of dirs) {
      const nx=cur.x+dx, ny=cur.y+dy, k=key(nx,ny);
      if (nx<0||ny<0||nx>=cols||ny>=rows) continue;
      if (grid[ny][nx]==='#' || prev.has(k)) continue;
      prev.set(k, cur); q.push({x:nx,y:ny});
    }
  }
  const path=[]; let cur=end;
  while (cur){ path.push(cur); cur=prev.get(key(cur.x,cur.y)); }
  return path.reverse();
}`,
      python: `from collections import deque

def solve_maze(grid):
    h, w = len(grid), len(grid[0])
    start = end = None
    for y in range(h):
        for x in range(w):
            if grid[y][x] == 'S': start = (x,y)
            if grid[y][x] == 'E': end = (x,y)
    q = deque([start])
    prev = {start: None}
    for x,y in list(q):
        pass
    while q:
        x,y = q.popleft()
        if (x,y) == end: break
        for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]:
            nx,ny = x+dx, y+dy
            if 0<=nx<w and 0<=ny<h and grid[ny][nx] != '#' and (nx,ny) not in prev:
                prev[(nx,ny)] = (x,y); q.append((nx,ny))
    path=[]; cur=end
    while cur: path.append(cur); cur=prev.get(cur)
    return list(reversed(path))`,
      cpp: `// BFS shortest path on a grid maze from S to E
// Use queue<pair<int,int>> + parent matrix, then reconstruct path.`,
      java: `// BFS shortest path on a grid maze from S to E
// Use ArrayDeque<int[]> + parent map, then reconstruct path.`
    },
    steps:[
      {data:[1,0,1],highlighted:[0],description:"Locate S and E"},
      {data:[1,0,1],highlighted:[1],description:"Expand neighbors level by level"},
      {data:[1,0,1],sorted:[0,1,2],description:"Shortest path reconstructed"}
    ],
    content:{
      whatItSolves:"Mazes can be modeled as grids where each open cell is a node. BFS guarantees the shortest path in unweighted grids.",
      inputOutput:[{input:"S..#|.#..|..#.|#..E",output:"Shortest route coordinates from S to E"}],
      howItWorks:"Treat each walkable cell as a graph node connected to 4-neighbors. BFS explores in waves from S, so the first time it reaches E is the shortest path. Reconstruct by following parent links.",
      puzzles:[
        {category:"reality",scenario:"A warehouse robot must reach a charging dock in the fewest moves on a grid floor. Which approach fits?",options:[{label:"A",text:"BFS on the grid"},{label:"B",text:"Sort the cells"},{label:"C",text:"Binary search"},{label:"D",text:"Random walk"}],correctLabel:"A",explanation:"BFS gives shortest path in an unweighted grid.",vizData:[0,1,2,3],vizSteps:[{data:[0,1,2,3],highlighted:[0],description:"Start"},{data:[0,1,2,3],highlighted:[3],description:"Goal reached by shortest wave"}]},
        {category:"math",scenario:"Why does BFS return the shortest path in this maze?",options:[{label:"A",text:"It explores nodes in increasing distance from start"},{label:"B",text:"It prefers walls"},{label:"C",text:"It uses randomness"},{label:"D",text:"It sorts coordinates"}],correctLabel:"A",explanation:"Layer-by-layer expansion guarantees first hit is minimal steps.",vizData:[1,2,3],vizSteps:[{data:[1,2,3],sorted:[0,1,2],description:"Distance layers"}]},
        {category:"science",scenario:"A lab rat maze is modeled as cells. What does a wall ('#') represent?",options:[{label:"A",text:"A blocked edge/state"},{label:"B",text:"The goal"},{label:"C",text:"A shorter path"},{label:"D",text:"A visited node"}],correctLabel:"A",explanation:"Walls remove possible transitions.",vizData:[1,0,1],vizSteps:[{data:[1,0,1],highlighted:[1],description:"Blocked"}]},
        {category:"logic",scenario:"If there is no path to E, what should the solver return?",options:[{label:"A",text:"No path found"},{label:"B",text:"The longest path"},{label:"C",text:"Zero as the goal"},{label:"D",text:"A random cell"}],correctLabel:"A",explanation:"The search exhausts reachable cells without reaching E.",vizData:[0],vizSteps:[{data:[0],highlighted:[0],description:"Unreachable"}]}
      ]
    }
  },
  {
    slug: "quadratic-solver",
    name: "Quadratic Equation Solver",
    category: "math",
    source: "generated",
    description: "Solves ax^2 + bx + c = 0, including real and complex roots.",
    timeComplexity: "O(1)",
    spaceComplexity: "O(1)",
    difficulty: "easy",
    tags: ["math", "algebra", "roots", "equation"],
    price: 18,
    generatedBy: "Kitahub AI",
    generationDate: "2026-12-18",
    code: {
      pseudocode: `PROCEDURE SolveQuadratic(a,b,c)
  IF a == 0 THEN RETURN SolveLinear(b,c) END IF
  D = b*b - 4*a*c
  IF D > 0 THEN RETURN (-b ± sqrt(D)) / (2*a) END IF
  IF D == 0 THEN RETURN -b / (2*a) END IF
  RETURN complex roots
END PROCEDURE`,
      javascript: `function solveQuadratic(a,b,c){ const D=b*b-4*a*c; if(D>=0){ const s=Math.sqrt(D); return [(-b+s)/(2*a),(-b-s)/(2*a)]; } const r=-b/(2*a), i=Math.sqrt(-D)/(2*a); return [r+'+'+i+'i', r+'-'+i+'i']; }`,
      python: `import math, cmath
def solve_quadratic(a,b,c):
    d = b*b - 4*a*c
    if d >= 0:
        s = math.sqrt(d)
        return ((-b+s)/(2*a), (-b-s)/(2*a))
    return ((-b+cmath.sqrt(d))/(2*a), (-b-cmath.sqrt(d))/(2*a))`,
      cpp: `// compute D=b*b-4*a*c and output real or complex roots`,
      java: `// compute discriminant and return roots`
    },
    steps:[{data:[1,-3,2],highlighted:[0,1,2],description:"Read a,b,c"},{data:[1],highlighted:[0],description:"Compute discriminant"},{data:[2,1],sorted:[0,1],description:"Return roots"}],
    content:{
      whatItSolves:"Many real problems reduce to quadratic equations (projectiles, areas, optimization). This solver handles all discriminant cases.",
      inputOutput:[{input:"a=1,b=-3,c=2",output:"x1=2, x2=1"},{input:"a=1,b=2,c=5",output:"complex roots"}],
      howItWorks:"Compute discriminant D=b^2-4ac. If D>0 two real roots, D==0 one real root, D<0 complex conjugate roots.",
      puzzles:[
        {category:"reality",scenario:"A ball's height is -5t^2 + 20t. When does it hit the ground?",options:[{label:"A",text:"Solve quadratic for t"},{label:"B",text:"Sort times"},{label:"C",text:"Use BFS"},{label:"D",text:"Pick random t"}],correctLabel:"A",explanation:"Setting height to zero gives a quadratic in t.",vizData:[-5,20,0],vizSteps:[{data:[-5,20,0],highlighted:[0],description:"Form equation"},{data:[0,4],sorted:[0,1],description:"Roots give times"}]},
        {category:"math",scenario:"Discriminant D < 0 means?",options:[{label:"A",text:"Two complex roots"},{label:"B",text:"Two real roots"},{label:"C",text:"One real root"},{label:"D",text:"No equation"}],correctLabel:"A",explanation:"Negative discriminant yields complex conjugates.",vizData:[-4],vizSteps:[{data:[-4],highlighted:[0],description:"D is negative"}]},
        {category:"science",scenario:"Trajectory equations often produce quadratics. Why useful?",options:[{label:"A",text:"Finds physically meaningful roots"},{label:"B",text:"Sorts measurements"},{label:"C",text:"Hashes data"},{label:"D",text:"Draws only"}],correctLabel:"A",explanation:"Roots correspond to valid times/positions.",vizData:[1,-5,6],vizSteps:[{data:[2,3],sorted:[0,1],description:"Roots"}]},
        {category:"logic",scenario:"If a=0, the equation is...",options:[{label:"A",text:"Linear, not quadratic"},{label:"B",text:"Always complex"},{label:"C",text:"Unsolvable"},{label:"D",text:"Cubic"}],correctLabel:"A",explanation:"The x^2 term disappears.",vizData:[0,2,4],vizSteps:[{data:[0,2,4],highlighted:[0],description:"a is zero"}]}
      ]
    }
  },
  {
    slug: "mod-pow-calculator",
    name: "Modular Exponentiation",
    category: "math",
    source: "generated",
    description: "Computes (base^exponent) mod m efficiently using fast power (binary exponentiation).",
    timeComplexity: "O(log exponent)",
    spaceComplexity: "O(1)",
    difficulty: "easy",
    tags: ["math", "modulo", "number-theory", "crypto"],
    price: 16,
    generatedBy: "Kitahub AI",
    generationDate: "2026-12-18",
    code: {
      pseudocode: `PROCEDURE ModPow(base, exp, mod)
  result = 1 mod mod
  base = base mod mod
  WHILE exp > 0 DO
    IF exp is odd THEN result = (result*base) mod mod END IF
    base = (base*base) mod mod
    exp = FLOOR(exp/2)
  END WHILE
  RETURN result
END PROCEDURE`,
      javascript: `function modPow(base, exp, mod){ let res=1n%BigInt(mod); let b=BigInt(base)%BigInt(mod); let e=BigInt(exp); while(e>0n){ if(e&1n) res=(res*b)%BigInt(mod); b=(b*b)%BigInt(mod); e>>=1n;} return res; }`,
      python: `def mod_pow(base, exp, mod):\n    return pow(base, exp, mod)`,
      cpp: `long long modPow(long long b,long long e,long long m){ long long r=1%m; b%=m; while(e){ if(e&1) r=(__int128)r*b%m; b=(__int128)b*b%m; e>>=1;} return r; }`,
      java: `static long modPow(long b,long e,long m){ long r=1%m; b%=m; while(e>0){ if((e&1)==1) r=(r*b)%m; b=(b*b)%m; e>>=1;} return r; }`
    },
    steps:[{data:[2,10,1000],highlighted:[0],description:"Start with base,exp,mod"},{data:[1024,1000],highlighted:[0],description:"Square-and-multiply"},{data:[24],sorted:[0],description:"Result mod 1000"}],
    content:{
      whatItSolves:"Direct exponentiation overflows for big numbers. Modular exponentiation computes huge powers safely and fast (used in cryptography).",
      inputOutput:[{input:"2, 10, 1000",output:"24"},{input:"7, 128, 13",output:"3"}],
      howItWorks:"Use binary exponentiation: square the base and halve the exponent each step, multiplying into result when exponent bit is 1. Take mod at every step.",
      puzzles:[
        {category:"reality",scenario:"RSA cryptography needs (m^e mod n) for very large e. What algorithm is used?",options:[{label:"A",text:"Fast modular exponentiation"},{label:"B",text:"Linear scan"},{label:"C",text:"Bubble sort"},{label:"D",text:"DFS"}],correctLabel:"A",explanation:"Binary exponentiation makes huge powers feasible.",vizData:[2,100],vizSteps:[{data:[2,100],highlighted:[0],description:"Exponentiate by squaring"}]},
        {category:"math",scenario:"Why mod at every multiplication?",options:[{label:"A",text:"Keeps numbers small and preserves result mod m"},{label:"B",text:"Changes the answer"},{label:"C",text:"Makes it slower"},{label:"D",text:"Only for primes"}],correctLabel:"A",explanation:"(a*b) mod m = ((a mod m)*(b mod m)) mod m.",vizData:[99,99,10],vizSteps:[{data:[9,9,10],highlighted:[0],description:"Reduce early"}]},
        {category:"science",scenario:"Hashing uses modular arithmetic because...",options:[{label:"A",text:"It wraps values into a fixed range"},{label:"B",text:"It sorts values"},{label:"C",text:"It removes data"},{label:"D",text:"It needs no CPU"}],correctLabel:"A",explanation:"Mod keeps results bounded.",vizData:[1001,100],vizSteps:[{data:[1],sorted:[0],description:"Wrapped into range"}]},
        {category:"logic",scenario:"Exponent 0 gives what result for mod>1?",options:[{label:"A",text:"1 mod m"},{label:"B",text:"0"},{label:"C",text:"m"},{label:"D",text:"undefined"}],correctLabel:"A",explanation:"Any number to the power 0 is 1.",vizData:[5,0,7],vizSteps:[{data:[1],sorted:[0],description:"x^0 = 1"}]}
      ]
    }
  },
  {
    slug: "prime-factorization",
    name: "Prime Factorization (Trial Division)",
    category: "math",
    source: "generated",
    description: "Breaks an integer into its prime factors, useful for GCD/LCM, cryptography, and simplification.",
    timeComplexity: "O(sqrt(n))",
    spaceComplexity: "O(log n)",
    difficulty: "easy",
    tags: ["math", "primes", "number-theory"],
    price: 16,
    generatedBy: "Kitahub AI",
    generationDate: "2026-12-18",
    code: {
      pseudocode: `PROCEDURE PrimeFactors(n)
  factors = []
  FOR p = 2 WHILE p*p <= n DO
    WHILE n mod p == 0 DO APPEND p; n = n/p END WHILE
  END FOR
  IF n > 1 THEN APPEND n END IF
  RETURN factors
END PROCEDURE`,
      javascript: `function primeFactors(n){ const res=[]; for(let p=2;p*p<=n;p++){ while(n%p===0){res.push(p); n/=p;} } if(n>1) res.push(n); return res; }`,
      python: `def prime_factors(n):
    res=[]; p=2
    while p*p<=n:
        while n%p==0:
            res.append(p); n//=p
        p+=1
    if n>1: res.append(n)
    return res`,
      cpp: `vector<long long> primeFactors(long long n){ vector<long long> r; for(long long p=2;p*p<=n;p++) while(n%p==0){r.push_back(p); n/=p;} if(n>1) r.push_back(n); return r; }`,
      java: `static List<Long> primeFactors(long n){ List<Long> r=new ArrayList<>(); for(long p=2;p*p<=n;p++) while(n%p==0){r.add(p); n/=p;} if(n>1) r.add(n); return r; }`
    },
    steps:[{data:[360],highlighted:[0],description:"Start with n"},{data:[2,2,2,3,3,5],highlighted:[5],description:"Divide out small primes"},{data:[2,2,2,3,3,5],sorted:[0,1,2,3,4,5],description:"Prime factors"}],
    content:{
      whatItSolves:"Prime factorization is a core number-theory operation used for simplifying fractions, LCM/GCD, and cryptographic reasoning.",
      inputOutput:[{input:"360",output:"2 * 2 * 2 * 3 * 3 * 5"},{input:"97",output:"97 (prime)"}],
      howItWorks:"Try dividing by 2,3,4... while divisor*divisor <= n. Each time it divides evenly, record the factor and reduce n. If remainder > 1, it's prime.",
      puzzles:[
        {category:"reality",scenario:"You need to simplify 84/210. First helpful step?",options:[{label:"A",text:"Prime-factor both numbers"},{label:"B",text:"BFS"},{label:"C",text:"Sort digits"},{label:"D",text:"Binary search"}],correctLabel:"A",explanation:"Common prime factors cancel.",vizData:[84,210],vizSteps:[{data:[2,2,3,7],highlighted:[0],description:"Factor 84"}]},
        {category:"math",scenario:"Why stop at p*p <= n?",options:[{label:"A",text:"If n has a factor > sqrt(n), the other is < sqrt(n)"},{label:"B",text:"Because primes end"},{label:"C",text:"To skip odd numbers only"},{label:"D",text:"No reason"}],correctLabel:"A",explanation:"Factors come in pairs around sqrt(n).",vizData:[49],vizSteps:[{data:[7,7],sorted:[0,1],description:"sqrt boundary"}]},
        {category:"science",scenario:"Cryptography relies on the fact that...",options:[{label:"A",text:"Factoring large numbers is hard"},{label:"B",text:"Sorting is hard"},{label:"C",text:"Addition is hard"},{label:"D",text:"Graphs are hard"}],correctLabel:"A",explanation:"Large integer factorization is computationally expensive.",vizData:[15],vizSteps:[{data:[3,5],sorted:[0,1],description:"Small easy, big hard"}]},
        {category:"logic",scenario:"Prime factorization of a prime number p is...",options:[{label:"A",text:"p itself"},{label:"B",text:"1 and p and 2"},{label:"C",text:"No factors"},{label:"D",text:"0"}],correctLabel:"A",explanation:"A prime has no smaller prime divisors.",vizData:[13],vizSteps:[{data:[13],sorted:[0],description:"Prime"}]}
      ]
    }
  },
  {
    slug: "pricing-algorithm",
    name: "Pricing Algorithm",
    category: "business",
    source: "generated",
    description: "Balances demand, competitor prices, and unit costs to suggest a practical selling price.",
    timeComplexity: "O(1)",
    spaceComplexity: "O(1)",
    difficulty: "medium",
    tags: ["business", "pricing", "revenue", "optimization"],
    price: 24,
    generatedBy: "Kitahub AI",
    generationDate: "2026-12-21",
    code: {
      pseudocode: `PROCEDURE SuggestPrice(cost, demand, competitor)
  demandAdjustment = cost * (demand - 50) / 500
  price = cost + (competitor - cost) / 2 + demandAdjustment
  RETURN ROUND(price, 2)
END PROCEDURE`,
      javascript: `function suggestPrice(cost, demand, competitor) { return Math.round((cost + (competitor - cost) / 2 + cost * (demand - 50) / 500) * 100) / 100; }`,
      python: `def suggest_price(cost, demand, competitor):\n    return round(cost + (competitor - cost) / 2 + cost * (demand - 50) / 500, 2)`,
      cpp: `double suggestPrice(double cost, double demand, double competitor) { return round((cost + (competitor - cost) / 2 + cost * (demand - 50) / 500) * 100) / 100; }`,
      java: `static double suggestPrice(double cost, double demand, double competitor) { return Math.round((cost + (competitor - cost) / 2 + cost * (demand - 50) / 500) * 100) / 100.0; }`
    },
    steps: [
      { data: [10, 80, 12], highlighted: [0], description: "Read cost, demand, competitor" },
      { data: [10, 1, 0.6], highlighted: [1], description: "Blend cost and demand" },
      { data: [11.6], sorted: [0], description: "Suggested price" }
    ],
    content: {
      whatItSolves: "Sets a data-informed price without ignoring margin, customer demand, or the market.",
      inputOutput: [
        { input: "10 | 80 | 12", output: "$11.60" },
        { input: "20 | 30 | 18", output: "$18.20" }
      ],
      howItWorks: "Start from a cost/competitor midpoint, then nudge upward when demand is high and downward when demand is weak.",
      puzzles: [
        { category: "reality", scenario: "A product has strong demand and low stock. What usually happens to the best price?", options: [{ label: "A", text: "It can rise" }, { label: "B", text: "It must stay fixed" }, { label: "C", text: "It is always zero" }, { label: "D", text: "Only cost matters" }], correctLabel: "A", explanation: "Higher willingness to pay allows a higher price while stock is scarce.", vizData: [10, 80, 12], vizSteps: [{ data: [10, 80, 12], highlighted: [1], description: "High demand signal" }] },
        { category: "math", scenario: "Cost is 10, competitor is 12, and demand is 80. What is the suggested price?", options: [{ label: "A", text: "$11.60" }, { label: "B", text: "$10.00" }, { label: "C", text: "$12.00" }, { label: "D", text: "$20.00" }], correctLabel: "A", explanation: "10 + (12 - 10) / 2 + 10 * (80 - 50) / 500 = 11.6.", vizData: [10, 80, 12], vizSteps: [{ data: [11.6], sorted: [0], description: "Computed price" }] },
        { category: "logic", scenario: "Why include competitor price at all?", options: [{ label: "A", text: "It anchors the price to the market"}, { label: "B", text: "It replaces cost" }, { label: "C", text: "It removes demand" }, { label: "D", text: "It is decorative" }], correctLabel: "A", explanation: "Competitor price keeps the recommendation realistic for buyers.", vizData: [12, 11.6], vizSteps: [{ data: [12, 11.6], highlighted: [0], description: "Market anchor" }] }
      ]
    }
  },
  {
    slug: "recommendation-algorithm",
    name: "Recommendation Algorithm",
    category: "business",
    source: "generated",
    description: "Studies what customers bought together and suggests the next likely item.",
    timeComplexity: "O(T * B * I)",
    spaceComplexity: "O(I)",
    difficulty: "medium",
    tags: ["business", "recommendation", "co-purchase", "retail"],
    price: 28,
    generatedBy: "Kitahub AI",
    generationDate: "2026-12-21",
    code: {
      pseudocode: `PROCEDURE Recommend(targetBasket, pastBaskets)
  scores = EMPTY MAP
  FOR EACH basket IN pastBaskets DO
    IF basket shares no item with targetBasket THEN CONTINUE
    FOR EACH item IN basket DO
      IF item IN targetBasket THEN CONTINUE
      scores[item] = scores[item] + 1
    END FOR
  END FOR
  RETURN TOP 5 scores
END PROCEDURE`,
      javascript: `function recommend(target, baskets) { const targetSet = new Set(target.map(s => s.toLowerCase())); const scores = new Map(); for (const basket of baskets) { if (!basket.some(s => targetSet.has(s.toLowerCase()))) continue; for (const item of basket) { const key = item.toLowerCase(); if (targetSet.has(key)) continue; scores.set(key, (scores.get(key) || 0) + 1); } } return [...scores].sort((a, b) => b[1] - a[1]).slice(0, 5); }`,
      python: `def recommend(target, baskets):\n    target_set = {x.lower() for x in target}\n    scores = {}\n    for basket in baskets:\n        if not any(x.lower() in target_set for x in basket):\n            continue\n        for item in basket:\n            key = item.lower()\n            if key not in target_set:\n                scores[key] = scores.get(key, 0) + 1\n    return sorted(scores.items(), key=lambda kv: kv[1], reverse=True)[:5]`,
      cpp: `vector<pair<string,int>> recommend(vector<string> target, vector<vector<string>> baskets) { map<string,int> scores; set<string> t; for (auto &s : target) t.insert(lower(s)); for (auto &b : baskets) { bool hit = false; for (auto &s : b) if (t.count(lower(s))) hit = true; if (!hit) continue; for (auto &s : b) if (!t.count(lower(s))) scores[lower(s)]++; } return topFive(scores); }`,
      java: `static List<Map.Entry<String,Integer>> recommend(List<String> target, List<List<String>> baskets) { Set<String> t = target.stream().map(String::toLowerCase).collect(Collectors.toSet()); Map<String,Integer> scores = new HashMap<>(); for (List<String> basket : baskets) { if (basket.stream().noneMatch(s -> t.contains(s.toLowerCase()))) continue; for (String item : basket) { String key = item.toLowerCase(); if (!t.contains(key)) scores.put(key, scores.getOrDefault(key, 0) + 1); } } return topFive(scores); }`
    },
    steps: [
      { data: ["bread", "milk"], highlighted: [0, 1], description: "Target basket" },
      { data: ["eggs", "butter"], highlighted: [0], description: "Count co-purchases" },
      { data: ["eggs", "butter"], sorted: [0, 1], description: "Rank suggestions" }
    ],
    content: {
      whatItSolves: "Turns past baskets into simple, explainable next-item suggestions for a store or checkout.",
      inputOutput: [
        { input: "bread,milk | bread,milk,eggs | bread,eggs | milk,eggs | milk,butter", output: "eggs (3), butter (1)" },
        { input: "coffee | coffee,tea | tea,cookies | coffee,cookies", output: "tea (2), cookies (2)" }
      ],
      howItWorks: "Only baskets that contain one of the target items are considered. Items outside the target basket are scored by how often they appear.",
      puzzles: [
        { category: "reality", scenario: "Customers who buy bread often buy eggs. What should the store show next?", options: [{ label: "A", text: "A relevant add-on" }, { label: "B", text: "A random item" }, { label: "C", text: "Nothing" }, { label: "D", text: "Only expensive items" }], correctLabel: "A", explanation: "Co-purchase patterns make suggestions useful.", vizData: ["bread", "eggs"], vizSteps: [{ data: ["eggs"], sorted: [0], description: "Suggested add-on" }] },
        { category: "math", scenario: "Eggs appear with the target in 3 baskets and butter in 1. Which ranks first?", options: [{ label: "A", text: "Eggs" }, { label: "B", text: "Butter" }, { label: "C", text: "Tie" }, { label: "D", text: "Neither" }], correctLabel: "A", explanation: "Higher co-purchase count wins.", vizData: [3, 1], vizSteps: [{ data: [3, 1], sorted: [0, 1], description: "Ranked counts" }] },
        { category: "logic", scenario: "Why exclude items already in the target basket?", options: [{ label: "A", text: "They are already selected" }, { label: "B", text: "They are too cheap" }, { label: "C", text: "They are always fraudulent" }, { label: "D", text: "No reason" }], correctLabel: "A", explanation: "Recommendations should add something new.", vizData: ["bread", "milk", "eggs"], vizSteps: [{ data: ["eggs"], highlighted: [0], description: "New item only" }] }
      ]
    }
  },
  {
    slug: "routing-algorithm",
    name: "Routing Algorithm",
    category: "business",
    source: "generated",
    description: "Finds the lowest-cost delivery route by combining distance, traffic, and fuel penalties.",
    timeComplexity: "O(E log V)",
    spaceComplexity: "O(V + E)",
    difficulty: "hard",
    tags: ["business", "routing", "logistics", "graph"],
    price: 30,
    generatedBy: "Kitahub AI",
    generationDate: "2026-12-21",
    code: {
      pseudocode: `PROCEDURE BestRoute(start, end, edges)
  dist = EMPTY MAP; dist[start] = 0
  queue = MIN HEAP(start, 0)
  WHILE queue not empty DO
    current = queue.dequeueMin()
    FOR EACH edge FROM current TO neighbor DO
      cost = distance + traffic * 2 + fuel * 3
      IF dist[current] + cost < dist[neighbor] THEN
        dist[neighbor] = dist[current] + cost
        queue.enqueue(neighbor, dist[neighbor])
      END IF
    END FOR
  END WHILE
  RETURN RECONSTRUCT(end)
END PROCEDURE`,
      javascript: `function bestRoute(start, end, edges) { const cost = e => e.distance + e.traffic * 2 + e.fuel * 3; const dist = { [start]: 0 }; const prev = {}; const queue = [[start, 0]]; while (queue.length) { queue.sort((a, b) => a[1] - b[1]); const [u] = queue.shift(); for (const e of edges) { const v = e.from === u ? e.to : e.to === u ? e.from : null; if (!v) continue; const next = dist[u] + cost(e); if (next < (dist[v] ?? Infinity)) { dist[v] = next; prev[v] = u; queue.push([v, next]); } } } return dist[end]; }`,
      python: `def best_route(start, end, edges):\n    cost = lambda e: e["distance"] + e["traffic"] * 2 + e["fuel"] * 3\n    dist = {start: 0}\n    prev = {}\n    queue = [(start, 0)]\n    while queue:\n        queue.sort(key=lambda x: x[1])\n        u, _ = queue.pop(0)\n        for e in edges:\n            v = e["to"] if e["from"] == u else e["from"] if e["to"] == u else None\n            if v is None:\n                continue\n            nxt = dist[u] + cost(e)\n            if nxt < dist.get(v, float("inf")):\n                dist[v], prev[v] = nxt, u\n                queue.append((v, nxt))\n    return dist.get(end)`,
      cpp: `double bestRoute(string start, string end, vector<Edge> edges) { map<string,double> dist{{start,0}}; priority_queue<pair<double,string>, vector<>, greater<>> pq; pq.push({0,start}); while (!pq.empty()) { auto [d,u] = pq.top(); pq.pop(); if (d > dist[u]) continue; for (auto &e : edges) { string v = e.from == u ? e.to : e.to == u ? e.from : ""; if (v.empty()) continue; double nd = d + e.distance + e.traffic * 2 + e.fuel * 3; if (nd < dist[v]) { dist[v] = nd; pq.push({nd,v}); } } } return dist[end]; }`,
      java: `static double bestRoute(String start, String end, List<Edge> edges) { Map<String,Double> dist = new HashMap<>(); dist.put(start, 0.0); PriorityQueue<Node> pq = new PriorityQueue<>(); pq.add(new Node(start, 0.0)); while (!pq.isEmpty()) { Node n = pq.poll(); if (n.cost > dist.get(n.name)) continue; for (Edge e : edges) { String v = e.from.equals(n.name) ? e.to : e.to.equals(n.name) ? e.from : null; if (v == null) continue; double next = n.cost + e.distance + e.traffic * 2 + e.fuel * 3; if (next < dist.getOrDefault(v, Double.MAX_VALUE)) { dist.put(v, next); pq.add(new Node(v, next)); } } } return dist.get(end); }`
    },
    steps: [
      { data: ["A", "C", "D"], highlighted: [0], description: "Start at A" },
      { data: ["A", "C", "D"], highlighted: [1], description: "Pick lower-cost leg A to C" },
      { data: ["A", "C", "D"], sorted: [0, 1, 2], description: "Route cost 32" }
    ],
    content: {
      whatItSolves: "Chooses a delivery path when the cheapest-looking road is not actually the cheapest after traffic and fuel.",
      inputOutput: [
        { input: "A->D | A-B:10:2:3 | B-D:8:1:2 | A-C:6:4:1 | C-D:7:1:2", output: "A -> C -> D (cost 32)" },
        { input: "S->T | S-A:5:0:1 | A-T:5:0:1 | S-T:20:0:0", output: "S -> A -> T (cost 16)" }
      ],
      howItWorks: "Each edge gets a cost of distance + traffic * 2 + fuel * 3. Dijkstra then expands the lowest accumulated cost first.",
      puzzles: [
        { category: "reality", scenario: "A shorter road has heavy traffic. What should a routing algorithm consider?", options: [{ label: "A", text: "Traffic and fuel too" }, { label: "B", text: "Only distance" }, { label: "C", text: "Only the color of the road" }, { label: "D", text: "Nothing else" }], correctLabel: "A", explanation: "Real cost includes more than distance.", vizData: [10, 6], vizSteps: [{ data: [10, 6], highlighted: [0], description: "Traffic penalty" }] },
        { category: "math", scenario: "Edge A-B has distance 10, traffic 2, fuel 3. What is its cost?", options: [{ label: "A", text: "23" }, { label: "B", text: "15" }, { label: "C", text: "18" }, { label: "D", text: "10" }], correctLabel: "A", explanation: "10 + 2 * 2 + 3 * 3 = 23.", vizData: [10, 2, 3], vizSteps: [{ data: [23], sorted: [0], description: "Weighted edge cost" }] },
        { category: "logic", scenario: "Why use Dijkstra instead of picking the first edge?", options: [{ label: "A", text: "It finds the global lowest cost" }, { label: "B", text: "It is always slower" }, { label: "C", text: "It ignores maps" }, { label: "D", text: "It only works with two nodes" }], correctLabel: "A", explanation: "Dijkstra compares accumulated costs across the whole graph.", vizData: [39, 32], vizSteps: [{ data: [32], sorted: [0], description: "Best total" }] }
      ]
    }
  },
  {
    slug: "fraud-algorithm",
    name: "Fraud Algorithm",
    category: "business",
    source: "generated",
    description: "Flags unusual transaction amounts by comparing them with a normal customer baseline.",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
    difficulty: "medium",
    tags: ["business", "fraud", "payments", "risk"],
    price: 26,
    generatedBy: "Kitahub AI",
    generationDate: "2026-12-21",
    code: {
      pseudocode: `PROCEDURE FlagFraud(baseline, transactions)
  flags = EMPTY LIST
  FOR EACH amount IN transactions DO
    IF amount >= baseline * 3 THEN
      APPEND amount TO flags
    END IF
  END FOR
  RETURN flags
END PROCEDURE`,
      javascript: `function flagFraud(baseline, transactions) { return transactions.filter(amount => amount >= baseline * 3); }`,
      python: `def flag_fraud(baseline, transactions):\n    return [amount for amount in transactions if amount >= baseline * 3]`,
      cpp: `vector<double> flagFraud(double baseline, vector<double> transactions) { vector<double> flags; for (double amount : transactions) if (amount >= baseline * 3) flags.push_back(amount); return flags; }`,
      java: `static List<Double> flagFraud(double baseline, List<Double> transactions) { return transactions.stream().filter(amount -> amount >= baseline * 3).collect(Collectors.toList()); }`
    },
    steps: [
      { data: [50], highlighted: [0], description: "Normal baseline" },
      { data: [48, 52, 400, 55], highlighted: [2], description: "Compare each payment" },
      { data: [400], sorted: [0], description: "Flag 8x payment" }
    ],
    content: {
      whatItSolves: "Gives a fast first-pass risk signal when payment amounts jump far above a known normal level.",
      inputOutput: [
        { input: "50 | 48, 52, 400, 55", output: "$400 (8x normal)" },
        { input: "120 | 110, 125, 118", output: "No flags" }
      ],
      howItWorks: "Any transaction at least three times the baseline is flagged for review. Real systems add location, device, and velocity checks too.",
      puzzles: [
        { category: "reality", scenario: "A card usually spends 50 per day and suddenly spends 400. What should happen?", options: [{ label: "A", text: "Flag for review" }, { label: "B", text: "Approve silently" }, { label: "C", text: "Delete the record" }, { label: "D", text: "Ignore amounts" }], correctLabel: "A", explanation: "A large jump is a useful risk signal.", vizData: [50, 400], vizSteps: [{ data: [400], highlighted: [0], description: "Unusual amount" }] },
        { category: "math", scenario: "With baseline 50, which amount is exactly 3x normal?", options: [{ label: "A", text: "150" }, { label: "B", text: "100" }, { label: "C", text: "149" }, { label: "D", text: "50" }], correctLabel: "A", explanation: "50 * 3 = 150, and the rule flags 3x or more.", vizData: [50, 150], vizSteps: [{ data: [150], sorted: [0], description: "Threshold reached" }] },
        { category: "logic", scenario: "Why is this only a first-pass check?", options: [{ label: "A", text: "Legitimate large purchases also happen" }, { label: "B", text: "It is always wrong" }, { label: "C", text: "It needs no data" }, { label: "D", text: "It never flags anything" }], correctLabel: "A", explanation: "Human review or more signals reduce false positives.", vizData: [150, 160], vizSteps: [{ data: [150, 160], highlighted: [0], description: "Review needed" }] }
      ]
    }
  },
  {
    slug: "forecasting-algorithm",
    name: "Forecasting Algorithm",
    category: "business",
    source: "generated",
    description: "Uses past sales to estimate the next period's demand with a simple linear trend.",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    difficulty: "medium",
    tags: ["business", "forecasting", "demand", "sales"],
    price: 22,
    generatedBy: "Kitahub AI",
    generationDate: "2026-12-21",
    code: {
      pseudocode: `PROCEDURE Forecast(values)
  meanX = (n - 1) / 2
  meanY = AVERAGE(values)
  slope = SUM((i - meanX) * (values[i] - meanY)) / SUM((i - meanX)^2)
  RETURN meanY + slope * n
END PROCEDURE`,
      javascript: `function forecast(values) { const n = values.length; const meanX = (n - 1) / 2; const meanY = values.reduce((a, b) => a + b, 0) / n; let num = 0, den = 0; values.forEach((v, i) => { num += (i - meanX) * (v - meanY); den += (i - meanX) ** 2; }); return den === 0 ? meanY : meanY + (num / den) * n; }`,
      python: `def forecast(values):\n    n = len(values)\n    mean_x = (n - 1) / 2\n    mean_y = sum(values) / n\n    num = sum((i - mean_x) * (v - mean_y) for i, v in enumerate(values))\n    den = sum((i - mean_x) ** 2 for i in range(n))\n    return mean_y if den == 0 else mean_y + (num / den) * n`,
      cpp: `double forecast(vector<double> v) { int n = v.size(); double mx = (n - 1) / 2.0, my = accumulate(v.begin(), v.end(), 0.0) / n, num = 0, den = 0; for (int i = 0; i < n; i++) { num += (i - mx) * (v[i] - my); den += (i - mx) * (i - mx); } return den == 0 ? my : my + (num / den) * n; }`,
      java: `static double forecast(double[] v) { int n = v.length; double mx = (n - 1) / 2.0, my = Arrays.stream(v).average().orElse(0), num = 0, den = 0; for (int i = 0; i < n; i++) { num += (i - mx) * (v[i] - my); den += (i - mx) * (i - mx); } return den == 0 ? my : my + (num / den) * n; }`
    },
    steps: [
      { data: [12, 15, 18, 22], highlighted: [0, 1, 2, 3], description: "Read past sales" },
      { data: [3.3], highlighted: [0], description: "Trend per period" },
      { data: [12, 15, 18, 22, 30], sorted: [4], description: "Next demand 30" }
    ],
    content: {
      whatItSolves: "Projects the next demand value so stock and staffing decisions are based on the data trend.",
      inputOutput: [
        { input: "12, 15, 18, 22", output: "30 units" },
        { input: "100, 90, 80, 70", output: "50 units" }
      ],
      howItWorks: "Fits a straight line through past values by measuring the average change per period, then extends it one step forward.",
      puzzles: [
        { category: "reality", scenario: "Sales rise every month. What does forecasting help a manager decide?", options: [{ label: "A", text: "Stock and staffing" }, { label: "B", text: "Only office colors" }, { label: "C", text: "Nothing useful" }, { label: "D", text: "Only past data" }], correctLabel: "A", explanation: "Forecasts support planning for expected demand.", vizData: [12, 15, 18, 22], vizSteps: [{ data: [30], sorted: [0], description: "Planned demand" }] },
        { category: "math", scenario: "Past sales 12, 15, 18, 22 have a trend of about 3.3 per period. What is the rough next value?", options: [{ label: "A", text: "30" }, { label: "B", text: "22" }, { label: "C", text: "25" }, { label: "D", text: "12" }], correctLabel: "A", explanation: "Extending the fitted line gives about 30.", vizData: [12, 15, 18, 22, 30], vizSteps: [{ data: [30], sorted: [0], description: "Forecast" }] },
        { category: "logic", scenario: "Why need at least three past values?", options: [{ label: "A", text: "A trend needs more than one direction point" }, { label: "B", text: "Two is always perfect" }, { label: "C", text: "One is enough" }, { label: "D", text: "Numbers do not matter" }], correctLabel: "A", explanation: "More points make the slope meaningful.", vizData: [1, 2, 3], vizSteps: [{ data: [1, 2, 3], highlighted: [0, 1, 2], description: "Trend inputs" }] }
      ]
    }
  }
];

export const generatedAlgorithms = BASE_GENERATED.map((algo) => ({
  visibility: "public",
  madeFor: "fyp",
  madeTo: null,
  purchasedTimes: 0,
  ...algo,
  source: "generated",
}));

export function getGeneratedAlgorithmBySlug(slug) {
  return generatedAlgorithms.find((algo) => algo.slug === slug);
}

export function getGeneratedAlgorithmsByCategory(category) {
  if (!category || category === "all") return generatedAlgorithms;
  return generatedAlgorithms.filter((algo) => algo.category === category);
}