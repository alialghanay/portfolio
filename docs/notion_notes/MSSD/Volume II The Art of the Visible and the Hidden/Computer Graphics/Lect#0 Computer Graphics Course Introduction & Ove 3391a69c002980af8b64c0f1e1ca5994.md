# Lect#0 Computer Graphics Course Introduction & Overview

> this course based on **Computer Graphics Principles and Practice 3th Edition Book by (**JOHN F. HUGHES, ANDRIES VAN DAM, MORGAN MCGUIRE, DAVID F. SKLAR, JAMES D. FOLEY, STEVEN K. FEINER, KURT AKELEY).
> 

# Definition:

**Computer graphics** is the science and art of communicating visually via a computer’s display and its interaction devices.

- **Traditional Interaction:** Historically, visual communication has been a one-way street—from the computer to the human. Humans interact back using physical input devices like keyboards, mice, and game controllers.
- **The Shift to Computer Vision:** This dynamic is changing. Visual data is now flowing back to computers through video and depth cameras, enabling interfaces driven by computer vision algorithms.
- **Human-Centric Design:** Because humans are the ultimate consumers of a computer's visual output, graphics programs must be designed around how human perception works. If humans can't or won't notice a certain visual detail, there is no need for the computer to waste resources computing or displaying it.

# Aspects of Computer Graphics

- Mathematics (describe shape, preform & calculate necessarily algorithms and calculations).
- physics (model light and to perform simulations for animation).
- human perception (abilities determine our allocation of resources—we don’t want to spend time rendering things that will not be noticed).
- human-computer interaction (to make the computer-to-human direction of communication most effective).
- engineering (optimizing the allocation of bandwidth, memory, and processor time).

<aside>
💡

In the field of computer graphics, the word “model” can refer to a geometric model or a mathematical model.

A **geometric model** is a model of something we plan to have appear in a picture (ex: car, a house …etc).

A **mathematical model** is a model of a physical or computational process (ex: how light reflects from glossy surfaces).

</aside>

### Computer Graphics vs. Computer Vision

- **Graphics is like "Multiplication":** It calculates light leaving an object by multiplying incoming light by the object's reflectivity, repeating this recursively to determine what reaches the camera.
- **Vision is like "Factorization":** It works backward. Given a finished image, a vision system tries to break it down to deduce the original lighting and scene contents.
- **The Reality:** Neither field is that simple. Vision systems rely heavily on scene assumptions or multiple camera angles/time frames to solve problems.

### Field Expansion & Convergence

- **Graphics is evolving:** It goes beyond simple rendering to include geometric modeling, complex surface/fog reflectance, physics-based animation, and virtual interaction.
- **Fields merging:** Graphics and computer vision are blending together.
    - *Example (Raskar’s camera):* Uses computer vision to analyze multiple flash photos for object contours, then uses computer graphics to render a non-photorealistic image.

<aside>
💡

