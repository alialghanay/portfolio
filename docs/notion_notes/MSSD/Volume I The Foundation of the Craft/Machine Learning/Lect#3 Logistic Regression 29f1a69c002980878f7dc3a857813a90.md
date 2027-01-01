# Lect#3 Logistic Regression

# What is Logistic Regression ?

Logistic regression is a machine learning algorithm that can be used to classify input data into discrete output.

## There are primarily 2 types of logistic regression:

- Binary.
- Multinational.

### Example:

Consider the problem of detecting whether an email is a spam or not a spam.

![Screenshot 2025-12-21 at 12.44.04 AM.png](Lect#3%20Logistic%20Regression/Screenshot_2025-12-21_at_12.44.04_AM.png)

# The Logistic Regression Model

$h_\theta(x) = g(\theta^T x) = \frac{1}{1 + e^{-\theta^T x}} \quad

\begin{cases}
if & h_\theta(x) < threshold & predict & 0 \\
if & h_\theta(x) \ge threshold & predict & 1 
\end{cases}$

where $g$ is the **$sigmoid$ (logistic) function**, defined as:

$g(z) = \frac{1}{1+e^{-z}}$

and :

$g(z):$  is $sigmoid$ $func$ $\in [0, 1]$.

$z = \theta^T x$, $\in \mathbb{R}$
.

$x :$  feature vector.

$\theta :$   parameter (weight) vector

$T:$ transpose.
$z :$ linear combination of features.

![Screenshot 2025-12-21 at 12.12.46 PM.png](Lect#3%20Logistic%20Regression/Screenshot_2025-12-21_at_12.12.46_PM.png)

[Recall Some Maths](Lect#3%20Logistic%20Regression/Recall%20Some%20Maths%202d01a69c002980579fa5e01a116bea76.md)

# Log-Odds

Logistic regression models the log-odds of the probability as a linear function of the input features, and uses the $sigmoid$ function to map this linear output into a valid probability.

## **From $Sigmoid$ to Log-Odds**

$\text{We start from the sigmoid function}:$

$p = g(z) = \frac{1}{1 + e^{-z}}$

$where:$

$z = \theta^T x$

---

### **Step 1️⃣ Invert the Sigmoid**

Start with:

$p = \frac{1}{1 + e^{-z}}$

Take the reciprocal of both sides:

$\frac{1}{p} = 1 + e^{-z}$

Subtract 1:

$\frac{1}{p} - 1 = e^{-z}$

Write as a single fraction:

$\frac{1 - p}{p} = e^{-z}$

---

### **Step 2️⃣ Take the Natural Logarithm**

Apply $\ln(\cdot)$ to both sides:

$\ln\left(\frac{1 - p}{p}\right) = \ln(e^{-z})$

Use $\ln(e^a) = a:$

$\ln\left(\frac{1 - p}{p}\right) = -z$

Multiply both sides by -1:

$\ln\left(\frac{p}{1 - p}\right) = z$

---

### **Step 3️⃣ Substitute Back** $z = \theta^T x$

$\boxed{
\ln\left(\frac{p}{1 - p}\right) = \theta^T x
}$

This is the **log-odds (logit) equation**.

---

### **🔗 What Just Happened (Conceptually)**

$\text{odds} = \frac{p}{1 - p}$

- If p = 0.8: odds = 4 (four times more likely to be class 1)
- If p = 0.5: odds = 1
- If p = 0.2: odds = 0.25

---

### **Log-Odds (Logit)**

$\text{log-odds} = \ln\left(\frac{p}{1 - p}\right)$

- Converts $(0,1) → (-\infty, +\infty)$
- This allows a **linear model** on the right side

---

### **🔁 Final Equivalence (Key Insight)**

These two are **mathematically equivalent**:

$p = \frac{1}{1 + e^{-\theta^T x}}$

$\ln\left(\frac{p}{1 - p}\right) = \theta^T x$

➡️ Logistic regression is **linear in log-odds**, not in probability.

---

![Screenshot 2025-12-21 at 5.05.31 PM.png](Lect#3%20Logistic%20Regression/Screenshot_2025-12-21_at_5.05.31_PM.png)

# Logistic Regression Cost Function

## The Problem of Convexity

In Linear Regression, we use the **Mean Squared Error ($MSE$)**:

$J(θ)=\frac{1}{2m}\sum_{i=1}^{m}(y'^{(i)}-y^{(i)})^2$

However, in Logistic Regression, our hypothesis $h_θ(x)=σ(θ^Tx)$ is a non-linear $sigmoid$ function. When you plug a $sigmoid$ into a squared-error formula, the resulting cost function $J(θ)$ becomes **non-convex**.

- **Non-Convex:** The surface has many local minima and "plateaus." Gradient descent might get stuck in a sub-optimal point.
- **Convex:** A bowl-shaped surface. No matter where you start, Gradient Descent is guaranteed to find the global minimum.

To ensure convexity, we must use the **Log-Likelihood** approach.

![Screenshot 2025-12-21 at 5.14.52 PM.png](Lect#3%20Logistic%20Regression/5acbf5fc-8338-405d-bf1f-816e309df0d6.png)

---

## The Piecewise Cost Function

We define the cost for a single training example as follows:
$cost(h_\theta(x),y)=
\begin{cases}
-\log(h_\theta(x))&if&y=1
\\
-\log(1-h_\theta(x))&if&y=0
\end{cases}$

### Case 1: $y=1$ (The Actual Class is Positive)

We want our model to predict a value close to **1**.

$\boxed{
cost(h_\theta(x),y)=-log(h_\theta(x))\space if \space y=1
}$

$if \space y=1
\begin{cases}
As\space h_\theta(x) → 0, -log(h_\theta(x)) → ∞
\\
As\space h_\theta(x) → 1, -log(h_\theta(x)) → 0
\end{cases}$

- **As $h_θ(x)→1$:** The cost $−\log(1)=0$. The model is rewarded for a correct, confident prediction.
- **As hθ(x)→0:** The cost $−\log(h_θ(x))→∞$. The model is heavily penalized for being "confidently wrong."

### Case 2: $y=0$ (The Actual Class is Negative)

We want our model to predict a value close to **0**.

$\boxed{
cost(h_\theta(x),y)=-log(1- h_\theta(x))\space if \space y=0
}$

$if \space y=1
\begin{cases}
As\space h_\theta(x) → 0, -log(1-h_\theta(x)) → 0
\\
As\space h_\theta(x) → 1, -log(1-h_\theta(x)) → ∞
\end{cases}$

- **As $h_θ(x)→0$:** The term $(1−h_θ(x))$ approaches **1**. Thus, $−\log(1)=0$.
- **As $h_θ(x)→1$:** The term $(1−hθ(x))$ approaches **0**. Thus, $−\log(0)→∞$.

---

## The Unified Cost Function (Binary Cross-Entropy)

To perform optimization (like Gradient Descent), we need a single differentiable equation rather than a piecewise one. We combine the two cases using the fact that $y$ can only be **0** or **1**.

**The Logic:**
We create two terms and multiply them by y and (1−y) respectively.

- $y⋅Term_A$
- $(1−y)⋅Term_B$
- When $y=1$, the second term becomes zero.
- When $y=0$, the first term becomes zero.

This effectively "switches" between the two functions automatically.

### The Combined Form:

$cost(h_\theta(x),y)=
-y\log(h_\theta(x))
-(1-y)\log(1-h_\theta(x))$

---

## Final Substitution and Global Cost

To get the total cost for the entire dataset of m examples, we take the average of all individual costs. We then substitute the $sigmoid$ definition $h_θ(x)=\frac{1}{1 + e^{-\theta^T x}}$.

### The Final Equation:

$\boxed{
cost(h_\theta(x),y)=
-y\log(\frac{1}{1 + e^{-\theta^T x}})
-(1-y)\log(1-\frac{1}{1 + e^{-\theta^T x}})
}$

---

# Gradient Descent for Logistic Regression

$\theta_j := \theta_j - \alpha \frac{\partial J}{\partial \theta_j}$

## Maximum Likelihood Estimation ($MLE$)

Why do we use the Log-Loss function? In statistics, we don't just "invent" a cost function; we derive it from the probability of observing our data.
**The Bernoulli Foundation**

In binary classification, each label $y^{(i)}$ follows a **Bernoulli distribution**:
$P(y∣x;θ)=(h_θ(x))^y⋅(1−h_θ(x))^{1−y}$

- If $y=1$, the expression becomes $h_θ(x)$.
- If $y=0$, the expression becomes $1−hθ(x)$.

**The Likelihood Function**
The Likelihood $L(θ)$ is the joint probability of all m training examples. Assuming the data points are Independent and Identically Distributed ($IID$), the joint probability is the **product** of individual probabilities:

$L(θ)=
∏_{i=1}^m
P(y^{(i)}∣x^{(i)};θ)$

$\boxed{
∏_{i=1}^mh_θ(x_{i})^{y_{i}}⋅(1−h_θ(x_i))^{1−y_i}
}$

## Step 1: Probabilistic Setup (Bernoulli)

We model each label as a Bernoulli random variable:

$P(y^{(i)} \mid x^{(i)}; \theta) = h_\theta(x^{(i)})^{y^{(i)}} \cdot (1-h_\theta(x^{(i)}))^{1-y^{(i)}}$

$Where \space h_\theta(x) = \sigma(\theta^T x) = \frac{1}{1+e^{-\theta^T x}}$

**Case Analysis:**

- If $y^{(i)} = 1: P = h_\theta(x^{(i)})$ (predicted probability of positive class)
- If $y^{(i)} = 0$ : $P = 1 - h_\theta(x^{(i)})$ (predicted probability of negative class)

## Step 2: The Likelihood Function

Assuming training examples are **IID** (Independent and Identically Distributed), the joint probability equals the product of individual probabilities:

$L(\theta) = \prod_{i=1}^{m} P(y^{(i)} \mid x^{(i)}; \theta)$

Substituting the Bernoulli formula:

$L(\theta) = \prod_{i=1}^{m} \left[ h_\theta(x^{(i)})^{y^{(i)}} \cdot (1-h_\theta(x^{(i)}))^{1-y^{(i)}} \right]$

**Goal:** Find $\theta$ that maximizes $L(\theta)$ (Maximum Likelihood Estimation).

## Step 3: Log-Likelihood (Computational Convenience)

Maximizing the product $L(\theta)$ is computationally difficult. Instead, we maximize the **log-likelihood** $\ell(\theta) = \ln(L(\theta))$.

**Why?**

1. $\ln(\prod) = \sum$ (converts product to sum)
2. Easier to differentiate
3. Numerical stability ( avoids underflow)

$\ell(\theta) = \ln(L(\theta)) = \sum_{i=1}^{m} \ln\left[ h_\theta(x^{(i)})^{y^{(i)}} \cdot (1-h_\theta(x^{(i)}))^{1-y^{(i)}} \right]$

Using log rules $\ln(ab) = \ln(a) + \ln(b)$ and $\ln(a^b) = b\ln(a)$:

$\ell(\theta) = \sum_{i=1}^{m} \left[ y^{(i)}\ln(h_\theta(x^{(i)})) + (1-y^{(i)})\ln(1-h_\theta(x^{(i)})) \right]$

## Step 4: The Cost Function (Binary Cross-Entropy)

Optimization algorithms minimize. To convert maximization of $\ell(\theta)$ to minimization, we define:

$J(\theta) = -\frac{1}{m}\ell(\theta)$

The negative sign flips the problem ($\max \ell = \min -\ell$). The $\frac{1}{m}$ averages over the dataset.

$\boxed{J(\theta) = -\frac{1}{m}\sum_{i=1}^{m} \left[ y^{(i)}\log(h_\theta(x^{(i)})) + (1-y^{(i)})\log(1-h_\theta(x^{(i)})) \right]}$

This is the **Binary Cross-Entropy** (Log-Loss). It measures the "distance" between predicted probabilities and true labels.

## Step 5: Gradient Derivation (The Chain Rule)

To perform gradient descent, we need $\frac{\partial J}{\partial \theta_j}$.

### Step 5a: Derivative of Sigmoid

$Let \space h = \sigma(z) = \frac{1}{1+e^{-z}} \space where \space z = \theta^T x$.

$\frac{\partial h}{\partial z} = h(1-h)$

*(Magic property: derivative of sigmoid is product of output and complement)*

### Step 5b: Derivative through the Cost Function

Using the chain rule: $\frac{\partial J}{\partial \theta_j} = \frac{\partial J}{\partial h} \cdot \frac{\partial h}{\partial z} \cdot \frac{\partial z}{\partial \theta_j}$

First, derivative of loss term:
$\frac{\partial}{\partial h}[y\ln(h) + (1-y)\ln(1-h)] = \frac{y}{h} - \frac{1-y}{1-h} = \frac{y - h}{h(1-h)}$

Now chain together:
$\frac{\partial J}{\partial \theta_j} = \frac{1}{m}\sum_{i=1}^{m} \left(\frac{y^{(i)} - h^{(i)}}{h^{(i)}(1-h^{(i)})}\right) \cdot h^{(i)}(1-h^{(i)}) \cdot x_j^{(i)}$

**Simplification (Beautiful Cancellation!):**
The $h(1-h$) terms cancel:

$\frac{\partial J}{\partial \theta_j} = \frac{1}{m}\sum_{i=1}^{m} (h_\theta(x^{(i)}) - y^{(i)}) \cdot x_j^{(i)}$

**Note:** $(h - y)$ is the prediction error. The gradient is the average error weighted by feature $x_j$.

[https://youtu.be/TM1lijyQnaI?si=FVdi7gdQrGW_YhH3](https://youtu.be/TM1lijyQnaI?si=FVdi7gdQrGW_YhH3)