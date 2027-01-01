# Lect#3 Camera Specifications and Transformations

[https://drive.google.com/file/d/1NJomfvnzIMLN30LhxHAtBikeLnU1Zaen/view?usp=drive_link](https://drive.google.com/file/d/1NJomfvnzIMLN30LhxHAtBikeLnU1Zaen/view?usp=drive_link)

# 🎥  Introduction

> **Key Idea:** This chapter explains how to convert 3D world coordinates into 2D camera and image coordinates using a sequence of geometric transformations based on the **Transformation Uniqueness** principle.
> 

### ⚙️ Camera Specification Example

In frameworks like WPF, cameras are defined using specific parameters. For example:

```html
<PerspectiveCamera
	Position="57, 247, 41"
	LookDirection="-0.2, 0, -0.9"
	UpDirection="0, 1, 0"
	NearPlaneDistance="0.02" FarPlaneDistance="1000"
	FieldOfView="45"
/>
```

# 📐 13.2 A 2D Example

> **Key Idea:** Instead of building transformations through a tedious sequence of rotations, translations, and scales, we can use a higher-level approach: specify where we want key points to go, and let a linear algebra library calculate the unique transformation matrix.
> 

### 🖥️ The Goal: Mapping to a Display

Suppose we want to map a normalized **imaging rectangle** (where $-1 \le u, v \le 1$) onto a physical display of $1024 \times 768$ pixels.

- **Pixel Coordinate Conventions:** Pixel $(0,0)$ is in the upper-left corner, and its center is located at $(0.5, 0.5)$. Display coordinates run from (0,0) to (1024, 768).
- **Aspect Ratio Constraint:** To keep the output square (undistorted) and fill as much height as possible, we map our square to a $768 \times 768$ region on the left side of the display.

### 📍 Specifying Point-to-Point Mapping

By the **Transformation Uniqueness** principle, we need exactly **three noncollinear points** in 2D to define a unique affine transformation ($T$):

| **Source Point (Imaging Space)** | **Target Point (Display Space)** | **Description** |
| --- | --- | --- |
| (-1, -1) | (0, 768) | Lower-left corner |
| (-1, 1) | (0, 0) | Upper-left corner |
| (1, -1) | (768, 768) | Lower-right corner |

```csharp
Transform t = Transform.PointsToPoints(
    Point2(-1, -1), Point2(-1, 1), Point2(1, -1), // Source
    Point2(0, 768),  Point2(0, 0),  Point2(768, 768) // Target
);
```

### 🪟 The Windowing Transformation ($M_{\text{wind}}$)

Generalizing this mapping to any screen with $r$ rows and $k$ columns (without enforcing squareness) yields the **windowing transformation**.

#### Code Implementation

```csharp
Transform t = Transform.PointsToPoints(
    Point2(-1, -1), Point2(-1, 1), Point2(1, -1),
    Point2(0, k),    Point2(0, 0),  Point2(r, k)
);
```

#### Matrix Form

We can express this mapping mathematically as a homogeneous transformation matrix, $M_{\text{wind}}$:

$$
M_{\text{wind}} = \begin{bmatrix} \frac{r}{2} & 0 & \frac{r}{2} \\ 0 & -\frac{k}{2} & \frac{k}{2} \\ 0 & 0 & 1 \end{bmatrix}
$$

# 🎥 13.3 Perspective Camera Specification

> **Key Idea:** A standard perspective camera is modeled as an ideal, always-in-focus pinhole camera. It is defined by its position, orientation, field of view, and a depth-limiting frustum.
> 

![Screenshot 2026-07-15 at 3.47.50 PM.png](Lect#3%20Camera%20Specifications%20and%20Transformations/Screenshot_2026-07-15_at_3.47.50_PM.png)

### 🌐 Why We Limit the Field of View (FOV)

- Although human vision spans nearly $180^\circ$ (with an active cone of about $120^\circ$), rendering very wide-angle scenes on flat screens looks highly distorted.
- This happens because computer monitors (about $25^\circ$ FOV) and phone screens occupy only a small portion of our physical field of view.
- **The Fix:** Like photographers, graphics engines compromise by rendering a modest, natural FOV (e.g., $45^\circ)$.

### 🛠️ The 6 Core Camera Parameters

1. **Position (Point):** The coordinates of the pinhole (the "eye"), where all light rays converge.
2. **Look Direction (Vector):** The direction the camera points. An object directly along this vector appears at the center of the image.
3. **Up Direction (Vector):** Controls camera roll (tilt).
    - **How it works:** Rather than requiring a perfectly perpendicular vector, the user provides an approximate "up" vector. The system projects it onto the camera’s vertical plane to compute the true perpendicular up-vector ($\mathbf{v}$).
    - **Limitation:** This is typically set to $(0, 1, 0)$. However, if the camera looks straight up or down, the calculation can become unstable (division by zero).
4. **Field of View (FOV) (Angle):** The angle that determines how wide the camera’s cone of vision is.
    - In WPF, the viewport’s width-to-height ratio determines the aspect ratio, which implicitly sets the vertical FOV relative to the horizontal FOV.
5. **Near-Plane Distance (Scalar)** &
6. **Far-Plane Distance (Scalar):** These two planes slice the infinite viewing cone into a 3D shape called a **view frustum** (see below).

### 📦 The View Frustum & Clipping

Only objects *inside* the view frustum (between the near and far planes) are rendered. This serves several purposes:

![Screenshot 2026-07-15 at 3.48.10 PM.png](Lect#3%20Camera%20Specifications%20and%20Transformations/Screenshot_2026-07-15_at_3.48.10_PM.png)

- **Performance:** Eliminates objects behind the camera or too far away to matter (e.g., a person 30 miles away).
- **Composition:** The near plane blocks distracting foreground objects that might clip into the camera lens.
- **Precision:** Helps rasterizers avoid floating-point errors during depth comparisons (z-fighting).
- *Note:* While older games used "fog" to hide objects popping in at the far plane, modern games use **Levels of Detail (LOD)** to gracefully swap in lower-polygon models in the distance.

# Point, Line, Plane and Space :

- **Point**: is a single location in the space that can be located precisely. A point is not really a thing, it is a place where a thing can be.
A point has zero dimension (0D) meaning it has no length ,width and high.
- **Line:** is the simplest way to connect two points, A line has one dimension (1D) which is length.
- **Plane:** is a flat surface the passes through a line and a third point that is not on the line.
plane has two dimension (2D) which is length and width.
- **Space** is 3D world in which we live. 
A space contains 3d objects which means they are have length, width and hight.

# Camera Model

An example of a camera model is shown in below, In the example, the camera has focal length $f$ which is oriented along the $Z_{axis}$ and moves only along the $X_{axis}$ directian.

![Screenshot 2026-07-15 at 4.08.15 PM.png](Lect#3%20Camera%20Specifications%20and%20Transformations/Screenshot_2026-07-15_at_4.08.15_PM.png)

Centre of the camera also known as the centre of projection indicates the position of the camera in the scene:

![Screenshot 2026-07-15 at 4.08.58 PM.png](Lect#3%20Camera%20Specifications%20and%20Transformations/Screenshot_2026-07-15_at_4.08.58_PM.png)

Let $Lw$; $D$ and $f$ be the lens width, lens depth, and focal length of the loss respectisthy

$$
Lw/ Pitch = D/f
$$

the aperture with  which presents  overfill in the micro images by providing a physical hander that restricts the incident rays projected on the recording screen:

$$
d= Wapt \times f/Ptich
$$

# **Modeling Hierarchy**

**Hierarchical Modeling** is a sophisticated technique for constructing highly complex objects and scenes by composing them from a tree or graph of simpler subcomponents. Instead of defining a complex object (like a car or an animal) as a single, massive mesh, it is broken down into a modular structure where each part is defined in its own local coordinate system

## **Mathematical Representation (CMTM)**

Mathematically, the state of any part of the model is represented by the **Composite Modeling Transformation Matrix (CMTM)**. This 4×4 matrix is the product of all transformation matrices from the "world space" root down through the hierarchy to that specific primitive. Multiplying a vertex's local coordinates by the CMTM produces its final position in world coordinates.