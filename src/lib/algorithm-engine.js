const CATEGORY = {
  "bubble-sort": "sorting", "quick-sort": "sorting", "merge-sort": "sorting",
  "insertion-sort": "sorting", "counting-sort": "sorting", "radix-sort": "sorting",
  "quantum-sort": "sorting",
  "binary-search": "searching", "linear-search": "searching", "neural-clusterer": "searching",
  "bfs": "graph", "dfs": "graph", "dijkstras-algorithm": "graph",
  "kruskals-algorithm": "graph", "topological-sort": "graph", "adaptive-pathfinder": "graph",
  "binary-search-tree": "tree",
  "fibonacci": "dp", "knapsack": "dp", "longest-common-subsequence": "dp",
  "n-queens": "backtracking", "fisher-yates-shuffle": "shuffling",
  "maze-solver-bfs": "maze",
  "quadratic-solver": "math-solver",
  "mod-pow-calculator": "math-solver",
  "prime-factorization": "math-solver",
  "pricing-algorithm": "business",
  "recommendation-algorithm": "business",
  "routing-algorithm": "business",
  "fraud-algorithm": "business",
  "forecasting-algorithm": "business",
};

function parseNumbers(text) {
  return text
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number)
    .filter((n) => !Number.isNaN(n));
}

function parseStrings(text) {
  return text
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

// Auto-detect an array: if every token is numeric, return numbers;
// otherwise keep the raw strings (names, labels, etc.).
function parseData(text) {
  const raw = text
    .split(/[\s,;|\t]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const nums = raw.map(Number);
  const allNumeric = raw.length > 0 && nums.every((n) => !Number.isNaN(n));
  return allNumeric ? nums : raw;
}

function dataSort(arr) {
  if (arr.length === 0) return [];
  if (typeof arr[0] === "number") return [...arr].sort((a, b) => a - b);
  return [...arr].sort((a, b) => String(a).localeCompare(String(b)));
}

function isNumericArray(arr) {
  return arr.length > 0 && typeof arr[0] === "number";
}

function parseEdges(text) {
  return text
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((edge) => {
      const m = edge.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)(?::(\d+))?$/);
      if (!m) return null;
      return { from: m[1].toUpperCase(), to: m[2].toUpperCase(), weight: m[3] ? +m[3] : 1 };
    })
    .filter(Boolean);
}

function adjacencyFromEdges(edges) {
  const adj = {};
  const addNode = (n) => { if (!adj[n]) adj[n] = []; };
  edges.forEach((e) => {
    addNode(e.from);
    addNode(e.to);
  });
  edges.forEach((e) => {
    if (!adj[e.from].includes(e.to)) adj[e.from].push(e.to);
  });
  return adj;
}

function getNodes(edges) {
  const set = new Set();
  edges.forEach((e) => { set.add(e.from); set.add(e.to); });
  return [...set];
}

// ---------- Sorting ----------
function sorts(arr) {
  return dataSort(arr);
}

// ---------- Searching ----------
function linearSearch(arr, target) {
  const idx = arr.findIndex((v) => String(v) === String(target));
  return idx === -1
    ? { found: false, label: `"${target}" not found in the list` }
    : { found: true, label: `${target} found at index ${idx}` };
}

function binarySearch(arr, target) {
  const sorted = dataSort(arr);
  let lo = 0, hi = sorted.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (String(sorted[mid]) === String(target))
      return { found: true, label: `${target} found at index ${mid} (in sorted [${sorted.join(", ")}])` };
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return { found: false, label: `"${target}" not found in the list` };
}

// ---------- Graphs ----------
function bfs(edges, start) {
  const adj = adjacencyFromEdges(edges);
  const nodes = getNodes(edges);
  const s = start && adj[start] ? start.toUpperCase() : nodes[0] || "";
  if (!s) return "Graph is empty";
  const visited = [];
  const queue = [s];
  while (queue.length) {
    const n = queue.shift();
    if (visited.includes(n)) continue;
    visited.push(n);
    (adj[n] || []).forEach((nb) => { if (!visited.includes(nb) && !queue.includes(nb)) queue.push(nb); });
  }
  return `BFS order: ${visited.join(" → ")}`;
}

