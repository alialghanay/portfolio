# Lect#2 Essential Mathematics and the Geometry of 2-Space and 3-Space

Let $\mathbf{u} = (3, 4)$ and $\mathbf{v} = (1, 2)$.

# Architectural Philosophy & The Implementation Principle

The chapter establishes a fundamental operational strategy for graphics engineers: matrix transformations, vector mathematics, and geometric sets should not be viewed purely as abstract formulas, but as actionable algorithms.

- **The Implementation Principle:** *If you understand a mathematical process well enough, you can write a program that executes it.* Translating mathematical constructs into reusable code functions eliminates the need to continuously re-analyze low-level operational details.

# Typographical Mechanics & Set Notation

To preserve strict separation between various spatial data models, standard notations are enforced:

- **Scalars:** Variable indices or entries are italicized lowercase letters ($i,xi$).
- **Vectors & Matrices:** General vectors are lowercase boldface ($u,v$); matrices are uppercase boldface ($A,M$).
- **Sets:** Described using capital letters. Universal sets use specific bold weights: R (real numbers), $C$ (complex numbers), and $R0+$ (non-negative real numbers).
- **Cartesian Products:** Denoted as $B×C={(b,c):b∈B,c∈C}$. Multi-dimensional coordinate spaces are generated via $n$-fold products ($R2,R3,Rn$).

# Function Classification & Coordinate Systems

The text highlights structural properties of mappings ($f:Domain→Codomain$):

- **Surjective (Onto):** The function maps elements such that the generated values encompass the entire codomain.
- **Injective (One-to-One):** No two distinct domain elements map to the exact same codomain value.
- **Bijective:** A function that is both injective and surjective, guaranteeing the existence of a unique inverse function ($f−1$) that completely unwinds the mapping.
- **The `atan2(y, x)` Function:** While traditional inverse tangents ($tan−1(u)$) are limited to the open interval ($−π/2,π/2$) and require manual case checks, the two-argument function $θ=atan2(y,x)$ maps coordinates directly to their true spatial angle within the full $(−π,π]$ range, keeping track of signs across all quadrants.
- **Coordinate Invariance:** Physical spatial properties (such as whether a point intersects a line) are geometric realities that exist completely independent of any chosen coordinate framework. While changing a coordinate frame alters the raw numerical values of a point's coordinates, the structural intersections remain valid across all systems.

# Affine Geometry & Coordinate Operations

Arbitrary coordinate modifications do not always yield geometrically valid results. For instance, dividing raw point coordinates by two shifts the resulting location based entirely on where the origin is placed, making it coordinate-dependent.

- **Affine Combinations:** To maintain coordinate-system invariance, point combinations must restrict their scaling coefficients to sum exactly to one $(α+β=1)$.
- **Mathematical Proof:** An affine combination $αP+βQ$ is defined structurally as:

$$
P+β(Q−P)
$$

Because ($Q−P$) resolves into a spatial displacement vector, scaling it and adding it to the reference point P yields a predictable coordinate location regardless of origin placement.

- **Parametric Line Equations:** Restricting the scalar parameter to a bounded domain $t∈[0,1]$ outlines a strict line segment between two coordinates:

$$
γ(t)=(1−t)P+tQ
$$

# Vectors

The term “vector” gets used in many fields to mean many things.

For now, we’ll content ourselves with one particular type of vector, a **coordinate vector,** which is simply a list of real numbers.

An $*n-vector*$ is a list of $*n$* numbers; we’ll write these between square brackets, organized vertically:

$$
\begin{bmatrix}
    x  \\
    y  \\
    z  
\end{bmatrix}
$$

for example, is a 3-vector. A generalization of this notion is that of **matrices,** which are doubly indexed lists of real numbers, named by the number of rows and the number of columns. Thus,

$$
\begin{bmatrix}
    x_{1,1} && x_{1,2}  \\
    y_{2,1} && y_{2,2}  \\
    z_{3,1} && z_{3,2}  
\end{bmatrix}
$$

is a 3 by 2 (often written $3 ×2$) matrix. Entries of the matrix are indicated by subscripts, with the row index first;

if $*A$* is a matrix, then $*a_{ij}$* denotes the entry in row $*i*$, column $*j*$.

An $*n*$-vector can be considered an $*n ×1*$ matrix.

