# Lect#9 Evaluation Metrics in Machine Learning

# Importance of Performance Metrics

Performance metrics are used in a wide range of machine learning tasks, including classification, regression, clustering, and recommendation systems.

They aid in assessing model performance across different domains, such as healthcare, finance, marketing, and natural language processing.

Performance metrics quantify the quality of predictions made by machine learning models.

They provide actionable insights for model evaluation, comparison, and improvement.

# Confusion Matrix (in classification)

A confusion matrix is a matrix that summarizes the performance of a machine learning model on a set of test data.

It is a means of displaying the number of accurate and inaccurate instances based on the model’s predictions.

It is often used to measure the performance of classification models, which aim to predict a categorical label for each input instance.

Each cell in the confusion matrix represents an evaluation factor. Let’s understand these factors one by one:

- **True Positive(TP)** signifies how many positive class samples your model predicted correctly.
- **True Negative(TN)** signifies how many negative class samples your model predicted correctly.
- **False Positive(FP)** signifies how many negative class samples your model predicted incorrectly. This factor represents Type-I error in statistical nomenclature.
- **False Negative(FN)** signifies how many positive class samples your model predicted incorrectly. This factor represents Type-II error in statistical nomenclature.

| # | **Positive** | **Negative** |
| --- | --- | --- |
| True | **True Positive(TP)** | **True Negative(TN)** |
| False | **False Positive(FP)** | **False Negative(FN)** |

![Screenshot 2026-01-18 at 3.24.19 PM.png](Lect#9%20Evaluation%20Metrics%20in%20Machine%20Learning/Screenshot_2026-01-18_at_3.24.19_PM.png)

## Key Performance Metrics

### Accuracy

$Accuracy = \frac{TP + TN}{TP + FP + FN + TN}$

### Precision

Precision measures the proportion of true positive predictions among all positive predictions made by the model.

In precision, our focus is to increase $TP$ and to decrease $FP$.

$Precision = \frac{TP}{TP+FP}$

### Recall

Recall measures the proportion of true positive predictions among all actual positive instances in the dataset.
In recall, our focus is to increase $TP$ and to decrease $FN$. 

$Recall
= \frac{TP}{TP+FN}$

### $F1$ Score

$F1 Score = 2 \times \frac{Precision \times Recall}{Precision + Recall}$

### **$F_\beta$ Score**

The F-beta score is a weighted harmonic mean of precision and recall, where the parameter beta controls the balance between precision and recall.

$F_\beta = (1+\beta^2) \times \frac{Precision \times Recall}{(\beta^2 \times Precision) + Recall}$

**Where Beta (β)** is a parameter that controls the **importance of Recall relative to Precision** in the **$F_βscore$.**

- **$β > 1$** → Recall is more important than Precision
- **$β < 1$** → Precision is more important than Recall
- **$β = 1$** → Precision and Recall are equally important (**F1 score**)

### **Why Beta Matters**

Beta allows you to adapt the evaluation metric based on the **cost of errors**:

- Higher $β$ reduces **false negatives**
- Lower $β$ reduces **false positives**

### **Common Values**

- **F0.5** → Precision-focused
- **F1** → Balanced
- **F2** → Recall-focused

<aside>
💡

**Simple Rule**
**Increase β when missing positives is costly, decrease β when false alarms are costly.**

</aside>

---

# Example

A model is developed to identify an email as spam or not spam, let’s create a hypothetical dataset where spam is Positive and not spam is Negative. We have the following data:

- Amongst the 200 emails, 80 emails are actually spam in which the model correctly
identifies 60 of them as spam (TP).
- Amongst the 200 emails, 120 emails are not spam in which the model correctly identifies 100 of them as not spam (TN).
- Amongst the 200 emails, the model incorrectly identifies 20 non-spam emails as spam (FP).
- Amongst the 200 emails, the model misses 20 spam emails and identifies them as non-spam (FN).

## The Confusion Matrix

| Actual / Predicted  | Spam (Pos) | Not Spam (Neg) |
| --- | --- | --- |
| Spam (pos) | 60 (TP) | 20 (FN) |
| Not Spam (Neg) | 20 (FP) | 100 (TN) |

## The Confusion Matrix tell us:

- The True Positives and True Negatives indicate accurate predictions.
- The False Positives indicate the model incorrectly predicted the positive class.
- The False Negatives indicate the model failed to identify and predict the positive class.

### Using this confusion matrix, we can calculate the different metrics:

Accuracy, Recall/Sensitivity, Precision, and the F1 Score.

$Accuracy = \frac{TP + TN}{TP + FP + FN + TN}$

$= \frac{60 + 100}{60 + 20 + 20 + 100} = \frac{160}{200}=0.8$

$Recall
= \frac{TP}{TP+FN}$

$= \frac{60}{60+20}=\frac{6}{8}=0.75$

$Precision = \frac{TP}{TP+FP}$

$= \frac{60}{60+20}=\frac{6}{8}=0.75$

$F1 Score = 2 \times \frac{Precision \times Recall}{Precision + Recall}$

$F1 Score = 2 \times \frac{0.75 \times 0.75}{0.75 + 0.75} = 2$