function dfs(edges, start) {
  const adj = adjacencyFromEdges(edges);
  const nodes = getNodes(edges);
  const s = start && adj[start] ? start.toUpperCase() : nodes[0] || "";
  if (!s) return "Graph is empty";
  const visited = [];
  function go(n) {
    if (visited.includes(n)) return;
    visited.push(n);
    (adj[n] || []).forEach((nb) => {
      if (!visited.includes(nb)) go(nb);
    });
  }
  go(s);
  return `DFS order: ${visited.join(" → ")}`;
}

function dijkstra(edges, start) {
  const adj = adjacencyFromEdges(edges);
  const nodes = getNodes(edges);
  const s = start && adj[start] ? start.toUpperCase() : nodes[0] || "";
  if (!s) return "Graph is empty";
  const dist = {};
  const prev = {};
  nodes.forEach((n) => { dist[n] = Infinity; prev[n] = null; });
  dist[s] = 0;
  const unvisited = [...nodes];
  const w = (a, b) => {
    const e = edges.find((x) => (x.from === a && x.to === b) || (x.from === b && x.to === a));
    return e ? e.weight : Infinity;
  };
  while (unvisited.length) {
    let u = unvisited[0];
    unvisited.forEach((n) => { if (dist[n] < dist[u]) u = n; });
    if (dist[u] === Infinity) break;
    unvisited.splice(unvisited.indexOf(u), 1);
    (adj[u] || []).forEach((v) => {
      if (dist[u] + w(u, v) < dist[v]) { dist[v] = dist[u] + w(u, v); prev[v] = u; }
    });
  }
  return nodes
    .map((n) => `${n}: ${dist[n] === Infinity ? "∞" : dist[n]}`)
    .join(",  ");
}

function kruskal(edges) {
  const sorted = [...edges].sort((a, b) => a.weight - b.weight);
  const parent = {};
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const union = (a, b) => { parent[find(a)] = find(b); };
  getNodes(edges).forEach((n) => { parent[n] = n; });
  const mst = [];
  let total = 0;
  sorted.forEach((e) => {
    if (find(e.from) !== find(e.to)) {
      union(e.from, e.to);
      mst.push(`${e.from}—${e.to}(${e.weight})`);
      total += e.weight;
    }
  });
  return `MST edges: ${mst.join(", ")}  |  total weight: ${total}`;
}

function topoSort(edges) {
  const adj = {};
  const inDeg = {};
  getNodes(edges).forEach((n) => { adj[n] = []; inDeg[n] = 0; });
  edges.forEach((e) => {
    if (!adj[e.from].includes(e.to)) adj[e.from].push(e.to);
    inDeg[e.to] = (inDeg[e.to] || 0) + 1;
  });
  const queue = Object.keys(inDeg).filter((n) => inDeg[n] === 0);
  const order = [];
  while (queue.length) {
    const n = queue.shift();
    order.push(n);
    (adj[n] || []).forEach((nb) => {
      inDeg[nb]--;
      if (inDeg[nb] === 0) queue.push(nb);
    });
  }
  if (order.length !== Object.keys(inDeg).length)
    return "Cycle detected — no topological order exists";
  return `Topological order: ${order.join(" → ")}`;
}

function adaptivePathfinder(edges, start, end) {
  const adj = adjacencyFromEdges(edges);
  const nodes = getNodes(edges);
  const s = start && adj[start] ? start.toUpperCase() : nodes[0] || "";
  const t = end && adj[end] ? end.toUpperCase() : nodes[nodes.length - 1] || "";
  if (!s) return "Graph is empty";
  const w = (a, b) => {
    const e = edges.find((x) => (x.from === a && x.to === b) || (x.from === b && x.to === a));
    return e ? e.weight : Infinity;
  };
  const h = (n) => 0; // uniform-cost (adaptive uses dynamic cost map approximations)
  const dist = {};
  const prev = {};
  const pq = [[0, s]];
  nodes.forEach((n) => dist[n] = Infinity);
  dist[s] = 0;
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift();
    if (u === t) break;
    if (d > dist[u]) continue;
    (adj[u] || []).forEach((v) => {
      const nd = d + w(u, v);
      if (nd < dist[v]) { dist[v] = nd; prev[v] = u; pq.push([nd + h(v), v]); }
    });
  }
  if (dist[t] === Infinity) return `No path from ${s} to ${t}`;
  const path = [];
  let cur = t;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return `Path: ${path.join(" → ")}  |  cost: ${dist[t]}`;
}

