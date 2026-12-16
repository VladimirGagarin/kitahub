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
    default:
      return { data: "Input data", hint: "Enter your values" };
  }
}
