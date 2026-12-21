export const decisionTreeAlgorithms = [
  {
    slug: "id3-decision-tree", price: 18, name: "ID3 (Decision Tree)", category: "decision-tree", source: "known",
    description: "A classic decision tree algorithm that builds a tree by recursively splitting on the attribute with the highest information gain (entropy reduction).",
    timeComplexity: "O(n * m * log n) typical", spaceComplexity: "O(n)", difficulty: "medium",
    tags: ["supervised", "classification", "tree", "information-gain"],
    code: {
      pseudocode: `PROCEDURE ID3(S, attributes)\n  IF all examples in S have same label THEN RETURN leaf(label) END IF\n  IF attributes is empty THEN RETURN leaf(MAJORITY_LABEL(S)) END IF\n  A = attribute in attributes with highest InformationGain(S, A)\n  node = new Node(A)\n  FOR each value v of A DO\n    Sv = {examples in S where A == v}\n    IF Sv is empty THEN attach leaf(MAJORITY_LABEL(S))\n    ELSE attach ID3(Sv, attributes - {A}) to node branch v\n  END FOR\n  RETURN node\nEND PROCEDURE`,
      javascript: `function entropy(labels) {\n  const counts = {}; for (const l of labels) counts[l] = (counts[l]||0)+1;\n  return Object.values(counts).reduce((e,c) => { const p=c/labels.length; return e - p*Math.log2(p); }, 0);\n}\nfunction informationGain(data, feature, labelKey) {\n  const base = entropy(data.map(r=>r[labelKey]));\n  const groups = {};\n  for (const row of data) { const v=row[feature]; (groups[v] ||= []).push(row); }\n  const rem = Object.values(groups).reduce((s,g)=> s + (g.length/data.length)*entropy(g.map(r=>r[labelKey])), 0);\n  return base - rem;\n}\nfunction id3(data, features, labelKey) {\n  const labels = data.map(r=>r[labelKey]);\n  if (new Set(labels).size === 1) return { leaf: labels[0] };\n  if (!features.length) return { leaf: labels.sort((a,b)=>labels.filter(v=>v===a).length-labels.filter(v=>v===b).length).pop() };\n  const best = features.reduce((a,f)=> informationGain(data,f,labelKey) > informationGain(data,a,labelKey) ? f : a);\n  const node = { feature: best, branches: {} };\n  for (const v of new Set(data.map(r=>r[best]))) {\n    const subset = data.filter(r=>r[best]===v);\n    node.branches[v] = id3(subset, features.filter(f=>f!==best), labelKey);\n  }\n  return node;\n}`,
      python: `import math\nfrom collections import Counter\n\ndef entropy(labels):\n    n = len(labels); counts = Counter(labels)\n    return -sum((c/n)*math.log2(c/n) for c in counts.values())\n\ndef information_gain(data, feature, label_key):\n    base = entropy([r[label_key] for r in data])\n    groups = {}\n    for row in data: groups.setdefault(row[feature], []).append(row)\n    rem = sum((len(g)/len(data))*entropy([r[label_key] for r in g]) for g in groups.values())\n    return base - rem\n\ndef id3(data, features, label_key):\n    labels = [r[label_key] for r in data]\n    if len(set(labels)) == 1: return {'leaf': labels[0]}\n    if not features: return {'leaf': Counter(labels).most_common(1)[0][0]}\n    best = max(features, key=lambda f: information_gain(data, f, label_key))\n    node = {'feature': best, 'branches': {}}\n    for v in set(r[best] for r in data):\n        subset = [r for r in data if r[best] == v]\n        node['branches'][v] = id3(subset, [f for f in features if f!=best], label_key)\n    return node`,
      cpp: `// ID3: choose attribute with max information gain, split recursively.\n// Use entropy H(S) = -sum p_i log2(p_i) and gain = H(S) - sum(|Sv|/|S|)H(Sv).`,
      java: `// ID3 builds a decision tree using information gain (entropy).\n// Recursively split on best attribute until pure or out of attributes.`,
    },
    steps: [
      { data: [9, 5, 5, 0], highlighted: [0], description: "Compute entropy of the dataset" },
      { data: [9, 5, 5, 0], highlighted: [1, 2], description: "Compute information gain for each attribute" },
      { data: [9, 5, 5, 0], highlighted: [1], description: "Split on best attribute and recurse on branches" },
    ],
    content: {
      whatItSolves: "ID3 builds an interpretable classification tree by choosing splits that most reduce uncertainty. It's a foundation for many tree-based models.",
      inputOutput: [ { input: "Labeled rows with categorical features (Outlook, Humidity, Wind)", output: "Decision tree predicting Play/Don't Play" } ],
      howItWorks: "At each node compute entropy of labels. For each candidate attribute compute information gain. Split on the highest-gain attribute, create a branch per value, and recurse until nodes are pure or attributes are exhausted.",
      puzzles: [ { category: "logic", scenario: "You want a classification tree that always splits on the attribute giving the largest entropy reduction. Which algorithm?", options: [{ label: "A", text: "ID3" }, { label: "B", text: "K-Means" }, { label: "C", text: "Linear Regression" }, { label: "D", text: "Apriori" }], correctLabel: "A", explanation: "ID3 uses information gain (entropy reduction).", vizData: [5, 3, 2], vizSteps: [{ data: [5, 3, 2], highlighted: [0], description: "Pick highest-gain split" }] } ],
    },
  },
  {
    slug: "c45-decision-tree", price: 19, name: "C4.5 (Decision Tree)", category: "decision-tree", source: "known",
    description: "An improvement over ID3 that uses gain ratio, handles continuous attributes and missing values, and supports pruning.",
    timeComplexity: "O(n * m * log n)", spaceComplexity: "O(n)", difficulty: "medium",
    tags: ["supervised", "classification", "tree", "gain-ratio", "pruning"],
    code: {
      pseudocode: `PROCEDURE C45(S, attributes)\n  IF stopping condition THEN RETURN leaf(MAJORITY_LABEL(S)) END IF\n  FOR each attribute A DO\n    IF A is continuous THEN find best threshold split END IF\n    compute GainRatio(S, A)\n  END FOR\n  A = attribute with highest GainRatio\n  node = split(S, A)\n  FOR each child Sv of node DO C45(Sv, attributes) END FOR\n  PRUNE(node)\n  RETURN node\nEND PROCEDURE`,
      javascript: `function gainRatio(data, feature, labelKey) {\n  const base = entropy(data.map(r=>r[labelKey]));\n  const groups = {};\n  for (const row of data) { const v=row[feature]; (groups[v] ||= []).push(row); }\n  const values = Object.values(groups);\n  const info = values.reduce((s,g)=> s + (g.length/data.length)*entropy(g.map(r=>r[labelKey])), 0);\n  const splitInfo = -values.reduce((s,g)=> { const p=g.length/data.length; return s + p*Math.log2(p); }, 0);\n  return splitInfo === 0 ? 0 : (base - info) / splitInfo;\n}`,
      python: `def gain_ratio(data, feature, label_key):\n    base = entropy([r[label_key] for r in data])\n    groups = {}\n    for row in data: groups.setdefault(row[feature], []).append(row)\n    vals = groups.values()\n    info = sum((len(g)/len(data))*entropy([r[label_key] for r in g]) for g in vals)\n    split_info = -sum((len(g)/len(data))*math.log2(len(g)/len(data)) for g in vals)\n    return 0 if split_info == 0 else (base - info) / split_info`,
      cpp: `// C4.5 uses GainRatio = InformationGain / SplitInfo and supports numeric thresholds + pruning.`,
      java: `// C4.5 extends ID3 with gain ratio, continuous attributes, missing values, and pruning.`,
    },
    steps: [
      { data: [9, 5, 5], highlighted: [0], description: "Compute entropy and split info for attributes" },
      { data: [9, 5, 5], highlighted: [1], description: "Choose attribute by gain ratio (not raw gain)" },
      { data: [9, 5, 5], highlighted: [2], description: "Handle numeric thresholds/missing values and prune" },
    ],
    content: {
      whatItSolves: "C4.5 improves ID3 for real-world data by avoiding bias toward many-valued attributes and by handling continuous features and missing values.",
      inputOutput: [ { input: "Mixed categorical/numeric features with possible missing values", output: "Pruned decision tree classifier" } ],
      howItWorks: "Like ID3 but uses gain ratio (information gain divided by split info). Continuous attributes are split by best threshold. After growth, pessimistic pruning removes weak branches.",
      puzzles: [ { category: "logic", scenario: "ID3 over-prefers an attribute with many unique values. Which successor fixes this using gain ratio?", options: [{ label: "A", text: "C4.5" }, { label: "B", text: "KNN" }, { label: "C", text: "Naive Bayes" }, { label: "D", text: "BFS" }], correctLabel: "A", explanation: "C4.5 uses gain ratio to normalize information gain.", vizData: [4, 4, 2], vizSteps: [{ data: [4, 4, 2], highlighted: [0], description: "Normalize gain by split info" }] } ],
    },
  },
  {
    slug: "cart-decision-tree", price: 19, name: "CART (Decision Tree)", category: "decision-tree", source: "known",
    description: "Classification and Regression Trees build binary trees using Gini impurity (classification) or MSE reduction (regression).",
    timeComplexity: "O(n * m * log n)", spaceComplexity: "O(n)", difficulty: "medium",
    tags: ["supervised", "classification", "regression", "tree", "gini"],
    code: {
      pseudocode: `PROCEDURE CART(S, features)\n  IF stopping condition THEN RETURN leaf(prediction(S)) END IF\n  bestFeature, bestThreshold = ARGMIN impurity after binary split\n  left, right = SPLIT(S, bestFeature, bestThreshold)\n  RETURN Node(bestFeature, bestThreshold, CART(left), CART(right))\nEND PROCEDURE`,
      javascript: `function gini(labels) {\n  const n = labels.length; const counts = {};\n  for (const l of labels) counts[l] = (counts[l]||0)+1;\n  return 1 - Object.values(counts).reduce((s,c)=> s + (c/n)**2, 0);\n}\nfunction cartSplit(data, feature, threshold, labelKey) {\n  const left = data.filter(r => r[feature] <= threshold);\n  const right = data.filter(r => r[feature] > threshold);\n  const n = data.length;\n  const impurity = (left.length/n)*gini(left.map(r=>r[labelKey])) + (right.length/n)*gini(right.map(r=>r[labelKey]));\n  return { left, right, impurity };\n}`,
      python: `def gini(labels):\n    n = len(labels)\n    counts = {}\n    for l in labels: counts[l] = counts.get(l,0)+1\n    return 1 - sum((c/n)**2 for c in counts.values())\n\ndef cart_split(data, feature, threshold, label_key):\n    left = [r for r in data if r[feature] <= threshold]\n    right = [r for r in data if r[feature] > threshold]\n    n = len(data)\n    impurity = (len(left)/n)*gini([r[label_key] for r in left]) + (len(right)/n)*gini([r[label_key] for r in right])\n    return left, right, impurity`,
      cpp: `// CART: binary splits minimizing Gini impurity (classification) or MSE (regression).`,
      java: `// CART builds binary decision trees using Gini impurity or variance reduction.`,
    },
    steps: [
      { data: [2, 4, 6, 8, 10], highlighted: [2], description: "Try candidate binary thresholds" },
      { data: [2, 4, 6, 8, 10], highlighted: [0, 1, 2], description: "Compute weighted Gini/MSE for left/right split" },
      { data: [2, 4, 6, 8, 10], highlighted: [3, 4], description: "Pick best split and recurse into binary children" },
    ],
    content: {
      whatItSolves: "CART produces binary decision trees for both classification and regression. It is the basis for Random Forests and Gradient Boosted Trees.",
      inputOutput: [ { input: "Numeric/categorical features with class labels", output: "Binary classification tree" }, { input: "Numeric features with continuous target", output: "Regression tree" } ],
      howItWorks: "For each feature and threshold, evaluate impurity of the resulting binary split (Gini for classification, MSE for regression). Choose the split with lowest impurity and recurse until stopping criteria are met.",
      puzzles: [ { category: "logic", scenario: "Which decision tree algorithm uses binary splits and Gini impurity and also supports regression?", options: [{ label: "A", text: "CART" }, { label: "B", text: "ID3" }, { label: "C", text: "KNN" }, { label: "D", text: "Apriori" }], correctLabel: "A", explanation: "CART uses binary splits with Gini/MSE.", vizData: [1, 2, 8, 9], vizSteps: [{ data: [1, 2, 8, 9], highlighted: [1, 2], description: "Binary split point" }] } ],
    },
  },
];
