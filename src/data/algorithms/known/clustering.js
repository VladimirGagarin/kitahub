export const clusteringAlgorithms = [
  {
    slug: "k-means-clustering", price: 18, name: "K-Means Clustering", category: "clustering", source: "known",
    description: "An unsupervised algorithm that partitions n points into k clusters by iteratively assigning points to the nearest centroid and recomputing centroids.",
    timeComplexity: "O(n * k * d * i)", spaceComplexity: "O(n + k)", difficulty: "easy",
    tags: ["unsupervised", "clustering", "centroid", "partitioning"], featured: true,
    code: {
      pseudocode: `PROCEDURE KMeans(X, k, maxIter)
  centroids = PICK_K_RANDOM_POINTS(X)
  FOR iter = 1 TO maxIter DO
    FOR each point x in X DO assign x to nearest centroid END FOR
    newCentroids = MEAN of points in each cluster
    IF newCentroids == centroids THEN BREAK END IF
    centroids = newCentroids
  END FOR
  RETURN assignments, centroids
END PROCEDURE`,
      javascript: `function kMeans(X, k, maxIter = 100) {
  let centroids = X.slice(0, k).map(p => [...p]);
  let assign = Array(X.length).fill(0);
  for (let it = 0; it < maxIter; it++) {
    for (let i = 0; i < X.length; i++) {
      let best = 0, bestD = Infinity;
      for (let c = 0; c < k; c++) { const d = dist(X[i], centroids[c]); if (d < bestD) { bestD = d; best = c; } }
      assign[i] = best;
    }
    const next = Array.from({length:k}, ()=>Array(X[0].length).fill(0));
    const counts = Array(k).fill(0);
    for (let i=0;i<X.length;i++){ counts[assign[i]]++; for(let j=0;j<X[i].length;j++) next[assign[i]][j]+=X[i][j]; }
    let changed=false;
    for (let c=0;c<k;c++){ if(!counts[c]) continue; for(let j=0;j<next[c].length;j++){ next[c][j]/=counts[c]; if(next[c][j]!==centroids[c][j]) changed=true; } centroids[c]=next[c]; }
    if(!changed) break;
  }
  return { assign, centroids };
}
const dist=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));`,
      python: `def k_means(X, k, max_iter=100):
    centroids = [row[:] for row in X[:k]]
    assign = [0] * len(X)
    for _ in range(max_iter):
        for i, x in enumerate(X):
            assign[i] = min(range(k), key=lambda c: sum((a-b)**2 for a,b in zip(x, centroids[c])))
        new = [[0.0]*len(X[0]) for _ in range(k)]
        counts = [0]*k
        for i, x in enumerate(X):
            counts[assign[i]] += 1
            for j, v in enumerate(x): new[assign[i]][j] += v
        for c in range(k):
            if counts[c]: new[c] = [v/counts[c] for v in new[c]]
        if new == centroids: break
        centroids = new
    return assign, centroids`,
      cpp: `// K-Means: assign points to nearest centroid, recompute centroids as means, repeat until convergence.`,
      java: `// K-Means clusters points by alternating assignment and centroid update steps until stable.`,
    },
    steps: [
      { data: [1, 2, 10, 12, 20], highlighted: [0, 4], description: "Initialize k centroids" },
      { data: [1, 2, 10, 12, 20], highlighted: [0, 1, 2, 3, 4], description: "Assign each point to nearest centroid" },
      { data: [1, 2, 10, 12, 20], highlighted: [2], description: "Recompute centroids and repeat until stable" },
    ],
    content: {
      whatItSolves: "K-Means groups similar data points into k clusters. It is widely used for customer segmentation, image compression, and exploratory data analysis.",
      inputOutput: [ { input: "Points=[[1],[2],[10],[11],[20]], k=2", output: "Clusters around [1.5] and [13.7]" } ],
      howItWorks: "Pick k centroids, assign every point to the closest centroid, then move each centroid to the mean of its assigned points. Repeat until assignments stop changing or max iterations are reached.",
      puzzles: [ { category: "logic", scenario: "You want to split customers into 3 groups based on purchase behavior without labels. Which algorithm?", options: [{ label: "A", text: "K-Means Clustering" }, { label: "B", text: "Linear Regression" }, { label: "C", text: "Binary Search" }, { label: "D", text: "Dijkstra" }], correctLabel: "A", explanation: "K-Means is a standard unsupervised partitioning method.", vizData: [1, 2, 9, 10, 20], vizSteps: [{ data: [1, 2, 9, 10, 20], highlighted: [0, 1], description: "Form clusters around centroids" }] } ],
    },
  },
  {
    slug: "k-medoids-clustering", price: 19, name: "K-Medoids Clustering", category: "clustering", source: "known",
    description: "A clustering algorithm similar to K-Means but uses actual data points (medoids) as cluster centers, making it more robust to outliers.",
    timeComplexity: "O(k * (n-k)^2 * i)", spaceComplexity: "O(n^2)", difficulty: "medium",
    tags: ["unsupervised", "clustering", "medoid", "robust"],
    code: {
      pseudocode: `PROCEDURE KMedoids(X, k)
  medoids = PICK_K_RANDOM_POINTS(X)
  REPEAT
    assign each point to nearest medoid
    FOR each cluster DO
      swap medoid with non-medoid if total cost decreases
    END FOR
  UNTIL no improvement
  RETURN assignments, medoids
END PROCEDURE`,
      javascript: `function kMedoids(X, k, maxIter = 100) {
  const n = X.length; const d = (a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));
  let medoids = Array.from({length:k}, (_,i)=>i);
  let assign = Array(n).fill(0);
  const cost = (m)=> X.reduce((s,x,i)=> s + d(x, X[m[assign[i]=m.reduce((b,c)=> d(x,X[c])<d(x,X[b])?c:b)]]), 0);
  for(let it=0; it<maxIter; it++){
    for(let i=0;i<n;i++) assign[i]=medoids.reduce((b,c)=> d(X[i],X[c])<d(X[i],X[b])?c:b);
    let improved=false;
    for(let mi=0; mi<k; mi++){
      for(let o=0;o<n;o++){ if(medoids.includes(o)) continue; const trial=medoids.slice(); trial[mi]=o;
        const cOld = X.reduce((s,x,i)=> s + d(x,X[medoids[assign[i]]]),0);
        const cNew = X.reduce((s,x,i)=> { const a=trial.reduce((b,c)=> d(x,X[c])<d(x,X[b])?c:b); return s+d(x,X[a]); },0);
        if(cNew < cOld){ medoids=trial; improved=true; }
      }
    }
    if(!improved) break;
  }
  for(let i=0;i<n;i++) assign[i]=medoids.reduce((b,c)=> d(X[i],X[c])<d(X[i],X[b])?c:b);
  return { assign, medoids: medoids.map(i=>X[i]) };
}`,
      python: `def k_medoids(X, k, max_iter=100):
    import math, random
    n = len(X); d = lambda a,b: math.sqrt(sum((x-y)**2 for x,y in zip(a,b)))
    medoids = list(range(k))
    for _ in range(max_iter):
        assign = [min(medoids, key=lambda m: d(X[i], X[m])) for i in range(n)]
        improved = False
        for mi in range(k):
            for o in range(n):
                if o in medoids: continue
                trial = medoids[:]; trial[mi] = o
                old = sum(d(X[i], X[min(medoids, key=lambda m: d(X[i],X[m]))]) for i in range(n))
                new = sum(d(X[i], X[min(trial, key=lambda m: d(X[i],X[m]))]) for i in range(n))
                if new < old: medoids = trial; improved = True
        if not improved: break
    assign = [medoids.index(min(medoids, key=lambda m: d(x, X[m]))) for x in X]
    return assign, [X[m] for m in medoids]`,
      cpp: `// K-Medoids (PAM): use real points as medoids; swap medoid/non-medoid if total distance cost decreases.`,
      java: `// K-Medoids chooses representative actual points and minimizes total dissimilarity; robust to outliers.`,
    },
    steps: [
      { data: [1, 2, 3, 50], highlighted: [0, 3], description: "Pick initial medoids (actual points)" },
      { data: [1, 2, 3, 50], highlighted: [0, 1, 2], description: "Assign points to nearest medoid" },
      { data: [1, 2, 3, 50], highlighted: [3], description: "Swap medoids if total cost decreases; outlier doesn't pull center" },
    ],
    content: {
      whatItSolves: "K-Medoids clusters data like K-Means but is more robust to outliers because centers must be real data points.",
      inputOutput: [ { input: "Points=[[1],[2],[2],[10]], k=2", output: "Medoids near [2] and [10]" } ],
      howItWorks: "Select k medoids, assign points to nearest medoid, then test swaps between medoids and non-medoids. Keep swaps that reduce total distance cost. Repeat until stable.",
      puzzles: [ { category: "logic", scenario: "Your dataset has big outliers that would drag a mean-based centroid away. Which clustering is safer?", options: [{ label: "A", text: "K-Medoids" }, { label: "B", text: "K-Means" }, { label: "C", text: "Linear Regression" }, { label: "D", text: "ID3" }], correctLabel: "A", explanation: "K-Medoids uses actual points as centers, reducing outlier influence.", vizData: [1, 2, 2, 100], vizSteps: [{ data: [1, 2, 2, 100], highlighted: [1], description: "Medoid stays on a real central point" }] } ],
    },
  },
  {
    slug: "agglomerative-hierarchical-clustering", price: 20, name: "Agglomerative Hierarchical Clustering", category: "clustering", source: "known",
    description: "A bottom-up hierarchical clustering method that starts with each point as its own cluster and repeatedly merges the closest pair until one cluster remains.",
    timeComplexity: "O(n^3) naive, O(n^2 log n) optimized", spaceComplexity: "O(n^2)", difficulty: "medium",
    tags: ["unsupervised", "clustering", "hierarchical", "bottom-up"],
    code: {
      pseudocode: `PROCEDURE Agglomerative(X)
  clusters = [{x} for each x in X]
  WHILE LENGTH(clusters) > 1 DO
    (A,B) = closest pair of clusters by linkage distance
    merge A and B into one cluster
  END WHILE
  RETURN dendrogram
END PROCEDURE`,
      javascript: `function agglomerative(X) {
  const d=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));
  let clusters = X.map((p,i)=>({id:i, points:[p]}));
  const history=[];
  while (clusters.length > 1) {
    let bi=0,bj=1,bd=Infinity;
    for(let i=0;i<clusters.length;i++) for(let j=i+1;j<clusters.length;j++){
      // single linkage
      let md=Infinity; for(const p of clusters[i].points) for(const q of clusters[j].points) md=Math.min(md,d(p,q));
      if(md<bd){bd=md;bi=i;bj=j;}
    }
    const merged={id:Date.now()+Math.random(), points:[...clusters[bi].points,...clusters[bj].points]};
    history.push({merge:[clusters[bi].id, clusters[bj].id], distance:bd});
    clusters = clusters.filter((_,i)=>i!==bi && i!==bj).concat(merged);
  }
  return { history, root: clusters[0] };
}`,
      python: `def agglomerative(X):
    def d(a,b): return sum((x-y)**2 for x,y in zip(a,b))**0.5
    clusters = [{"id":i, "points":[p]} for i,p in enumerate(X)]
    history = []
    while len(clusters) > 1:
        bi,bj,bd = 0,1,float('inf')
        for i in range(len(clusters)):
            for j in range(i+1,len(clusters)):
                md = min(d(p,q) for p in clusters[i]['points'] for q in clusters[j]['points'])
                if md < bd: bi,bj,bd = i,j,md
        merged = {"id":len(history)+len(X), "points":clusters[bi]['points']+clusters[bj]['points']}
        history.append((clusters[bi]['id'], clusters[bj]['id'], bd))
        clusters = [c for k,c in enumerate(clusters) if k not in (bi,bj)] + [merged]
    return history`,
      cpp: `// Agglomerative clustering: repeatedly merge the two closest clusters (single/complete/average linkage).`,
      java: `// Bottom-up hierarchical clustering: start with singletons and merge closest cluster pairs.`,
    },
    steps: [
      { data: [1, 2, 8, 9], highlighted: [0, 1], description: "Start with each point as its own cluster" },
      { data: [1, 2, 8, 9], highlighted: [0, 1], description: "Merge closest pair (1,2)" },
      { data: [1, 2, 8, 9], highlighted: [2, 3], description: "Merge next closest pair (8,9), then merge clusters" },
    ],
    content: {
      whatItSolves: "Agglomerative clustering builds a hierarchy of clusters, useful when you don't know k in advance and want a dendrogram.",
      inputOutput: [ { input: "Points=[[1],[2],[8],[9]]", output: "Dendrogram merging (1,2), (8,9), then both groups" } ],
      howItWorks: "Each point starts as a cluster. Compute pairwise cluster distances using a linkage rule (single/complete/average). Merge the closest pair, record it, and repeat until one cluster remains.",
      puzzles: [ { category: "logic", scenario: "You want a bottom-up clustering that produces a dendrogram. Which algorithm?", options: [{ label: "A", text: "Agglomerative Hierarchical Clustering" }, { label: "B", text: "K-Means" }, { label: "C", text: "Linear Regression" }, { label: "D", text: "BFS" }], correctLabel: "A", explanation: "Agglomerative clustering merges clusters bottom-up into a dendrogram.", vizData: [1, 2, 8, 9], vizSteps: [{ data: [1, 2, 8, 9], highlighted: [0, 1], description: "Merge nearest points first" }] } ],
    },
  },
  {
    slug: "divisive-hierarchical-clustering", price: 20, name: "Divisive Hierarchical Clustering", category: "clustering", source: "known",
    description: "A top-down hierarchical clustering method that starts with all points in one cluster and recursively splits clusters until each point is separate.",
    timeComplexity: "O(2^n) worst case, heuristics O(n^3)", spaceComplexity: "O(n^2)", difficulty: "hard",
    tags: ["unsupervised", "clustering", "hierarchical", "top-down"],
    code: {
      pseudocode: `PROCEDURE Divisive(S)
  IF |S| <= 1 THEN RETURN leaf(S) END IF
  (A,B) = SPLIT_CLUSTER(S)  // e.g. using k-means k=2 or max-diameter split
  RETURN Node(Divisive(A), Divisive(B))
END PROCEDURE`,
      javascript: `function divisive(X) {
  const d=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));
  function split(cluster){
    if (cluster.length <= 1) return { points: cluster };
    // simple heuristic: farthest pair seeds, assign by nearest seed
    let s1=0,s2=1,maxD=-1;
    for(let i=0;i<cluster.length;i++) for(let j=i+1;j<cluster.length;j++){ const dd=d(cluster[i],cluster[j]); if(dd>maxD){maxD=dd;s1=i;s2=j;} }
    const A=[],B=[];
    for(const p of cluster) (d(p,cluster[s1]) <= d(p,cluster[s2]) ? A : B).push(p);
    if(!A.length||!B.length){ const mid=Math.ceil(cluster.length/2); return {left:split(cluster.slice(0,mid)), right:split(cluster.slice(mid))}; }
    return { left: split(A), right: split(B) };
  }
  return split(X);
}`,
      python: `def divisive(X):
    def d(a,b): return sum((x-y)**2 for x,y in zip(a,b))**0.5
    def split(cluster):
        if len(cluster) <= 1: return {'points': cluster}
        # farthest pair as seeds
        s1=s2=0; maxd=-1
        for i in range(len(cluster)):
            for j in range(i+1,len(cluster)):
                dd=d(cluster[i],cluster[j])
                if dd>maxd: maxd, s1, s2 = dd, i, j
        A,B=[],[]
        for p in cluster: (A if d(p,cluster[s1]) <= d(p,cluster[s2]) else B).append(p)
        if not A or not B:
            mid=len(cluster)//2; return {'left':split(cluster[:mid]), 'right':split(cluster[mid:])}
        return {'left': split(A), 'right': split(B)}
    return split(X)`,
      cpp: `// Divisive clustering: recursively split the most heterogeneous cluster (top-down).`,
      java: `// Divisive hierarchical clustering starts from one cluster and splits recursively.`,
    },
    steps: [
      { data: [1, 2, 8, 9], highlighted: [0, 1, 2, 3], description: "Start with all points in one cluster" },
      { data: [1, 2, 8, 9], highlighted: [0, 1], description: "Split into two groups by farthest seeds" },
      { data: [1, 2, 8, 9], highlighted: [2, 3], description: "Recursively split until stopping condition" },
    ],
    content: {
      whatItSolves: "Divisive clustering gives a top-down hierarchy, useful when broad groupings matter most and you want to refine them.",
      inputOutput: [ { input: "Points=[[1],[2],[8],[9]]", output: "Tree splitting all-points -> {1,2},{8,9}" } ],
      howItWorks: "Begin with all points in one cluster. Choose a cluster to split (often the largest/most heterogeneous), split it using a heuristic like farthest seeds or 2-means, then recurse.",
      puzzles: [ { category: "logic", scenario: "Which hierarchical method starts with one cluster containing everything and splits downward?", options: [{ label: "A", text: "Divisive Hierarchical Clustering" }, { label: "B", text: "Agglomerative Hierarchical Clustering" }, { label: "C", text: "KNN" }, { label: "D", text: "Apriori" }], correctLabel: "A", explanation: "Divisive is top-down; agglomerative is bottom-up.", vizData: [1, 2, 8, 9], vizSteps: [{ data: [1, 2, 8, 9], highlighted: [0, 1, 2, 3], description: "One cluster then split" }] } ],
    },
  },
  {
    slug: "dbscan-clustering", price: 20, name: "DBSCAN Clustering", category: "clustering", source: "known",
    description: "Density-Based Spatial Clustering of Applications with Noise groups dense regions and labels sparse points as outliers.",
    timeComplexity: "O(n log n) with index, O(n^2) naive", spaceComplexity: "O(n)", difficulty: "medium",
    tags: ["unsupervised", "clustering", "density", "noise"], featured: true,
    code: {
      pseudocode: `PROCEDURE DBSCAN(X, eps, minPts)
  label each point as UNVISITED
  clusterId = 0
  FOR each point p in X DO
    IF p is visited THEN CONTINUE END IF
    mark p visited; neighbors = REGION_QUERY(p, eps)
    IF |neighbors| < minPts THEN label p as NOISE
    ELSE
      clusterId = clusterId + 1
      EXPAND_CLUSTER(p, neighbors, clusterId, eps, minPts)
    END IF
  END FOR
END PROCEDURE`,
      javascript: `function dbscan(X, eps, minPts) {
  const n=X.length, labels=Array(n).fill(-1), visited=Array(n).fill(false);
  const d=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));
  const region=(i)=> X.map((p,j)=> d(X[i],p)<=eps?j:-1).filter(j=>j>=0);
  let cid=0;
  for(let i=0;i<n;i++){
    if(visited[i]) continue; visited[i]=true;
    const nbrs=region(i);
    if(nbrs.length < minPts){ labels[i]=-1; continue; }
    labels[i]=cid; const seeds=nbrs.filter(j=>j!==i);
    for(let q=0;q<seeds.length;q++){
      const j=seeds[q];
      if(!visited[j]){ visited[j]=true; const nbrs2=region(j); if(nbrs2.length>=minPts) for(const m of nbrs2) if(!seeds.includes(m)) seeds.push(m); }
      if(labels[j]===-1 || labels[j]===undefined) labels[j]=cid;
    }
    cid++;
  }
  return labels; // -1 = noise
}`,
      python: `def dbscan(X, eps, min_pts):
    n=len(X); labels=[-1]*n; visited=[False]*n
    d=lambda a,b: sum((x-y)**2 for x,y in zip(a,b))**0.5
    region=lambda i:[j for j in range(n) if d(X[i],X[j])<=eps]
    cid=0
    for i in range(n):
        if visited[i]: continue
        visited[i]=True; nbrs=region(i)
        if len(nbrs) < min_pts: continue
        labels[i]=cid; seeds=[j for j in nbrs if j!=i]
        q=0
        while q < len(seeds):
            j=seeds[q]; q+=1
            if not visited[j]:
                visited[j]=True; nbrs2=region(j)
                if len(nbrs2)>=min_pts:
                    for m in nbrs2:
                        if m not in seeds: seeds.append(m)
            if labels[j]==-1: labels[j]=cid
        cid+=1
    return labels`,
      cpp: `// DBSCAN: expand clusters from core points (>= minPts within eps). Label sparse points as noise (-1).`,
      java: `// DBSCAN finds density-connected clusters and marks low-density points as noise.`,
    },
    steps: [
      { data: [1, 1.2, 1.1, 5, 9], highlighted: [0, 1, 2], description: "Find dense neighborhood within eps" },
      { data: [1, 1.2, 1.1, 5, 9], highlighted: [0, 1, 2], description: "Expand cluster from core points" },
      { data: [1, 1.2, 1.1, 5, 9], highlighted: [4], description: "Label sparse isolated point as noise" },
    ],
    content: {
      whatItSolves: "DBSCAN discovers arbitrarily shaped clusters and identifies outliers without needing the number of clusters in advance.",
      inputOutput: [ { input: "Points with dense groups and a far point, eps=0.5, minPts=3", output: "Cluster labels [0,0,0,-1,1,...], -1=noise" } ],
      howItWorks: "For each unvisited point, query neighbors within eps. If it has enough neighbors it's a core point: start/expand a cluster by adding density-reachable points. Otherwise mark as noise (may later become border).",
      puzzles: [ { category: "logic", scenario: "You need clustering that finds non-spherical clusters and labels outliers as noise. Which algorithm?", options: [{ label: "A", text: "DBSCAN" }, { label: "B", text: "K-Means" }, { label: "C", text: "Linear Regression" }, { label: "D", text: "CART" }], correctLabel: "A", explanation: "DBSCAN is density-based and detects noise.", vizData: [1, 1.1, 1.2, 8], vizSteps: [{ data: [1, 1.1, 1.2, 8], highlighted: [3], description: "Isolated point becomes noise" }] } ],
    },
  },
  {
    slug: "optics-clustering", price: 21, name: "OPTICS Clustering", category: "clustering", source: "known",
    description: "Ordering Points To Identify Clustering Structure extends DBSCAN by producing an ordering of points by reachability distance to reveal clusters at varying densities.",
    timeComplexity: "O(n log n) with index, O(n^2) naive", spaceComplexity: "O(n)", difficulty: "hard",
    tags: ["unsupervised", "clustering", "density", "reachability"],
    code: {
      pseudocode: `PROCEDURE OPTICS(X, eps, minPts)
  FOR each point p DO p.reachability = UNDEFINED; p.processed = FALSE END FOR
  order = []
  FOR each p in X DO
    IF NOT p.processed THEN EXPAND_CLUSTER_ORDER(p, X, eps, minPts, order) END IF
  END FOR
  RETURN order
END PROCEDURE`,
      javascript: `function optics(X, eps, minPts) {
  const n=X.length, d=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));
  const reach=Array(n).fill(Infinity), processed=Array(n).fill(false), order=[];
  const neighbors=(i)=> X.map((p,j)=>({j,dist:d(X[i],p)})).filter(o=>o.dist<=eps).map(o=>o.j);
  const coreDist=(i)=>{ const nbr=neighbors(i).map(j=>d(X[i],X[j])).sort((a,b)=>a-b); return nbr.length>=minPts? nbr[minPts-1]:Infinity; };
  function expand(i){
    const nbr=neighbors(i); processed[i]=true; order.push({i,reachability:reach[i]});
    const cd=coreDist(i); if(cd===Infinity) return;
    const seeds=[];
    const update=(nlist)=>{ for(const j of nlist){ if(processed[j]) continue; const newR=Math.max(cd,d(X[i],X[j])); if(reach[j]===Infinity){ reach[j]=newR; seeds.push(j); } else if(newR<reach[j]) reach[j]=newR; }
      seeds.sort((a,b)=>reach[a]-reach[b]); };
    update(nbr);
    while(seeds.length){ const j=seeds.shift(); const nbr2=neighbors(j); processed[j]=true; order.push({i:j,reachability:reach[j]}); const cd2=coreDist(j); if(cd2!==Infinity) update(nbr2); }
  }
  for(let i=0;i<n;i++) if(!processed[i]) expand(i);
  return order;
}`,
      python: `def optics(X, eps, min_pts):
    # Simplified OPTICS producing reachability ordering
    import math
    n=len(X); d=lambda a,b: math.sqrt(sum((x-y)**2 for x,y in zip(a,b)))
    reach=[math.inf]*n; processed=[False]*n; order=[]
    def neighbors(i): return [j for j in range(n) if d(X[i],X[j])<=eps]
    def core_dist(i):
        ds=sorted(d(X[i],X[j]) for j in neighbors(i))
        return ds[min_pts-1] if len(ds)>=min_pts else math.inf
    for i in range(n):
        if processed[i]: continue
        # expand cluster order (simplified)
        processed[i]=True; order.append((i, reach[i]))
        nbr=neighbors(i); cd=core_dist(i)
        if cd==math.inf: continue
        seeds=[]
        def update(nlist):
            for j in nlist:
                if processed[j]: continue
                newr=max(cd, d(X[i],X[j]))
                if reach[j]==math.inf: reach[j]=newr; seeds.append(j)
                elif newr<reach[j]: reach[j]=newr
            seeds.sort(key=lambda j: reach[j])
        update(nbr)
        while seeds:
            j=seeds.pop(0); processed[j]=True; order.append((j, reach[j]))
            nbr2=neighbors(j); cd2=core_dist(j)
            if cd2!=math.inf:
                cd_old=cd; cd=cd2; i_old=i; i=j; update(nbr2); i=i_old; cd=cd_old
    return order`,
      cpp: `// OPTICS computes a reachability ordering so clusters at different densities can be extracted.`,
      java: `// OPTICS: Ordering Points To Identify Clustering Structure; outputs reachability plot ordering.`,
    },
    steps: [
      { data: [1, 1.1, 2, 5, 5.1], highlighted: [0, 1, 2], description: "Compute core distances for dense points" },
      { data: [1, 1.1, 2, 5, 5.1], highlighted: [0, 1, 2], description: "Build reachability ordering by expanding seeds" },
      { data: [1, 1.1, 2, 5, 5.1], highlighted: [3, 4], description: "Valleys in reachability plot reveal clusters at varying densities" },
    ],
    content: {
      whatItSolves: "OPTICS handles datasets where clusters have different densities, a case where a single DBSCAN eps fails.",
      inputOutput: [ { input: "Points with varying density, eps, minPts", output: "Reachability ordering (index, reachabilityDistance)" } ],
      howItWorks: "Like DBSCAN but instead of fixing one eps, OPTICS records each point's reachability distance while expanding clusters. The resulting reachability plot shows valleys (clusters) separated by peaks.",
      puzzles: [ { category: "logic", scenario: "One cluster is very dense and another is sparse. DBSCAN with one eps misses one of them. Which density method helps?", options: [{ label: "A", text: "OPTICS" }, { label: "B", text: "K-Means" }, { label: "C", text: "ID3" }, { label: "D", text: "Bubble Sort" }], correctLabel: "A", explanation: "OPTICS produces a reachability ordering that reveals clusters at multiple densities.", vizData: [1, 1.1, 5, 6], vizSteps: [{ data: [1, 1.1, 5, 6], highlighted: [0, 1], description: "Reachability valleys indicate clusters" }] } ],
    },
  },
  {
    slug: "mean-shift-clustering", price: 20, name: "Mean Shift Clustering", category: "clustering", source: "known",
    description: "A non-parametric clustering algorithm that shifts each point toward the region of maximum density (mode) within a bandwidth window.",
    timeComplexity: "O(n^2 * i)", spaceComplexity: "O(n)", difficulty: "medium",
    tags: ["unsupervised", "clustering", "density", "mode-seeking"],
    code: {
      pseudocode: `PROCEDURE MeanShift(X, bandwidth)
  FOR each point x in X DO
    REPEAT
      neighbors = points within bandwidth of x
      mean = AVERAGE(neighbors)
      shift = mean - x
      x = mean
    UNTIL |shift| < epsilon
  END FOR
  merge modes that are close together into clusters
  RETURN cluster assignments
END PROCEDURE`,
      javascript: `function meanShift(X, bandwidth = 2, maxIter = 100) {
  const d=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));
  let points = X.map(p=>[...p]);
  for (let p=0;p<points.length;p++){
    for(let it=0; it<maxIter; it++){
      const nbrs = X.filter(x=> d(x, points[p]) <= bandwidth);
      if(!nbrs.length) break;
      const mean = points[p].map((_,j)=> nbrs.reduce((s,x)=>s+x[j],0)/nbrs.length);
      const shift = d(mean, points[p]);
      points[p]=mean;
      if(shift < 1e-3) break;
    }
  }
  // merge modes
  const labels = Array(X.length).fill(-1); let cid=0;
  for(let i=0;i<points.length;i++){
    if(labels[i]!==-1) continue; labels[i]=cid;
    for(let j=i+1;j<points.length;j++) if(d(points[i],points[j]) < bandwidth/2) labels[j]=cid;
    cid++;
  }
  return { labels, modes: points };
}`,
      python: `def mean_shift(X, bandwidth=2.0, max_iter=100):
    import math
    d = lambda a,b: math.sqrt(sum((x-y)**2 for x,y in zip(a,b)))
    points = [row[:] for row in X]
    for p in range(len(points)):
        for _ in range(max_iter):
            nbrs = [x for x in X if d(x, points[p]) <= bandwidth]
            if not nbrs: break
            mean = [sum(x[j] for x in nbrs)/len(nbrs) for j in range(len(points[p]))]
            shift = d(mean, points[p]); points[p] = mean
            if shift < 1e-3: break
    labels = [-1]*len(X); cid=0
    for i in range(len(points)):
        if labels[i] != -1: continue
        labels[i] = cid
        for j in range(i+1,len(points)):
            if d(points[i], points[j]) < bandwidth/2: labels[j]=cid
        cid += 1
    return labels, points`,
      cpp: `// Mean Shift: iteratively move each point to the mean of neighbors within bandwidth; merge converged modes.`,
      java: `// Mean Shift climbs the density surface to find modes; points converging to same mode form a cluster.`,
    },
    steps: [
      { data: [1, 1.5, 2, 8, 9], highlighted: [0], description: "Place a window around a point" },
      { data: [1, 1.5, 2, 8, 9], highlighted: [0, 1, 2], description: "Shift point toward mean of neighbors in window" },
      { data: [1, 1.5, 2, 8, 9], highlighted: [1], description: "Converge to mode; merge nearby modes into clusters" },
    ],
    content: {
      whatItSolves: "Mean Shift finds clusters without specifying k and can discover arbitrarily shaped dense regions based on a bandwidth parameter.",
      inputOutput: [ { input: "Points=[[1],[2],[1.5],[8],[9]], bandwidth=2", output: "Two clusters around modes ~1.5 and ~8.5" } ],
      howItWorks: "For each point, compute the mean of points within the bandwidth window and move the point to that mean. Repeat until convergence to a density mode. Points that converge to the same mode belong to the same cluster.",
      puzzles: [ { category: "logic", scenario: "You want clustering that automatically finds the number of clusters by moving points toward dense regions. Which algorithm?", options: [{ label: "A", text: "Mean Shift Clustering" }, { label: "B", text: "K-Means" }, { label: "C", text: "Linear Regression" }, { label: "D", text: "CART" }], correctLabel: "A", explanation: "Mean Shift is a mode-seeking algorithm that doesn't require k.", vizData: [1, 2, 8, 9], vizSteps: [{ data: [1, 2, 8, 9], highlighted: [0, 1], description: "Points shift toward local density peak" }] } ],
    },
  },
];
