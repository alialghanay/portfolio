# Lect#6 Images and Signal Processing

Green Channel

For an integral image composed of multiple micro-images (elemental images corresponding to each lenslet), the overall quality is measured using the average PSNR across $N$ lenses ($PSNR_{AVR}$):

# **A Broad OverviewKey Idea**

To understand digital images, we must analyze light as a continuous signal ( $S(x)$ ) and study how converting that signal into discrete pixel values can introduce visual distortions called **aliasing**.

# 3D Integral Imaging Quality Measurements

A reliable quality measure is a much-needed tool for determining the type and amount of image distortion. The method most commonly used for comparing the similarity of two images is to compute the Peak Signal-to-Noise Ratio (PSNR).

The reference 3D integral image $f(i, j)$ is generated using a fully integral ray-tracing algorithm, and the second 3D integral image $g(i, j)$ is obtained using a 3D integral interpolation algorithm.

The Mean Square Error (labeled in the source text as $RMSE$) for a single color channel is defined as:

$$
RMSE = \frac{1}{M \times N} \sum_{i=0}^{M-1} \sum_{j=0}^{N-1} \left( f(i, j) - g(i, j) \right)^2
$$

Where:

- $f(i, j)$ is the original, fully ray-traced image.
- $g(i, j)$ is the interpolated (approximated) version of the image.
- $M \times N$ is the pixel dimension of the image.

The average root mean square error ($AverageRMSE$) across the Red, Green, and Blue color channels is calculated as:

$$
AverageRMSE = \frac{RMSE_{\text{RED}} + RMSE_{\text{GREEN}} + RMSE_{\text{BLUE}}}{3}
$$

Using this average, the Peak Signal-to-Noise Ratio (PSNR) in decibels (dBs) is defined as:

$$
PSNR = 10 \log_{10} \left( \frac{255^2}{AverageRMSE} \right)
$$

For an integral image composed of multiple micro-images (elemental images corresponding to each lenslet), the overall quality is measured using the average PSNR across $N$ lenses ($PSNR_{AVR}$):

$$
PSNR_{AVR} = \frac{1}{N} \sum_{i=0}^{N-1} PSNRperlens_{i}
$$

### Experimental Results: Teapot Scene

The performance of the proposed system was measured in terms of the interpolation achieved and the quality of the reconstructed image relative to the fully ray-traced original.

Table 5.1 displays the quality measurement results obtained for the **Teapot Scene** across cylindrical lenses 30 through 37.

| **Lens Identifier** | **RMSERed** | **RMSEGreen** | **RMSEBlue** | **RMSEAverage** | **PSNR (dBs)** |
| --- | --- | --- | --- | --- | --- |
| **Cylindrical lens 30** | 14.3402 | 11.0637 | 15.3345 | 13.5795 | 36.8020 |
| **Cylindrical lens 31** | 10.8422 | 7.7551 | 10.3019 | 9.63306 | 38.2932 |
| **Cylindrical lens 32** | 9.8158 | 7.5205 | 10.7165 | 9.3509 | 38.4223 |
| **Cylindrical lens 33** | 11.3117 | 8.1444 | 12.1024 | 10.5195 | 37.9109 |
| **Cylindrical lens 34** | 13.1114 | 9.4471 | 13.5993 | 12.0526 | 37.3200 |
| **Cylindrical lens 35** | 11.7595 | 7.9082 | 11.5967 | 10.4215 | 37.9514 |
| **Cylindrical lens 36** | 15.5898 | 10.7387 | 17.2305 | 14.5196 | 36.5113 |
| **Cylindrical lens 37** | 10.7068 | 7.6300 | 11.3042 | 9.8803 | 38.1831 |

Using these individual measurements, the cumulative average PSNR ($PSNR_{AVR}$) for the 8 evaluated lenses is calculated as:

$$
PSNR_{AVR} = \frac{301.3942}{8} = 37.674275 \text{ dBs}
$$

Generally, a PSNR value above $30\text{ dBs}$ is considered acceptable in digital image quality assessments. In addition to this quantitative metrics evaluation, subjective assessments confirmed that no visible degradation in image quality was observed.

## step-by-step example using a miniature $2 \times 2$ **pixel image** across its Red, Green, and Blue color channels.

### The Setup

