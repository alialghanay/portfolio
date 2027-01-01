# Lect#6 K Nearest Neighbors

The K-Nearest Neighbors (KNN) algorithm is a supervised machine learning method used for classification and regression problems.

## Intuition Behind KNN Algorithm

If we plot these points on a graph, we may be able to locate some clusters or groups. Now, given an unclassified point, we can assign it to a group by observing what group its nearest neighbors belong to. This means a point close to a cluster of points classified as ‘Red’ has a higher probability of getting classified as ‘Red’.

![Screenshot 2025-12-27 at 5.28.15 PM.png](Lect#6%20K%20Nearest%20Neighbors/Screenshot_2025-12-27_at_5.28.15_PM.png)

## Why do we need a KNN algorithm?

- (K-NN) algorithm is primarily used for its simplicity and ease of
implementation.
- It can also handle both numerical and categorical data, making it a flexible choice for various types of datasets in classification and regression tasks.
- It is a non-parametric method that makes predictions based on the similarity of data points in a given dataset.
- K-NN is less sensitive to outliers compared to other algorithms.

# How K-Nearest Neighbor Algorithm Works?

- The K-NN algorithm works by finding the K nearest neighbors to a given data point based on a distance metric.
- The class or value of the data point is then determined by the majority vote or average of the K neighbors.

## Distance Metrics Used in KNN Algorithm

To determine the closest groups or the nearest points for a query point we need some metric. We use below distance metrics:

### Euclidean Distance.

It is the cartesian distance between the two points which are in the hyperplane.

$distance(x, X_i)=\sqrt{\sum_{j=1}^{d}{(x_j-X_{ij})^{2}}}$

![Screenshot 2025-12-27 at 5.34.36 PM.png](Lect#6%20K%20Nearest%20Neighbors/Screenshot_2025-12-27_at_5.34.36_PM.png)

### Manhattan Distance.

This metric is calculated by summing the absolute difference between the coordinates of the points in n-dimensions.

$d(x,y)=\sum_{i=1}^{n}{\rvert x_i-y_i \lvert}$

## Workings of KNN algorithm

- KNN algorithm operates on the principle of similarity.
- It predicts the label or value of a new data point by considering the labels or values of its K nearest neighbors in the training dataset.

![Screenshot 2025-12-27 at 5.37.21 PM.png](Lect#6%20K%20Nearest%20Neighbors/Screenshot_2025-12-27_at_5.37.21_PM.png)

# K-Nearest Neighbor Method

To classify a new data point $x$, we examine the k-closest training data point $x$ and assign the object to the most frequently occurring class.

![Screenshot 2025-12-27 at 5.39.06 PM.png](Lect#6%20K%20Nearest%20Neighbors/25f3c65c-f6c1-450d-890c-76e14bb65928.png)

## Steps of KNN algorithm

1. Selecting the optimal value of K.
K represents the number of nearest neighbors that needs to be considered while making pre.
2. Calculating distance.
Distance is calculated between each of the data points in the dataset and target point.
3. Finding Nearest Neighbors.
The k data points with the smallest distances to the target point are the nearest neighbors.
4. Voting for Classification or Taking Average for Regression.
    1. In the classification problem, the class with the most occurrences among the neighbors becomes the predicted class for the target data point.
    2. In the regression problem, the class label is calculated by taking average of the target values of K nearest neighbors. The calculated average value becomes the predicted output for the target data point.

## Weighted K Nearest Neighbor

In this approach, instead of treating all k-nearest neighbors equally, we assign different weights to them based on their distance from the query point.

### Steps involved in weighted k-NN:

1. Calculate the distance between the new data point and all data points in the training dataset.
2. Select the k-nearest data points.
3. Assign a weight to each of the k-nearest neighbors inversely proportional to their distance from the query point. This means, closer neighbors get higher weights, while farther neighbors get lower weights.
4. For classification tasks, when determining the predicted class, the contributions of neighbors are scaled by their weights. Closer neighbors have a stronger influence on the prediction.

---

# Example (without a weight ):

Suppose we have height, weight and T-shirt size of some customers and we need to predict the T-shirt size of a new customer given only height and weight information we have. Data including height, weight and T-shirt size information is shown table.

| Height (in cm) | Weight (in kg) | T shirt size |
| --- | --- | --- |
| 158 | 58 | S |
| 158 | 59 | S |
| 158 | 63 | S |
| 160 | 59 | S |
| 160 | 60 | S |
| 163 | 60 | S |
| 163 | 61 | S |
| 160 | 64 | L |
| 163 | 64 | L |
| 165 | 61 | L |
| 165 | 62 | L |
| 165 | 65 | L |
| 168 | 62 | L |
| 168 | 63 | L |
| 168 | 66 | L |
| 170 | 63 | L |
| 170 | 64 | L |
| 170 | 68 | L |

for new $x_{(h, w)}=(161, 61)$

and using Google Sheet:

[KNN Example](https://docs.google.com/spreadsheets/d/1kdYoXuvHCKvfgf0YU1_Go7mKxC-mD1W3kb_1dts7KZg/edit?usp=drivesdk)

the formula used i google sheet to calculate the Distance:

```xml
=SQRT(POW(<cell-h-target>-<cell-h-row>,2)+POW(<cell-w-target>-<cell-w-row>,2))
```

representing:

 $distance(x, X_i)=\sqrt{\sum_{j=1}^{d}{(x_j-X_{ij})^{2}}}$

giving us results (after sorting form A-z):

| Height (in cm) | Weight (in kg) | T shirt size | Distance |
| --- | --- | --- | --- |
| 160 | 60 | S | 1.414213562 |
| 163 | 61 | S | 2 |
| 160 | 59 | S | 2.236067977 |
| 163 | 60 | S | 2.236067977 |
| 160 | 64 | L | 3.16227766 |
| 158 | 59 | S | 3.605551275 |
| 158 | 63 | S | 3.605551275 |
| 163 | 64 | L | 3.605551275 |
| 165 | 61 | L | 4 |
| 165 | 62 | L | 4.123105626 |
| 158 | 58 | S | 4.242640687 |
| 165 | 65 | L | 5.656854249 |
| 168 | 62 | L | 7.071067812 |
| 168 | 63 | L | 7.280109889 |
| 168 | 66 | L | 8.602325267 |
| 170 | 63 | L | 9.219544457 |
| 170 | 64 | L | 9.486832981 |
| 170 | 68 | L | 11.40175425 |
|  |  |  |  |
| 161 | 61 |  |  |

if the $K=5$  then the first five is:

| s | Height (in cm) | Weight (in kg) | T shirt size | Distance |
| --- | --- | --- | --- | --- |
| 1 | 160 | 60 | S | 1.414213562 |
| 2 | 163 | 61 | S | 2 |
| 3 | 160 | 59 | S | 2.236067977 |
| 4 | 163 | 60 | S | 2.236067977 |
| 5 | 160 | 64 | L | 3.16227766 |

and this tell us that $x_{(h, w)}=(161, 61)$ most likely is T shirt of size S.