![Screenshot 2026-06-05 at 6.39.46 PM.png](Lect#0%20Computer%20Graphics%20Course%20Introduction%20&%20Ove/4ce2dab1-c19f-4e38-8d56-441238366a7c.png)

*Figure 1.1: A nonphotorealistic camera can create an artistic rendering of a scene by applying computer vision techniques to multiple flash-photo images and then rerendering the scene using computer graphics techniques. At left is the original scene; at right is the new rendering of the scene. (Courtesy of Ramesh Raskar;  2004 ACM, Inc. Included here by permission.)*

</aside>

### Realism vs. Qualitative Areas

- **Success in Realism:** Computer graphics has been highly successful in realistic rendering because it simulates established mathematical models from physics.
- **Struggle in Animation/Interaction:** Areas like animation and user interaction are harder to perfect because they are qualitative and lack pre-existing physics equations.

<aside>
💡

### The World of Computer Graphics

- **SIGGRAPH:** The top academic conference and trade show for computer graphics. Its proceedings are the industry's most important reference guide.
- **Industry Impact:** Crucial to entertainment (movies, TV, games) and data visualization (medicine, architecture, weather maps).
- **Everyday Use:** Drives the graphical user interfaces (GUIs) on our phones, computers, and dashboards.
</aside>

## Current and Future Application Areas

- **Rapid Adoption:** High-speed visual communication and plunging silicon costs have made graphic displays cheap and everywhere—even on cheap toys.
- **Rising Expectations:** Video games handle millions of polygons per second, and movie special effects look perfectly real.
- **Modern Inputs:** Instead of building 3D models from scratch, we now use digital photos, scanners, and camera-based gesture tracking.
- **Expanding Tech:** Graphics are growing beyond entertainment into science, medicine, and engineering, using hardware like VR headsets, smartphones, and giant multitouch walls.
- **The Balancing Act (Primitives vs. Frame Rate):** Performance is measured in *primitives per second* (e.g., shapes/arrows drawn). Developers must balance image detail (more primitives per frame) against animation smoothness (more frames per second).

![Screenshot 2026-06-05 at 7.15.26 PM.png](Lect#0%20Computer%20Graphics%20Course%20Introduction%20&%20Ove/Screenshot_2026-06-05_at_7.15.26_PM.png)

## User-Interface Considerations

- **The Rise of Interactivity:** Computer graphics are no longer just static images to look at; they are highly interactive, making user interfaces (UIs) just as important as visual quality.
- **The WIMP Stagnation:** Desktop UIs have relied on the same WIMP (Windows, Icons, Menus, Pointers) model for decades. Touchscreens are a step forward but still mimic these older systems.
- Economic Shift:
    - *in 1960:* Computers were expensive, so human time was wasted to keep the machine running efficiently.
    - *By 2000:* Computers became cheap and human time became the valuable resource. Good UI design saves expensive human time.
- **Human Factors in UI:** Great design relies on psychology and perception. Menus must be grouped logically, buttons must be easy to target, and interfaces must adapt to different devices and color-blind users.
- **Perception Drives Graphics:** Because graphics are made for people, success depends on human perception. There is no point in wasting computing power on visual details that humans won't notice or care about.

### A Brief History

- **Early Constraints:** Due to limited 1960s/1970s processor power, early researchers had to use heavy shortcuts. Polygons took minutes to render, and computing power was too low to calculate individual pixels.
- **Simplifying Shortcuts:** To save power, early graphics assumed objects reflected light like flat paint, used "ambient light" to fake bouncing light, and guessed interior triangle colors based only on their corners.
- **The Classical Shading Model:** Though ad hoc, early approximations created a foundational 3-part lighting model still used today:
    - *Ambient:* A baseline, omnidirectional light ensuring nothing is completely black.
    - *Diffuse:* Light that scatters equally in all directions (matte surfaces).
    - *Specular:* Directional, shiny reflections (from rough plastic to perfect mirrors).
- **Display Evolution:** Technology shifted from old vector devices to **raster devices** (grids of pixels like CRTs and LCDs). Screens steadily grew in resolution, physical size, and **dynamic range** (the contrast between the absolute brightest and darkest pixels).
- **Hardware Leaps:** * *Commodity Graphics Cards:* Standardized hardware allowed software to run on many different computers.
    - *The WIMP GUI:* Moved graphics out of specialized labs and into everyday desktop computing.
    - *Programmable Graphics Cards (GPUs):* Introduced "shaders"—small programs sent directly to the graphics card to handle complex visual effects, freeing up the main CPU.

## An Illuminating Example

- **The Physics Deficit:** If you model a basic scene—like a 100W lightbulb 1 meter above a gray table—physics dictates that the light should fade at a rate of [1/d2] (inverse-square law) as you move away from the bulb. However, standard graphics packages historically ignored physics, lacking units like meters or joules.

![licensed-image.jpeg](Lect#0%20Computer%20Graphics%20Course%20Introduction%20&%20Ove/licensed-image.jpeg)

- **Why Accurate Physics Looked "Wrong":** Applying the correct physics ([1/d2] falloff) to old graphics setups actually made images look worse. This was due to display limitations, such as a narrow color range (0 to 255) and low dynamic range. Programmers used fake, linear light-fading tricks just to make things look visually acceptable.
- **The Forgiving Human Eye:** Early graphics achieved realism despite unscientific math because the **Human Visual System (HVS)** is incredibly robust—it naturally fills in the blanks and makes sense of flawed images. However, when blending real digital photos with fake graphics, the HVS instantly spots any mismatch in lighting.
- **Realism vs. Information Display:** Physical simulation isn't always the goal. For everyday tasks like reading a webpage or document, standard pixel brightness works fine without physics.
- The Need for Accuracy and Abstraction:
    - *Accuracy:* For e-commerce (e.g., clothing or paint colors), screen colors must be exact so users see reality.
    - *Abstraction:* For general communication, graphics can ignore physical lighting entirely and focus purely on abstract shapes, layout, and forms to deliver a clear message.

## Goals, Resources, and Appropriate Abstractions

- **The Core Strategy:** To simulate anything, first understand the underlying math/physics, then pick approximations that meet your goals while staying within your resource limits (time, CPU power).
- **Choosing Data Structures:** Selecting the right representation for data is critical. For example, a 2D surface can be stored as:
    - A standard rectangular grid.
    - A network of triangles (common for fluid flow).
    - A smart "cell" system that only uses high detail where values are changing fast.
- **The Wise Modeling Principle:**
Understand the phenomenon and your goal →
choose a rich enough abstraction →
pick adequate data representations →
test your results (via user studies for perception, or math checks for physics).
- **The 3-Part Physical Model:** Computer graphics physics typically splits into three distinct layers to help with debugging:
    - *Physical Model:* The real-world rules (e.g., ocean waves move due to gravity).
    - *Mathematical Model:* The equations (e.g., representing wave height using time-dependent grid functions).
    - *Numerical/Computational Model:* The code implementation (e.g., using finite differences to calculate the next frame).
- **The Multi-Model Challenge:** Unlike other areas of computer science that rely on a single machine model, graphics requires managing physical, mathematical, numerical, computational, and perceptual models all at once.
- **The Visual System Impact Principle:** Always consider human visual limits to save processing power.
    - *Example:* Since humans can't see X-rays or radio waves, graphics programs completely ignore non-visible electromagnetic spectrums.
    - *Example:* Because human eyes perceive brightness logarithmically, display hardware scales pixel values so equal steps feel like equal changes in light.
- **Human Limits in 2D Design:** Human physical limits dictate UI size. For instance, visual acuity determines text readability, and motor control limits button sizes (e.g., you cannot reliably click a single, isolated pixel with a standard mouse).

### Deep Understanding versus Common Practice

- **The Evolution of Shortcuts:** Common practices in computer graphics exist because they provided "good-enough" results when technology was limited.
- **The Critique Approach:** This book explains these common practices first, but follows up with a critical analysis so you can see their actual limitations.
- **The Goal:** Balancing real-world industry standards with a deep, foundational understanding of the field.

# Numbers and Orders of Magnitude in Graphics

**The Scale of Light:** Visible light is incredibly tiny. Its wavelength ranges from **400 to 700 nanometers** (nm).

- A nanometer is $10×10^{−9} m$  (or 1 billionth of a meter).
- For comparison, a single strand of human hair is about 100 to 200 light wavelengths thick.

## Light Energy and Photon Arrival Rates

Light is made of tiny, individual packets of energy called **photons**. To figure out how much energy a single photon holds, we use **Equation 1.1**:

$$
E = \frac{hc}{\lambda}​
$$

Breaking down the variables:

- $E =$ **Energy** of the photon (measured in Joules, J).
- $h =$ **Planck’s Constant** $(≈6.6×10^{−34} J⋅sec)$. This is a fixed universal constant used in quantum physics.
- $c =$ **Speed of Light** ($≈3×10^8 m/sec$).
- $\lambda =$ **Wavelength** of the light (the color of the light).

Step-by-Step Calculation:

1. Combine the top constants ($h×c$):

$$
6.6×10^{−34}×3×10^{8}≈1.98×10^{−25} J⋅m
$$

This simplifies our formula to **Equation 1.2**:

$$
E≈\frac{ 1.98×10^{−25} J⋅m​}{\lambda}
$$

1. **Plug in a specific color (Red/Orange light at 650 nm):** Convert nanometers to meters: 

$$
650 nm=650×10^{−9} m.
$$

Now divide the top by the bottom (**Equation 1.3**):

$$
E≈ \frac {1.98×10^{−25}}{650×10^{−9}} ​≈3×10^{−19}Joules

$$

Note: This is an incredibly small number: a 3 with 18 zeros in front of it after the decimal point!

### Photons in the Real World:

- **100W Lightbulb:** Consumes 100 Joules of energy per second, but only converts about 2% into visible light (2 Joules/sec).
- **Photons Emitted:** Divide 2 Joules by our single photon energy ($3×10−19 J$):

$\frac{2}{3×10^{−19}}≈6.6×10^{18}$ photons per second.
- **Room Illumination:** In a standard office, about **$10^{12}$ (1 trillion) photons** hit every single square centimeter of the room every second.
- **The Dynamic Range of the Eye:** Direct sunlight hits with **1,000 times** more photons, while a dim night-light room receives **1/100th**. The human eye can adapt to see across a massive scale where daytime light is up to **10,000,000,000 (10 billion) times brighter** than nighttime light.

## Display Characteristics and Resolution of the Eye

- **Pixel Size:** Modern screens have millions of pixels. On a standard desktop monitor, the distance between the center of two pixels is a mere **0.25 mm**.
- **Monitor Contrast:** A typical monitor has a **500:1 dynamic range**, meaning its absolute brightest white pixel emits 500 times more energy than its darkest black pixel.
- **The Limit of Human Vision:** The human eye can only resolve details down to about **1 minute of arc** (an angular measurement).
    - At a normal desktop viewing distance of 1 meter, this means the eye cannot separate details smaller than **0.3 mm**.
    - Because modern pixels are already shrinking past this 0.3 mm threshold, high-density screens are hitting the point where individual pixels are completely invisible to the human eye.
- **Peripheral vs. Motion Sensitivity:** Your eyes have terrible resolution at the outer edges of your vision (wasting high-density pixels there), but they are incredibly sensitive to motion. Two pixels rapidly flashing back and forth can instantly catch a user's attention.

## Digital Camera Characteristics

- **Capturing Light:** A standard camera lens has a tiny opening of $0.1 cm^2$.
- **The Math of Exposure:** If you place that camera $10 cm$ away from a lightbulb, the light spreads out in a sphere.
    - The surface area of that $10 cm$ sphere is about $1,200 cm^2$.
    - Because the lens is only $0.1 cm^2$, it intercepts a tiny fraction of the total light:
    
    $$
    \frac{ 0.1 cm^2}{1200 cm^2} = \frac{1}{12,000} of the total emitted photons.
    $$
    
- **Pixel Capture:** During a quick 0.01-second snapshot of the bright bulb, a 1-megapixel sensor will receive roughly **1,000,000 photons per pixel**. If snapping a dark object (like a dark carpet), a pixel might only catch **100 photons**.

## Processing Demands of Complex Applications

- **Performance Metrics:** Graphics hardware performance is measured by two competing demands:
    - **Polygon Rate:** How many 3D shapes the system can calculate per second.
    - **Fill Rate:** How many individual screen pixels the system can color per second.
- **The Overlap Problem:** A complex video game scene might easily contain **1 million polygons**, but only about 100,000 are actually visible. The rest are hidden behind other objects or sit outside the player's view.
- **Polygons Smaller Than Pixels:** Because modern 3D models are incredibly detailed, individual polygons in a mesh are often smaller than a single pixel on the screen. This rule holds true for both real-time video games and high-end Hollywood special effects.

# The Graphics Pipeline

**The Assembly Line Concept:** The transformation of a mathematical 3D model into 2D screen pixels happens via a sequential **graphics pipeline**. Each stage passes its completed work to the next, allowing the first stage to immediately begin processing the next batch of data.

**Fixed-Function vs. Shaders:** Traditional pipelines were "fixed-function," meaning programmers could only tweak predefined parameters. Modern architectures use **shaders**—highly customizable, dedicated mini-programs that run directly on the GPU to handle complex, custom visual effects.

## Texture Mapping and Approximation

**Texture Mapping:** Wrapping a 2D image (like artwork, photos, or patterns) onto a 3D polygon mesh, acting like a digital decal or sticker.

**Surface Normals:** A **normal vector** is a line perpendicular to a surface at any given point. It is critical for calculating how light bounces off an object.

![Screenshot 2026-06-05 at 8.21.40 PM.png](Lect#0%20Computer%20Graphics%20Course%20Introduction%20&%20Ove/Screenshot_2026-06-05_at_8.21.40_PM.png)

**Normal Mapping (Bump Mapping Trick):** Instead of using a complex 3D model with thousands of tiny polygons to create detail, graphics engineers use a texture map to alter the surface normals on a completely smooth object.

- *The Result:* The surface falsely appears bumpy, lumpy, or highly detailed under light.
- *The Limitation:* The illusion breaks down at the silhouette (edges) of the object, where the true, perfectly smooth geometry becomes obvious. It represents a vital tradeoff between physical correctness and memory/processing efficiency.

## The More Detailed Graphics Pipeline

**Throughput vs. Latency:** While deep pipelines increase throughput (processing more data at once), adding stages increases **latency** (the delay or lag before an input produces a final frame), which can hurt real-time interactivity.

The 4 Core Pipeline Stages:

1. **Vertex Geometry Processing:** Takes the raw points (vertices) of a 3D mesh and applies geometric transformations (moving, rotating, or scaling them).
2. **Triangle Processing & Rasterization:** Converts continuous 3D mathematical triangles into discrete, pixel-sized pieces called **fragments** based on the virtual camera's view.
3. **Texturing and Lighting:** Computes the actual color of each fragment by applying light models, colors, and textures.
4. **Fragment Combination (Image Assembly):** Determines which fragments are closest to the camera (discarding hidden surfaces) and blends them together into the final image.

**Hardware Evolution & The Wheel of Reincarnation:** Most pipeline tasks run on a dedicated **Graphics Processing Unit (GPU)**. Historically, graphics coprocessors undergo a cycle: they start as independent units, grow so powerful that programmers hijack them for non-graphics math, eventually merge directly into the CPU, and then a *new* separate graphics chip is invented to handle the display, restarting the loop over superior technological terrain.

![Screenshot 2026-06-05 at 8.26.24 PM.png](Lect#0%20Computer%20Graphics%20Course%20Introduction%20&%20Ove/Screenshot_2026-06-05_at_8.26.24_PM.png)

# Art, Design, and Perception

**Communication over Realism:** Simple drawings can convey more meaning than complex 3D renders. Graphics should focus on communication rather than pure realism.

**The Uncanny Valley:** "Almost right" digital faces look creepy. Human comfort drops sharply right before a render becomes perfectly photorealistic.

**The Visual Budget:** Both artists and computers work with strict resource budgets. Computers track polygons and pixels; artists track brushstrokes. Both leverage how the eye works to save resources (e.g., using line art or flat colors).

**Perceptual Traps (Mach Banding):** The human eye is hyper-sensitive to contrast. If you use adjacent strips of flat color to simulate a smooth gradient, the eye will see phantom bright/dark stripes at the borders (**Mach banding**).

# Basic Graphics Systems

**Hardware Components:** Consists of input devices, a CPU (runs the app logic), a GPU (handles rendering instructions), and a display screen made of an RGB pixel array (LCD, OLED, etc.).

**The Interaction Loop:** The CPU processes user inputs and sends drawing instructions to the GPU. This display cycle typically updates at **15 to 75 frames per second (fps)**. Low frame rates or high latency (lag) ruin the user experience.

## Graphics Data & Spaces

To display a 3D object, its coordinates must pass through a chain of different coordinate systems:

- **Modeling / Object Space:** The local coordinate system where an individual 3D shape is built from scratch (e.g., a 3D die centered at (0,0,0)).
- **World Space:** The master coordinate system where all separate 3D objects, virtual lights, and cameras are positioned together in a single scene.
- **Camera Space:** Re-calculates all world coordinates relative to the virtual camera's point of view (where the camera is the origin (0,0,0)).
- **Normalized Device Coordinates (NDC):** Flattens the 3D coordinates into a standard floating-point box where visible objects fit precisely between −1 and 1 on the X and Y axes. Anything outside this range is clipped out of view.
- **Image / Pixel Space:** The final step scales and rounds the NDC floats into exact integer pixel coordinates matching the actual screen resolution (e.g., 0 to 1280).
- **Texture Coordinates:** Attached directly to 3D vertices in object space to map exactly how a 2D image sheet stretches over the 3D surface mesh.

# Polygon Drawing As a Black Box

- **Temporary Shortcut:** Because converting 3D mathematical shapes into screen pixels is highly complex, it is best to treat polygon drawing as a **"black box"** for now.
- **The Black Box Concept:** You feed the system a polygon with its colors, and it handles the complex math behind the scenes to light up the correct pixels.
- **The Goal:** This abstraction lets you experiment immediately with user interaction, colors, and coordinate systems without getting bogged down in low-level rendering code.

# Interaction in Graphics Systems

**Dual-Thread Architecture:** Interactive graphics programs typically run two execution threads in parallel:

- **Main Thread:** Handles core application logic and data processing.
- **GUI Thread:** Manages the user interface components (buttons, sliders, text fields).

**The Callback Mechanism:** UI components bridge the two threads using **callback procedures** (functions triggered by user actions).

```xml
[User Clicks Button] ──> (GUI Thread) ──> [Triggers Callback] ──> (Main Thread Logic)
```

**Appearance vs. Behavior:** Every interactive UI component has an **appearance** (how it looks) and a **behavior** (the logic executed by its callback). Well-designed interfaces ensure that a component's appearance clearly signals its behavior (e.g., a button labeled "Quit" should close the application).

**Framework Automation:** The operating system and graphics framework automatically manage the synchronization and scheduling between these threads, keeping it transparent for the programmer.

# Criteria for Classifying Graphics Applications

**Refresh Frequency:** High-frequency/constant updates (e.g., 3D video games) versus low-frequency updates triggered only by user actions (e.g., word processors).

**Coordinate Systems:** Continuous mathematical systems using floating-point numbers versus discrete, direct pixel-coordinate mapping.

**Camera Models & Clipping:** Applications either render scenes through a virtual 3D camera model or view flat documents using a 2D bounding box. Both systems must perform **clipping** to remove any data falling outside the designated display rectangle.

**Object Behaviors:** Standard UI elements (buttons, menus) possess built-in interaction behaviors managed by the UI system. In contrast, game entities (e.g., an enemy character) handle interactions through separate, custom game logic threads.

**Realism vs. Abstraction:** Photorealistic or styled non-photorealistic environments (e.g., 3D games) versus abstract schematic diagrams (e.g., circuit design tools) where physical lighting simulations are completely ignored.

**Physical Units vs. Plain Numbers:** Defining layout dimensions using absolute physical units (inches, centimeters) allows an interface to automatically scale and adapt its layout fluidly across a 1.5-inch smartphone screen up to a 19-inch desktop monitor.

Display Model Management:

- *Automated Retained-Mode:* The platform manages the scene model and handles screen redraws automatically.
- *Manual Immediate-Mode:* The application directly handles "damage repair" (manually redrawing newly revealed screen regions when overlapping windows move), preventing performance drops during expensive visual calculations.

# Different Kinds of Graphics Packages

- **The API Abstraction:** Software relies on an Application Programming Interface (API) to mask the differences between highly varied underlying graphics cards and hardware chipsets.
- Low-Level vs. High-Level Packages:
    - *Low-Level:* Offers direct hardware control, sometimes down to setting individual pixel values.
    - *High-Level (Graphics Platforms):* Automates scene rendering, managing high-level declarations of cameras, light properties, 3D objects, and asset spaces.
- **Modern Game Engines:** The highest layer of graphics abstraction. Engines bundle advanced rendering pipelines with fully integrated sub-systems, including rigid-body physics simulation, character artificial intelligence (AI), and dynamic frame-rate scaling.

# Building Blocks for Realistic Rendering

To create a convincing visual illusion in a user's mind, a graphics system must master six foundational pillars: the physics of light, material interactions, light capture (cameras), display technology, the human visual system, and advanced mathematics.

## Light

Core Approximations:

- Light travels in straight-line rays until striking a surface.
- Shiny surfaces reflect light like billiard balls (angle of incidence = angle of reflection).
- Matte surfaces (like chalk) are microscopically rough, scattering light in many directions.
- Camera pixels and eye cells act as integrators, summing up arriving photons over a specific area and time window to generate a sensor response.

**The Scale Problem:** The sun strikes a surface with roughly $10^{21}$ photons per square meter every second. Computers cannot afford to simulate individual photons; efficiency requires smart mathematical approximations.

## Objects and Materials

**Geometry:** Objects are represented strictly by their surfaces, which are broken down into triangular polygonal meshes. Air is assumed to be perfectly empty (no light scattering).

**Surface Normals:** Every triangular facet has a perpendicular unit vector $\hat n$ pointing outward. This vector dictates how light bounces off that specific triangle.

**Specular Reflection (Mirrors):**Light arriving from direction $\ell$ reflects perfectly across the surface normal $\hat n$ within the same plane.

**Lambertian (Diffuse) Reflectance:** Light scatters equally in all directions. The brightness depends directly on the absolute value of the dot product $∣\ell⋅\hat n∣$, which is the cosine of the angle between the surface normal and the light source.

**Phong & Blinn-Phong Specular Highlights:** Shiny highlights change based on your viewing angle. This is modeled using the shininess exponent k and the specular highlight vector:

$$
h=\frac{e-\ell}{||e-\ell||}

$$

Where $e$ is the eye vector pointing to the viewer, and $−ℓ$ is the vector pointing toward the light source.

## Light Capture & Image Display

**Capture Sampling:** Cameras evaluate incoming light integrals over the sensor's physical area. Because exact math is too heavy, systems use **numerical integration (sampling)**. Evaluating only the exact center point of a pixel works well for smooth images but fails and creates artifacts when visual detail changes rapidly.

**Display Output:** Displays map pixels using RGB color triples (typically 1 byte per channel, ranging from `0` to `255` or hexadecimal `0x00` to `0xFF`). Emitted light scales non-linearly to match human logarithmic visual processing.

## The Human Visual System (HVS)

**Contrast Adaptation:** The eye adapts to ambient environments to process contrast spanning a 1000:1 ratio at any given moment. Human perception of brightness is highly non-linear: cutting light intensity by 80% only makes it appear half as bright to the human brain.

**The Blessing and the Curse:** The HVS is aggressively optimized to correct bad visual inputs and recognize shapes (e.g., finding faces in static noise).

- *The Blessing:* Very simple or physically incorrect graphics approximations can easily trick the eye into thinking an image looks good.
- *The Curse:* Flawed, incorrect algorithms can easily masquerade as "correct" simply because they look passable, which can mask severe logical bugs.

## Mathematics & Integration and Sampling

**Math Toolkit:** Professional graphics engineering heavily demands trigonometry, small vector/matrix operations, basic calculus (derivatives and integrals), geometry, surface topology, and strong core linear algebra.

**Statistical Rendering:** Pixels are statistical measurements of light integrals. When using a finite number of random samples to estimate light paths, variations show up on screen:

- Uncorrelated pixel variances create grain or **visual noise (speckle)**.
- Correlated sampling failures create aliasing, resulting in stair-stepped lines known as **jaggies**.

# Learning Computer Graphics

**The Intertwined Nature of Graphics:** The field is highly non-linear. Every topic is tangled with others, making successive disclosure (initial sloppy models followed by gradual corrections) necessary to avoid spending a full semester on theory before rendering a single image.

**The "Sloppy Model" Compromise:** Starting with basic, non-photorealistic approximations provides immediate, hands-on experience with coordinate spaces, polygon meshes, and basic rendering logic. This practical foundation makes advanced physical models much easier to digest later.