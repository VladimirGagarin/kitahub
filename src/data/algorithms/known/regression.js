export const regressionAlgorithms = [
  {
    slug: "linear-regression",
    price: 14,
    name: "Linear Regression",
    category: "regression",
    source: "known",
    description:
      "A supervised learning algorithm that models the relationship between inputs and a continuous output using a straight-line equation.",
    timeComplexity: "O(n * d^2 + d^3)",
    spaceComplexity: "O(d^2)",
    difficulty: "easy",
    tags: ["supervised", "continuous-output", "least-squares"],
    featured: true,
    code: {
      pseudocode: `PROCEDURE LinearRegression(X, y)
   Xb = ADD_BIAS_COLUMN(X)
   w = (Xb^T * Xb)^-1 * Xb^T * y
   RETURN w
 END PROCEDURE

 PROCEDURE Predict(w, x)
   RETURN DOT(w, ADD_BIAS(x))
 END PROCEDURE`,
      javascript: `function linearRegressionFit(X, y) {
  const Xb = X.map(row => [1, ...row]);
  const d = Xb[0].length;
  const xtx = Array.from({ length: d }, () => Array(d).fill(0));
  const xty = Array(d).fill(0);

  for (let i = 0; i < Xb.length; i++) {
    for (let r = 0; r < d; r++) {
      xty[r] += Xb[i][r] * y[i];
      for (let c = 0; c < d; c++) xtx[r][c] += Xb[i][r] * Xb[i][c];
    }
  }

  return solveLinearSystem(xtx, xty);
}

function predict(w, x) {
  return w[0] + x.reduce((sum, value, i) => sum + value * w[i + 1], 0);
}`,
      python: `def linear_regression_fit(X, y):
    Xb = [[1] + row for row in X]
    d = len(Xb[0])
    xtx = [[0.0] * d for _ in range(d)]
    xty = [0.0] * d

    for row, target in zip(Xb, y):
        for r in range(d):
            xty[r] += row[r] * target
            for c in range(d):
                xtx[r][c] += row[r] * row[c]

    return solve_linear_system(xtx, xty)`,
      cpp: `vector<double> linearRegressionFit(const vector<vector<double>>& X, const vector<double>& y) {
    int d = X[0].size() + 1;
    vector<vector<double>> xtx(d, vector<double>(d, 0));
    vector<double> xty(d, 0);

    for (int i = 0; i < X.size(); i++) {
        vector<double> row = {1.0};
        row.insert(row.end(), X[i].begin(), X[i].end());
        for (int r = 0; r < d; r++) {
            xty[r] += row[r] * y[i];
            for (int c = 0; c < d; c++) xtx[r][c] += row[r] * row[c];
        }
    }

    return solveLinearSystem(xtx, xty);
}`,
      java: `static double[] linearRegressionFit(double[][] X, double[] y) {
    int d = X[0].length + 1;
    double[][] xtx = new double[d][d];
    double[] xty = new double[d];

    for (int i = 0; i < X.length; i++) {
        double[] row = new double[d];
        row[0] = 1;
        for (int j = 0; j < X[i].length; j++) row[j + 1] = X[i][j];
        for (int r = 0; r < d; r++) {
            xty[r] += row[r] * y[i];
            for (int c = 0; c < d; c++) xtx[r][c] += row[r] * row[c];
        }
    }

    return solveLinearSystem(xtx, xty);
}`,
    },
    steps: [
      { data: [2, 4, 5, 7, 9], highlighted: [0, 1], description: "Plot training points" },
      { data: [2, 4, 5, 7, 9], highlighted: [1, 2, 3], description: "Compute best-fit slope and intercept" },
      { data: [2, 4, 5, 7, 9], highlighted: [0, 1, 2, 3, 4], description: "Draw the line that minimizes squared error" },
    ],
    content: {
      whatItSolves:
        "Linear Regression predicts a numeric value from one or more inputs by fitting a straight line through the training data. It is used for forecasting prices, estimating trends, and measuring how strongly features relate to an outcome.",
      inputOutput: [
        { input: "X=[[1],[2],[3]], y=[2,4,6], predict=[4]", output: "8" },
        { input: "X=[[1],[2],[3]], y=[3,5,7], predict=[10]", output: "23" },
      ],
      howItWorks:
        "Add a bias column of ones, build the normal equation Xb^T * Xb * w = Xb^T * y, solve for the weights, then multiply new inputs by the learned weights. The goal is to minimize the sum of squared differences between predictions and actual values.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "A shop records daily temperature and ice cream sales. The points form a clear upward trend. Which model gives the simplest baseline prediction line?",
          options: [
            { label: "A", text: "Linear Regression" },
            { label: "B", text: "Apriori" },
            { label: "C", text: "DBSCAN" },
            { label: "D", text: "Quick Sort" },
          ],
          correctLabel: "A",
          explanation:
            "Linear Regression is the standard baseline when a continuous target appears to change approximately linearly with one or more inputs.",
          vizData: [3, 5, 6, 9, 11],
          vizSteps: [
            { data: [3, 5, 6, 9, 11], highlighted: [0, 1], description: "Collect paired observations" },
            { data: [3, 5, 6, 9, 11], highlighted: [1, 2, 3], description: "Fit a straight line" },
            { data: [3, 5, 6, 9, 11], highlighted: [0, 1, 2, 3, 4], description: "Predict future sales" },
          ],
        },
        {
          category: "math",
          scenario:
            "For X=[1,2,3] and y=[2,4,6], what is the predicted value at x=4 if the fitted line is y=2x?",
          options: [
            { label: "A", text: "4" },
            { label: "B", text: "6" },
            { label: "C", text: "8" },
            { label: "D", text: "10" },
          ],
          correctLabel: "C",
          explanation:
            "Substitute x=4 into y=2x. The prediction is 8.",
          vizData: [2, 4, 6, 8],
          vizSteps: [
            { data: [2, 4, 6, 8], highlighted: [0, 1, 2], description: "Training values follow y=2x" },
            { data: [2, 4, 6, 8], highlighted: [3], description: "At x=4, prediction is 8" },
          ],
        },
        {
          category: "science",
          scenario:
            "A lab measures reactant concentration and reaction rate. The goal is to estimate rate for an untested concentration. Which task is this?",
          options: [
            { label: "A", text: "Classification" },
            { label: "B", text: "Clustering" },
            { label: "C", text: "Regression" },
            { label: "D", text: "Association rule mining" },
          ],
          correctLabel: "C",
          explanation:
            "Estimating a continuous rate from concentration is a regression task.",
          vizData: [10, 20, 30, 40],
          vizSteps: [
            { data: [10, 20, 30, 40], highlighted: [0, 1, 2], description: "Observed rates" },
            { data: [10, 20, 30, 40], highlighted: [3], description: "Estimate the next rate" },
          ],
        },
        {
          category: "logic",
          scenario:
            "If a linear regression model has a very large positive slope, what does that mean?",
          options: [
            { label: "A", text: "The target decreases sharply as the feature increases" },
            { label: "B", text: "The target increases sharply as the feature increases" },
            { label: "C", text: "The feature is unrelated to the target" },
            { label: "D", text: "The model output is always zero" },
          ],
          correctLabel: "B",
          explanation:
            "A positive slope means the predicted target rises as the input rises. A large slope means the rise is steep.",
          vizData: [1, 4, 9, 16],
          vizSteps: [
            { data: [1, 4, 9, 16], highlighted: [0, 1], description: "Small input, smaller output" },
            { data: [1, 4, 9, 16], highlighted: [2, 3], description: "Large input, much larger output" },
          ],
        },
      ],
    },
  },
  {
    slug: "logistic-regression",
    price: 16,
    name: "Logistic Regression",
    category: "regression",
    source: "known",
    description:
      "A supervised classification algorithm that maps input features to probabilities using the sigmoid function and a learned linear boundary.",
    timeComplexity: "O(i * n * d)",
    spaceComplexity: "O(d)",
    difficulty: "medium",
    tags: ["supervised", "classification", "sigmoid"],
    featured: true,
    code: {
      pseudocode: `PROCEDURE LogisticRegression(X, y, lr, epochs)
   w = ZEROS(d); b = 0
   REPEAT epochs TIMES
     z = X * w + b
     p = SIGMOID(z)
     GRAD_w = X^T * (p - y) / n
     GRAD_b = SUM(p - y) / n
     w = w - lr * GRAD_w
     b = b - lr * GRAD_b
   END REPEAT
   RETURN w, b
 END PROCEDURE`,
      javascript: `function sigmoid(z) { return 1 / (1 + Math.exp(-z)); }

function logisticRegressionFit(X, y, lr = 0.01, epochs = 1000) {
  const n = X.length, d = X[0].length;
  const w = Array(d).fill(0);
  let b = 0;

  for (let epoch = 0; epoch < epochs; epoch++) {
    const gradW = Array(d).fill(0);
    let gradB = 0;

    for (let i = 0; i < n; i++) {
      let z = b;
      for (let j = 0; j < d; j++) z += X[i][j] * w[j];
      const error = sigmoid(z) - y[i];
      gradB += error;
      for (let j = 0; j < d; j++) gradW[j] += X[i][j] * error;
    }

    for (let j = 0; j < d; j++) w[j] -= lr * gradW[j] / n;
    b -= lr * gradB / n;
  }

  return { w, b };
}`,
      python: `def sigmoid(z):
    return 1 / (1 + math.exp(-z))

def logistic_regression_fit(X, y, lr=0.01, epochs=1000):
    n, d = len(X), len(X[0])
    w = [0.0] * d
    b = 0.0

    for _ in range(epochs):
        grad_w = [0.0] * d
        grad_b = 0.0
        for row, target in zip(X, y):
            z = b + sum(row[j] * w[j] for j in range(d))
            error = sigmoid(z) - target
            grad_b += error
            for j in range(d):
                grad_w[j] += row[j] * error
        for j in range(d):
            w[j] -= lr * grad_w[j] / n
        b -= lr * grad_b / n

    return w, b`,
      cpp: `double sigmoid(double z) { return 1.0 / (1.0 + exp(-z)); }

void logisticRegressionFit(const vector<vector<double>>& X, const vector<double>& y,
                            vector<double>& w, double& b, double lr, int epochs) {
    int n = X.size(), d = X[0].size();
    w.assign(d, 0.0);
    b = 0.0;

    for (int e = 0; e < epochs; e++) {
        vector<double> gradW(d, 0.0);
        double gradB = 0.0;
        for (int i = 0; i < n; i++) {
            double z = b;
            for (int j = 0; j < d; j++) z += X[i][j] * w[j];
            double error = sigmoid(z) - y[i];
            gradB += error;
            for (int j = 0; j < d; j++) gradW[j] += X[i][j] * error;
        }
        for (int j = 0; j < d; j++) w[j] -= lr * gradW[j] / n;
        b -= lr * gradB / n;
    }
}`,
      java: `static double sigmoid(double z) { return 1 / (1 + Math.exp(-z)); }

static double[] logisticRegressionFit(double[][] X, double[] y, double lr, int epochs) {
    int n = X.length, d = X[0].length;
    double[] w = new double[d];
    double b = 0;

    for (int e = 0; e < epochs; e++) {
        double[] gradW = new double[d];
        double gradB = 0;
        for (int i = 0; i < n; i++) {
            double z = b;
            for (int j = 0; j < d; j++) z += X[i][j] * w[j];
            double error = sigmoid(z) - y[i];
            gradB += error;
            for (int j = 0; j < d; j++) gradW[j] += X[i][j] * error;
        }
        for (int j = 0; j < d; j++) w[j] -= lr * gradW[j] / n;
        b -= lr * gradB / n;
    }
    return w;
}`,
    },
    steps: [
      { data: [0.1, 0.3, 0.4, 0.8, 0.9], highlighted: [0, 1], description: "Compute linear scores" },
      { data: [0.1, 0.3, 0.4, 0.8, 0.9], highlighted: [1, 2, 3], description: "Apply sigmoid to get probabilities" },
      { data: [0.1, 0.3, 0.4, 0.8, 0.9], highlighted: [3, 4], description: "Classify probability >= 0.5 as positive" },
    ],
    content: {
      whatItSolves:
        "Logistic Regression predicts the probability that an input belongs to a class. Despite its name, it is mainly used for classification tasks such as spam detection, churn prediction, and medical risk scoring.",
      inputOutput: [
        { input: "probability=0.82, threshold=0.5", output: "positive class" },
        { input: "probability=0.31, threshold=0.5", output: "negative class" },
      ],
      howItWorks:
        "Compute a weighted sum of inputs, pass it through the sigmoid function to get a probability between 0 and 1, then adjust weights with gradient descent to reduce cross-entropy loss. A threshold converts the probability into a class label.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "An email filter returns 0.91 for 'spam' and 0.08 for 'important'. With a threshold of 0.5, how are the messages classified?",
          options: [
            { label: "A", text: "Both spam" },
            { label: "B", text: "First spam, second not spam" },
            { label: "C", text: "First not spam, second spam" },
            { label: "D", text: "Both not spam" },
          ],
          correctLabel: "B",
          explanation:
            "Values at or above 0.5 map to the positive class; values below 0.5 map to the negative class.",
          vizData: [8, 91],
          vizSteps: [
            { data: [8, 91], highlighted: [0], description: "8 percent is below threshold" },
            { data: [8, 91], highlighted: [1], description: "91 percent is above threshold" },
          ],
        },
        {
          category: "math",
          scenario:
            "What is sigmoid(0)?",
          options: [
            { label: "A", text: "0" },
            { label: "B", text: "0.5" },
            { label: "C", text: "1" },
            { label: "D", text: "Infinity" },
          ],
          correctLabel: "B",
          explanation:
            "Sigmoid maps zero to 0.5, the midpoint probability.",
          vizData: [0, 5, 10],
          vizSteps: [
            { data: [0, 5, 10], highlighted: [1], description: "sigmoid(0)=0.5" },
          ],
        },
        {
          category: "science",
          scenario:
            "A clinical model outputs a probability of disease. Which output is most useful for a doctor compared with a hard label only?",
          options: [
            { label: "A", text: "The probability score" },
            { label: "B", text: "Only the class name" },
            { label: "C", text: "The training set size" },
            { label: "D", text: "The number of features" },
          ],
          correctLabel: "A",
          explanation:
            "Logistic Regression produces calibrated-style probabilities that can support threshold choices and risk decisions.",
          vizData: [12, 48, 76],
          vizSteps: [
            { data: [12, 48, 76], highlighted: [0, 1, 2], description: "Risk probabilities support decisions" },
          ],
        },
        {
          category: "logic",
          scenario:
            "If all training examples have probability near 0.5 regardless of input, what might be true?",
          options: [
            { label: "A", text: "The model is very confident" },
            { label: "B", text: "The learned weights may be near zero or features may not help" },
            { label: "C", text: "The threshold should be zero" },
            { label: "D", text: "Sigmoid was not used" },
          ],
          correctLabel: "B",
          explanation:
            "Near-constant probabilities usually mean the linear score is weak, often because weights are small or features carry little signal.",
          vizData: [49, 50, 51],
          vizSteps: [
            { data: [49, 50, 51], highlighted: [0, 1, 2], description: "Almost no probability separation" },
          ],
        },
      ],
    },
  },
  {
    slug: "polynomial-regression",
    price: 16,
    name: "Polynomial Regression",
    category: "regression",
    source: "known",
    description:
      "A regression technique that fits a nonlinear relationship by adding polynomial powers of the input features to a linear model.",
    timeComplexity: "O(n * m^2 + m^3)",
    spaceComplexity: "O(m^2)",
    difficulty: "medium",
    tags: ["supervised", "nonlinear", "feature-expansion"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE PolynomialRegression(X, y, degree)
   Z = EXPAND_FEATURES(X, degree)
   w = (Z^T * Z)^-1 * Z^T * y
   RETURN w
 END PROCEDURE

 PROCEDURE ExpandFeatures(x, degree)
   RETURN [1, x, x^2, ..., x^degree]
 END PROCEDURE`,
      javascript: `function expandPolynomial(x, degree) {
  const row = [1];
  for (let power = 1; power <= degree; power++) row.push(Math.pow(x[0], power));
  return row;
}

function polynomialRegressionFit(X, y, degree = 2) {
  const Z = X.map(row => expandPolynomial(row, degree));
  const m = Z[0].length;
  const ztz = Array.from({ length: m }, () => Array(m).fill(0));
  const zty = Array(m).fill(0);

  for (let i = 0; i < Z.length; i++) {
    for (let r = 0; r < m; r++) {
      zty[r] += Z[i][r] * y[i];
      for (let c = 0; c < m; c++) ztz[r][c] += Z[i][r] * Z[i][c];
    }
  }

  return solveLinearSystem(ztz, zty);
}`,
      python: `def expand_polynomial(x, degree):
    row = [1]
    for power in range(1, degree + 1):
        row.append(x[0] ** power)
    return row

def polynomial_regression_fit(X, y, degree=2):
    Z = [expand_polynomial(row, degree) for row in X]
    m = len(Z[0])
    ztz = [[0.0] * m for _ in range(m)]
    zty = [0.0] * m

    for row, target in zip(Z, y):
        for r in range(m):
            zty[r] += row[r] * target
            for c in range(m):
                ztz[r][c] += row[r] * row[c]

    return solve_linear_system(ztz, zty)`,
      cpp: `vector<double> expandPolynomial(const vector<double>& x, int degree) {
    vector<double> row = {1.0};
    for (int p = 1; p <= degree; p++) row.push_back(pow(x[0], p));
    return row;
}

vector<double> polynomialRegressionFit(const vector<vector<double>>& X, const vector<double>& y, int degree) {
    vector<vector<double>> Z;
    for (const auto& row : X) Z.push_back(expandPolynomial(row, degree));
    int m = Z[0].size();
    vector<vector<double>> ztz(m, vector<double>(m, 0));
    vector<double> zty(m, 0);

    for (int i = 0; i < Z.size(); i++) {
        for (int r = 0; r < m; r++) {
            zty[r] += Z[i][r] * y[i];
            for (int c = 0; c < m; c++) ztz[r][c] += Z[i][r] * Z[i][c];
        }
    }

    return solveLinearSystem(ztz, zty);
}`,
      java: `static double[] expandPolynomial(double[] x, int degree) {
    double[] row = new double[degree + 1];
    row[0] = 1;
    for (int p = 1; p <= degree; p++) row[p] = Math.pow(x[0], p);
    return row;
}

static double[] polynomialRegressionFit(double[][] X, double[] y, int degree) {
    double[][] Z = new double[X.length][degree + 1];
    for (int i = 0; i < X.length; i++) Z[i] = expandPolynomial(X[i], degree);
    int m = degree + 1;
    double[][] ztz = new double[m][m];
    double[] zty = new double[m];

    for (int i = 0; i < Z.length; i++) {
        for (int r = 0; r < m; r++) {
            zty[r] += Z[i][r] * y[i];
            for (int c = 0; c < m; c++) ztz[r][c] += Z[i][r] * Z[i][c];
        }
    }

    return solveLinearSystem(ztz, zty);
}`,
    },
    steps: [
      { data: [1, 4, 9, 16, 25], highlighted: [0, 1], description: "Observe curved data" },
      { data: [1, 4, 9, 16, 25], highlighted: [0, 1, 2], description: "Add squared feature" },
      { data: [1, 4, 9, 16, 25], highlighted: [0, 1, 2, 3, 4], description: "Fit curved polynomial line" },
    ],
    content: {
      whatItSolves:
        "Polynomial Regression fits curves by treating powers of an input as additional features. It lets a linear model capture nonlinear patterns such as acceleration, growth, or saturation trends over a limited range.",
      inputOutput: [
        { input: "x=3, fitted curve y=x^2", output: "9" },
        { input: "x=5, fitted curve y=2x^2+1", output: "51" },
      ],
      howItWorks:
        "Transform each input into a feature vector containing powers like x, x^2, and x^3. Then solve the same least-squares equations used by Linear Regression, but in the expanded feature space.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "A ball's height over time rises and then falls in a curved path. Would a straight-line model or a polynomial model be more appropriate?",
          options: [
            { label: "A", text: "Straight line" },
            { label: "B", text: "Polynomial curve" },
            { label: "C", text: "Apriori" },
            { label: "D", text: "KNN only" },
          ],
          correctLabel: "B",
          explanation:
            "Motion under gravity forms a curved trajectory, so a polynomial feature such as time squared is appropriate.",
          vizData: [1, 4, 9, 4, 1],
          vizSteps: [
            { data: [1, 4, 9, 4, 1], highlighted: [2], description: "Peak of the curve" },
            { data: [1, 4, 9, 4, 1], highlighted: [0, 1, 2, 3, 4], description: "Polynomial path" },
          ],
        },
        {
          category: "math",
          scenario:
            "If the fitted equation is y = 3x^2 + 2, what is y when x = 2?",
          options: [
            { label: "A", text: "10" },
            { label: "B", text: "12" },
            { label: "C", text: "14" },
            { label: "D", text: "16" },
          ],
          correctLabel: "C",
          explanation:
            "3 * 2^2 + 2 = 3 * 4 + 2 = 14.",
          vizData: [2, 5, 14, 29],
          vizSteps: [
            { data: [2, 5, 14, 29], highlighted: [2], description: "At x=2, y=14" },
          ],
        },
        {
          category: "science",
          scenario:
            "Population growth can accelerate over time. Why might polynomial regression help?",
          options: [
            { label: "A", text: "It can model curvature using squared or cubic terms" },
            { label: "B", text: "It removes all features" },
            { label: "C", text: "It only works with text" },
            { label: "D", text: "It always produces straight lines" },
          ],
          correctLabel: "A",
          explanation:
            "Higher-degree terms allow the fitted curve to bend and capture acceleration patterns.",
          vizData: [2, 3, 6, 11, 18],
          vizSteps: [
            { data: [2, 3, 6, 11, 18], highlighted: [0, 1, 2, 3, 4], description: "Accelerating growth curve" },
          ],
        },
        {
          category: "logic",
          scenario:
            "What is a common risk of using a very high polynomial degree?",
          options: [
            { label: "A", text: "The model always underfits" },
            { label: "B", text: "The model may overfit and oscillate between training points" },
            { label: "C", text: "The model becomes a classifier" },
            { label: "D", text: "The model cannot use one feature" },
          ],
          correctLabel: "B",
          explanation:
            "High-degree polynomials can pass close to every training point but generalize poorly, creating wild curves between observations.",
          vizData: [1, 9, 2, 8, 3],
          vizSteps: [
            { data: [1, 9, 2, 8, 3], highlighted: [0, 1, 2, 3, 4], description: "Overfitted oscillation" },
          ],
        },
      ],
    },
  },
  {
    slug: "ridge-regression",
    price: 17,
    name: "Ridge Regression",
    category: "regression",
    source: "known",
    description:
      "A regularized linear regression method that penalizes large coefficients to reduce overfitting and improve generalization.",
    timeComplexity: "O(n * d^2 + d^3)",
    spaceComplexity: "O(d^2)",
    difficulty: "medium",
    tags: ["supervised", "regularization", "l2"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE RidgeRegression(X, y, alpha)
   Xb = ADD_BIAS_COLUMN(X)
   G = Xb^T * Xb
   SET G[j][j] = G[j][j] + alpha FOR j >= 1
   w = G^-1 * Xb^T * y
   RETURN w
 END PROCEDURE`,
      javascript: `function ridgeRegressionFit(X, y, alpha = 1) {
  const Xb = X.map(row => [1, ...row]);
  const d = Xb[0].length;
  const gram = Array.from({ length: d }, () => Array(d).fill(0));
  const xty = Array(d).fill(0);

  for (let i = 0; i < Xb.length; i++) {
    for (let r = 0; r < d; r++) {
      xty[r] += Xb[i][r] * y[i];
      for (let c = 0; c < d; c++) gram[r][c] += Xb[i][r] * Xb[i][c];
    }
  }

  for (let j = 1; j < d; j++) gram[j][j] += alpha;
  return solveLinearSystem(gram, xty);
}`,
      python: `def ridge_regression_fit(X, y, alpha=1.0):
    Xb = [[1] + row for row in X]
    d = len(Xb[0])
    gram = [[0.0] * d for _ in range(d)]
    xty = [0.0] * d

    for row, target in zip(Xb, y):
        for r in range(d):
            xty[r] += row[r] * target
            for c in range(d):
                gram[r][c] += row[r] * row[c]

    for j in range(1, d):
        gram[j][j] += alpha

    return solve_linear_system(gram, xty)`,
      cpp: `vector<double> ridgeRegressionFit(const vector<vector<double>>& X, const vector<double>& y, double alpha) {
    int d = X[0].size() + 1;
    vector<vector<double>> gram(d, vector<double>(d, 0));
    vector<double> xty(d, 0);

    for (int i = 0; i < X.size(); i++) {
        vector<double> row = {1.0};
        row.insert(row.end(), X[i].begin(), X[i].end());
        for (int r = 0; r < d; r++) {
            xty[r] += row[r] * y[i];
            for (int c = 0; c < d; c++) gram[r][c] += row[r] * row[c];
        }
    }

    for (int j = 1; j < d; j++) gram[j][j] += alpha;
    return solveLinearSystem(gram, xty);
}`,
      java: `static double[] ridgeRegressionFit(double[][] X, double[] y, double alpha) {
    int d = X[0].length + 1;
    double[][] gram = new double[d][d];
    double[] xty = new double[d];

    for (int i = 0; i < X.length; i++) {
        double[] row = new double[d];
        row[0] = 1;
        for (int j = 0; j < X[i].length; j++) row[j + 1] = X[i][j];
        for (int r = 0; r < d; r++) {
            xty[r] += row[r] * y[i];
            for (int c = 0; c < d; c++) gram[r][c] += row[r] * row[c];
        }
    }

    for (int j = 1; j < d; j++) gram[j][j] += alpha;
    return solveLinearSystem(gram, xty);
}`,
    },
    steps: [
      { data: [8, 12, 15, 18, 40], highlighted: [0, 1, 2, 3, 4], description: "Notice extreme coefficient risk" },
      { data: [8, 12, 15, 18, 40], highlighted: [1, 2, 3], description: "Add L2 penalty to large weights" },
      { data: [8, 12, 15, 18, 40], highlighted: [0, 1, 2, 3, 4], description: "Use smaller, more stable coefficients" },
    ],
    content: {
      whatItSolves:
        "Ridge Regression improves Linear Regression when features are highly correlated or coefficients become unstable. The L2 penalty shrinks weights toward zero without removing features entirely.",
      inputOutput: [
        { input: "features=highly correlated, alpha=1", output: "shrunken coefficients" },
        { input: "alpha=0", output: "same as ordinary Linear Regression" },
      ],
      howItWorks:
        "Build the normal equations, add alpha to the diagonal entries of the feature covariance matrix except the bias term, then solve for weights. Larger alpha means stronger shrinkage.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "A model uses many overlapping website activity features and gives huge weights to a few of them. Which method can shrink those weights?",
          options: [
            { label: "A", text: "Ridge Regression" },
            { label: "B", text: "Bubble Sort" },
            { label: "C", text: "Apriori" },
            { label: "D", text: "K-Means" },
          ],
          correctLabel: "A",
          explanation:
            "Ridge Regression adds an L2 penalty that discourages very large coefficients.",
          vizData: [20, 4, 18, 3],
          vizSteps: [
            { data: [20, 4, 18, 3], highlighted: [0, 2], description: "Large unstable weights" },
            { data: [20, 4, 18, 3], highlighted: [1, 3], description: "Shrunk stable weights" },
          ],
        },
        {
          category: "math",
          scenario:
            "What happens when alpha increases in Ridge Regression?",
          options: [
            { label: "A", text: "Coefficients shrink more" },
            { label: "B", text: "Coefficients always become larger" },
            { label: "C", text: "The model ignores all data" },
            { label: "D", text: "The bias must become zero" },
          ],
          correctLabel: "A",
          explanation:
            "A larger alpha increases the penalty on squared coefficient size, so the solution shrinks weights further toward zero.",
          vizData: [12, 9, 6, 3],
          vizSteps: [
            { data: [12, 9, 6, 3], highlighted: [0, 1, 2, 3], description: "Stronger alpha, smaller weights" },
          ],
        },
        {
          category: "science",
          scenario:
            "Genomic studies often have many correlated markers. Why might Ridge be preferred over ordinary least squares?",
          options: [
            { label: "A", text: "It can stabilize coefficient estimates" },
            { label: "B", text: "It removes the need for data" },
            { label: "C", text: "It only works for classification" },
            { label: "D", text: "It sorts markers" },
          ],
          correctLabel: "A",
          explanation:
            "Correlated predictors can create unstable least-squares coefficients; Ridge distributes influence more stably.",
          vizData: [15, 14, 13, 12],
          vizSteps: [
            { data: [15, 14, 13, 12], highlighted: [0, 1, 2, 3], description: "Distributed influence across markers" },
          ],
        },
        {
          category: "logic",
          scenario:
            "Does Ridge Regression usually set coefficients exactly to zero?",
          options: [
            { label: "A", text: "Yes, always" },
            { label: "B", text: "No, it shrinks them but usually keeps them nonzero" },
            { label: "C", text: "Only for the bias term" },
            { label: "D", text: "Only when alpha is zero" },
          ],
          correctLabel: "B",
          explanation:
            "L2 regularization shrinks weights continuously. Lasso is the method more likely to produce exact zeros.",
          vizData: [8, 5, 2, 1],
          vizSteps: [
            { data: [8, 5, 2, 1], highlighted: [0, 1, 2, 3], description: "Shrink toward zero, not necessarily zero" },
          ],
        },
      ],
    },
  },
  {
    slug: "lasso-regression",
    price: 18,
    name: "Lasso Regression",
    category: "regression",
    source: "known",
    description:
      "A regularized regression method that uses an L1 penalty to shrink some coefficients exactly to zero, performing automatic feature selection.",
    timeComplexity: "O(i * n * d)",
    spaceComplexity: "O(d)",
    difficulty: "medium",
    tags: ["supervised", "regularization", "l1", "feature-selection"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE LassoRegression(X, y, lr, lambda, epochs)
   w = ZEROS(d); b = MEAN(y)
   REPEAT epochs TIMES
     FOR each feature j DO
       grad = SUM(X[i][j] * (PREDICT(X[i]) - y[i])) / n
       z = w[j] - lr * grad
       w[j] = SOFT_THRESHOLD(z, lr * lambda)
     END FOR
   END REPEAT
   RETURN w, b
 END PROCEDURE`,
      javascript: `function softThreshold(value, threshold) {
  if (value > threshold) return value - threshold;
  if (value < -threshold) return value + threshold;
  return 0;
}

function lassoRegressionFit(X, y, lr = 0.01, lambda = 0.1, epochs = 1000) {
  const n = X.length, d = X[0].length;
  const w = Array(d).fill(0);
  const b = y.reduce((a, v) => a + v, 0) / n;

  for (let epoch = 0; epoch < epochs; epoch++) {
    for (let j = 0; j < d; j++) {
      let grad = 0;
      for (let i = 0; i < n; i++) {
        let prediction = b;
        for (let k = 0; k < d; k++) prediction += X[i][k] * w[k];
        grad += X[i][j] * (prediction - y[i]);
      }
      const z = w[j] - lr * grad / n;
      w[j] = softThreshold(z, lr * lambda);
    }
  }

  return { w, b };
}`,
      python: `def soft_threshold(value, threshold):
    if value > threshold: return value - threshold
    if value < -threshold: return value + threshold
    return 0.0

def lasso_regression_fit(X, y, lr=0.01, lam=0.1, epochs=1000):
    n, d = len(X), len(X[0])
    w = [0.0] * d
    b = sum(y) / n

    for _ in range(epochs):
        for j in range(d):
            grad = 0.0
            for i in range(n):
                prediction = b + sum(X[i][k] * w[k] for k in range(d))
                grad += X[i][j] * (prediction - y[i])
            z = w[j] - lr * grad / n
            w[j] = soft_threshold(z, lr * lam)

    return w, b`,
      cpp: `double softThreshold(double value, double threshold) {
    if (value > threshold) return value - threshold;
    if (value < -threshold) return value + threshold;
    return 0.0;
}

void lassoRegressionFit(const vector<vector<double>>& X, const vector<double>& y,
                         vector<double>& w, double& b, double lr, double lambda, int epochs) {
    int n = X.size(), d = X[0].size();
    w.assign(d, 0.0);
    b = accumulate(y.begin(), y.end(), 0.0) / n;

    for (int e = 0; e < epochs; e++) {
        for (int j = 0; j < d; j++) {
            double grad = 0.0;
            for (int i = 0; i < n; i++) {
                double prediction = b;
                for (int k = 0; k < d; k++) prediction += X[i][k] * w[k];
                grad += X[i][j] * (prediction - y[i]);
            }
            double z = w[j] - lr * grad / n;
            w[j] = softThreshold(z, lr * lambda);
        }
    }
}`,
      java: `static double softThreshold(double value, double threshold) {
    if (value > threshold) return value - threshold;
    if (value < -threshold) return value + threshold;
    return 0;
}

static double[] lassoRegressionFit(double[][] X, double[] y, double lr, double lambda, int epochs) {
    int n = X.length, d = X[0].length;
    double[] w = new double[d];
    double b = 0;
    for (double value : y) b += value;
    b /= n;

    for (int e = 0; e < epochs; e++) {
        for (int j = 0; j < d; j++) {
            double grad = 0;
            for (int i = 0; i < n; i++) {
                double prediction = b;
                for (int k = 0; k < d; k++) prediction += X[i][k] * w[k];
                grad += X[i][j] * (prediction - y[i]);
            }
            double z = w[j] - lr * grad / n;
            w[j] = softThreshold(z, lr * lambda);
        }
    }
    return w;
}`,
    },
    steps: [
      { data: [12, 9, 6, 3, 0], highlighted: [0, 1], description: "Start with many candidate features" },
      { data: [12, 9, 6, 3, 0], highlighted: [2, 3], description: "Apply L1 soft-thresholding" },
      { data: [12, 9, 6, 3, 0], highlighted: [4], description: "Weak features become exactly zero" },
    ],
    content: {
      whatItSolves:
        "Lasso Regression predicts a continuous target while removing unhelpful features. It is useful when you want a simpler, interpretable model with fewer predictors.",
      inputOutput: [
        { input: "weights=[0.8,0.0,0.3], lambda=high", output: "feature 2 ignored" },
        { input: "lambda=0", output: "similar to ordinary Linear Regression" },
      ],
      howItWorks:
        "Lasso adds an L1 penalty equal to lambda times the sum of absolute weights. Coordinate descent updates each weight, then soft-thresholding pushes small weights to exactly zero.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "A business has 50 possible predictors but wants a short explanation of which ones matter. Which regression method can remove many predictors?",
          options: [
            { label: "A", text: "Lasso Regression" },
            { label: "B", text: "Linear Regression without regularization" },
            { label: "C", text: "KNN" },
            { label: "D", text: "FP-Growth" },
          ],
          correctLabel: "A",
          explanation:
            "Lasso's L1 penalty can set unimportant coefficients to zero, making the model easier to explain.",
          vizData: [10, 7, 0, 0, 2],
          vizSteps: [
            { data: [10, 7, 0, 0, 2], highlighted: [0, 1], description: "Important features remain" },
            { data: [10, 7, 0, 0, 2], highlighted: [2, 3], description: "Weak features removed" },
          ],
        },
        {
          category: "math",
          scenario:
            "Soft-thresholding with value 0.4 and threshold 0.7 gives what result?",
          options: [
            { label: "A", text: "0.4" },
            { label: "B", text: "-0.3" },
            { label: "C", text: "0" },
            { label: "D", text: "1.1" },
          ],
          correctLabel: "C",
          explanation:
            "When the absolute value is below the threshold, soft-thresholding returns zero.",
          vizData: [4, 7, 0],
          vizSteps: [
            { data: [4, 7, 0], highlighted: [0, 1], description: "0.4 is below threshold 0.7" },
            { data: [4, 7, 0], highlighted: [2], description: "Result becomes 0" },
          ],
        },
        {
          category: "science",
          scenario:
            "A researcher wants to identify a small set of genes linked to a trait. Why is Lasso useful?",
          options: [
            { label: "A", text: "It can set many irrelevant coefficients to zero" },
            { label: "B", text: "It increases every coefficient" },
            { label: "C", text: "It only clusters samples" },
            { label: "D", text: "It requires no training data" },
          ],
          correctLabel: "A",
          explanation:
            "Sparse coefficients help highlight a smaller subset of candidate genes.",
          vizData: [8, 0, 0, 5, 0],
          vizSteps: [
            { data: [8, 0, 0, 5, 0], highlighted: [0, 3], description: "Selected genes remain" },
          ],
        },
        {
          category: "logic",
          scenario:
            "Which method is more likely than Ridge to produce exact zero coefficients?",
          options: [
            { label: "A", text: "Lasso" },
            { label: "B", text: "Ridge" },
            { label: "C", text: "Gaussian Process Regression" },
            { label: "D", text: "KNN Regression" },
          ],
          correctLabel: "A",
          explanation:
            "L1 regularization creates sparsity, while L2 shrinkage usually leaves small but nonzero weights.",
          vizData: [6, 0, 4, 0],
          vizSteps: [
            { data: [6, 0, 4, 0], highlighted: [1, 3], description: "Exact zeros from Lasso" },
          ],
        },
      ],
    },
  },
  {
    slug: "elastic-net-regression",
    price: 19,
    name: "Elastic Net Regression",
    category: "regression",
    source: "known",
    description:
      "A hybrid regularized regression method that combines L1 feature selection from Lasso with L2 coefficient stability from Ridge.",
    timeComplexity: "O(i * n * d)",
    spaceComplexity: "O(d)",
    difficulty: "hard",
    tags: ["supervised", "regularization", "l1", "l2"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE ElasticNet(X, y, lr, lambda1, lambda2, epochs)
   w = ZEROS(d); b = MEAN(y)
   REPEAT epochs TIMES
     FOR each feature j DO
       grad = GRADIENT_OF_SQUARED_ERROR(j)
       z = w[j] - lr * grad
       w[j] = SIGN(z) * MAX(ABS(z) - lr * lambda1, 0) / (1 + lr * lambda2)
     END FOR
   END REPEAT
   RETURN w, b
 END PROCEDURE`,
      javascript: `function elasticRegressionFit(X, y, lr = 0.01, lambda1 = 0.1, lambda2 = 0.1, epochs = 1000) {
  const n = X.length, d = X[0].length;
  const w = Array(d).fill(0);
  const b = y.reduce((a, v) => a + v, 0) / n;

  for (let epoch = 0; epoch < epochs; epoch++) {
    for (let j = 0; j < d; j++) {
      let grad = 0;
      for (let i = 0; i < n; i++) {
        let prediction = b;
        for (let k = 0; k < d; k++) prediction += X[i][k] * w[k];
        grad += X[i][j] * (prediction - y[i]);
      }
      const z = w[j] - lr * grad / n;
      const magnitude = Math.max(Math.abs(z) - lr * lambda1, 0);
      w[j] = (Math.sign(z) * magnitude) / (1 + lr * lambda2);
    }
  }

  return { w, b };
}`,
      python: `def elastic_net_fit(X, y, lr=0.01, lambda1=0.1, lambda2=0.1, epochs=1000):
    n, d = len(X), len(X[0])
    w = [0.0] * d
    b = sum(y) / n

    for _ in range(epochs):
        for j in range(d):
            grad = 0.0
            for i in range(n):
                prediction = b + sum(X[i][k] * w[k] for k in range(d))
                grad += X[i][j] * (prediction - y[i])
            z = w[j] - lr * grad / n
            magnitude = max(abs(z) - lr * lambda1, 0.0)
            w[j] = math.copysign(magnitude, z) / (1 + lr * lambda2)

    return w, b`,
      cpp: `void elasticNetFit(const vector<vector<double>>& X, const vector<double>& y,
                    vector<double>& w, double& b, double lr, double lambda1, double lambda2, int epochs) {
    int n = X.size(), d = X[0].size();
    w.assign(d, 0.0);
    b = accumulate(y.begin(), y.end(), 0.0) / n;

    for (int e = 0; e < epochs; e++) {
        for (int j = 0; j < d; j++) {
            double grad = 0.0;
            for (int i = 0; i < n; i++) {
                double prediction = b;
                for (int k = 0; k < d; k++) prediction += X[i][k] * w[k];
                grad += X[i][j] * (prediction - y[i]);
            }
            double z = w[j] - lr * grad / n;
            double magnitude = max(abs(z) - lr * lambda1, 0.0);
            w[j] = (z >= 0 ? magnitude : -magnitude) / (1 + lr * lambda2);
        }
    }
}`,
      java: `static double[] elasticNetFit(double[][] X, double[] y, double lr, double lambda1, double lambda2, int epochs) {
    int n = X.length, d = X[0].length;
    double[] w = new double[d];
    double b = 0;
    for (double value : y) b += value;
    b /= n;

    for (int e = 0; e < epochs; e++) {
        for (int j = 0; j < d; j++) {
            double grad = 0;
            for (int i = 0; i < n; i++) {
                double prediction = b;
                for (int k = 0; k < d; k++) prediction += X[i][k] * w[k];
                grad += X[i][j] * (prediction - y[i]);
            }
            double z = w[j] - lr * grad / n;
            double magnitude = Math.max(Math.abs(z) - lr * lambda1, 0);
            w[j] = (Math.signum(z) * magnitude) / (1 + lr * lambda2);
        }
    }
    return w;
}`,
    },
    steps: [
      { data: [12, 10, 7, 4, 0], highlighted: [0, 1], description: "Start with correlated features" },
      { data: [12, 10, 7, 4, 0], highlighted: [2, 3], description: "L1 removes weak features while L2 stabilizes groups" },
      { data: [12, 10, 7, 4, 0], highlighted: [4], description: "Sparse but stable model" },
    ],
    content: {
      whatItSolves:
        "Elastic Net Regression handles datasets with many correlated features. It keeps the feature-selection benefit of Lasso while reducing Lasso's instability when predictors are related.",
      inputOutput: [
        { input: "lambda1=0.1, lambda2=0.5", output: "shrunk sparse coefficients" },
        { input: "lambda1=0", output: "behaves like Ridge Regression" },
      ],
      howItWorks:
        "Add both L1 and L2 penalties to the regression loss. The L1 part can set weights to zero; the L2 part spreads weight among correlated features and keeps the solution more stable.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "A dataset has hundreds of correlated survey questions. A business wants both feature selection and stable predictions. Which model fits?",
          options: [
            { label: "A", text: "Elastic Net" },
            { label: "B", text: "Plain Linear Regression" },
            { label: "C", text: "DBSCAN" },
            { label: "D", text: "Bubble Sort" },
          ],
          correctLabel: "A",
          explanation:
            "Elastic Net combines sparsity from Lasso with stability from Ridge, making it suitable for correlated predictors.",
          vizData: [9, 8, 7, 0, 4],
          vizSteps: [
            { data: [9, 8, 7, 0, 4], highlighted: [0, 1, 2], description: "Correlated features stay represented" },
            { data: [9, 8, 7, 0, 4], highlighted: [3], description: "Weak feature removed" },
          ],
        },
        {
          category: "math",
          scenario:
            "If lambda1 is zero, which penalty remains in Elastic Net?",
          options: [
            { label: "A", text: "L1 only" },
            { label: "B", text: "L2 only" },
            { label: "C", text: "No penalty" },
            { label: "D", text: "Both penalties" },
          ],
          correctLabel: "B",
          explanation:
            "Setting the L1 strength to zero leaves the L2 Ridge penalty.",
          vizData: [0, 6],
          vizSteps: [
            { data: [0, 6], highlighted: [0], description: "L1 is off" },
            { data: [0, 6], highlighted: [1], description: "L2 remains" },
          ],
        },
        {
          category: "science",
          scenario:
            "Why might Ridge alone be less useful than Elastic Net when only a few biomarkers matter?",
          options: [
            { label: "A", text: "Ridge usually keeps all biomarkers with nonzero weights" },
            { label: "B", text: "Ridge cannot handle numbers" },
            { label: "C", text: "Ridge always sets all weights to zero" },
            { label: "D", text: "Ridge is a clustering method" },
          ],
          correctLabel: "A",
          explanation:
            "Ridge stabilizes coefficients but rarely removes features; Elastic Net can set weak weights to zero.",
          vizData: [7, 6, 5, 4],
          vizSteps: [
            { data: [7, 6, 5, 4], highlighted: [0, 1, 2, 3], description: "Ridge keeps all features" },
          ],
        },
        {
          category: "logic",
          scenario:
            "Which statement best describes Elastic Net?",
          options: [
            { label: "A", text: "A mix of Lasso and Ridge penalties" },
            { label: "B", text: "A mix of KNN and DBSCAN" },
            { label: "C", text: "A sorting algorithm" },
            { label: "D", text: "A neural network activation function" },
          ],
          correctLabel: "A",
          explanation:
            "Elastic Net linearly combines L1 and L2 regularization.",
          vizData: [5, 3, 8],
          vizSteps: [
            { data: [5, 3, 8], highlighted: [0, 1], description: "L1 plus L2" },
          ],
        },
      ],
    },
  },
  {
    slug: "support-vector-regression",
    price: 20,
    name: "Support Vector Regression",
    category: "regression",
    source: "known",
    description:
      "A regression method that fits a function within an epsilon margin around the target values while penalizing large errors.",
    timeComplexity: "O(n^2)",
    spaceComplexity: "O(n^2)",
    difficulty: "hard",
    tags: ["supervised", "margin", "kernel-methods"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE SVR(X, y, epsilon, C)
   FIND w, b THAT MINIMIZE 0.5 * ||w||^2 + C * SUM(LOSS_epsilon)
   LOSS_epsilon = 0 IF ABS(prediction - target) <= epsilon
   LOSS_epsilon = ABS(prediction - target) - epsilon OTHERWISE
   RETURN w, b
 END PROCEDURE`,
      javascript: `function svrFit(X, y, lr = 0.01, lambda = 0.01, epsilon = 0.1, epochs = 1000) {
  const n = X.length, d = X[0].length;
  const w = Array(d).fill(0);
  let b = y.reduce((a, v) => a + v, 0) / n;

  for (let epoch = 0; epoch < epochs; epoch++) {
    const gradW = Array(d).fill(0);
    let gradB = 0;

    for (let i = 0; i < n; i++) {
      let prediction = b;
      for (let j = 0; j < d; j++) prediction += X[i][j] * w[j];
      const error = prediction - y[i];

      if (Math.abs(error) <= epsilon) continue;
      const sign = error > 0 ? 1 : -1;
      gradB += sign;
      for (let j = 0; j < d; j++) gradW[j] += sign * X[i][j];
    }

    for (let j = 0; j < d; j++) w[j] -= lr * (gradW[j] / n + lambda * w[j]);
    b -= lr * gradB / n;
  }

  return { w, b };
}`,
      python: `def svr_fit(X, y, lr=0.01, lam=0.01, epsilon=0.1, epochs=1000):
    n, d = len(X), len(X[0])
    w = [0.0] * d
    b = sum(y) / n

    for _ in range(epochs):
        grad_w = [0.0] * d
        grad_b = 0.0
        for row, target in zip(X, y):
            prediction = b + sum(row[j] * w[j] for j in range(d))
            error = prediction - target
            if abs(error) <= epsilon:
                continue
            sign = 1 if error > 0 else -1
            grad_b += sign
            for j in range(d):
                grad_w[j] += sign * row[j]
        for j in range(d):
            w[j] -= lr * (grad_w[j] / n + lam * w[j])
        b -= lr * grad_b / n

    return w, b`,
      cpp: `void svrFit(const vector<vector<double>>& X, const vector<double>& y,
             vector<double>& w, double& b, double lr, double lambda, double epsilon, int epochs) {
    int n = X.size(), d = X[0].size();
    w.assign(d, 0.0);
    b = accumulate(y.begin(), y.end(), 0.0) / n;

    for (int e = 0; e < epochs; e++) {
        vector<double> gradW(d, 0.0);
        double gradB = 0.0;

        for (int i = 0; i < n; i++) {
            double prediction = b;
            for (int j = 0; j < d; j++) prediction += X[i][j] * w[j];
            double error = prediction - y[i];
            if (fabs(error) <= epsilon) continue;
            int sign = error > 0 ? 1 : -1;
            gradB += sign;
            for (int j = 0; j < d; j++) gradW[j] += sign * X[i][j];
        }

        for (int j = 0; j < d; j++) w[j] -= lr * (gradW[j] / n + lambda * w[j]);
        b -= lr * gradB / n;
    }
}`,
      java: `static double[] svrFit(double[][] X, double[] y, double lr, double lambda, double epsilon, int epochs) {
    int n = X.length, d = X[0].length;
    double[] w = new double[d];
    double b = 0;
    for (double value : y) b += value;
    b /= n;

    for (int e = 0; e < epochs; e++) {
        double[] gradW = new double[d];
        double gradB = 0;
        for (int i = 0; i < n; i++) {
            double prediction = b;
            for (int j = 0; j < d; j++) prediction += X[i][j] * w[j];
            double error = prediction - y[i];
            if (Math.abs(error) <= epsilon) continue;
            int sign = error > 0 ? 1 : -1;
            gradB += sign;
            for (int j = 0; j < d; j++) gradW[j] += sign * X[i][j];
        }
        for (int j = 0; j < d; j++) w[j] -= lr * (gradW[j] / n + lambda * w[j]);
        b -= lr * gradB / n;
    }
    return w;
}`,
    },
    steps: [
      { data: [3, 5, 6, 9, 11], highlighted: [0, 1], description: "Define epsilon tube around targets" },
      { data: [3, 5, 6, 9, 11], highlighted: [1, 2, 3], description: "Ignore small errors inside the tube" },
      { data: [3, 5, 6, 9, 11], highlighted: [4], description: "Penalize points outside the margin" },
    ],
    content: {
      whatItSolves:
        "Support Vector Regression fits a model that stays close to most training points while allowing a small epsilon band of error. Kernels can also let it model nonlinear relationships.",
      inputOutput: [
        { input: "error=0.05, epsilon=0.1", output: "no penalty" },
        { input: "error=0.4, epsilon=0.1", output: "penalty based on 0.3 excess error" },
      ],
      howItWorks:
        "Minimize a combination of flatness and epsilon-insensitive loss. Errors within the epsilon tube are ignored; errors outside the tube contribute to the loss. Kernel versions map inputs into a higher-dimensional feature space.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "A sensor prediction is off by 0.04 units and the allowed epsilon is 0.1. Does SVR penalize this error?",
          options: [
            { label: "A", text: "Yes, fully" },
            { label: "B", text: "No, it is inside the epsilon tube" },
            { label: "C", text: "Only if the sensor is broken" },
            { label: "D", text: "Only during testing" },
          ],
          correctLabel: "B",
          explanation:
            "Epsilon-insensitive loss ignores errors within the margin.",
          vizData: [4, 10],
          vizSteps: [
            { data: [4, 10], highlighted: [0], description: "Error 0.04 is within epsilon 0.1" },
            { data: [4, 10], highlighted: [1], description: "No penalty" },
          ],
        },
        {
          category: "math",
          scenario:
            "If prediction error is 0.7 and epsilon is 0.2, how much excess error is penalized?",
          options: [
            { label: "A", text: "0.7" },
            { label: "B", text: "0.2" },
            { label: "C", text: "0.5" },
            { label: "D", text: "0" },
          ],
          correctLabel: "C",
          explanation:
            "Epsilon-insensitive loss is max(0, abs(error) - epsilon), so 0.7 - 0.2 = 0.5.",
          vizData: [7, 2, 5],
          vizSteps: [
            { data: [7, 2, 5], highlighted: [0, 1], description: "Error minus epsilon" },
            { data: [7, 2, 5], highlighted: [2], description: "Penalized excess is 0.5" },
          ],
        },
        {
          category: "science",
          scenario:
            "Why can SVR handle nonlinear patterns?",
          options: [
            { label: "A", text: "Kernels map data into richer feature spaces" },
            { label: "B", text: "It ignores all training points" },
            { label: "C", text: "It sorts targets" },
            { label: "D", text: "It only uses two points" },
          ],
          correctLabel: "A",
          explanation:
            "Kernel functions allow SVR to fit nonlinear relationships without explicitly computing every transformed feature.",
          vizData: [1, 4, 9, 16],
          vizSteps: [
            { data: [1, 4, 9, 16], highlighted: [0, 1, 2, 3], description: "Kernel feature space captures curves" },
          ],
        },
        {
          category: "logic",
          scenario:
            "What does a larger epsilon usually do?",
          options: [
            { label: "A", text: "Makes the model demand a wider error-free tube" },
            { label: "B", text: "Makes the model ignore more small errors" },
            { label: "C", text: "Always improves accuracy" },
            { label: "D", text: "Turns regression into clustering" },
          ],
          correctLabel: "B",
          explanation:
            "A larger epsilon widens the insensitive tube, so more small errors are ignored and the model can be simpler.",
          vizData: [2, 4, 6, 8],
          vizSteps: [
            { data: [2, 4, 6, 8], highlighted: [0, 1, 2, 3], description: "Wider tube ignores more errors" },
          ],
        },
      ],
    },
  },
  {
    slug: "gaussian-process-regression",
    price: 22,
    name: "Gaussian Process Regression",
    category: "regression",
    source: "known",
    description:
      "A probabilistic regression method that places a distribution over functions and predicts both a mean and uncertainty for each input.",
    timeComplexity: "O(n^3)",
    spaceComplexity: "O(n^2)",
    difficulty: "hard",
    tags: ["supervised", "probabilistic", "kernel-methods"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE GaussianProcessRegression(X, y, xStar, kernel)
   K = KERNEL_MATRIX(X, X)
   kStar = KERNEL_VECTOR(X, xStar)
   alpha = SOLVE(K + noise * I, y)
   mean = DOT(kStar, alpha)
   variance = kernel(xStar, xStar) - DOT(kStar, SOLVE(K + noise * I, kStar))
   RETURN mean, variance
 END PROCEDURE`,
      javascript: `function rbfKernel(a, b, lengthScale = 1) {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += (a[i] - b[i]) ** 2;
  return Math.exp(-sum / (2 * lengthScale * lengthScale));
}

function gaussianProcessPredict(X, y, xStar, lengthScale = 1, noise = 0.01) {
  const K = X.map(rowA => X.map(rowB => rbfKernel(rowA, rowB, lengthScale)));
  for (let i = 0; i < K.length; i++) K[i][i] += noise;
  const kStar = X.map(row => rbfKernel(row, xStar, lengthScale));
  const alpha = solveLinearSystem(K, y);
  const mean = kStar.reduce((sum, value, i) => sum + value * alpha[i], 0);
  return { mean, variance: 1 - kStar.reduce((sum, value, i) => sum + value * alpha[i], 0) };
}`,
      python: `def rbf_kernel(a, b, length_scale=1.0):
    squared = sum((x - y) ** 2 for x, y in zip(a, b))
    return math.exp(-squared / (2 * length_scale ** 2))

def gaussian_process_predict(X, y, x_star, length_scale=1.0, noise=0.01):
    K = [[rbf_kernel(a, b, length_scale) for b in X] for a in X]
    for i in range(len(K)):
        K[i][i] += noise
    k_star = [rbf_kernel(row, x_star, length_scale) for row in X]
    alpha = solve_linear_system(K, y)
    mean = sum(k * a for k, a in zip(k_star, alpha))
    return mean, 1.0 - mean`,
      cpp: `double rbfKernel(const vector<double>& a, const vector<double>& b, double lengthScale) {
    double squared = 0;
    for (int i = 0; i < a.size(); i++) squared += pow(a[i] - b[i], 2);
    return exp(-squared / (2 * lengthScale * lengthScale));
}

GpResult gaussianProcessPredict(const vector<vector<double>>& X, const vector<double>& y,
                                 const vector<double>& xStar, double lengthScale, double noise) {
    vector<vector<double>> K;
    for (const auto& a : X) {
        vector<double> row;
        for (const auto& b : X) row.push_back(rbfKernel(a, b, lengthScale));
        K.push_back(row);
    }
    for (int i = 0; i < K.size(); i++) K[i][i] += noise;

    vector<double> kStar;
    for (const auto& row : X) kStar.push_back(rbfKernel(row, xStar, lengthScale));
    vector<double> alpha = solveLinearSystem(K, y);

    double mean = 0;
    for (int i = 0; i < kStar.size(); i++) mean += kStar[i] * alpha[i];
    return {mean, 1.0 - mean};
}`,
      java: `static double rbfKernel(double[] a, double[] b, double lengthScale) {
    double squared = 0;
    for (int i = 0; i < a.length; i++) squared += Math.pow(a[i] - b[i], 2);
    return Math.exp(-squared / (2 * lengthScale * lengthScale));
}

static double[] gaussianProcessPredict(double[][] X, double[] y, double[] xStar, double lengthScale, double noise) {
    double[][] K = new double[X.length][X.length];
    for (int i = 0; i < X.length; i++)
        for (int j = 0; j < X.length; j++)
            K[i][j] = rbfKernel(X[i], X[j], lengthScale) + (i == j ? noise : 0);

    double[] kStar = new double[X.length];
    for (int i = 0; i < X.length; i++) kStar[i] = rbfKernel(X[i], xStar, lengthScale);
    double[] alpha = solveLinearSystem(K, y);

    double mean = 0;
    for (int i = 0; i < kStar.length; i++) mean += kStar[i] * alpha[i];
    return new double[] { mean, 1.0 - mean };
}`,
    },
    steps: [
      { data: [2, 5, 6, 9], highlighted: [0, 1], description: "Define a kernel over observed points" },
      { data: [2, 5, 6, 9], highlighted: [1, 2, 3], description: "Build covariance matrix" },
      { data: [2, 5, 6, 9], highlighted: [0, 1, 2, 3], description: "Predict mean and uncertainty" },
    ],
    content: {
      whatItSolves:
        "Gaussian Process Regression predicts a distribution over possible functions. It is useful when uncertainty estimates matter, such as robotics, active learning, and scientific modeling.",
      inputOutput: [
        { input: "xStar near training points", output: "low uncertainty prediction" },
        { input: "xStar far from training points", output: "higher uncertainty prediction" },
      ],
      howItWorks:
        "Use a kernel to measure similarity between inputs, build a covariance matrix, condition the Gaussian process on observed targets, then compute a predictive mean and variance for new inputs.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "A robot explores an unknown room and needs a prediction plus a confidence estimate. Which regression method naturally provides uncertainty?",
          options: [
            { label: "A", text: "Gaussian Process Regression" },
            { label: "B", text: "Bubble Sort" },
            { label: "C", text: "Apriori" },
            { label: "D", text: "Linear Search" },
          ],
          correctLabel: "A",
          explanation:
            "Gaussian processes return both predictive mean and variance, which is valuable for exploration decisions.",
          vizData: [2, 4, 8, 16],
          vizSteps: [
            { data: [2, 4, 8, 16], highlighted: [0, 1], description: "Known observations" },
            { data: [2, 4, 8, 16], highlighted: [2, 3], description: "Uncertainty grows away from data" },
          ],
        },
        {
          category: "math",
          scenario:
            "In an RBF kernel, what happens as the distance between two inputs grows?",
          options: [
            { label: "A", text: "Similarity increases" },
            { label: "B", text: "Similarity decreases" },
            { label: "C", text: "Similarity stays exactly the same" },
            { label: "D", text: "The kernel becomes negative" },
          ],
          correctLabel: "B",
          explanation:
            "The RBF kernel exp(-distance^2 / (2 * lengthScale^2)) decreases as distance grows.",
          vizData: [9, 6, 3, 1],
          vizSteps: [
            { data: [9, 6, 3, 1], highlighted: [0, 1, 2, 3], description: "Kernel similarity decays with distance" },
          ],
        },
        {
          category: "science",
          scenario:
            "Why are Gaussian processes expensive for very large datasets?",
          options: [
            { label: "A", text: "They require solving an n by n covariance system" },
            { label: "B", text: "They cannot use kernels" },
            { label: "C", text: "They only work with integers" },
            { label: "D", text: "They ignore training data" },
          ],
          correctLabel: "A",
          explanation:
            "Exact Gaussian process inference typically costs O(n^3) time and O(n^2) memory due to the covariance matrix.",
          vizData: [10, 100, 1000],
          vizSteps: [
            { data: [10, 100, 1000], highlighted: [0, 1, 2], description: "Cost grows quickly with dataset size" },
          ],
        },
        {
          category: "logic",
          scenario:
            "If predictions far from all training points have high variance, what does that mean?",
          options: [
            { label: "A", text: "The model is certain" },
            { label: "B", text: "The model is less certain because data is sparse there" },
            { label: "C", text: "The kernel failed" },
            { label: "D", text: "The target must be zero" },
          ],
          correctLabel: "B",
          explanation:
            "High variance reflects limited evidence near that input.",
          vizData: [1, 2, 9],
          vizSteps: [
            { data: [1, 2, 9], highlighted: [0, 1], description: "Dense area, lower uncertainty" },
            { data: [1, 2, 9], highlighted: [2], description: "Sparse area, higher uncertainty" },
          ],
        },
      ],
    },
  },
  {
    slug: "bayesian-ridge-regression",
    price: 21,
    name: "Bayesian Ridge Regression",
    category: "regression",
    source: "known",
    description:
      "A probabilistic version of Ridge Regression that estimates a distribution over coefficients instead of a single point estimate.",
    timeComplexity: "O(n * d^2 + d^3)",
    spaceComplexity: "O(d^2)",
    difficulty: "hard",
    tags: ["supervised", "bayesian", "regularization"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE BayesianRidge(X, y, alpha, lambda)
   S = X^T * X + lambda * I
   m = SOLVE(S, X^T * y)
   COV = INVERSE(S / alpha)
   RETURN m, COV
 END PROCEDURE`,
      javascript: `function bayesianRidgeFit(X, y, alpha = 1, lambda = 1) {
  const n = X.length, d = X[0].length;
  const S = Array.from({ length: d }, () => Array(d).fill(0));
  const xty = Array(d).fill(0);

  for (let i = 0; i < n; i++) {
    for (let r = 0; r < d; r++) {
      xty[r] += X[i][r] * y[i];
      for (let c = 0; c < d; c++) S[r][c] += X[i][r] * X[i][c];
    }
  }

  for (let j = 0; j < d; j++) S[j][j] += lambda;
  const mean = solveLinearSystem(S, xty);
  const covariance = invertMatrix(S.map(row => row.map(value => value / alpha)));
  return { mean, covariance };
}`,
      python: `def bayesian_ridge_fit(X, y, alpha=1.0, lam=1.0):
    n, d = len(X), len(X[0])
    S = [[0.0] * d for _ in range(d)]
    xty = [0.0] * d

    for row, target in zip(X, y):
        for r in range(d):
            xty[r] += row[r] * target
            for c in range(d):
                S[r][c] += row[r] * row[c]

    for j in range(d):
        S[j][j] += lam

    mean = solve_linear_system(S, xty)
    covariance = invert_matrix([[v / alpha for v in row] for row in S])
    return mean, covariance`,
      cpp: `BayesianRidgeResult bayesianRidgeFit(const vector<vector<double>>& X, const vector<double>& y,
                                           double alpha, double lambda) {
    int n = X.size(), d = X[0].size();
    vector<vector<double>> S(d, vector<double>(d, 0));
    vector<double> xty(d, 0);

    for (int i = 0; i < n; i++) {
        for (int r = 0; r < d; r++) {
            xty[r] += X[i][r] * y[i];
            for (int c = 0; c < d; c++) S[r][c] += X[i][r] * X[i][c];
        }
    }

    for (int j = 0; j < d; j++) S[j][j] += lambda;
    vector<double> mean = solveLinearSystem(S, xty);
    vector<vector<double>> scaledS = S;
    for (auto& row : scaledS) for (auto& value : row) value /= alpha;
    return {mean, invertMatrix(scaledS)};
}`,
      java: `static BayesianRidgeResult bayesianRidgeFit(double[][] X, double[] y, double alpha, double lambda) {
    int n = X.length, d = X[0].length;
    double[][] S = new double[d][d];
    double[] xty = new double[d];

    for (int i = 0; i < n; i++) {
        for (int r = 0; r < d; r++) {
            xty[r] += X[i][r] * y[i];
            for (int c = 0; c < d; c++) S[r][c] += X[i][r] * X[i][c];
        }
    }

    for (int j = 0; j < d; j++) S[j][j] += lambda;
    double[] mean = solveLinearSystem(S, xty);
    double[][] scaledS = new double[d][d];
    for (int r = 0; r < d; r++)
        for (int c = 0; c < d; c++)
            scaledS[r][c] = S[r][c] / alpha;

    return new BayesianRidgeResult(mean, invertMatrix(scaledS));
}`,
    },
    steps: [
      { data: [5, 7, 9, 11], highlighted: [0, 1], description: "Start with prior over weights" },
      { data: [5, 7, 9, 11], highlighted: [1, 2, 3], description: "Update posterior with observed data" },
      { data: [5, 7, 9, 11], highlighted: [0, 1, 2, 3], description: "Use mean weights and uncertainty" },
    ],
    content: {
      whatItSolves:
        "Bayesian Ridge Regression estimates uncertainty in the learned coefficients. It is useful when predictions should include confidence information or when prior knowledge about weights is available.",
      inputOutput: [
        { input: "coefficient mean=2.1, variance=0.01", output: "confident positive effect" },
        { input: "coefficient mean=0.2, variance=0.9", output: "uncertain effect" },
      ],
      howItWorks:
        "Combine a Gaussian prior over coefficients with the likelihood of the observed data. The posterior mean gives the best estimate, and the posterior covariance describes uncertainty.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "A model predicts house prices and reports a wide uncertainty range. Which model behavior is this?",
          options: [
            { label: "A", text: "Point-only prediction" },
            { label: "B", text: "Bayesian uncertainty estimation" },
            { label: "C", text: "Sorting" },
            { label: "D", text: "Clustering" },
          ],
          correctLabel: "B",
          explanation:
            "Bayesian methods represent predictions or parameters as distributions, not only single values.",
          vizData: [10, 20, 30],
          vizSteps: [
            { data: [10, 20, 30], highlighted: [0, 1, 2], description: "Prediction with uncertainty range" },
          ],
        },
        {
          category: "math",
          scenario:
            "If a coefficient posterior has mean 0 and large variance, what does that suggest?",
          options: [
            { label: "A", text: "The coefficient is known precisely" },
            { label: "B", text: "The coefficient is uncertain" },
            { label: "C", text: "The coefficient is always positive" },
            { label: "D", text: "The model failed to train" },
          ],
          correctLabel: "B",
          explanation:
            "Large posterior variance means the data does not strongly constrain that coefficient.",
          vizData: [2, 8],
          vizSteps: [
            { data: [2, 8], highlighted: [0], description: "Mean near zero" },
            { data: [2, 8], highlighted: [1], description: "Large spread means uncertainty" },
          ],
        },
        {
          category: "science",
          scenario:
            "Why might Bayesian Ridge be valuable in small-data experiments?",
          options: [
            { label: "A", text: "It can express uncertainty when evidence is limited" },
            { label: "B", text: "It removes all randomness" },
            { label: "C", text: "It guarantees perfect predictions" },
            { label: "D", text: "It needs no computation" },
          ],
          correctLabel: "A",
          explanation:
            "With limited data, uncertainty estimates help communicate how reliable learned coefficients are.",
          vizData: [3, 6, 9],
          vizSteps: [
            { data: [3, 6, 9], highlighted: [0, 1, 2], description: "Small data, wider uncertainty" },
          ],
        },
        {
          category: "logic",
          scenario:
            "How is Bayesian Ridge related to ordinary Ridge Regression?",
          options: [
            { label: "A", text: "It adds a probabilistic distribution over coefficients" },
            { label: "B", text: "It is exactly KNN" },
            { label: "C", text: "It can only classify text" },
            { label: "D", text: "It uses no prior" },
          ],
          correctLabel: "A",
          explanation:
            "Ridge gives a point estimate; Bayesian Ridge gives a posterior distribution around that estimate.",
          vizData: [6, 2, 9],
          vizSteps: [
            { data: [6, 2, 9], highlighted: [0], description: "Point estimate" },
            { data: [6, 2, 9], highlighted: [1, 2], description: "Distribution around estimate" },
          ],
        },
      ],
    },
  },
  {
    slug: "huber-regression",
    price: 17,
    name: "Huber Regression",
    category: "regression",
    source: "known",
    description:
      "A robust regression method that uses squared loss for small errors and linear loss for large errors to reduce the influence of outliers.",
    timeComplexity: "O(i * n * d)",
    spaceComplexity: "O(d)",
    difficulty: "medium",
    tags: ["supervised", "robust", "outliers"],
    featured: false,
    code: {
      pseudocode: `PROCEDURE HuberRegression(X, y, lr, delta, epochs)
   w = ZEROS(d); b = MEAN(y)
   REPEAT epochs TIMES
     FOR each training example DO
       error = PREDICT(X[i]) - y[i]
       IF ABS(error) <= delta THEN
         grad = error
       ELSE
         grad = delta * SIGN(error)
       END IF
       UPDATE w, b USING grad
     END FOR
   END REPEAT
   RETURN w, b
 END PROCEDURE`,
      javascript: `function huberRegressionFit(X, y, lr = 0.01, delta = 1, epochs = 1000) {
  const n = X.length, d = X[0].length;
  const w = Array(d).fill(0);
  let b = y.reduce((a, v) => a + v, 0) / n;

  for (let epoch = 0; epoch < epochs; epoch++) {
    for (let i = 0; i < n; i++) {
      let prediction = b;
      for (let j = 0; j < d; j++) prediction += X[i][j] * w[j];
      const error = prediction - y[i];
      let grad = error;
      if (Math.abs(error) > delta) grad = delta * Math.sign(error);

      for (let j = 0; j < d; j++) w[j] -= lr * grad * X[i][j];
      b -= lr * grad;
    }
  }

  return { w, b };
}`,
      python: `def huber_regression_fit(X, y, lr=0.01, delta=1.0, epochs=1000):
    n, d = len(X), len(X[0])
    w = [0.0] * d
    b = sum(y) / n

    for _ in range(epochs):
        for row, target in zip(X, y):
            prediction = b + sum(row[j] * w[j] for j in range(d))
            error = prediction - target
            grad = error if abs(error) <= delta else delta * (1 if error > 0 else -1)
            for j in range(d):
                w[j] -= lr * grad * row[j]
            b -= lr * grad

    return w, b`,
      cpp: `void huberRegressionFit(const vector<vector<double>>& X, const vector<double>& y,
                          vector<double>& w, double& b, double lr, double delta, int epochs) {
    int n = X.size(), d = X[0].size();
    w.assign(d, 0.0);
    b = accumulate(y.begin(), y.end(), 0.0) / n;

    for (int e = 0; e < epochs; e++) {
        for (int i = 0; i < n; i++) {
            double prediction = b;
            for (int j = 0; j < d; j++) prediction += X[i][j] * w[j];
            double error = prediction - y[i];
            double grad = fabs(error) <= delta ? error : delta * (error > 0 ? 1 : -1);
            for (int j = 0; j < d; j++) w[j] -= lr * grad * X[i][j];
            b -= lr * grad;
        }
    }
    }
}`,
      java: `static double[] huberRegressionFit(double[][] X, double[] y, double lr, double delta, int epochs) {
    int n = X.length, d = X[0].length;
    double[] w = new double[d];
    double b = 0;
    for (double value : y) b += value;
    b /= n;

    for (int e = 0; e < epochs; e++) {
        for (int i = 0; i < n; i++) {
            double prediction = b;
            for (int j = 0; j < d; j++) prediction += X[i][j] * w[j];
            double error = prediction - y[i];
            double grad = Math.abs(error) <= delta ? error : delta * Math.signum(error);
            for (int j = 0; j < d; j++) w[j] -= lr * grad * X[i][j];
            b -= lr * grad;
        }
    }
    return w;
}`,
    },
    steps: [
      { data: [3, 4, 5, 40], highlighted: [0, 1, 2], description: "Most points follow a trend" },
      { data: [3, 4, 5, 40], highlighted: [3], description: "Outlier would dominate squared loss" },
      { data: [3, 4, 5, 40], highlighted: [0, 1, 2, 3], description: "Huber loss limits outlier influence" },
    ],
    content: {
      whatItSolves:
        "Huber Regression fits a regression line while reducing the damage caused by extreme outliers. It behaves like squared-error regression near the target and like absolute-error regression for large deviations.",
      inputOutput: [
        { input: "error=0.5, delta=1", output: "quadratic penalty" },
        { input: "error=10, delta=1", output: "linear penalty" },
      ],
      howItWorks:
        "For errors smaller than delta, use squared loss and a gradient proportional to the error. For larger errors, switch to linear loss so extreme points do not pull the model too strongly.",
      puzzles: [
        {
          category: "reality",
          scenario:
            "A store's sales data has one day with a huge spike from a viral event. Which regression method reduces that day's influence?",
          options: [
            { label: "A", text: "Huber Regression" },
            { label: "B", text: "Ordinary least squares only" },
            { label: "C", text: "K-Means" },
            { label: "D", text: "Apriori" },
          ],
          correctLabel: "A",
          explanation:
            "Huber loss grows linearly for large errors, so outliers have less impact than under squared loss.",
          vizData: [4, 5, 6, 30],
          vizSteps: [
            { data: [4, 5, 6, 30], highlighted: [0, 1, 2], description: "Normal trend" },
            { data: [4, 5, 6, 30], highlighted: [3], description: "Viral outlier" },
          ],
        },
        {
          category: "math",
          scenario:
            "With delta=1, which error receives a linear penalty?",
          options: [
            { label: "A", text: "0.2" },
            { label: "B", text: "0.8" },
            { label: "C", text: "3.0" },
            { label: "D", text: "0" },
          ],
          correctLabel: "C",
          explanation:
            "Errors larger than delta use the linear part of Huber loss.",
          vizData: [2, 8, 30],
          vizSteps: [
            { data: [2, 8, 30], highlighted: [0, 1], description: "Small errors use quadratic loss" },
            { data: [2, 8, 30], highlighted: [2], description: "Large error uses linear loss" },
          ],
        },
        {
          category: "science",
          scenario:
            "A instrument occasionally records impossible extreme readings. Why is robust regression helpful?",
          options: [
            { label: "A", text: "It prevents a few bad readings from dominating the fit" },
            { label: "B", text: "It deletes all data" },
            { label: "C", text: "It only uses classification" },
            { label: "D", text: "It sorts readings" },
          ],
          correctLabel: "A",
          explanation:
            "Robust losses reduce the leverage of extreme observations.",
          vizData: [5, 6, 7, 99],
          vizSteps: [
            { data: [5, 6, 7, 99], highlighted: [3], description: "Extreme reading" },
          ],
        },
        {
          category: "logic",
          scenario:
            "If delta is very large, Huber Regression behaves more like which method?",
          options: [
            { label: "A", text: "Ordinary squared-error regression" },
            { label: "B", text: "Classification" },
            { label: "C", text: "Clustering" },
            { label: "D", text: "Nearest neighbor search" },
          ],
          correctLabel: "A",
          explanation:
            "A very large delta means almost all errors fall in the quadratic region, similar to least squares.",
          vizData: [1, 2, 3, 4],
          vizSteps: [
            { data: [1, 2, 3, 4], highlighted: [0, 1, 2, 3], description: "Most errors remain quadratic" },
          ],
        },
      ],
    },
  },
];
