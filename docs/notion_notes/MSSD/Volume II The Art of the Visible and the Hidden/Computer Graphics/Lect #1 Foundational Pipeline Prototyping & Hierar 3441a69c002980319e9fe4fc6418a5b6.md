# Lect #1 Foundational Pipeline Prototyping & Hierarchical Transformations

**The Render Loop & State Sync:** Modern graphics rely on separating your **Application Model (AM)** (raw data, costs, coordinates) from the **Scene Graph** (the database of shapes to draw). In Retained-Mode (like WPF), you update the graph, and the platform automatically runs the render loop. In Immediate-Mode, you must manually clear and push every drawing command on every frame cycle (15 to 75 fps).

**Resolution Independence via Floats:** Using fixed integer coordinates locks drawing sizes to a screen's physical **DPI**(dots per inch), causing assets to shrink on high-res displays. Graphics pipelines use abstract floating-point coordinate spaces to decouple geometry from hardware pixels, applying scale factors only at the final display output.

**The Transformations Pipeline:** Geometry moves sequentially through a chain of vector spaces to reach the screen:

```xml
Modeling Space (Local) **→** World Space (Scene) **→** Camera Space (View)**→**
Normalized Device Coordinates (NDC) **→** Screen/Pixel Space
```

**Modeling vs. Display Transformations:** * **Modeling Transforms (The "What-For"):** Used to construct objects in the scene. For example, applying a *nonuniform scale* to a generic line mesh to make it shorter/stouter, followed by a *rotation transform* around a center point to position it.

- **Display Transforms (The "How-To"):** Translates and scales the entire completed scene graph to fit the hardware viewport's aspect ratio, bounds, and orientation.
- *GPU Reality:* The hardware pipeline makes no distinction between these; both are processed as combined matrix operations (`RenderTransform`).

**The Importance of Local Origins:** When prototyping reusable templates, shapes must be designed relative to their own local origin (0,0). If a shape is not centered at (0,0), scaling it will distort its proportions wildly, and applying a rotation matrix will cause it to swing in a wide orbit rather than spinning cleanly in place.

**Viewport Interactivity (Pick Correlation):** When a user clicks inside a 2D or 3D canvas viewport, the system must perform **pick correlation**. It calculates a ray from the pixel coordinates back through the inverse of the display and modeling transformation matrices to determine exactly which mesh polygon was hit.

# The Geometric Mechanics of 3D-to-2D Perspective Projections

**The Analogy of the String:** Albrecht Dürer’s 1525 woodcut outlines the core mechanics of **Perspective Projection**. A taut string anchored to a wall point (the **Eye/Viewpoint E**) stretches to a target point on an object. Where that string intersects a physical frame (the **Projection Plane**), a marker records a coordinate. This mechanical engine directly mimics physics: light propagates along straight-line rays, meaning a stretched string perfectly models a backward light path running from the object to the lens.