An important operation on matrices is **transposition:** An $*n×k$* matrix **A** becomes a $*k ×n*$ matrix whose $*ij$* entry is the $*ji$* entry of **A**. Thus, the transpose of the matrix above is

$$
\begin{bmatrix}
    x_{1,1} && x_{1,2} && x_{1,3}\\
    y_{2,1} && y_{2,2} && x_{2, 3} \\
      
\end{bmatrix}
$$

he transpose of the matrix **$A$** is written **$A^T$**. Because horizontal lists fit typography better than do vertical ones, we’ll often describe a vector by its transpose. Thus, if **v** is the vector above, we might write “$Let \ v = \begin{bmatrix}x && y && z \end{bmatrix}^T . . .$ ” as a way of introducing it into the discussion.

### **Indexing Vectors and Arrays**

In mathematics, vectors and matrices use one-based indexing:

If **v** is a vector, its first element is written $*v1*$, its second $*v2*$, etc.

If **$M$** is a matrix, the element in row $*i$* and column $*j$* is denoted $*m_{ij}*$;

when $*i$* and $*j$* are particular integers, these are sometimes separated by commas, as in $*m_{1,2}*$.

### **Certain Special Vectors**

In **$R2$**, any vector $\begin{bmatrix}a && b \end{bmatrix}^T$ ****can be expressed in the form

$$
\begin{bmatrix} a \\ b\end{bmatrix} = a \begin{bmatrix} 1 \\ 0\end{bmatrix} + b \begin{bmatrix} 0 \\ 1\end{bmatrix};
$$

the two vectors on the right are called **$e_1$** and **$e_2$**. In **$R3$**, we have a similar set of vectors; the names are reused:

$$
e_1 \begin{bmatrix} 1 \\ 0 \\ 0\end{bmatrix}
,
e_2 \begin{bmatrix} 0 \\ 1 \\ 0\end{bmatrix}
,and \space
e_3 \begin{bmatrix} 0 \\ 0 \\ 1\end{bmatrix}.
$$

In general, in **$R_n$**, the name **$e_i$** **refers to a vector whose entries are zeroes, except the $*i_{th}*$, which is $1$.

The vector whose entries are all zero (in any dimension) is denoted **$0$**; note the boldface font.

## **How to Think About Vectors**

It’s common for students to say, “A vector is an arrow.” So, when asked if the vectors **v** and **w** in  