// ---------- Tree ----------
function bstFromArray(arr) {
  if (!arr.length) return "Tree is empty";
  const tree = {};
  arr.forEach((val) => {
    let node = tree;
    while (true) {
      if (val < (node.v ?? Infinity)) {
        if (node.l === undefined) { node.l = { v: val }; break; }
        node = node.l;
      } else {
        if (node.r === undefined) { node.r = { v: val }; break; }
        node = node.r;
      }
    }
  });
  const inOrder = [];
  function walk(n) {
    if (!n) return;
    walk(n.l);
    inOrder.push(n.v);
    walk(n.r);
  }
  walk(tree);
  return `In-order traversal: [${inOrder.join(", ")}]`;
}

// ---------- DP ----------
function fibonacci(n) {
  const k = Math.floor(n);
  if (k < 0 || k > 1000) return `Enter a whole number 0–1000 (got ${n})`;
  if (k === 0) return "0";
  let a = 0, b = 1;
  for (let i = 2; i <= k; i++) [a, b] = [b, a + b];
  return `Fibonacci(${k}) = ${k === 1 ? 1 : b}`;
}

function knapsack(capacity, items) {
  const cap = Number(capacity);
  if (isNaN(cap) || cap < 0) return `Invalid capacity "${capacity}"`;
  const n = items.length;
  const dp = Array.from({ length: n + 1 }, () => Array(cap + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    const { w, v } = items[i - 1];
    for (let c = 0; c <= cap; c++) {
      dp[i][c] = dp[i - 1][c];
      if (w <= c) dp[i][c] = Math.max(dp[i][c], dp[i - 1][c - w] + v);
    }
  }
  return `Max value: ${dp[n][cap]} (capacity ${cap}, ${n} items)`;
}

function lcs(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  let i = m, j = n, sub = "";
  while (i > 0 && j > 0) {
    if (a[i - 1] === b[j - 1]) { sub = a[i - 1] + sub; i--; j--; }
    else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
    else j--;
  }
  return `LCS length: ${dp[m][n]}  |  sequence: "${sub}"`;
}

// ---------- Backtracking ----------
function nQueens(n) {
  const k = Math.floor(n);
  if (k < 1 || k > 12) return `Enter a whole number 1–12 (got ${n})`;
  let count = 0;
  const cols = {};
  function solve(row) {
    if (row === k) { count++; return; }
    for (let c = 0; c < k; c++) {
      let ok = true;
      for (let r = 0; r < row; r++) {
        const col = cols[r];
        if (col === c || Math.abs(col - c) === Math.abs(r - row)) { ok = false; break; }
      }
      if (ok) { cols[row] = c; solve(row + 1); }
    }
  }
  solve(0);
  return `N=${k} → ${count} solution${count === 1 ? "" : "s"}`;
}

// ---------- Shuffling ----------
function fisherYates(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return `Shuffled: [${a.join(", ")}]`;
}

function neuralClusterer(arr, k) {
  const data = [...arr];
  const kk = Math.min(Math.max(1, Math.floor(k || 2)), data.length || 1);
  if (!data.length) return "Array is empty";
  let centroids = data.slice(0, kk).map((v) => v);
  for (let iter = 0; iter < 20; iter++) {
    const buckets = Array.from({ length: kk }, () => []);
    data.forEach((v) => {
      let bi = 0, bd = Infinity;
      for (let i = 0; i < kk; i++) {
        const d = Math.abs(v - centroids[i]);
        if (d < bd) { bd = d; bi = i; }
      }
      buckets[bi].push(v);
    });
    const next = buckets.map((b) => (b.length ? b.reduce((s, x) => s + x, 0) / b.length : 0));
    const moved = next.some((nc, i) => Math.abs(nc - centroids[i]) > 1e-6);
    centroids = next;
    if (!moved) break;
  }
  return `Cluster centers (k=${kk}): [${centroids.map((c) => c.toFixed(2)).join(", ")}]`;
}

function parseMaze(text) {
  const rows = text
    .split(/[|\n;]+/)
    .map((r) => r.replace(/\r/g, "").trimEnd())
    .filter((r) => r.trim().length > 0);
  if (!rows.length) return null;
  const width = Math.max(...rows.map((r) => r.length));
  const grid = rows.map((r) => r.padEnd(width, ".").split(""));
  return { grid, h: grid.length, w: width };
}

function solveMazeBfs(text) {
  const parsed = parseMaze(text);
  if (!parsed) return "Enter a maze grid";
  const { grid, h, w } = parsed;
  let start = null, end = null;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = grid[y][x];
      if (c === "S") start = { x, y };
      if (c === "E") end = { x, y };
    }
  }
  if (!start || !end) return "Maze must include 'S' (start) and 'E' (end). Example: S..#|.#..|..#.|#..E";
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  const key = (x, y) => `${x},${y}`;
  const prev = new Map();
  const q = [start];
  prev.set(key(start.x, start.y), null);
  while (q.length) {
    const cur = q.shift();
    if (cur.x === end.x && cur.y === end.y) break;
    for (const [dx, dy] of dirs) {
      const nx = cur.x + dx, ny = cur.y + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      if (grid[ny][nx] === "#") continue;
      const k = key(nx, ny);
      if (prev.has(k)) continue;
      prev.set(k, cur);
      q.push({ x: nx, y: ny });
    }
  }
  const endKey = key(end.x, end.y);
  if (!prev.has(endKey)) return "No path found from S to E";
  const path = [];
  let cur = end;
  while (cur) { path.push(cur); cur = prev.get(key(cur.x, cur.y)); }
  path.reverse();
  const route = path.map((p) => `(${p.x},${p.y})`).join(" -> ");
  return `Path found! Steps: ${path.length - 1} | Route: ${route}`;
}

