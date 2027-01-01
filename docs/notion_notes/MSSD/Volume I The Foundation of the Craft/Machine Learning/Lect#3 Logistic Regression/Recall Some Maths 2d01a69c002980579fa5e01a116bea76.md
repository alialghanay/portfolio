# Recall Some Maths

# Logarithms

$log_{base}(number) = exponent$.

This means:
$base^{exponent} = number.$

and if the base is not given it always assumed to be $10$.

# Euler’s Number ($e$)

**$e ≈ 2.718$** - It's a special number like $π$

$2.718281828459045235360287471352$

**Why ML cares**: Used in **exponential functions**, especially in:

- **Logistic regression** ($sigmoid$ function: $1/(1 + e^(-z))$).
- **Neural network** activation functions.
- **Probability** calculations.

## **What is $e$?**

- A constant: **$e ≈ 2.71828...$**
- It's the "natural growth" number
- Like $π$ is for circles, $e$ is for growth/decay

## **Key Property for ML**

$e^x$ changes smoothly.

Makes it perfect for creating S-shaped curves ($sigmoid$ functions) that output probabilities between $0$ and $1$.

## **Facts:**

**Derivative is simple**: $\frac{d(e^x)}{dx} = e^x$ (makes math easier).

**Inverse is $ln(x)$**: $ln(e^x) = x$ (natural log).

**$e$** gives us smooth, bounded outputs perfect for probabilities in classification problems.

# **Chain Rule**

$Given:$

**$h(x) = (x^2 + 1)^2$**

$Let:$

$u=x^2+1$

$Then:$

$h=u^2$

$The\space chain\space rule\space is:$

**$\frac{d h}{d x} = \frac{d h}{d u} . \frac{d u}{d x}$** 

$Solving\space the\space equation:$ 

- **$\frac{d h}{d u}   = u^2$ → $\frac{d h}{d u}  = 2u$ → $\frac{d h}{d u}  = 2(x^2+1)$ → $\frac{d h}{d u}   = 2x^2+2$.**
- $\frac{d h}{d x} = x^2+1$ → $\frac{d h}{d x} = 2x$.
- $\frac{dh}{d x} = (2x^2+2).(2x)$ → $\frac{dh}{d x} = 4x^3+4x$.

$Final\space Answer:$

$\boxed{
\frac
{dh}{dx} = 4x^3+4x
}$

# **The $Sigmoid$ Function Derivative**

$Given:$
$g(z) = \frac{1}{e^{-z}+1}$

$Let:$

$u=\frac{1}{e^{-z}+1}$ → $(e^{-z}+1)^{-1}$

$Then:$

$g(z) = u^{-1}$

$using\space The\space chain\space rule\space:$

**$\frac{d g(z)}{d z} = \frac{d g(z)}{d u} . \frac{d u}{d z}$** 

$Solving\space the\space equation:$ 

- $\frac{d g(z)}{d u}   = u^{-1}$→ $\frac{d g(z)}{d u}   = -u^{-2}$
- $\frac{d u}{d z} = e^{-z}+1$ → $\frac{d u}{d z} = -e^{-z}$
- $\frac{dg(z)}{d z} = -u^{-2}.-e^{-z}$ →
    - $\frac{dg(z)}{d z} = -(\frac{1}{(e^{-z}+1)^2}).-e^{-z}$→
    - $\frac{dg(z)}{d z}
    =
    \frac{1}{(e^{-z}+1)^2}
    .
    e^{-z}$ →
    - $\frac{dg(z)}{d z}
    =
    \frac{e^{-z}}{(e^{-z}+1)^2}$

$Final\space Answer:$

$\boxed{
\frac{dg(z)}{d z}
=
\frac{e^{-z}}{(e^{-z}+1)^2}

}$

$\text{we can simplified this more}:$

$\frac{e^{-z}}{(e^{-z}+1)^2}$ →
$\frac{1}{e^{-z}+1}
.
\frac{e^{-z}}{e^{-z}+1}$

$\frac{1}{e^{-z}+1}
.
\frac{e^{-z}}{e^{-z}+1}$
→ $\frac{1}{e^{-z}+1}
.
\frac{e^{-z}+1-1}{e^{-z}+1}$

$\frac{1}{e^{-z}+1}
.
\frac{e^{-z}+1-1}{e^{-z}+1}$
→ $\frac{1}{e^{-z}+1}
.
\frac{e^{-z}+1}{e^{-z}+1} -\frac{1}{e^{-z}+1}$

$\frac{1}{e^{-z}+1}
.
\frac{e^{-z}+1}{e^{-z}+1} -\frac{1}{e^{-z}+1}$→ $\frac{1}{e^{-z}+1}
.
1 -\frac{1}{e^{-z}+1}$

$\text{simplified version}:$
$\boxed{
\frac{1}{e^{-z}+1}
.
1 -\frac{1}{e^{-z}+1}
}$

**Rule Used:** The "Add and Subtract" identity (adding zero in a clever way).

**Reasoning:** In algebra, adding and then subtracting the same value does not change the expression's value. We add and subtract 1 in the numerator to create a term that matches the denominator, allowing for simplification.

$\text{in other form}:$ 

$\boxed{
\frac{dg(z)}{d z}
=
g(z).(1-g(z))
}$

# **Natural Logarithms ($\ln$)**

## Definition: The Inverse of Growth

The natural logarithm, denoted as $\ln(x)$, is the logarithm to the base $e$. While $ex$ calculates the amount of growth after a certain amount of time, $\ln(x)$ calculates the **time** required to reach a certain level of growth.

### **Formal Definition:**

$If\space e^y=x, then\space y=\ln(x).$

**Visualizing the Relationship:**
Because they are inverse functions, their graphs are reflections of each other across the line $y=x$.

![image.png](Recall%20Some%20Maths/image.png)

→ $\ln(x)$.

→ $e^x$.

---

## Key Algebraic Properties

For a Master's level understanding of ML foundations, you must be fluent in these three transformations, as they are used constantly to simplify "Log-Likelihood" equations.

| **Property** | **Formula** | **Why it matters in ML** |
| --- | --- | --- |
| **Product Rule** | $\ln(ab) = \ln(a) + \ln(b)$ | Turns multiplication of probabilities into addition. |
| **Quotient Rule** | $\ln(\frac{a}{b}) = \ln(a) - \ln(b)$ | Simplifies the math in $Softmax$ and Logistic functions. |
| **Power Rule** | $\ln(a^b) = b \cdot \ln(a)$ | Allows us to "pull down" exponents (like weights or counts). |

## The Calculus of $\ln(x)$

In calculus, the natural log is unique. Its derivative is the simplest possible reciprocal.

### **The Derivative:**

$\frac{d}{xd}\ln(x)=\frac{1}{x}$.

# good references:

[https://www.youtube.com/watch?v=kqVpPSzkTYA](https://www.youtube.com/watch?v=kqVpPSzkTYA)

[https://youtu.be/NKoJ3wZu6uE](https://youtu.be/NKoJ3wZu6uE)

[https://youtu.be/0T0QrHO56qg](https://youtu.be/0T0QrHO56qg)

[https://youtu.be/5HzVMZKk9pk](https://youtu.be/5HzVMZKk9pk)

[https://youtu.be/daUlTsnCNRQ](https://youtu.be/daUlTsnCNRQ)