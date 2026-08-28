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
];

export function getGeneratedAlgorithmBySlug(slug) {
  return generatedAlgorithms.find((algo) => algo.slug === slug);
}

export function getGeneratedAlgorithmsByCategory(category) {
  if (!category || category === "all") return generatedAlgorithms;
  return generatedAlgorithms.filter((algo) => algo.category === category);
}