function solveQuadratic(input) {
  const nums = input.match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
  if (nums.length < 3) return "Enter a, b, c for ax² + bx + c = 0 (e.g. 1, -3, 2)";
  const [a, b, c] = nums;
  if (a === 0) {
    if (b === 0) return c === 0 ? "Infinite solutions" : "No solution";
    const x = -c / b;
    return `Linear solution: x = ${x}`;
  }
  const d = b * b - 4 * a * c;
  if (d > 0) {
    const x1 = (-b + Math.sqrt(d)) / (2 * a);
    const x2 = (-b - Math.sqrt(d)) / (2 * a);
    return `Two real roots: x1 = ${x1}, x2 = ${x2} (D=${d})`;
  }
  if (d === 0) {
    const x = -b / (2 * a);
    return `One real root: x = ${x} (D=0)`;
  }
  const real = (-b / (2 * a)).toFixed(6);
  const imag = (Math.sqrt(-d) / (2 * a)).toFixed(6);
  return `Complex roots: ${real} + ${imag}i, ${real} - ${imag}i (D=${d})`;
}

function modPow(base, exp, mod) {
  let b = BigInt(Math.floor(base));
  let e = BigInt(Math.floor(exp));
  const m = BigInt(Math.floor(mod));
  if (m <= 0n) return "Mod must be > 0";
  if (e < 0n) return "Exponent must be >= 0";
  let res = 1n % m;
  b = ((b % m) + m) % m;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return `${base}^${exp} mod ${mod} = ${res.toString()}`;
}

function primeFactors(n) {
  let x = Math.floor(Math.abs(n));
  if (x < 2) return `Enter an integer >= 2 (got ${n})`;
  const factors = [];
  for (let p = 2; p * p <= x; p++) {
    while (x % p === 0) { factors.push(p); x = x / p; }
  }
  if (x > 1) factors.push(x);
  const grouped = factors.reduce((acc, v) => { acc[v] = (acc[v] || 0) + 1; return acc; }, {});
  const pretty = Object.entries(grouped).map(([p, c]) => (c === 1 ? p : `${p}^${c}`)).join(" * ");
  return `Prime factors of ${n}: ${pretty}`;
}

function splitGroups(text) {
  return String(text || "")
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);
}