Let's assume our image has a resolution of $2 \times 2$ pixels ($M = 2, N = 2$).

We have the **original ray-traced image (**$f$**)** and the **interpolated image (**$g$**)**. Below are their 8-bit integer pixel values (ranging from $0$ to $255$) for each color channel:

Red Channel

$$
f_{\text{RED}} = \begin{bmatrix} 150 & 162 \\ 140 & 155 \end{bmatrix}, \quad g_{\text{RED}} = \begin{bmatrix} 148 & 165 \\ 138 & 150 \end{bmatrix}
$$

Green Channel

$$
f_{\text{GREEN}} = \begin{bmatrix} 90 & 95 \\ 100 & 110 \end{bmatrix}, \quad g_{\text{GREEN}} = \begin{bmatrix} 88 & 96 \\ 97 & 108 \end{bmatrix}
$$

Blue Channel

$$
f_{\text{BLUE}} = \begin{bmatrix} 200 & 210 \\ 190 & 220 \end{bmatrix}, \quad g_{\text{BLUE}} = \begin{bmatrix} 205 & 208 \\ 187 & 215 \end{bmatrix}
$$

### Calculate the MSE (labeled as $RMSE$ in your text) for each channel

$$
RMSE = \frac{1}{M \times N} \sum_{i=0}^{M-1} \sum_{j=0}^{N-1} \left( f(i, j) - g(i, j) \right)^2
$$

With $M \times N = 2 \times 2 = 4$ pixels.

**A. Red Channel** $RMSE$
First, let's find the squared difference for each pixel:
• Pixel $(0,0)$: $(150 - 148)^2 = (2)^2 = 4$
• Pixel $(0,1)$: $(162 - 165)^2 = (-3)^2 = 9$
• Pixel $(1,0)$: $(140 - 138)^2 = (2)^2 = 4$
• Pixel $(1,1)$: $(155 - 150)^2 = (5)^2 = 25$
Sum of squared differences $= 4 + 9 + 4 + 25 = 42$.

$$
RMSE_{\text{RED}} = \frac{42}{4} = 10.5
$$

B. Green Channel $RMSE$

- Pixel $(0,0)$: $(90 - 88)^2 = (2)^2 = 4$
- Pixel $(0,1)$: $(95 - 96)^2 = (-1)^2 = 1$
- Pixel $(1,0)$: $(100 - 97)^2 = (3)^2 = 9$
- Pixel $(1,1)$: $(110 - 108)^2 = (2)^2 = 4$

Sum of squared differences $= 4 + 1 + 9 + 4 = 18$.

$$
RMSE_{\text{GREEN}} = \frac{18}{4} = 4.5
$$

C. Blue Channel $RMSE$

- Pixel $(0,0)$: $(200 - 205)^2 = (-5)^2 = 25$
- Pixel $(0,1)$: $(210 - 208)^2 = (2)^2 = 4$
- Pixel $(1,0)$: $(190 - 187)^2 = (3)^2 = 9$
- Pixel $(1,1)$: $(220 - 215)^2 = (5)^2 = 25$

Sum of squared differences $= 25 + 4 + 9 + 25 = 63$.

$$
RMSE_{\text{BLUE}} = \frac{63}{4} = 15.75
$$

### Calculate the $AverageRMSE$

Now we average the $RMSE$ values across the three channels:

$$
AverageRMSE = \frac{RMSE_{\text{RED}} + RMSE_{\text{GREEN}} + RMSE_{\text{BLUE}}}{3}
$$

$$
AverageRMSE = \frac{10.5 + 4.5 + 15.75}{3} = \frac{30.75}{3} = 10.25
$$

## Calculate the PSNR

Using the $AverageRMSE$ value of $10.25$, we compute the logarithmic ratio:

$$
PSNR = 10 \log_{10} \left( \frac{255^2}{AverageRMSE} \right)
$$

$$
\frac{65025}{10.25} \approx 6343.9024
$$

$$
\log_{10}(6343.9024) \approx 3.802357
$$

$$
PSNR = 10 \times 3.802357 \approx \mathbf{38.02 \text{ dBs}}
$$

Since $38.02\text{ dBs}$ is well above the standard $30\text{ dBs}$ threshold, this indicates that our 3D integral interpolation matches the ray-traced original with excellent visual quality.