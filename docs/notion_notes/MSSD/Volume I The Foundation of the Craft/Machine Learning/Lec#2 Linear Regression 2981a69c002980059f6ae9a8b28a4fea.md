# Lec#2 Linear Regression

**`*Linear regression*`** is a type of supervised machine learning algorithm that computes the linear relationship between the dependent variable `$Y$` and one or more independent features `$X_n$` by fitting a linear equation to observed data.

<aside>
💡

**`*Regression*`** is a statistical method used to model the relationship between a dependent variable and one or more independent variables.

**`*relationship` can be linear of non-linear.***

**`*Dependent variable $Y$` This is the variable we are trying to predict.***

**`*Independent variables $X_n$` These are the variables you think might influence the dependent variable.***

</aside>

# Types of Linear Regression

## Simple Linear Regression.

it is used to estimate the relationship between one independent variables and one dependent variable.

> $y = \theta_0 + \theta_1X_1$
> 

## Multiple Linear Regression

it is used to estimate the relationship between two or more independent variables and one dependent variable.

> $y = \theta_0 + \theta_1x_1 + \theta_2x_2 + ... + \theta_nx_n$
> 

### Understand The Math Notation

$Y:$ Dependent variable (what you're predicting, ***output***).

$X:$ Independent variable (what you're basing your prediction on, ***input***).

$\theta_0:$ Intercept (y-axis intercept of the regression line).

$\theta_n:$ Slope (describes the direction and steepness of the line). 

## Linear Regression Key Concepts

### Find the best fit line

The aims of the Linear regression is to find the line that best fits the data by minimizing the sum of the squared errors ($\text{MSE}$) between the actual $Y$ values and the predicted $\hat{Y}$.

![Screenshot 2025-12-20 at 12.37.22 PM.png](Lec#2%20Linear%20Regression/Screenshot_2025-12-20_at_12.37.22_PM.png)

- **Supervised Learning using Linear Regression:**
    
    ![Screenshot 2025-12-20 at 12.41.27 PM.png](Lec#2%20Linear%20Regression/Screenshot_2025-12-20_at_12.41.27_PM.png)
    

### Minimize the error

Evaluate the model's performance using metrics like Mean Squared Error.

> $\text{MSE} = \frac{1}{m} \sum_{i=1}^{m} (h(x^i) - y^i)^2$
> 

![Screenshot 2025-12-20 at 1.04.39 PM.png](Lec#2%20Linear%20Regression/Screenshot_2025-12-20_at_1.04.39_PM.png)

### Coefficients

> $\hat{Y}=\theta_ix_i+\theta_0$
`or` $h(x) = \theta_0 + \theta_ix_i$ 
`or` $h(x) = \theta_0 + \sum_{i=1}^{n} \theta_i x_i$ 
`or` $h(x) = \theta_0 + \sum_{j=0}^{n} \theta_j x_j \space where \space x_0 = 1.$
`or` 

$\hat{y} = w^T x + b$
> 

where is:

$\hat{Y}:$ is the model.

$(\theta_j, \theta_0)$ : is the parameters or weights.

$X_i$ : is the features.

$w^T$ : is weight vector (a collection of coefficients).

$m:$ is the number training examples ( number of the rows in dataset)

$h :$  hypothesis.

$i$ : typically it’s the index of the feature in dataset.

$n$ : is the number of features in dataset.

$j :$  Index of a parameter (weight).

[Recall Some Maths](Lec#2%20Linear%20Regression/Recall%20Some%20Maths%202cf1a69c0029806ea6d8f82e36304175.md)

## Cost Function $\frac{1}{2m} \sum_{1}^{m}(h(x^i)-y^i)^2$ :

### **From Prediction Error to Cost Function**

For linear regression, the hypothesis is:

$h(x^i) = \theta_0 + \sum_{j=1}^{n} \theta_j x_j^i$

or in vector form:

$h(x^i) = w^T x^i + b$

where:

- $x^i$ is the $i-th$ training example
- $y^i$ is the true output
- $h(x^i)$ is the predicted output

---

### **Error (Residual) for a Single Example**

The **prediction error** for one training example is:

$\text{error}^i = h(x^i) - y^i$

---

### **Squared Error**

To avoid negative and positive errors canceling out and to penalize large errors, we square the error:

$(\text{error}^i)^2 = (h(x^i) - y^i)^2$

---

### **Total Error Over the Dataset**

For $m$ training examples, the total $squared\space error$ is:

$\sum_{i=1}^{m} (h(x^i) - y^i)^2$

---

### **Mean Squared Error (MSE)**

To make the error independent of dataset size, we take the average:

$\frac{1}{m} \sum_{i=1}^{m} (h(x^i) - y^i)^2$

---

### **Cost Function (Final Form)**

For mathematical convenience when taking derivatives, we include a factor of $\frac{1}{2}$:

$\boxed{
J(\theta_0, \theta_1, \dots, \theta_n)
\frac{1}{2m}
\sum_{i=1}^{m}
\bigl(h(x^i) - y^i\bigr)^2
}$

adding the factor $\frac{1}{2}$ make’s the equation simpler!

**Why the $\frac{1}{2}$?**

- It **cancels the exponent** when computing derivatives.
- Simplifies gradient descent updates.
- Does **not** affect the location of the minimum.

---

# **Gradient Descent**

gradient descent is an optimization algorithm which is used for optimizing the cost function or error in the model.

## **From Cost Function to Gradient Descent**

We start with the cost function for Linear Regression:

$J(\theta_0, \theta_1, \dots, \theta_n)
\frac{1}{2m}
\sum_{i=1}^{m}
\bigl(h(x^i) - y^i\bigr)^2$

where:

$h(x^i) = \theta_0 + \sum_{j=1}^{n} \theta_j x_j^i$

**Goal of Optimization**

We want to find the parameters $\theta_j$  that **minimize** the cost function:
$\min_{\theta} J(\theta)$

This is done by moving parameters in the **opposite direction of the gradient**.

---

### **Gradient Descent Update Rule**

$\theta_j := \theta_j - \alpha \frac{\partial J}{\partial \theta_j}$

where:

- $\alpha$ is the **learning rate**
- $\frac{\partial J}{\partial \theta_j}$ is the **partial derivative** of the cost function.

---

### **Compute the Partial Derivative**

Take the derivative of $J(Ø)$ with respect to $Ø_j$:

$\frac{\partial J}{\partial \theta_j}
\frac{1}{2m}
\sum_{i=1}^{m}
2 \bigl(h(x^i) - y^i\bigr)
\frac{\partial h(x^i)}{\partial \theta_j}$

The 2 cancels out:

$\frac{1}{m}
\sum_{i=1}^{m}
\bigl(h(x^i) - y^i\bigr)
\frac{\partial h(x^i)}{\partial \theta_j}$

---

### **Derivative of the Hypothesis**

Since:

$h(x^i) = \theta_0 + \sum_{j=1}^{n} \theta_j x_j^i$

For $j \ge 1$:

$\frac{\partial h(x^i)}{\partial \theta_j} = x_j^i$

For the bias term $j = 0$ (where $x_0^i = 1$):

$\frac{\partial h(x^i)}{\partial \theta_0} = 1$

---

### **Final Gradient Formulas**

**Bias term ($\theta_0$):**

$\boxed{
\frac{\partial J}{\partial \theta_0}
\frac{1}{m}
\sum_{i=1}^{m}
\bigl(h(x^i) - y^i\bigr)
}$

**Feature coefficients ($Ø_j, j \ge 1$):**

$\boxed{
\frac{\partial J}{\partial \theta_j}
\frac{1}{m}
\sum_{i=1}^{m}
\bigl(h(x^i) - y^i\bigr)
x_j^i
}$

---

Putting everything together:

**Bias update**:

$\theta_0 := \theta_0 -
\alpha
\frac{1}{m}
\sum_{i=1}^{m}
\bigl(h(x^i) - y^i\bigr)$

**Weights update**:
$\theta_j := \theta_j -
\alpha
\frac{1}{m}
\sum_{i=1}^{m}
\bigl(h(x^i) - y^i\bigr)
x_j^i
\quad \text{for } j = 1, \dots, n$

---

### **Intuition**

- If predictions are **too large**, gradients are positive → weights decrease.
- If predictions are **too small**, gradients are negative → weights increase.
- Repeating updates moves parameters toward the **minimum cost.**

---

### **Vectored Form (Optional but Clean)**

$\nabla J(w) = \frac{1}{m} X^T (Xw - y)$.

$w := w - \alpha \nabla J(w)$

# Gradient Descent Types

- **Batch Gradient Descent :**

it computes the gradient using the entire training dataset at each iteration.

- **Stochastic Gradient Descent :**

it computes the gradient using only one randomly selected training example.

- **Mini-Batch Gradient Descent :**

It computes the gradient using a small subset, or mini-batch, of training examples.

# Learning Rate

- The learning rate (α), it is used to determine how quickly the algorithm converges to the minimum of the cost function.
- It is used to scale the magnitude of parameter updates during gradient descent.
- The choice of the value for learning rate can impact two things:
    - how fast the algorithm learns?
    - whether the cost function is minimized or not?
    

![Screenshot 2025-12-20 at 7.27.10 PM.png](Lec#2%20Linear%20Regression/Screenshot_2025-12-20_at_7.27.10_PM.png)

# good reference:

[Stanford CS229: Machine Learning Course, Lecture 1 - Andrew Ng (Autumn 2018)](https://www.youtube.com/watch?v=jGwO_UgTS7I&list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU&index=1&pp=iAQB0gcJCTwKAYcqIYzv)