function groupNumbers(group) {
  return (String(group || "").match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
}

function groupItems(group) {
  return String(group || "")
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function pricingResult(text) {
  const nums = groupNumbers(splitGroups(text).join(", "));
  if (nums.length < 3) return { ok: false, error: "Format: cost | demand (0-100) | competitor price, e.g. 10 | 80 | 12" };
  const [cost, demandRaw, competitor] = nums;
  if (cost < 0 || competitor < 0) return { ok: false, error: "Cost and competitor price must be non-negative" };
  const demand = Math.max(0, Math.min(100, demandRaw));
  const price = round2(Math.max(0, cost + (competitor - cost) * 0.5 + cost * ((demand - 50) / 500)));
  return { ok: true, label: `Suggested price: $${price.toFixed(2)} (cost $${cost}, competitor $${competitor}, demand ${round1(demand)}/100)`, listLabel: "Best price" };
}

function recommendationResult(text) {
  const groups = splitGroups(text);
  if (groups.length < 2) return { ok: false, error: "Format: target items | past basket | past basket ..." };
  const target = groupItems(groups[0]);
  if (!target.length) return { ok: false, error: "Enter at least one target item before the first |" };
  const targetSet = new Set(target.map((item) => item.toLowerCase()));
  const baskets = groups.slice(1).map(groupItems).filter((basket) => basket.length);
  if (!baskets.length) return { ok: false, error: "Add at least one past basket after the target items" };

  const scores = new Map();
  baskets.forEach((basket) => {
    if (!basket.some((item) => targetSet.has(item.toLowerCase()))) return;
    basket.forEach((item) => {
      const key = item.toLowerCase();
      if (targetSet.has(key)) return;
      const entry = scores.get(key) || { name: item, count: 0 };
      entry.count += 1;
      scores.set(key, entry);
    });
  });

  const ranked = [...scores.values()]
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, 5);
  if (!ranked.length) return { ok: true, label: "No add-on items appeared with the target basket yet.", listLabel: "Recommended next items" };
  return {
    ok: true,
    label: `From ${baskets.length} past basket(s), strongest co-purchase signals first.`,
    listLabel: "Recommended next items",
    items: ranked.map((entry) => `${entry.name} (${entry.count})`),
    kind: "names",
  };
}

function parseWeightedEdges(text) {
  return String(text || "")
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((token) => {
      const m = token.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)(?::(\d+(?:\.\d+)?))?(?::(\d+(?:\.\d+)?))?(?::(\d+(?:\.\d+)?))?$/);
      if (!m) return null;
      return {
        from: m[1].toUpperCase(),
        to: m[2].toUpperCase(),
        distance: Number(m[3] || 0),
        traffic: Number(m[4] || 0),
        fuel: Number(m[5] || 0),
      };
    })
    .filter(Boolean);
}

function routeEdgeCost(edge) {
  return edge.distance + edge.traffic * 2 + edge.fuel * 3;
}

function findBestRoute(start, end, edges) {
  const nodes = new Set();
  edges.forEach((edge) => { nodes.add(edge.from); nodes.add(edge.to); });
  if (!nodes.has(start) || !nodes.has(end)) return null;

  const dist = {};
  const prev = {};
  const visited = new Set();
  nodes.forEach((node) => { dist[node] = Infinity; });
  dist[start] = 0;

  while (true) {
    let current = null;
    nodes.forEach((node) => {
      if (!visited.has(node) && (current === null || dist[node] < dist[current])) current = node;
    });
    if (current === null || dist[current] === Infinity || current === end) break;
    visited.add(current);

    edges.forEach((edge) => {
      let neighbor = null;
      if (edge.from === current) neighbor = edge.to;
      else if (edge.to === current) neighbor = edge.from;
      if (!neighbor || visited.has(neighbor)) return;
      const next = dist[current] + routeEdgeCost(edge);
      if (next < dist[neighbor]) {
        dist[neighbor] = next;
        prev[neighbor] = current;
      }
    });
  }

  if (!Number.isFinite(dist[end])) return null;
  const path = [];
  let node = end;
  while (node) {
    path.unshift(node);
    if (node === start) break;
    node = prev[node];
  }
  if (path[0] !== start) return null;

  let distance = 0;
  let traffic = 0;
  let fuel = 0;
  for (let i = 0; i < path.length - 1; i += 1) {
    const candidates = edges
      .filter((edge) => (edge.from === path[i] && edge.to === path[i + 1]) || (edge.to === path[i] && edge.from === path[i + 1]))
      .sort((a, b) => routeEdgeCost(a) - routeEdgeCost(b));
    if (!candidates.length) return null;
    distance += candidates[0].distance;
    traffic += candidates[0].traffic;
    fuel += candidates[0].fuel;
  }

  return { path, cost: dist[end], distance, traffic, fuel };
}

