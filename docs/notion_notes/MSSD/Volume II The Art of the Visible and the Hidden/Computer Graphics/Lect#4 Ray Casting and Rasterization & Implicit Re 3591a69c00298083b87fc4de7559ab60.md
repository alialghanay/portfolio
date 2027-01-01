# Lect#4 Ray Casting and Rasterization & Implicit Representations of Shapes

# Introduction

[https://drive.google.com/file/d/1YCWAMWKSSgWlEAelMHbC6NvT19PIVk7u/view?usp=drive_link](https://drive.google.com/file/d/1YCWAMWKSSgWlEAelMHbC6NvT19PIVk7u/view?usp=drive_link)

## **What Rendering Is?**

Rendering is mathematically defined as integration and sampling. Because we cannot simulate every photon, we sample a select few to estimate how much light reaches the camera sensor.

## Goal

You will build a basic, scalable codebase using these three strategies. This codebase will serve as the foundation for more advanced rendering techniques later.

# High-Level Design Overview

![Screenshot 2026-07-15 at 3.28.46 PM.png](Lect#4%20Ray%20Casting%20and%20Rasterization%20&%20Implicit%20Re/Screenshot_2026-07-15_at_3.28.46_PM.png)

**Key Idea:** To render an image, we find the visible scene points corresponding to each camera pixel and calculate how much light scatters from those points back toward the camera.

## **Camera & Coordinate Setup**

• **Pinhole Camera Model:**

The system assumes a pinhole camera with a zero-area aperture and instantaneous exposure.

This simplification avoids defocus and motion blur.

• **Coordinate System:**

◦ The center of projection (the **eye**) sits at the origin $(0, 0, 0)$.

 ◦ The camera looks straight down the **negative z-axis**.

• **Pixel Grid:** The virtual sensor is a regular square grid. The renderer samples exactly one ray through the center of each pixel.

## **Light & Scattering Physics**

• **The Challenge:** Light arriving at a point $P$ comes from every direction. It includes direct light from light sources and indirect light reflected off other surfaces.

• **The Solution (Sampling):** Because we cannot calculate infinite light directions, we sample a finite, prioritized subset of directions (like targeting light sources directly) to minimize visual error.

## **High-Level Rendering Loop**

This pseudocode represents the core structure of the rendering program:

```java
for each visible point P with direction vo from it to pixel center (x, y):
	sum = 0
	for each incident light direction vi at P:
		sum += light scattered at P from vi to vo
	pixel[x, y] = sum
```

# Visible Points

> **Key Idea:** To render a scene, we must model its surfaces as triangle meshes and determine which specific triangle is closest to the camera at each pixel.
> 

### Scene & Geometry Representation

- **Triangle Meshes:** We represent surfaces as closed, single-sided triangle meshes.
- **Winding Order:** Vertices are ordered **counterclockwise (CCW)** when viewed from the outside of an object.
- **Shading Normals:** To make flat triangles look smooth, we interpolate vertex normals across the triangle face using **barycentric coordinates**. (Note: Silhouettes will still look blocky/polygonal).
- **Lambertian Scattering:** Surfaces scatter light equally in all directions (diffuse reflection). We represent this surface reflectivity using a standard RGB color.

### Finding the Visible Point

To find what a pixel actually sees, the renderer must find the closest scene surface that intersects the ray passing through that pixel.

This requires two nested loops:

1. A loop over all **pixel centers** (rays).
2. A loop over all **triangles** (surfaces).

> ⚠️ **The Big Design Choice:** Which loop goes on the outside? Choosing which to run first determines the core architecture of your renderer (e.g., ray casting vs. rasterization).
> 

# **Ray Casting (Ray Tracing)** V.S. **Rasterization**

The following table compares **Ray Casting (Ray Tracing)** and **Rasterization** based on the architectural, mathematical, and practical differences detailed in the text.

| Feature | Ray Casting (Ray Tracing) | Rasterization |
| --- | --- | --- |
| **Core Strategy** | **Pixels First:** The outermost loop iterates over pixel centers. | **Triangles First:** The outermost loop iterates over triangles in the scene. |
| **Loop Nesting** | For each pixel, find which triangles are visible. | For each triangle, find which pixels it covers. |
| **Memory (Scene)** | Encourages keeping the **entire scene in memory** to process each pixel independently. | Can render scenes **larger than memory**, as triangles can be processed one at a time. |
| **Memory (Buffers)** | Processes each pixel to completion; does not strictly require a global **depth buffer**. | Requires a **depth buffer (Z-buffer)** to store the distance to the closest intersection for every pixel. |
| **Memory Coherence** | Generally **lower coherence**; adjacent rays may hit different parts of the scene. | **Excellent coherence**; processes adjacent pixels for a single triangle, making better use of caches. |
| **Parallelism** | Naturally parallel at the **pixel level**. | Naturally parallel at the **triangle or tile level**. |
| **Physical Realism** | Somewhat **mimics underlying physics** by sampling light transported along rays. | Based on historical **display conventions** (scanning rasters). |
| **Complex Effects** | Elegantly handles **indirect light, shadows, and reflections** by casting more rays. | Awkward and **hard to augment**; requires "tricks" like shadow maps or multiple passes for complex effects. |
| **Derivatives** | Difficult to compute surface derivatives between pixels. | Easy to approximate **derivatives** (e.g., for texture mapping) using finite differences between adjacent pixels. |
| **Software Wisdom** | Regarded as **elegant and easy to extend** but historically harder to optimize for real-time. | Regarded as **highly efficient** but "littered with tricks" and harder to maintain as features are added. |

### **Key Tradeoffs**

- **Coherence vs. Elegance:** Rasterization is preferred for high-performance rendering because its memory access patterns are highly predictable and branch-coherent. Ray tracing is preferred for its mathematical elegance and the ease with which it can be modified to solve complex light transport problems.
- **Asymptotic Performance:** For both methods, performance is driven by constants like scene complexity and pixel count. While basic versions of both are $O(n)$ relative to primitives, advanced data structures (like BVHs) are required for both to scale to massive scenes.

# Ray **Equations**

## The Ray Equation

A ray is line starting from an origin point (e.g. Camera , Eye) and pointing infinitely in a specific direction.

$$
R(t) = O + t\mathbf{d}
$$

Where:

- $O = (O_x, O_y, O_z)$ is the **origin** of the ray.
- $\mathbf{d} = (d_x, d_y, d_z)$ is the **direction** vector of the ray (usually normalized so that $\Vert{}\mathbf{d}\Vert{} = 1$).
- $t$ is a scalar parameter ($t \ge 0$) representing the distance traveled along the direction vector.

## Ray-Sphere Interaction

A sphere is defined by its center point $C = (C_x, C_y, C_z)$ and its radius $r$.
Any point $P$ on the surface of the sphere satisfies:

$$
\Vert{}P - C\Vert{}^2 = r^2
$$

#### Mathematical Derivation

To find if and where a ray intersects the sphere, substitute the ray equation 
$P = R(t) = O + t\mathbf{d}$ into the sphere equation:

$$
\Vert{}(O + t\mathbf{d}) - C\Vert{}^2 = r^2
$$

Let the vector from the sphere's center to the ray's origin be $\mathbf{v} = O - C$:

$$
\Vert{}t\mathbf{d} + \mathbf{v}\Vert{}^2 = r^2
$$

Using the vector identity $\Vert{}\mathbf{a}\Vert{}^2 = \mathbf{a} \cdot \mathbf{a}$:

$$
(t\mathbf{d} + \mathbf{v}) \cdot (t\mathbf{d} + \mathbf{v}) = r^2
$$

Expand this dot product:

$$
t^2(\mathbf{d} \cdot \mathbf{d}) + 2t(\mathbf{d} \cdot \mathbf{v}) + (\mathbf{v} \cdot \mathbf{v}) - r^2 = 0
$$

This is a quadratic equation in terms of $t$ ($at^2 + bt + c = 0$), where:

- $a = \mathbf{d} \cdot \mathbf{d}$ (If $\mathbf{d}$ is normalized, $a = 1$)
- $b = 2(\mathbf{d} \cdot \mathbf{v})$
- $c = (\mathbf{v} \cdot \mathbf{v}) - r^2$

Solve for $t$ using the quadratic formula:

$$
t = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

**Evaluating the Discriminant (**$D = b^2 - 4ac$**):**

1. $D < 0$: No real roots. The ray misses the sphere entirely.
2. $D = 0$: One root. The ray is perfectly tangent to the sphere.
3. $D > 0$: Two roots. The ray enters and exits the sphere. We choose the smaller positive $t$because it represents the closest hit point.

> 
> 
> - **Case A: Both** $t_1, t_2 > 0$ **(Ray is outside, pointing at the sphere)**
>     - The ray hits the front face at $t_{\text{min}} = \min(t_1, t_2)$ and exits the back face at $t_{\text{max}} = \max(t_1, t_2)$.
> - **Case B:** $t_1 < 0$ **and** $t_2 > 0$ **(Ray origin is INSIDE the sphere)**
>     - The negative root ($t_1$) is behind the ray's origin. The only valid intersection ahead of the ray is $t_2$.
>     - *Correction rule:* You must choose the smallest **positive** $t$.
> - **Case C: Both** $t_1, t_2 < 0$ **(Sphere is behind the ray)**
>     - Even though the math yields real numbers, both hit points are behind the camera. This must be discarded as a miss.
> - **Case D3:** $t_1 = 0$ **and** $t_2 = 0$ **(Ray starts on surface, perfectly tangent)**
> The ray is perfectly tangent to the sphere's surface at the exact point of the ray's origin.
>     - **The Math:** Both roots collapse to a single value of $0$.
>     - **The Handling:** The ray grazes the boundary and immediately exits.

#### Solved Example

- **Ray**: $O = (0, 0, 0)$, $\mathbf{d} = (0, 0, 1)$
- **Sphere**: Center $C = (0, 0, 5)$, Radius $r = 2$

> **try to solve it on your own first!**
> 
1. **Calculate** $\mathbf{v}$:
    
    $$
    \mathbf{v} = O - C = (0, 0, 0) - (0, 0, 5) = (0, 0, -5)
    $$
    
2. **Calculate** $a, b, c$:
    
    $a = \mathbf{d} \cdot \mathbf{d} = 0(0) + 0(0) + 1(1) = 1$
    
    $b = 2(\mathbf{d} \cdot \mathbf{v}) = 2(0(0) + 0(0) + 1(-5)) = -10$
    
    $c = (\mathbf{v} \cdot \mathbf{v}) - r^2 = (0^2 + 0^2 + (-5)^2) - 2^2 = 25 - 4 = 21$
    
3. **Compute Discriminant**:
    
    $D = b^2 - 4ac = (-10)^2 - 4(1)(21) = 100 - 84 = 16$
    
    Since $D > 0$, we have two valid intersections.
    
4. **Solve for** $t$:
    
    $t = \frac{-(-10) \pm \sqrt{16}}{2(1)} = \frac{10 \pm 4}{2}$
    
    $t_1 = \frac{6}{2} = 3, \quad t_2 = \frac{14}{2} = 7$
    

The ray hits the front of the sphere at $t = 3$.

The hit point is $P = O + t\mathbf{d} = (0, 0, 0) + 3(0, 0, 1) = \mathbf{(0, 0, 3)}$.

> 
> 
> 
> We choose $t = 3$ because it represents the **closest** intersection point to the ray's origin.
> 
> In ray tracing, $t$ represents the distance traveled along the ray from its starting point. When a ray intersects a solid sphere, it typically hits it twice:
> 
> - $t = 3$ is where the ray enters the sphere (the front face).
> - $t = 7$ is where the ray exits the sphere (the back face).
> 
> Since the sphere is solid (opaque), the front surface blocks our view of the back surface. To render the scene correctly, we always want the first surface the ray hits, which is the smallest positive value of $t$.
> 

![image.png](Lect#4%20Ray%20Casting%20and%20Rasterization%20&%20Implicit%20Re/image.png)

## Ray-Plane Interaction

A plane is defined by a point on the plane $P_0$ and a normal vector $\mathbf{N}$ perpendicular to its surface. Any point $P$ on this plane satisfies:

$$
(P - P_0) \cdot \mathbf{N} = 0
$$

#### Mathematical Derivation

Substitute the ray equation $P = O + t\mathbf{d}$ into the plane equation:

$$
((O + t\mathbf{d}) - P_0) \cdot \mathbf{N} = 0
$$

Rearrange the terms using the distributive property of the dot product:

$$
(O - P_0) \cdot \mathbf{N} + t(\mathbf{d} \cdot \mathbf{N}) = 0
$$

Solve for $t$:

$$
t = \frac{(P_0 - O) \cdot \mathbf{N}}{\mathbf{d} \cdot \mathbf{N}}
$$

**Conditions**:

- $\mathbf{d} \cdot \mathbf{N} < 0$: The ray is pointing toward the front face of the plane, yielding a valid front-side hit.
- $\mathbf{d} \cdot \mathbf{N} > 0$: The ray is pointing toward the back face of the plane, yielding a back-side hit (which you can discard if backface culling is enabled).
- $\mathbf{d} \cdot \mathbf{N} = 0$ **and** $(P_0 - O) \cdot \mathbf{N} \neq 0$: The ray is perfectly parallel to the plane but offset from it, meaning they will never intersect.
- $\mathbf{d} \cdot \mathbf{N} = 0$ **and** $(P_0 - O) \cdot \mathbf{N} = 0$: The ray lies entirely inside the flat surface of the plane, resulting in infinite intersection points.
- $t \ge \epsilon$ **(where** $\epsilon > 0$**)**: The calculated hit point is in front of the ray at a safe distance, making it a valid intersection.
- $t < \epsilon$: The hit point is behind the ray or too close to its origin, which must be discarded to prevent self-intersection.

#### Solved Example

- **Ray**: $O = (1, 1, 1)$, $\mathbf{d} = (0, -1, 0)$
- **Plane**: $P_0 = (0, 0, 0)$, Normal $\mathbf{N} = (0, 1, 0)$
1. **Calculate Numerator**:
    
    $$
    P_0 - O = (0, 0, 0) - (1, 1, 1) = (-1, -1, -1)
    $$
    
    $$
    (P_0 - O) \cdot \mathbf{N} = (-1)(0) + (-1)(1) + (-1)(0) = -1
    $$
    
2. **Calculate Denominator**:
    
    $$
    \mathbf{d} \cdot \mathbf{N} = (0)(0) + (-1)(1) + (0)(0) = -1
    $$
    
3. **Solve for $t$**:
    
    $$
    t = \frac{-1}{-1} = 1
    $$
    

The hit point is $P = O + t\mathbf{d} = (1, 1, 1) + 1(0, -1, 0) = \mathbf{(1, 0, 1)}$.