![Screenshot 2026-06-06 at 6.42.40 PM.png](Lect#2%20Essential%20Mathematics%20and%20the%20Geometry%20of%202/Screenshot_2026-06-06_at_6.42.40_PM.png)

are the same, they answer “yes,” although the two arrows, being in different places, are clearly different.

A better way to think of a vector is as a **displacement**—it represents an amount by which you must move to get from one place to another.

For example, to get from the point $(3, 1)$ to the point $(5, 0)$, you must move by $2$ in the $*x*$-direction and by−$1$ in the $*y*$-direction.

This displacement is represented by the vector $\begin{bmatrix}2 && -1 \end{bmatrix}^T$.

It’s exactly the same as the displacement needed to move from $(4, 1)$ to $(6, 0)$.

With this interpretation, addition of vectors makes sense: You add corresponding terms.

And multiplication by a constant is similarly defined by multiplying each entry by that constant, thus increasing or decreasing the displacement.

If the word “displacement” is not satisfactory, you can also think of vectors as “differences between points,” that is, as a description of the amount you would have to move the first point to reach the second.

The same pair of points, moved to a different location by a shift in $*x$* and $*y*$, correspond to the same vector, because the difference between them is unchanged.

## **Length of a Vector**

The length (or **norm**) of the vector **$v$**, denoted $\|v\|$, is the square root of the sum of the squares of the entries of **$v$**.

$$
If \space v = \begin{bmatrix} 1 & 2 & 3 \end{bmatrix}^T, then \space \|v\| = \sqrt{1^2+2^2+3^2} = \sqrt{14}.
$$

This corresponds, when we think of **$v$** as a displacement, to the distance that we moved.

A vector whose length is $1$ is called a **$unit$  $vector$.**

You can convert a nonzero vector **v** to a unit vector, which is called **normalizing** it, by dividing it by its length. We write

$$
S(v) = v/\|v\|
$$

for this, with the letter “$S$” being chosen for “sphere,” since normalizing a vector in 3-space amounts to adjusting its length so that its tip lies on the unit sphere.

## **Vector Operations**

We can add vectors and multiply a vector by a constant (called **scalar multiplication**);

more generally, if we have several vectors **$v_1, v_2, ..., v_n,$** and numbers $*c_1, c_2, ..., c_n,*$ we can form the **linear combination**

$$
c_1v_1 +c_2v_2 +...+c_nv_n
$$

The set of all linear combinations of a single nonzero vector **$v$** is the line containing **$v$** (where here we are reverting temporarily to the notion of the vector **$v$** representing the endpoint of an arrow starting at the origin);

the set of all linear combinations of two nonzero vectors **$v$** and **$w$**  is, in general, the plane that contains both of them.

One exception is when one vector is a multiple of the other, in which case the result is the *line* containing both. Aside from addition and multiplication by a constant, there are two other operations on vectors that we’ll often use: dot product and cross product.

### Vector Addition

To add two vectors, they must have the same dimension. You add them by summing their corresponding components together. Geometrically, this is the "tip-to-tail" method.

$$
\mathbf{u} + \mathbf{v} = (u_x + v_x, \, u_y + v_y, \, u_z + v_z)
$$

e.g. Let $\mathbf{u} = (1, 3, -2)$ and $\mathbf{v} = (4, -1, 5)$.

$$
\mathbf{u} + \mathbf{v} = (1 + 4, \, 3 + (-1), \, -2 + 5) = \mathbf{(5, 2, 3)}
$$

### Vector Subtraction

To subtract vector $\mathbf{v}$ from $\mathbf{u}$, you subtract the corresponding components of $\mathbf{v}$ from $\mathbf{u}$. Geometrically, the resulting vector points from the tip of $\mathbf{v}$ to the tip of $\mathbf{u}$ (representing the displacement vector between them).

$$
\mathbf{u} - \mathbf{v} = (u_x - v_x, \, u_y - v_y, \, u_z - v_z)
$$

e.g. Using the same vectors $\mathbf{u} = (1, 3, -2)$ and $\mathbf{v} = (4, -1, 5)$.

$$
\mathbf{u} - \mathbf{v} = (1 - 4, \, 3 - (-1), \, -2 - 5) = \mathbf{(-3, 4, -7)}
$$

### **Scalar Multiplication**

Multiplying a vector $\mathbf{v}$ by a scalar $c$ (a real number) scales its length by that factor. If $c$ is negative, it also reverses the vector's direction.

$$
c\mathbf{v} = (c \cdot v_x, \, c \cdot v_y, \, c \cdot v_z)
$$

let Let $\mathbf{v} = (2, -4, 3)$ and $c = 3$.

$$
3\mathbf{v} = (3 \cdot 2, \, 3 \cdot (-4), \, 3 \cdot 3) = \mathbf{(6, -12, 9)}
$$

### Vector-Scalar Division

While you cannot divide a vector by another vector, you can divide a vector by a scalar $c$ (where $c \neq 0$). This is mathematically identical to multiplying the vector by the reciprocal $\frac{1}{c}$.

$$
\frac{\mathbf{v}}{c} = \left(\frac{v_x}{c}, \, \frac{v_y}{c}, \, \frac{v_z}{c}\right)
$$

Let $\mathbf{v} = (8, -4, 12)$ and $c = 4$.

$$
\frac{\mathbf{v}}{4} = \left(\frac{8}{4}, \, \frac{-4}{4}, \, \frac{12}{4}\right) = \mathbf{(2, -1, 3)}
$$

### Magnitude (Vector Length)

The magnitude of a vector is a scalar representing its physical length in space. It is derived directly from the Pythagorean theorem extended to 3D space.

**Notation:** $\Vert{}\mathbf{v}\Vert{}$ or $\vert{}\mathbf{v}\vert{}$

$$
\Vert{}\mathbf{v}\Vert{} = \sqrt{v_x^2 + v_y^2 + v_z^2}
$$

Let $\mathbf{v} = (3, 4, 12)$.

$$
\Vert{}\mathbf{v}\Vert{} = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13
$$

### Normalization (Unit Vectors)

Normalization is the process of taking a vector of any length and scaling it so that its magnitude becomes exactly $1$, while its direction remains entirely unchanged. A vector with a magnitude of $1$ is called a **unit vector** (often written with a hat symbol like $\mathbf{\hat{v}}$).

In computer graphics and ray tracing, we normalize vectors (like ray directions and surface normals) because it makes downstream calculations like lighting and projections significantly faster and simpler.

$$
\mathbf{\hat{v}} = \frac{\mathbf{v}}{\Vert{}\mathbf{v}\Vert{}} = \left(\frac{v_x}{\Vert{}\mathbf{v}\Vert{}}, \, \frac{v_y}{\Vert{}\mathbf{v}\Vert{}}, \, \frac{v_z}{\Vert{}\mathbf{v}\Vert{}}\right) \quad \text{where } \Vert{}\mathbf{v}\Vert{} \neq 0
$$

Let's normalize the vector $\mathbf{v} = (3, 4, 12)$ from our previous step.

- We already know its magnitude $\Vert{}\mathbf{v}\Vert{} = 13$.

$$
\mathbf{\hat{v}} = \frac{(3, 4, 12)}{13} = \mathbf{\left(\frac{3}{13}, \, \frac{4}{13}, \, \frac{12}{13}\right)} \approx (0.23, \, 0.31, \, 0.92)
$$

> *Self-Check:* If we calculate the magnitude of our new unit vector $\mathbf{\hat{v}}$:
> 
> 
> $$
> \Vert{}\mathbf{\hat{v}}\Vert{} = \sqrt{\left(\frac{3}{13}\right)^2 + \left(\frac{4}{13}\right)^2 + \left(\frac{12}{13}\right)^2} = \sqrt{\frac{9 + 16 + 144}{169}} = \boxed{\sqrt{\frac{169}{169}} =  1 \quad } \space \space \checkmark
> $$
> 

### **Dot Product**

From linear algebra, you’re familiar with the **dot product** of two $*n-vectors \space v*$ ****and **$w$**, defined by

$$
\mathbf{u} \cdot \mathbf{v} = u_x v_x + u_y v_y + u_z v_z
$$

#### Understanding the Sign of the Dot Product

The resulting **scalar** value tells you the geometric relationship between the two vectors:

- $\mathbf{u} \cdot \mathbf{v} > 0$ **(Positive):** The vectors point in the same general direction.
- $\mathbf{u} \cdot \mathbf{v} = 0$**:** The vectors are perfectly perpendicular.
- $\mathbf{u} \cdot \mathbf{v} < 0$ **(Negative):** The vectors point in generally opposite directions.

Let $\mathbf{u} = (3, -2, 4)$ and $\mathbf{v} = (1, 5, 2)$.

$$
\mathbf{u} \cdot \mathbf{v} = (3)(1) + (-2)(5) + (4)(2)
$$

$$
\mathbf{u} \cdot \mathbf{v} = 3 - 10 + 8
$$

$$
\mathbf{u} \cdot \mathbf{v} = 1
$$

Since $1 > 0$, we know that $\mathbf{u}$ and $\mathbf{v}$ point in a similar direction with an acute angle between them.

[https://www.youtube.com/watch?v=VzX8KJKFhlM&t=78s&pp=ygUSdmVjdG9yIGRvdCBwcm9kdWN0](https://www.youtube.com/watch?v=VzX8KJKFhlM&t=78s&pp=ygUSdmVjdG9yIGRvdCBwcm9kdWN0)

> Also watch :
> 
> 
> https://www.youtube.com/watch?v=LyGKycYT2v0&pp=ygUSdmVjdG9yIGRvdCBwcm9kdWN0
> 

### **Cross Product**

The cross product is usually defined for pairs of vectors in 3-space as follows:

$$
\begin{bmatrix} v_x \\ v_y \\ v_z \end{bmatrix} \times \begin{bmatrix} w_x \\ w_y \\ w_z \end{bmatrix} = \begin{bmatrix} v_y w_z - v_z w_y \\ v_z w_x - vx w_z \\ v_x w_y - v_y w_x \end{bmatrix}
$$

$$
\mathbf{u} \times \mathbf{v} = (u_y v_z - u_z v_y, \quad u_z v_x - u_x v_z, \quad u_x v_y - u_y v_x)
$$

An easy way to remember this pattern is to look at the cyclic indices:
• To find the $x$ **component**, use $y$ and $z$: $(u_y v_z - u_z v_y)$
• To find the $y$ **component**, use $z$ and $x$: $(u_z v_x - u_x v_z)$
• To find the $z$ **component**, use $x$ and $y$: $(u_x v_y - u_y v_x)$

Let $\mathbf{u} = (2, 1, -1)$ and $\mathbf{v} = (-3, 4, 1)$. Let's find $\mathbf{w} = \mathbf{u} \times \mathbf{v}$:

- Calculate the $x$ component ($w_x$):

$$
w_x = u_y v_z - u_z v_y = (1)(1) - (-1)(4) = 1 - (-4) = 5
$$

- Calculate the $y$ component ($w_y$):

$$
w_y = u_z v_x - u_x v_z = (-1)(-3) - (2)(1) = 3 - 2 = 1
$$

- Calculate the $z$ component ($w_z$):

$$
w_z = u_x v_y - u_y v_x = (2)(4) - (1)(-3) = 8 - (-3) = 11
$$

The resulting vector is $\mathbf{w} = \mathbf{(5, 1, 11)}$.

<aside>
💡

#### 2D Cross Product Formula

$$
\mathbf{u} \times \mathbf{v} = u_x v_y - u_y v_x
$$

$$
\mathbf{u} \times \mathbf{v} = \det \begin{pmatrix} u_x & u_y \\ v_x & v_y \end{pmatrix}
$$

Let $\mathbf{u} = (3, 4)$ and $\mathbf{v} = (1, 2)$.

$$
\mathbf{u} \times \mathbf{v} = (3)(2) - (4)(1)
$$

$$
\mathbf{u} \times \mathbf{v} = 6 - 4 = \mathbf{2}
$$

</aside>

[https://youtu.be/pWbOisq1MJU](https://youtu.be/pWbOisq1MJU)

> Also watch :
> 
> 
> https://youtu.be/eu6i7WJeinw
> 
> https://youtu.be/BaM7OCEm3G0
> 

The cross product is *anti-commutative,* that is, $v ×w =−w ×v$ ****(the labeling and ordering of the subscripts was chosen to make this self-evident).

It’s distributive over addition and scalar multiplication, but not associative. One of the main uses of the cross product is that

$$
\|v ×w\|= \|v\|\|w\||sinθ|
$$

where θ is the angle between **v** and **w**. That means that half the length of the cross product is the area of the triangle with vertices ($0, 0, 0$), ($*v_x, v_y, v_z*$), and ($*w_x, w_y, w_z*$).

The cross product can be generalized to dimension $*n*$; in dimension $*n*$, it’s a product of $*n−1*$ vectors (which explains why the $*n = 3*$ case is the most often used). Aside from dimension $3$, our most frequent use will be in dimension $2$, where it’s a “product” of one vector. The cross product of the vector is

$$
 \times \begin{bmatrix} v_x \\ v_y \end{bmatrix} = \begin{bmatrix} -v_y \\ v_x \end{bmatrix}
$$

This cross product has an important property: Going from **$v$** to $\times v$ ****involves a rotation by $90^\circ$ *in the same direction as the rotation that takes the positive  $x-axis$ to the positive $y-axis$*. Because of this, it’s sometimes also denoted by **$v^\perp$**.

In the same way, going from **v** to **w** to **v** ×**w** describes a **right-handed coordinate system,** one in which placing your right-hand pinkie on the first vector and

curling it toward the second makes your thumb point in the direction of the third.

![Screenshot 2026-06-06 at 7.34.29 PM.png](Lect#2%20Essential%20Mathematics%20and%20the%20Geometry%20of%202/Screenshot_2026-06-06_at_7.34.29_PM.png)

In general, in $*n$* dimensions, the cross product **$z$** of $*n−1*$ vectors **$v_1$**, ..., **$v_{n−1}$** lies in a line perpendicular to the subspace containing **$v_1$**, ..., **$v_{n−1}$**.

The length of **$z$** is ($*n−1*$)!times the ($*n−1*$) - dimensional volume of the pyramid like shape whose vertices are the origin and the endpoints of **$v_i$**.

Assuming this volume is nonzero, **$z$** is oriented so that **$v_1, v_2, ..., v_{n−1}$**, **$z$** is “positively oriented” in analogy with the right-hand rule in three dimensions.