function routingResult(text) {
  const groups = splitGroups(text);
  if (groups.length < 2) return { ok: false, error: "Format: start->end | A-B:distance:traffic:fuel | ..." };
  const routeMatch = groups[0].match(/^([A-Za-z0-9]+)\s*(?:->|-)\s*([A-Za-z0-9]+)$/i);
  if (!routeMatch) return { ok: false, error: "First part must be start->end, e.g. A->D" };
  const edges = parseWeightedEdges(groups.slice(1).join(", "));
  if (!edges.length) return { ok: false, error: "Add edges like A-B:10:2:3 (distance, traffic, fuel)" };

  const start = routeMatch[1].toUpperCase();
  const end = routeMatch[2].toUpperCase();
  const route = findBestRoute(start, end, edges);
  if (!route) return { ok: true, label: `No route found from ${start} to ${end}.`, listLabel: "Lowest-cost route" };
  return {
    ok: true,
    label: `Cost ${round1(route.cost)} = distance ${round1(route.distance)} + traffic ${round1(route.traffic)} + fuel ${round1(route.fuel)}`,
    listLabel: "Lowest-cost route",
    items: route.path,
    kind: "names",
  };
}

function fraudResult(text) {
  const groups = splitGroups(text);
  const baseline = groupNumbers(groups[0])[0];
  const amounts = groupNumbers(groups.slice(1).join(", "));
  if (baseline === undefined || baseline <= 0) return { ok: false, error: "Format: positive baseline | transaction amounts, e.g. 50 | 48, 52, 400" };
  if (!amounts.length) return { ok: false, error: "Add at least one transaction amount after the baseline" };

  const flagged = amounts
    .filter((amount) => amount >= baseline * 3)
    .map((amount) => `$${round2(amount)} (${round1(amount / baseline)}x normal)`);
  if (!flagged.length) return { ok: true, label: `No payments exceeded 3x the $${round2(baseline)} baseline across ${amounts.length} transaction(s).`, listLabel: "Fraud flags" };
  return {
    ok: true,
    label: `${flagged.length} of ${amounts.length} transaction(s) were at least 3x the baseline.`,
    listLabel: "Fraud flags",
    items: flagged,
    kind: "names",
  };
}

function forecastingResult(text) {
  const values = groupNumbers(splitGroups(text).join(", "));
  if (values.length < 3) return { ok: false, error: "Enter at least 3 past sales values, e.g. 12, 15, 18, 22" };

  const n = values.length;
  const meanX = (n - 1) / 2;
  const meanY = values.reduce((sum, value) => sum + value, 0) / n;
  let numerator = 0;
  let denominator = 0;
  values.forEach((value, index) => {
    numerator += (index - meanX) * (value - meanY);
    denominator += (index - meanX) ** 2;
  });
  const slope = denominator === 0 ? 0 : numerator / denominator;
  const predicted = round1(meanY + slope * n);
  return {
    ok: true,
    label: `Next demand ≈ ${predicted} units (trend ${round1(slope)} per period from ${n} past periods).`,
    listLabel: "Demand forecast",
    items: [...values.map(round1), predicted],
    kind: "numbers",
  };
}

function businessResult(slug, text) {
  if (slug === "pricing-algorithm") return pricingResult(text);
  if (slug === "recommendation-algorithm") return recommendationResult(text);
  if (slug === "routing-algorithm") return routingResult(text);
  if (slug === "fraud-algorithm") return fraudResult(text);
  if (slug === "forecasting-algorithm") return forecastingResult(text);
  return { ok: false, error: "Unsupported business algorithm" };
}

