# Lect#10 Overfitting

# What is overfitting?

A model is overfitted when it performs exceptionally well on the training data but poorly on new, unseen data.

![Screenshot 2026-01-25 at 2.43.16 PM.png](Lect#10%20Overfitting/Screenshot_2026-01-25_at_2.43.16_PM.png)

## Example

- **Image Classification:**
 Overfitting can occur when the model memorizes specific image details instead of learning general features.
- **Natural Language Processing**:
Overfitting can happen when the model focuses on specific word sequences instead of capturing semantic meaning.

## Real-World Examples

- **Image Classification**: A model that achieves perfect accuracy on training data but struggles to classify new images is likely overfitted.
- **Time Series Forecasting:** A model that fits the historical data perfectly but fails to predict future values accurately indicates overfitting.

## Understanding the Causes of Overfitting.

- **Model Complexity:** A model that is too simple, with insufficient parameters, cannot learn complex patterns in the data.
- **Insufficient Data:** Limited data might not provide enough information for the model to learn meaningful representations.
- **Overly Restrictive Regularization:** Excessive regularization can hinder the model's ability to learn.

## Detecting Overfitting

- **Performance Metrics:** Compare training and validation accuracy/loss. A significant gap indicates potential overfitting.
- **Cross-Validation:** Divide the data into multiple folds, train on different subsets, and evaluate on the remaining fold.

# Techniques to Prevent Overfitting

- Regularization:  L1 and L2 Regularization: These techniques add a penalty term to the loss function, discouraging the model from assigning large weights to input features.
    - L1 regularization: Encourages sparsity, meaning some weights become zero, effectively removing features.
    - L2 regularization: Prevents weights from growing too large, leading to a smoother decision boundary.
- Dropout: 
Randomly deactivate neurons: During training, randomly "dropout" a fraction of neurons. This prevents the model from relying too heavily on any particular neuron.
- Data Augmentation
Create new data: Apply random transformations to existing data to increase dataset size and diversity.
    - Image data: Rotation, flipping, cropping, color jittering.
    - Text data: Synonym replacement, back-translation.

---

# What is Underfitting?

Underfitting occurs when a model is too simple to capture the underlying patterns in the data. It results in poor performance on both training and test sets.

![Screenshot 2026-01-25 at 3.26.00 PM.png](Lect#10%20Overfitting/Screenshot_2026-01-25_at_3.26.00_PM.png)

## Example

- **Regression Problems:** Underfitting might lead to a model that consistently underpredicts or overpredicts values.
- **Classification Problems:** An underfitted model might assign the same class to all data points.

## Real-World Examples

- **Regression Problems:** A linear model used to predict complex non-linear relationships might suffer from underfitting.
- **Classification Problems:** A simple decision tree might be unable to capture complex decision boundaries, leading to underfitting.

## Understanding the Causes of Underfitting.

- **Model Complexity:** A model that is too simple, with insufficient parameters, cannot learn complex patterns in the data.
- **Insufficient Data:** Limited data might not provide enough information for the model to learn meaningful representations.
- **Overly Restrictive Regularization:** Excessive regularization can hinder the model's ability to learn.

## Detecting Underfitting

- **Performance Metrics:** Low accuracy or high error on both training and test sets suggests underfitting.
- **Cross-Validation:** Consistently low performance across different folds indicates underfitting.

## Techniques to Prevent Underfitting

- Increasing Model Complexity:
    - Add more layers: Increase the depth of the neural network.
    - Increase neurons per layer: Expand the capacity of each layer.
    - Try different architectures: Experiment with different neural network architectures (CNN, RNN, LSTM, etc.).
- Acquiring More Data:
    - Collect additional data: Increase the size of the training set.
    - Data Augmentation: Generate new training examples from existing data (if applicable).
- Reducing Regularization:
    - Lower regularization strength: Decrease the penalty on model complexity.
    - Remove or adjust regularization techniques: Experiment with different regularization methods or remove them entirely if necessary.
- Tuning Hyperparameters
    - Learning rate: Experiment with different learning rates to find the optimal value.
    - Optimizer: Try different optimization algorithms (Adam, RMSprop, etc.).
    - Batch size: Adjust the batch size to influence convergence speed.

## Activation Function methods

antion all you need