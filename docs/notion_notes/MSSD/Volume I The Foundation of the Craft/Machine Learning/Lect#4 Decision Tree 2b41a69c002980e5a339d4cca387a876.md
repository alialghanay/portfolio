# Lect#4 Decision Tree

# Whats is Decision trees?

Decision trees are a type of machine-learning algorithm that can be used for both classification and regression tasks.
They work by learning simple decision rules inferred from the data features.

These rules can then be used to predict the value of the target variable for new data samples.

Decision trees are represented as tree structures.

- Each internal node corresponds to a test on an attribute.
- Each branch corresponds to the result of the test.
- Each leaf node corresponds to a class label or a continuous value.
    
    ![Screenshot 2025-12-21 at 9.46.21 PM.png](Lect#4%20Decision%20Tree/Screenshot_2025-12-21_at_9.46.21_PM.png)
    
- Root Node. Represents the entire dataset and the initial decision to be made.
- Internal Nodes. Represent decisions or tests on attributes. Each internal node has one or more branches.
- Branches. Represent the outcome of a decision or test, leading to another node.
- Leaf Nodes. Represent the final decision or prediction. No further splits occur at these
nodes.

## How Decision Trees Work ?

- Selecting the Best Attribute.
- Splitting the Dataset.
- Repeating the Process.

# Metrics for Splitting

## Entropy

Measures the amount of uncertainty or impurity in the dataset $S$.

$\boxed{
Entropy = - \sum_{i=1}^np_i\log_2(p_i)
}$

where :
$p_i:$ is the probability of an instance being classified into a particular class.

other form :
$Entropy(S) = -P_{(+ve)}\log_2P_{(+ve)}-P_{(-ve)}\log_2P_{(-ve)}$

<aside>
💡

Note:
$Entropy([P_{(+ve)},P_{(-ve)}])=0 \space if \space \text{Either} \begin{cases}
P_{(+ve)} 
\\
P_{(-ve)}
\end{cases}

= 0$

$Entropy([P_{(+ve)},P_{(-ve)}])=1 \space if \space P_{(+ve)}=P_{(-ve)}$

</aside>

## Information Gain

Measures the reduction in entropy after a dataset $S$ is split on an attribute $A$.
$\boxed{
Gain(S,A) \equiv H(S)-\sum_{v\in Valuse(A)} \frac {|S_v|} {S} H(S_v)
}$

where,
$Values(A):$ is the set of all possible values for attribute $A$, 
$S_v:$ is the subset of $S$, for which attribute $A$ has value $v$.

$H(S) :$ the Entropy.

---

# Example:

Consider The Learning task represented by the data in the following table, here the Play Tennis attribute is to be predicted based on the other attributes. 

| Day | Outlook | Temp | Humidity | Wind | Play Tennis |
| --- | --- | --- | --- | --- | --- |
| D1 | Sunny | Hot | High | Weak | No |
| D2 | Sunny | Hot | High | Strong | No |
| D3 | Overcast | Hot | High | Weak | Yes |
| D4 | Rain | Mild | High | Weak | Yes |
| D5 | Rain | Cool | Normal | Weak | Yes |
| D6 | Rain | Cool | Normal | Strong | No |
| D7 | Overcast | Cool | Normal | Strong | Yes |
| D8 | Sunny | Mild | High | Weak | No |
| D9 | Sunny | Cool | Normal | Weak | Yes |
| D10 | Rain | Mild | Normal | Weak | Yes |
| D11 | Sunny | Mild | Normal | Strong | Yes |
| D12 | Overcast | Mild | High | Strong | Yes |
| D13 | Overcast | Hot | Normal | Weak | Yes |
| D14 | Rain | Mild | High | Strong | No |

### table Summary

| Attribute | Value | $P_{(+ve)}$ | $P_{(-ve)}$ | $v$ |
| --- | --- | --- | --- | --- |
| Outlook | Sunny | 2 | 3 | 5 |
| Outlook | Overcast | 4 | 0 | 4 |
| Outlook | Rain | 3 | 2 | 5 |
| Temp | Hot | 2 | 2 | 4 |
| Temp | Mild | 4 | 2 | 6 |
| Temp | Cool | 3 | 1 | 4 |
| Humidity | High | 4 | 3 | 7 |
| Humidity | Normal | 6 | 1 | 7 |
| Wind | Weak | 6 | 2 | 8 |
| Wind | Strong | 3 | 3 | 6 |

### First we calculate the Entropy($S$) :

$P_{(+ve)} = 9, P_{(-ve)} = 5, S_{total\space raws}=14$

$Entropy(S) = -\frac{9}{14}\log_2\frac{9}{14}-\frac{5}{14}\log_2\frac{5}{14}$ → $0.94$

### then we calculate the Entropy($S_v$):

- $A_{Outlook}$:
    - $P_{sunny}=[\frac{2}{5}^{+},\frac{3}{5}^{-}]$
    - $P_{overcast}=[\frac{4}{4}^{+},\frac{0}{4}^{-}]$
    - $P_{sunny}=[\frac{3}{5}^{+},\frac{2}{5}^{-}]$

$Entropy(S_{sunny})= 
-\frac{2}{5}\log_2\frac{2}{5}-\frac{3}{5}\log_2\frac{3}{5}$ → $0.97$

$Entropy(S_{overcasr})= 
-\frac{0}{4}\log_2\frac{0}{4}-\frac{4}{4}\log_2\frac{4}{4}$→ $0$

$Entropy(S_{overcasr})= 
-\frac{3}{5}\log_2\frac{3}{5}-\frac{2}{5}\log_2\frac{2}{5}$ → 0.97

- $A_{temp}:$
    - $P_{Hot}=[\frac{2}{4}^{+},\frac{2}{4}^{-}]$
    - $P_{Mild}=[\frac{4}{6}^{+},\frac{2}{6}^{-}]$
    - $P_{Cool}=[\frac{3}{4}^{+},\frac{1}{4}^{-}]$

$Entropy(S_{hot})= 
-\frac{2}{4}\log_2\frac{2}{4}-\frac{2}{4}\log_2\frac{2}{4}$→$1$

$Entropy(S_{mild})= 
-\frac{4}{6}\log_2\frac{4}{6}-\frac{2}{6}\log_2\frac{2}{6}$→ $0.92$

$Entropy(S_{Cool})= 
-\frac{3}{4}\log_2\frac{3}{4}-\frac{1}{4}\log_2\frac{1}{4}$→$0.81$

- $A_{humidity}:$
    - $P_{High}=[\frac{4}{7}^{+},\frac{3}{7}^{-}]$
    - $P_{Normal}=[\frac{6}{7}^{+},\frac{1}{7}^{-}]$

$Entropy(S_{high})=
-\frac{4}{7}\log_2\frac{4}{7}-\frac{3}{7}\log_2\frac{3}{7}$→ $0.96$

$Entropy(S_{Normal})=
-\frac{6}{7}\log_2\frac{6}{7}-\frac{1}{7}\log_2\frac{1}{7}$→$0.59$

- $A_{Wind}:$
    - $P_{Weak}=[\frac{6}{8}^{+},\frac{2}{8}^{-}]$
    - $P_{Strong}=[\frac{3}{6}^{+},\frac{3}{6}^{-}]$

$Entropy(S_{Weak})=
-\frac{6}{8}\log_2\frac{6}{8}-\frac{2}{8}\log_2\frac{2}{8}$→$0.81$

$Entropy(S_{Strong})=
-\frac{3}{6}\log_2\frac{3}{6}-\frac{3}{6}\log_2\frac{3}{6}$→$1$

### now calculate the information gain:

- $Gain(S, Outlook) = Entropy(S) - \frac{5}{14} Entropy(S_{sunny}) - \frac{4}{14}Entropy(S_{Overcast}) -  \frac{5}{14}Entropy(S_{Rain})$:
    - $0.94 - \frac{5}{14}\cdot0.97 - \xcancel{\frac{4}{14}\cdot0} - \frac{5}{14} \cdot0.97 =$
    - $0.247$
- $Gain(S, Temp) = Entropy(S) - \frac{4}{14} Entropy(S_{Hot}) - \frac{6}{14}Entropy(S_{Mild}) -  \frac{4}{14}Entropy(S_{Cool}):$
    - $0.94 - \frac{4}{14}\cdot1 - \frac{6}{14}\cdot0.92 - \frac{4}{14}\cdot0.81 =$
    - $0.028$
- $Gain(S, Humidity) = Entropy(S) - \frac{7}{14} Entropy(S_{High}) - \frac{7}{14}Entropy(S_{Normal}):$
    - $0.94 - \frac{7}{14}\cdot 0.96 - \frac{7}{14}\cdot 0.59=$
    - $0.164$
- $Gain(S, Wind) = Entropy(S) - \frac{8}{14} Entropy(S_{Weak}) - \frac{6}{14}Entropy(S_{Strong}):$
    - $0.94 - \frac{8}{14}\cdot0.81 - \frac{6}{14}\cdot1=$
    - $0.048$

### Pick the highest gain attribute:

as we see the root node is with the grater information gain value which is **outlook** :

![image.png](Lect#4%20Decision%20Tree/image.png)

as we see the overcast values is always yes so, in overcast branch is always leads to yes!

### sub-trees:

- **Sunny Tree:**

| Day | Outlook | Temp | Humidity | Wind | Play Tennis |
| --- | --- | --- | --- | --- | --- |
| D1 | Sunny | Hot | High | Weak | No |
| D2 | Sunny | Hot | High | Strong | No |
| D8 | Sunny | Mild | High | Weak | No |
| D9 | Sunny | Cool | Normal | Weak | Yes |
| D11 | Sunny | Mild | Normal | Strong | Yes |
- **Rainy Tree:**

| Day | Outlook | Temp | Humidity | Wind | Play Tennis |
| --- | --- | --- | --- | --- | --- |
| D4 | Rain | Mild | High | Weak | Yes |
| D5 | Rain | Cool | Normal | Weak | Yes |
| D6 | Rain | Cool | Normal | Strong | No |
| D10 | Rain | Mild | Normal | Weak | Yes |
| D14 | Rain | Mild | High | Strong | No |

### Repeat the same thing for sub-trees till we get the tree.

- **Sunny Tree Table Summary knowing $Entropy(S) = -\frac{2}{5}\log_2\frac{2}{5}-\frac{3}{5}\log_2\frac{3}{5} → 0.971$:**

| Attribute | Value | $P_{(+ve)}$ | $P_{(-ve)}$ | $v$ | $Entropy(S_v)$ | $Gain(A,S)$ |
| --- | --- | --- | --- | --- | --- | --- |
| Temp | Hot | 0 | 2 | 2 | 0 | 0.571 |
| Temp | Mild | 1 | 1 | 2 | 1 | 0.571 |
| Temp | Cool | 1 | 0 | 1 | 0 | 0.571 |
| Humidity | High | 3 | 0 | 3 | 0 | 0.971 |
| Humidity | Normal | 2 | 0 | 2 | 0 | 0.971 |
| Wind | Weak | 1 | 2 | 3 | 0.918 | 0.02 |
| Wind | Strong | 1 | 1 | 2 | 1 | 0.02 |

![image.png](Lect#4%20Decision%20Tree/d1a7bd0e-adbb-4d69-90b9-b5b19a62a443.png)

- **Rainy Tree Table Summary knowing $Entropy(S) = -\frac{2}{5}\log_2\frac{2}{5}-\frac{3}{5}\log_2\frac{3}{5} → 0.971$:**

| Attribute | Value | $P_{(+ve)}$ | $P_{(-ve)}$ | $v$ | $Entropy(S_v)$ | $Gain(A,S)$ |
| --- | --- | --- | --- | --- | --- | --- |
| Temp | Mild | 2 | 1 | 3 | 0.918 | 0.02 |
| Temp | Cool | 1 | 1 | 2 | 1 | 0.02 |
| Humidity | High | 1 | 1 | 2 | 1 | 0.02 |
| Humidity | Normal | 2 | 1 | 3 | 0.918 | 0.02 |
| Wind | Weak | 3 | 0 | 3 | 0 | 0.971 |
| Wind | Strong | 2 | 0 | 2 | 0 | 0.971 |

### Final Decision Tree:

![image.png](Lect#4%20Decision%20Tree/image%201.png)

# Good Reference:

[https://www.youtube.com/watch?v=E4HFVAjhQWQ](https://www.youtube.com/watch?v=E4HFVAjhQWQ)

[Decision Tree Play Tennis Example Step by Step](Lect#4%20Decision%20Tree/Decision_Tree_(1).pdf)