export function computeResult(algorithm, mainText, secondaryText) {
  const slug = algorithm?.slug;
  const cat = CATEGORY[slug] || "sorting";

  try {
    switch (cat) {
      case "sorting": {
        const arr = parseData(mainText);
        if (!arr.length) return { ok: false, error: "Enter items separated by commas or spaces (numbers or names)" };
        const sorted = sorts(arr);
        if (slug === "quantum-sort")
          return { ok: true, label: `Sorted: [${sorted.join(", ")}] (quantum-inspired)`, items: sorted, kind: isNumericArray(sorted) ? "numbers" : "names" };
        return { ok: true, label: `Sorted: [${sorted.join(", ")}]`, items: sorted, kind: isNumericArray(sorted) ? "numbers" : "names" };
      }
      case "searching": {
        if (slug === "neural-clusterer") {
          const arr = parseNumbers(mainText);
          if (!arr.length) return { ok: false, error: "Enter numbers to cluster, separated by commas or spaces" };
          return { ok: true, label: neuralClusterer(arr) };
        }
        const arr = parseData(mainText);
        if (!arr.length) return { ok: false, error: "Enter items separated by commas or spaces, plus a target value" };
        const target = secondaryText.trim();
        if (!target) return { ok: false, error: "Enter a target value to search for" };
        const res = slug === "binary-search"
          ? binarySearch(arr, target)
          : linearSearch(arr, target);
        return { ok: true, ...res, items: arr, target };
      }
      case "graph": {
        const edges = parseEdges(mainText);
        if (!edges.length)
          return { ok: false, error: "Enter edges like A-B, B-C (add :weight for weighted, e.g. A-B:5)" };
        const start = parseStrings(secondaryText)[0];
        let label;
        if (slug === "bfs") label = bfs(edges, start);
        else if (slug === "dfs") label = dfs(edges, start);
        else if (slug === "dijkstras-algorithm") label = dijkstra(edges, start);
        else if (slug === "kruskals-algorithm") label = kruskal(edges);
        else if (slug === "topological-sort") label = topoSort(edges);
        else if (slug === "adaptive-pathfinder")
          label = adaptivePathfinder(edges, start, parseStrings(secondaryText)[1]);
        return { ok: true, label };
      }
      case "tree": {
        const arr = parseNumbers(mainText);
        if (!arr.length) return { ok: false, error: "Enter numbers separated by commas or spaces" };
        return { ok: true, label: bstFromArray(arr) };
      }
      case "dp": {
        if (slug === "fibonacci") {
          const n = parseNumbers(mainText)[0];
          if (n === undefined) return { ok: false, error: "Enter a single number n (0–1000)" };
          return { ok: true, label: fibonacci(n) };
        }
        if (slug === "knapsack") {
          const parts = mainText.split("|").map((s) => s.trim());
          const cap = parseNumbers(parts[0] || "")[0];
          const items = (parts[1] || "").split(/[\s,;]+/).filter(Boolean).map((it) => {
            const m = it.match(/^(\d+):(\d+)$/);
            return m ? { w: +m[1], v: +m[2] } : null;
          }).filter(Boolean);
          if (cap === undefined) return { ok: false, error: "Format: capacity | weight:value, weight:value (e.g. 10 | 5:10, 3:7)" };
          return { ok: true, label: knapsack(cap, items) };
        }
        if (slug === "longest-common-subsequence") {
          const parts = mainText.split("|").map((s) => s.trim());
          if (parts.length < 2) return { ok: false, error: "Enter two strings separated by | (e.g. ABCBDAB | BDCAB)" };
          return { ok: true, label: lcs(parts[0], parts[1]) };
        }
        return { ok: false, error: "Unsupported" };
      }
      case "backtracking": {
        const n = parseNumbers(mainText)[0];
        if (n === undefined) return { ok: false, error: "Enter board size N (1–12)" };
        return { ok: true, label: nQueens(n) };
      }
      case "shuffling": {
        const arr = parseData(mainText);
        if (!arr.length) return { ok: false, error: "Enter items separated by commas or spaces (numbers or names)" };
        return { ok: true, label: fisherYates(arr) };
      }
      case "maze": {
        if (!mainText.trim()) return { ok: false, error: "Paste a maze grid using S, E, #, . (rows separated by new lines or |)" };
        return { ok: true, label: solveMazeBfs(mainText) };
      }
      case "math-solver": {
        if (slug === "quadratic-solver") {
          return { ok: true, label: solveQuadratic(mainText) };
        }
        if (slug === "mod-pow-calculator") {
          const nums = mainText.match(/-?\d+/g)?.map(Number) || [];
          if (nums.length < 3) return { ok: false, error: "Enter base, exponent, mod (e.g. 2, 10, 1000)" };
          return { ok: true, label: modPow(nums[0], nums[1], nums[2]) };
        }
        if (slug === "prime-factorization") {
          const nums = mainText.match(/-?\d+/g)?.map(Number) || [];
          if (nums.length < 1) return { ok: false, error: "Enter an integer to factor (e.g. 360)" };
          return { ok: true, label: primeFactors(nums[0]) };
        }
        return { ok: false, error: "Unsupported math solver" };
      }
      case "business":
        return businessResult(slug, mainText);
      default:
        return { ok: false, error: "Unsupported algorithm" };
    }
  } catch (e) {
    return { ok: false, error: "Could not parse your data. Check the format and try again." };
  }
}

