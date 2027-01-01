# Lect#8 Neural Networks

# Neural Networks

Artificial neural networks are a class of machine learning models that are inspired by biological neurons and their connectionist nature.

Is used to achieve more complex models through connecting simpler components together.

![Screenshot 2025-12-29 at 6.00.00 PM.png](Lect#8%20Neural%20Networks/Screenshot_2025-12-29_at_6.00.00_PM.png)

<aside>
💡

### The Human Neuron

**Dendrites**: They are tree like structural networks made up to nerve fibers. They are connected to soma or cell body.
They carry the action potentials of human brain which is the Electroencephalogram.

**Axon**: It is a single long connection extending from the cell body. It carries signals from the neuron.

**Synapse**: It is a small bulb like structure at the ends of each fine strands of the axon. Each neuron introduces its signals to other with the help of the synapse.

![Screenshot 2025-12-29 at 6.01.38 PM.png](Lect#8%20Neural%20Networks/Screenshot_2025-12-29_at_6.01.38_PM.png)

</aside>

---

# Artificial Neural Network

- Simplified approximation of how the brain works.
- Features used as input to an initial set of artificial neurons.
- Output of artificial neurons used as input to others.
- Output of the network used as prediction.
    
    ![Screenshot 2025-12-29 at 6.03.25 PM.png](Lect#8%20Neural%20Networks/Screenshot_2025-12-29_at_6.03.25_PM.png)
    

## The Perceptron

It is a type of linear classifier, i.e. a classification algorithm that makes its predictions based on a linear predictor function combining a set of weights with the feature vector.

![Screenshot 2026-02-03 at 6.30.58 PM.png](Lect#8%20Neural%20Networks/Screenshot_2026-02-03_at_6.30.58_PM.png)

![Screenshot 2026-02-03 at 6.31.20 PM.png](Lect#8%20Neural%20Networks/Screenshot_2026-02-03_at_6.31.20_PM.png)

![Screenshot 2026-02-03 at 6.31.43 PM.png](Lect#8%20Neural%20Networks/Screenshot_2026-02-03_at_6.31.43_PM.png)

### Key Components of a Perceptron.

- **Input Features**: These are the characteristics or attributes of the input data.
- **Weights**: Each input feature is associated with a weight, which determines its significance in influencing the perceptron’s output.
- **Summation Function**: This function calculates the weighted sum of the inputs.
- **Activation Function**: The weighted sum is passed through an activation function, typically a step function, to produce the output.
- **Bias**: An additional parameter that allows the model to make adjustments independent of the input
    
    ![Screenshot 2026-02-03 at 6.33.40 PM.png](Lect#8%20Neural%20Networks/Screenshot_2026-02-03_at_6.33.40_PM.png)
    

## Activation Function

An activation function in the context of neural networks is a mathematical function applied to the output of a neuron.

![Screenshot 2026-02-03 at 6.34.32 PM.png](Lect#8%20Neural%20Networks/Screenshot_2026-02-03_at_6.34.32_PM.png)

## Importance of Activation Functions

The purpose of an activation function is to introduce non-linearity into the model, allowing the network to learn and represent complex patterns in the data.

![Screenshot 2026-02-03 at 6.35.22 PM.png](Lect#8%20Neural%20Networks/Screenshot_2026-02-03_at_6.35.22_PM.png)

- The purpose of an activation function is to introduce non-linearity into the model, allowing the network to learn and represent complex patterns in the data.
    
    ![Screenshot 2026-02-03 at 6.36.07 PM.png](Lect#8%20Neural%20Networks/Screenshot_2026-02-03_at_6.36.07_PM.png)
    

# Example:

we have $w_0(bias)=1$ and $w^T=
\begin{bmatrix}
3
\\
-2
\end{bmatrix}$ using $sigmod$ Activation Function and Assume we have input: $X=
\begin{bmatrix}
-1
\\
2
\end{bmatrix}$
. what is the forward-propagation and back-propagation.