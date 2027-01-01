# Lect#7 Naive Bayesian

# Probability

***Probability*** is a branch of mathematics that deals with the occurrence of random events. It's essentially a measure of how likely something is to happen.

### Probability values always fall between $0$ and $1$.

$0:$ means the event is impossible.

$1:$ means the event is certain to happen.

<aside>
💡

Example:

$A =$ some future event, e.g., “it will rain tomorrow.”
$𝑃(𝐴) =$ the degree to which we believe that event A, if tested, will turn out to be true.

→ The probability of flipping a fair coin and getting heads is $\frac 1 2$ or $0.5$, meaning there's a$50\%$ chance of it happening.

→ The probability of rolling a $7$ on a standard six-sided die is $0$, as it's impossible.

</aside>

## The axioms of probability

- **Non-negativity**: For any event $A$, the probability of $A$ is greater than or equal to zero.
$P(A)\geq 0$.
- ***Normalization***: The probability of the sample space $S$ is equal to $1$.
$P(S)=1$.
- ***Additivity for Mutually Exclusive Events***: If $A$ and $B$ are mutually exclusive events (they cannot occur simultaneously), then the probability of $A$ or B occurring is the sum of their
individual probabilities.
$P(A \cup B)=P(A)+P(B)$.

## Random variables

A random variable is a function that assigns a numerical value to each outcome of a random experiment.

<aside>
💡

Example:

→ throw four dice, all different colors. $X =$ number of pips showing on the green die.

![Screenshot 2025-12-27 at 8.37.22 PM.png](Lect#7%20Naive%20Bayesian/Screenshot_2025-12-27_at_8.37.22_PM.png)

→ In this particular outcome, X=3.

→ In some other outcome, X would have taken a different value.

</aside>

## Notation: $𝑃(𝑋 = 𝑥)$

Capital letters are random variables. Small letters are values that the random variable might take.

<aside>
💡

“$𝑋 = 𝑥$” is an event. As such, it has a probability.

For example, we can talk about the probability $𝑃(𝑋 = 𝑥)$:

$P(X=x)=\frac16 \forall x \in \{ 1,2,3,4,5,6\}$

→ $\forall$ means “for all.” The equation above is shorthand for these six equations:

 $P(X=1)=\frac16 P(X=2)=\frac16 P(X=3)=\frac16 P(X=4)=\frac16 P(X=5)=\frac16 P(X=6)=\frac16$.

→ $𝑋$ is not an event, and it’s not a value; it’s a function. So $𝑃(𝑋)$ is NOT a number. Instead, $𝑃(𝑋)$ is a table, showing all of the values $𝑋$ might take, and the probabilities of each. For example:

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| $P(X=x)$ | $\frac16$ | $\frac16$ | $\frac16$ | $\frac16$ | $\frac16$ | $\frac16$ |
</aside>

## Joint probability

$𝑃(𝐴\cap 𝐵)$ is the probability that both event $A$ and event $B$ happen. This is called their joint probability.

<aside>
💡

Example:

$A =$ “it will rain tomorrow”.

$B =$ “it will snow tomorrow”.

$𝑃(𝐴\cap 𝐵)$ = probability that it will both snow and rain.

</aside>

## Conditional probability

$𝑃(𝐵|𝐴)$ is the probability that event $B$ happens, given that event $A$ happens. This is called the conditional probability of $B$ given $A$.

<aside>
💡

Example:

$A =$ “it will rain tomorrow”.
$B =$ “it will snow tomorrow”.

$P(𝐵|𝐴)=$  probability that it will snow, given that it rains.

</aside>

$𝑃(𝑋, 𝑌)$ is the joint probability distribution over all possible outcomes $𝑃(𝑋 = 𝑥, 𝑌 = 𝑦)$.

$𝑃(𝑋|𝑌)$ is the conditional probability distribution of outcomes $𝑃(𝑋 = 𝑥|𝑌 = 𝑦)$.

$𝑃(𝑋 = 𝑥|𝑌 = 𝑦) = \frac{𝑃( 𝑋 = 𝑥, 𝑌 = 𝑦)}{𝑃( 𝑌 = 𝑦)}$  .

---

# Bayes’ Theorem

Bayes' theorem is a mathematical formula that calculates the probability of an event occurring based on prior knowledge of conditions that might be related to the event.

$P(A|B)=\frac{P(B|A) \times P(A)}{P(B)}$

$where$,

$P(A|B):$ conditional probability of event $A$ occurring given that event $B$ has occurred.

$P(B|A):$ the probability of event $B$ occurring given that event $A$ has already occurred.

$P(A):$ prior probability of event $A$, before considering any new evidence.

$P(B):$ probability of event $B$.

---

# Naive Bayes Classifier

Naive Bayes classifier is a type of ***probabilistic classifier*** that makes predictions ***based on Bayes’ theorem***.

It calculates the probability of a data point belonging to each class based on the observed features, then predicts the class with the highest probability as the final prediction.

It widely used in various machine learning tasks, particularly in text classification and sentiment analysis.

## Math behind Naive Bayes Algorithm

Given a features vector $X=(x1,x2,…,xn)$ and a class variable $y$, Bayes Theorem states that:

$P(y|X)=\frac{P(X|y) \times P(y)}{P(X)}$

We’re interested in calculating the posterior probability $P(y | X)$ from the likelihood $P(X | y)$ and prior probabilities $P(y),P(X)$.

Using the chain rule, the likelihood $P(X |y)$ can be decomposed as:

$P(X|y)=P(x_1,x_2,\dots,x_n|y) = P(x_1|x_2,x_3,\dots,x_n)\times P(x_2|x_3,\dots,x_n) \dots P(x_n|y)$.

Because of the Naive’s conditional independence assumption, the conditional probabilities are independent of each other.

$P(X|y) = P(x_1|y)\times P(x_2|y) \dots P(x_n|y).$

Using conditional independence, we have:

$P(y|X) = \frac{P(x_1|y)\times P(x_2|y) \dots P(x_n|y) \times P(y)}{P(x_1) \times P(x_2) \dots P(X_n)}.$

As denominator remains constant for all values, the posterior probability can then be:

$P(y|x_1,\dots,x_n) \prod_{i=1}^{n} P(x_i|y) \darr$.

$\hat{y}=\arg\max_yP(y)\prod_{i=1}^nP(x_i|y)$.

---

# Example

Consider a fictional dataset that describes the weather conditions for playing a game of golf.

| Day | Outlook | Temp | Humidity | Wind | Play Tennis |
| --- | --- | --- | --- | --- | --- |
| D1 | Rain | Hot | High | False | No |
| D2 | Rain | Hot | High | True | No |
| D3 | Overcast | Hot | High | False | Yes |
| D4 | Sunny | Mild | High | Flase | Yes |
| D5 | Sunny | Cool | Normal | Flase | Yes |
| D6 | Sunny | Cool | Normal | True | No |
| D7 | Overcast | Cool | Normal | True | Yes |
| D8 | Rain | Mild | High | Flase | No |
| D9 | Rain | Cool | Normal | Flase | Yes |
| D10 | Sunny | Mild | Normal | Flase | Yes |
| D11 | Rain | Mild | Normal | True | Yes |
| D12 | Overcast | Mild | High | True | Yes |
| D13 | Overcast | Hot | Normal | Flase | Yes |
| D14 | Sunny | Mild | High | True | No |