export function getEngineCategory(algorithm) {
  return CATEGORY[algorithm?.slug] || "sorting";
}

// Per-algorithm guidance shown as ticket notices
export function engineGuidance(algorithm) {
  const slug = algorithm?.slug;
  const cat = CATEGORY[slug] || "sorting";
  switch (cat) {
    case "sorting":
      return { data: "An array of numbers or names", hint: "e.g. 8, 3, 5, 1, 9  or  Ana, Bob, Ciro" };
    case "searching":
      return slug === "neural-clusterer"
        ? { data: "An array of numbers", hint: "e.g. 1, 2, 8, 9, 15, 16" }
        : { data: "An array (numbers or names) + a target value", hint: "e.g. 3, 1, 4, 1, 5 with target 4, or names with target 'Ana'" };
    case "graph":
      return { data: "Edges; add :weight for weighted (dijkstra/kruskal/pathfinder)", hint: slug === "dijkstras-algorithm" || slug === "kruskals-algorithm" || slug === "adaptive-pathfinder" ? "e.g. A-B:4, B-C:2, C-D:5" : "e.g. A-B, B-C, C-D" };
    case "tree":
      return { data: "An array of numbers to insert", hint: "e.g. 8, 3, 10, 1, 6" };
    case "dp":
      return slug === "fibonacci"
        ? { data: "A single index n", hint: "e.g. 10  → Fibonacci(10)" }
        : slug === "knapsack"
        ? { data: "capacity | weight:value items", hint: "e.g. 10 | 5:10, 3:7, 4:8" }
        : { data: "Two strings (a | b)", hint: "e.g. ABCBDAB | BDCAB" };
    case "backtracking":
      return { data: "Board size N", hint: "e.g. 8  → count of solutions" };
    case "shuffling":
      return { data: "An array of numbers or names", hint: "e.g. 1, 2, 3, 4, 5  or  Ana, Bob, Ciro" };
    case "maze":
      return { data: "Maze grid (S=start, E=end, #=wall, .=path). Separate rows with new lines or |", hint: "e.g. S..#|.#..|..#.|#..E" };
    case "math-solver":
      if (slug === "quadratic-solver") return { data: "Coefficients a, b, c for ax² + bx + c = 0", hint: "e.g. 1, -3, 2" };
      if (slug === "mod-pow-calculator") return { data: "base, exponent, mod", hint: "e.g. 2, 100, 1000000007" };
      if (slug === "prime-factorization") return { data: "A positive integer", hint: "e.g. 360" };
      return { data: "Math input", hint: "Enter values" };
    case "business":
      if (slug === "pricing-algorithm") return { data: "cost | demand (0-100) | competitor price", hint: "e.g. 10 | 80 | 12" };
      if (slug === "recommendation-algorithm") return { data: "target items | past basket | past basket ...", hint: "e.g. bread,milk | bread,milk,eggs | bread,eggs | milk,eggs" };
      if (slug === "routing-algorithm") return { data: "start->end | edges as A-B:distance:traffic:fuel", hint: "e.g. A->D | A-B:10:2:3 | B-D:8:1:2 | A-C:6:4:1 | C-D:7:1:2" };
      if (slug === "fraud-algorithm") return { data: "normal baseline | transaction amounts", hint: "e.g. 50 | 48, 52, 400, 55" };
      if (slug === "forecasting-algorithm") return { data: "past sales values", hint: "e.g. 12, 15, 18, 22" };
      return { data: "Business data", hint: "Enter your values" };
    default:
      return { data: "Input data", hint: "Enter your values" };
  }
}