![Screenshot 2026-06-05 at 9.44.11 PM.png](Lect%20#1%20Foundational%20Pipeline%20Prototyping%20&%20Hierar/Screenshot_2026-06-05_at_9.44.11_PM.png)

**Clipping Mechanics:** If the string hits the edge of the wooden frame instead of passing through the clear opening, the point is outside the **View Region** and is skipped. This is a pure spatial **Clipping** filter. Testing if a coordinate intersects a 2D bounding box on the screen plane is mathematically far more efficient than evaluating intersection constraints inside a complex 3D volume.

**The Core Math (Similar Triangles):** To map 3D points down to a 2D surface using code, we place the **Eyepoint E**exactly at the origin (0,0,0). The projection plane is locked along the positive depth layer where z=1. The closest point on this plane directly ahead of the eye is T(0,0,1). By dissecting the pipeline along the x=0 and y=0 planes, we establish two pairs of similar triangles where the ratio of a point's side lengths scales proportionally with its depth:

$$
\frac{y^`}{1}=\frac{y}{z}\rarr y^`=\frac{y}{z}
$$

$$
\frac{x^′}{1}=\frac{x}{z}\rarr x^′=\frac{x}{z}
$$

**Correcting the Screen Orientation:** Because looking out toward the scene means positive x extends to your left on the physical wall plane, we flip the horizontal sign to restore standard right-handed coordinate mapping (x increasing to the right):

$$
x^′=\frac{x}{z}
$$

**The Indexed Mesh Model (Topology Context):** To prevent calculating identical vertex transformations multiple times, modern renderers separate coordinate data from structural connectivity. The system maintains an array of distinct spatial points (the Vertex Array, often shifted along the z-axis to sit in front of the lens) and a separate array pairing those vertex pointers together to draw lines (the Edge or Face Topology Array).

**Deriving Normalized Device Coordinates (NDC):** Real-world screens vary wildly in sizing parameters ($x_{min}$ to $x_{max}$). To make a software renderer device-independent, coordinate values are mapped into a fractional range spanning [0,1] via **Normalization.**

$$
x_{new}​ =\frac {x^′−x_{min​}} {x_{max}​−x_{min}} 
$$

Because we previously inverted $x^′$ for screen parity, the normalized horizontal space shifts to [−1,0]. Adding a unit scalar maps it back to a clean, standard frame canvas range:

$$
x_{ndc}=1.0-(\frac {x^′−x_{min​}} {x_{max}​−x_{min}} )
$$

**Limitations of the Wire-Frame Paradigm:** * *The Wire-Frame Artifact:* Because this pipeline only transforms lines, back-facing elements remain completely visible, resulting in an ambiguous "see-through" outline. Resolving this requires an indexed face table to track solid surfaces, allowing the engine to drop shapes facing away from the eye vector.

- *The Static Model Crunch:* Hardcoding animation properties directly inside a vertex data array (e.g., calculating manual trigonometric offsets on each vertex entry) is terribly inefficient. True graphics systems preserve a clean, untouched copy of the original model data in local **Modeling Space** and pass it through dynamic matrix transformation pipelines at runtime to handle spatial movements.

## The Mathematics of Planar Geometric Projections

When moving into 3D graphics architectures, the perspective math introduced is formalized using standard 4×4 matrices operating on **homogeneous coordinates**. This allows the graphics pipeline to blend spatial translations, rotations, and perspective divisions into a single unified matrix multiplication pass.

**Standard Perspective Projection Matrix (COP at Origin, Projection Plane at $z=d$)** To project a 3D point $P(x,y,z)$ onto a viewing plane placed at a set distance d along the $z-axis$, we use similar triangles to calculate the projected coordinates $P_p(x_p,y_p,z_p)$:

$$
\frac{x_p}{d}=\frac{x}{z}\rarr x_p=\frac{d . x}{z} = \frac{x}{z/d}
$$

$$
\frac{y_p}{d}=\frac{y}{z}\rarr y_p=\frac{d . y}{z} = \frac{y}{z/d}
$$

This transformation is represented by the perspective projection matrix $M_{per}$:

$$
M_{per}= \begin{bmatrix}
    1 & 0 & 0 & 0 \\
    0 & 1 & 0 & 0 \\
    0 & 0 & 1 & 0 \\
    0 & 0 & 1/d & 0
\end{bmatrix}
$$

![Screenshot 2026-06-05 at 11.20.47 PM.png](Lect%20#1%20Foundational%20Pipeline%20Prototyping%20&%20Hierar/Screenshot_2026-06-05_at_11.20.47_PM.png)

Multiplying a standard 3D homogeneous point $P=[x,y,z,1]^T$ by $M_{per}$ produces an intermediate coordinate vector: 

$$
M_{per} . \begin{bmatrix}
    x \\
    y \\
    z \\
    1
\end{bmatrix} = \begin{bmatrix}
    x \\
    y \\
    z \\
    z/d
\end{bmatrix}
$$

To convert this vector back to standard 3D space, the pipeline performs a **perspective divide** by the homogeneous scaling factor $W$ (where $W=z/d$):

$$
P_p=\begin{bmatrix}
    \frac{x}{z/d} \\
    \frac{y}{z/d} \\
    \frac{z}{z/d} 
\end{bmatrix} = \begin{bmatrix}
    \frac{d.x}{z} \\
    \frac{d.y}{z} \\
    d
\end{bmatrix}
$$

This maps the geometry exactly onto the target projection plane at $z=d$.

# Contextual Multi-Modal Perception & High-Level Visual Illusions

![Screenshot 2026-06-05 at 10.14.56 PM.png](Lect%20#1%20Foundational%20Pipeline%20Prototyping%20&%20Hierar/Screenshot_2026-06-05_at_10.14.56_PM.png)

**The Target Observer: Human Eye vs. Computer Vision:** * *Human Receivers:* Visual processing occurs through highly local edge filters. Consequently, subtle, nonadjacent color errors across widely separated pixels are usually ignored.

- *Machine Receivers:* Digital cameras feeding automated Computer Vision systems evaluate absolute digital array data uniformly. In this engineering context, nonadjacent color inconsistencies can trigger significant failures or calibration errors.

**Lightness Constancy Under Varying Illumination:** The human eye acts as an adaptive sensor rather than an absolute luminance meter. When a uniform gray patch is placed against varying dark or light backdrops, local **Contrast Bias**warps our subjective perception of its lightness. Conversely, the brain uses this exact mechanism to establish **Lightness Constancy**: it maintains a stable, permanent interpretation of an object’s surface color even when shifting environmental illumination completely alters the raw incoming radiance.

**Gestalt Continuation ($C^1$ Random Walk Theory):** When an object is partially obscured by a foreground element, the brain does not treat it as fragmented pieces. It reconstructs occluded lines at **T-junctions** (where background boundaries intersect foreground edges) using an implicit pathing system. This can be modeled as a **$C^1$ Random Walk**, where the visual system projects a probability density distribution ($p$) behind the obstruction. The geometric ridge lines of $p$ define the most likely inferred continuous path. Alignment offsets or nonparallel lines sharply drop this connection probability.

**The Poggendorff Alignment Artifact:** A classic limitation of this internal line-continuation filter is the misperception of acute angles. When a diagonal line passes behind a solid vertical barrier, the exit segment appears visibly misaligned or shifted. This perceptual error can be corrected by introducing explicit parallel texture cues or geometric markers that reinforce depth layering, which forces the brain to correctly evaluate the parallel spatial planes.

**The Power of Expressive Abstraction:** In non-photorealistic or expressive rendering (such as engineering or medical diagrams), artists strip away complex backgrounds to guide viewer attention. However, removing texture or environmental contexts can accidentally trigger alignment illusions or strip away critical spatial markers used by the early vision pipeline.

Shadow Cues as Spatial Anchors:

- *Depth over Geometry:* Projecting cast shadows provides an incredibly strong spatial cue for depth and flight paths that easily overpowers conflicting perspective cues (like size shrinking). This depth anchor is largely independent of precise geometric shape; a crude square shadow handles depth tracking for a sphere nearly as effectively as a precise circular disk.
- *Contact Validation:* Shadows cast precisely where an object intersects a background plane provide immediate spatial context. Omitting these contact shadows breaks the spatial connection, causing items to look like they are floating detached in 3D space.

**Perceptual Integration in Render Engines:** Modern path tracers save immense processing overhead by steering rays based on a post-perception error budget. Instead of distributing rendering samples evenly across an entire scene, sample density is minimized in complex, chaotic textures where artifacts are naturally masked by human vision, and concentrated heavily along high-contrast shadow boundaries where the eye is hyper-sensitive.