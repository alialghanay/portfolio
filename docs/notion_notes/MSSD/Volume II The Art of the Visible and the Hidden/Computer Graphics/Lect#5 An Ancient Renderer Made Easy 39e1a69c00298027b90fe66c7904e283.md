# Lect#5 An Ancient Renderer Made Easy

Any point $P$ lying on this plane must satisfy the equation:$(P \cdot \mathbf{N}) + d = 0$

If the camera is inside the sphere ($\mathbf{d} \cdot \mathbf{N} > 0$), the normal is reversed to point inward. This guarantees correct double-sided illumination.

# **Tachyon Ray Tracer**

## Camera & Scene Setup Pipeline

This layer is responsible for parsing global rendering settings from the scene configuration file, managing output file targets, and constructing the 3D camera space.

### Scene Configuration & Parsing

The parser reads global configuration tokens to set up the output image format, viewport resolution, and verbosity.

#### **Raw Material: Scene File Representation**

```
Camera
  projection perspective
  dof
  focallength 0.75
  aperture 0.02
  Zoom 0.666667
  Aspectratio 1.000000
  Antialiasing 128
  Raydepth 30
  Center 0.000000 0.000000 -2.000000
  Viewdir -0.000000 -0.000000 2.000000
  Updir 0.000000 1.000000 -0.000000
End
```

Code Example: `parse.c`

```c
static errcode GetScenedefs(parsehandle * ph, SceneHandle scene)
{
    int xres, yres;
    errcode rc = PARSENOERR;

    // Read the RESOLUTION keyword and parse width/height integers
    rc |= GetString(ph, "RESOLUTION");
    fscanf(ph->ifp, "%d %d", &xres, &yres);

    // Bind settings to the active scene pipeline
    rt_outputfile(scene, "outfile.tga");
    rt_resolution(scene, xres, yres);
    rt_verbose(scene, 0);

    return rc;
}
```

### Camera Coordinate Orthogonalization & Projection (`camera.c`)

Once parsed, the camera values are used to generate a perfect 3D coordinate system (orthonormal basis) and compute the exact scale of the physical image plane in world coordinates.

Code Example: `camera.c`

```c
void camerasetup(scenedef * scene, flt zoom, vector center, vector viewvec, vector upvec)
{
    flt sx, sy;
    camdef * camera = &scene->camera;
    vector newupvec;
    vector newviewvec;
    vector newrightvec;

    /* 1. Construct the Orthonormal Camera Basis */
    VCross(&upvec, &viewvec, &newrightvec);      // Right = Up x View
    VNorm(&newrightvec);                          // Normalize Right

    VCross(&viewvec, &newrightvec, &newupvec);    // Up = View x Right (Ensures true perpendicularity)
    VNorm(&newupvec);                             // Normalize Up

    newviewvec = viewvec;
    VNorm(&newviewvec);                           // Normalize View direction

    // Store aligned vectors back to the camera definition
    camera->camzoom   = zoom;
    camera->center    = center;
    camera->viewvec   = newviewvec;
    camera->rightvec  = newrightvec;
    camera->upvec     = newupvec;

    /* 2. Map Pixels to 3D World Coordinates */
    sx = (flt) scene->hres;
    sy = (flt) scene->vres;

    /* Calculate the width (px) and height (py) of the image plane in world coords */
    /* given the aspect ratio, image resolution, and zoom factor */
    camera->px = ((sx / sy) / scene->aspectratio) / scene->camera.camzoom;
    camera->py = 1.0 / scene->camera.camzoom;

    // Determine the step sizes per pixel (pixel spacing)
    camera->psx = camera->px / sx;
    camera->psy = camera->py / sy;

    // Calculate physical viewport boundary coordinates
    camera->left   = -0.5 * camera->px;
    camera->right  =  0.5 * camera->px;
    camera->bottom = -0.5 * camera->py;
    camera->top    =  0.5 * camera->py;
    camera->focallength = 1.0;
}
```

## The Sphere Object Primitive

### Object Initialization & Lifecycle (`sphere.c`)

To integrate a sphere into the engine's generic scene graph, Tachyon registers a virtual function table containing method pointers for rendering, bounding calculations, and normal generation.

#### Code Example: Function Table & Constructor

```c
#include "machine.h"
#include "types.h"
#include "macros.h"
#include "vector.h"
#include "intersect.h"
#include "util.h"

#define SPHERE_PRIVATE
#include "sphere.h"

// Set up virtual method table to allow runtime polymorphism on scene objects
static object_methods sphere_methods = {
    (void (*)(const void *, void *))(sphere_intersect),
    (void (*)(const void *, void *, void *))(sphere_bbox),
    (void (*)(const void *))(sphere_free),
    (void (*)(const void *, const void *, const void *, void *))(sphere_normal),
};

object * newsphere(void * tex, vector ctr, flt rad) {
    sphere * s;
    s = (sphere *) malloc(sizeof(sphere));
    memset(s, 0, sizeof(sphere));
    
    // Bind object behaviors and geometric properties
    s->methods = &sphere_methods;
    s->tex = tex;
    s->ctr = ctr;
    s->rad = rad;
    
    return (object *) s;
}
```

### Axis-Aligned Bounding Box Generation (`sphere_bbox`)

To accelerate ray casting, the engine calculates the minimum and maximum 3D coordinates containing the sphere ($C \pm r$). These boundaries are used to construct Axis-Aligned Bounding Boxes (AABB) to quickly discard rays that miss the entire region.

#### Code Example: `sphere_bbox`

```c
static int sphere_bbox(void * obj, vector * min, vector * max) {
    sphere * s = (sphere *) obj;
    
    // Minimum corner of bounding volume
    min->x = s->ctr.x - s->rad;
    min->y = s->ctr.y - s->rad;
    min->z = s->ctr.z - s->rad;
    
    // Maximum corner of bounding volume
    max->x = s->ctr.x + s->rad;
    max->y = s->ctr.y + s->rad;
    max->z = s->ctr.z + s->rad;
    
    return 1; // Success
}
```

## Optimized Ray-Sphere Intersection (`sphere_intersect`)

This function solves the optimized quadratic formula we derived earlier, utilizing macro dot products to avoid CPU call overhead.

### Implementation Highlights

1. **Vector Translation**: The vector from the ray origin to the sphere's center is represented as $V = C - O$ (`VSUB`).
2. **Simplified Math**: Because $V$ is computed in reverse ($C - O$ instead of $O - C$), the term $b$ simplifies directly to the positive projection $V \cdot \mathbf{d}$ (`VDOT`).
3. **Epsilon Buffer**: Hits are discarded if they fall below `SPEPSILON` to prevent self-shadowing and numerical precision leakage.

#### **Code Example: `sphere_intersect`**

```c
static void sphere_intersect(const sphere * spr, ray * ry) {
    flt b, disc, t1, t2, temp;
    vector V;
    
    VSUB(spr->ctr, ry->o, V);               // V = C - O
    VDOT(b, V, ry->d);                      // b = V · d
    VDOT(temp, V, V);                       // temp = V · V
    
    // Under the hood: disc = b^2 + r^2 - (V · V)
    disc = b*b + spr->rad*spr->rad - temp;
    
    if (disc <= 0.0) 
        return;                             // Ray misses the sphere
        
    disc = sqrt(disc);
    t2 = b + disc;                          // Back-face intersection point
    
    if (t2 <= SPEPSILON)
        return;                             // Both intersections are behind the ray
        
    ry->add_intersection(t2, (object *) spr, ry);
    
    t1 = b - disc;                          // Front-face intersection point
    if (t1 > SPEPSILON)
        ry->add_intersection(t1, (object *) spr, ry); // Prefer the closer hit
}
```

### Surface Normal Vector & Inside-Out Handling (`sphere_normal`)

Once a hit is registered, the engine calculates the unit normal vector $\mathbf{N}$ perpendicular to the surface at the point of collision $P$.

$$
\mathbf{N} = \frac{P - C}{\Vert{}P - C\Vert{}}
$$

If the camera is inside the sphere ($\mathbf{d} \cdot \mathbf{N} > 0$), the normal is reversed to point inward. This guarantees correct double-sided illumination.

#### Code Example: `sphere_normal`

```c
static void sphere_normal(const sphere * spr, const vector * pnt, const ray * incident, vector * N) {
    flt invlen;
    
    // Calculate raw displacement vector from center to intersection point
    N->x = pnt->x - spr->ctr.x;
    N->y = pnt->y - spr->ctr.y;
    N->z = pnt->z - spr->ctr.z;
    
    // Normalize N to turn it into a unit vector
    invlen = 1.0 / sqrt(N->x*N->x + N->y*N->y + N->z*N->z);
    N->x *= invlen;
    N->y *= invlen;
    N->z *= invlen;
    
    /* Flip surface normal to face the camera if ray origin is inside the sphere */
    if (VDot(N, &(incident->d)) > 0.0) {
        N->x = -N->x;
        N->y = -N->y;
        N->z = -N->z;
    }
}
```

## The Plane Object Primitive

This layer manages flat, infinite planar surfaces. Unlike the sphere, the plane uses an algebraic implicit representation to optimize ray-plane collisions.

### Plane Representation & Offset Calculations (`plane.c`)

To minimize calculations during ray tracing, Tachyon represents a plane using only its normalized normal vector $\mathbf{N} = (A, B, C)$ and a single scalar offset distance $d$.

The constructor pre-calculates this offset $d$ using a point on the plane $C$ (represented by `ctr` in the code) and the plane's normal $\mathbf{N}$:

$$
d = -(\mathbf{P_0} \cdot \mathbf{N})
$$

Any point $P$ lying on this plane must satisfy the equation:$(P \cdot \mathbf{N}) + d = 0$

$$
(P \cdot \mathbf{N}) + d = 0
$$

#### **Code Example: Function Table & Constructor**

```c
#include "machine.h"
#include "types.h"
#include "macros.h"
#include "vector.h"
#include "intersect.h"
#include "util.h"

#define PLANE_PRIVATE
#include "plane.h"

// Register plane virtual method overrides
static object_methods plane_methods = {
    (void (*)(const void *, void *))(plane_intersect),
    (void (*)(const void *, void *, void *))(plane_bbox),
    (void (*)(const void *))(plane_free),
    (void (*)(const void *, const void *, const void *, void *))(plane_normal),
};

object * newplane(void * tex, vector ctr, vector norm) {
    plane * p;
    p = (plane *) malloc(sizeof(plane));
    memset(p, 0, sizeof(plane));
    
    // Bind virtual methods
    p->methods = &plane_methods;
    p->tex = tex;
    
    // Store and normalize the surface normal vector
    p->norm = norm;
    VNorm(&p->norm);
    
    // Pre-calculate plane offset scalar 'd'
    p->d = -VDot(&ctr, &p->norm);
    
    return (object *) p;
}

// Infinite planes do not have finite bounding boxes
static int plane_bbox(void * obj, vector * min, vector * max) {
    return 0; // Returns 0 as it cannot be bound in a finite AABB
}
```

### Infinite Plane Intersection (`plane_intersect`)

To find where a ray intersects the plane, Tachyon substitutes the ray equation $P = O + t\mathbf{d}$ into the plane's implicit equation:

$$
((O + t\mathbf{d}) \cdot \mathbf{N}) + d = 0
$$

Expanding and solving for $t$:

$$
t = \frac{-(d + O \cdot \mathbf{N})}{\mathbf{d} \cdot \mathbf{N}}
$$

If the denominator $\mathbf{d} \cdot \mathbf{N} = 0$, the ray runs perfectly parallel to the plane and will never intersect it.

#### **Code Example: `plane_intersect`**

```c
static void plane_intersect(const plane * pln, ray * ry) {
    flt t, td;
    
    // t = -(d + O · N)
    t = -(pln->d + (pln->norm.x * ry->o.x +
                    pln->norm.y * ry->o.y +
                    pln->norm.z * ry->o.z));
                    
    // td = d · N (denominator)
    td = pln->norm.x * ry->d.x + pln->norm.y * ry->d.y + pln->norm.z * ry->d.z;
    
    // Check if the ray is parallel to the plane
    if (td != 0.0) {
        t /= td;
        // Verify the intersection point is in front of the ray's origin
        if (t > 0.0)
            ry->add_intersection(t, (object *) pln, ry);
    }
}
```

### Flat Normal & Double-Sided Shading (`plane_normal`)

Because a plane is flat, its surface normal is constant across its entire surface. The engine copies the pre-stored normal vector `pln->norm`.

If the ray hits the back face of the plane ($\mathbf{d} \cdot \mathbf{N} > 0$), the normal is inverted so that it points back toward the camera, ensuring proper lighting calculations.

```c
static void plane_normal(const plane * pln, const vector * pnt, const ray * incident, vector * N) {
    // Copy the pre-defined normal
    *N = pln->norm;
    
    /* Flip surface normal to point toward the viewer if necessary */
    if (VDot(N, &(incident->d)) > 0.0) {
        N->x = -N->x;
        N->y = -N->y;
        N->z = -N->z;
    }
}
```

# AC3D parser

This code is an **AC3D 3D model file parser** written for the Tachyon ray tracer.

AC3D is a classic, lightweight 3D modeling format representing objects as hierarchies of nested components (using parent-child relationships), materials (textures), and polygonal meshes (primarily triangles and multi-vertex polygons).

The parser translates these text-based model files into physical 3D scene objects (triangles and smooth triangles) inside the Tachyon ray tracer's scene graph.

```c
/*
 * Code for parsing ac3d modeler files
 *
 * See http://www.comp.lancs.ac.uk/computing/users/andy/ac3d/
 * for more information on ac3d.
 */

#include <stdio.h>
#include <math.h>
#include <string.h>
#include <stdlib.h>
#include <ctype.h> /* needed for toupper(), macro.. */

#include "tachyon.h" /* ray tracer api */

#define PARSE_INTERNAL
#include "ac3dparse.h" /* self protos */
#undef PARSE_INTERNAL

static texentry textable[NUMTEXS]; /* texture lookup table */
static int numtextures;            /* number of TEXDEF textures               */
static int numobjectsparsed;       /* total number of objects parsed so far   */
static apicolor scenebackcol;      /* scene background color                  */

static int stringcmp(char *a, char *b)
{
  int i, s, l;

  s = strlen(a);
  l = strlen(b);

  if (s != l)
    return 1;

  for (i = 0; i < s; i++)
  {
    if (toupper(a[i]) != toupper(b[i]))
    {
      return 1;
    }
  }
  return 0;
}

static void GetAC3DString(FILE *dfile, char *str)
{
  char c;
  int i = 0;

  /* find opening quote */
  while ((!feof(dfile)) && ((c = fgetc(dfile)) != '"'))
    ;

  /* scan in string until closing quote */
  while ((!feof(dfile)) && ((c = fgetc(dfile)) != '"'))
  {
    str[i] = c;
    i++;
  }
  str[i] = '\0'; /* nul terminate the string */
}

static void reset_tex_table(void)
{
  numtextures = 0;
  memset(&textable, 0, sizeof(textable));
}

static errcode add_texture(void *tex, char name[TEXNAMELEN])
{
  textable[numtextures].tex = tex;
  strcpy(textable[numtextures].name, name);

  numtextures++;
  if (numtextures > NUMTEXS)
  {
    printf("Parse: %d textures allocated, texture slots full!\n", numtextures);
    numtextures--; /* keep writing over last texture if we've run out.. */
    return PARSEALLOCERR;
  }

  return PARSENOERR;
}

static errcode GetString(FILE *dfile, char *string)
{
  char data[100];

  fscanf(dfile, "%s", data);
  if (stringcmp(data, string) != 0)
  {
    printf("parse: Expected %s, got %s \n", string, data);
    printf("parse: Error while parsing object: %d \n", numobjectsparsed);
    return PARSEBADSYNTAX;
  }

  return PARSENOERR;
}

unsigned int ParseAC3D(char *modelfile, SceneHandle scene)
{
  FILE *dfile;
  char filehdr[255];
  errcode rc;

  reset_tex_table();
  dfile = NULL;

  dfile = fopen(modelfile, "r");
  if (dfile == NULL)
  {
    return PARSEBADFILE;
  }

  fscanf(dfile, "%s", filehdr);
  if (strcmp(filehdr, "AC3Db"))
  {
    printf("Unknown version of AC3D Model File Format\n");
    fclose(dfile);
    return PARSEBADFILE;
  }

  rc = GetScenedefs(dfile, scene);
  if (rc != PARSENOERR)
    return rc;

  scenebackcol.r = 0.0; /* default background is black */
  scenebackcol.g = 0.0;
  scenebackcol.b = 0.0;

  numobjectsparsed = 0;
  while ((rc = GetScene(dfile, scene)) == PARSENOERR)
  {
    numobjectsparsed++;
  }
  fclose(dfile);

  if (rc == PARSEEOF)
    rc = PARSENOERR;

  rt_background(scene, scenebackcol);

  return rc;
}

static errcode GetScenedefs(FILE *dfile, SceneHandle scene)
{
  apivector Ccenter, Cview, Cup;
  apiflt zoom, aspectratio;
  int raydepth, antialiasing;

  rt_outputfile(scene, "outfile.tga");
  rt_resolution(scene, 512, 512);
  rt_verbose(scene, 0);

  zoom = 1.0;
  aspectratio = 1.0;
  antialiasing = 0;
  raydepth = 6;

  Ccenter.x = 0.0;
  Ccenter.y = 0.0;
  Ccenter.z = -5.0;

  Cview.x = 0.0;
  Cview.y = 0.0;
  Cview.z = 1.0;

  Cup.x = 0.0;
  Cup.y = 1.0;
  Cup.z = 0.0;

  rt_camera_setup(scene, zoom, aspectratio, antialiasing, raydepth,
                  Ccenter, Cview, Cup);

  { /* lighting hack */
    apivector ctr;
    apitexture tex;

    memset(&tex, 0, sizeof(apitexture));

    tex.col.r = 1.0;
    tex.col.g = 1.0;
    tex.col.b = 1.0;
    ctr.x = 0.0;
    ctr.y = 0.0;
    ctr.z = -100.0;

    rt_light(scene, rt_texture(scene, &tex), ctr, 1.0);
  }

  return PARSENOERR;
}

static errcode GetScene(FILE *dfile, SceneHandle scene)
{
  char objtype[80];

  if (fscanf(dfile, "%s", objtype) != 1)
  {
    return PARSEEOF; /* end parsing */
  }
  if (!stringcmp(objtype, "MATERIAL"))
  {
    return GetMaterial(dfile, scene);
  }
  if (!stringcmp(objtype, "OBJECT"))
  {
    return GetObject(dfile, scene);
  }

  printf("Found bad token: %s expected an object type\n", objtype);
  return PARSEBADSYNTAX;
}

static errcode GetMaterial(FILE *dfile, SceneHandle scene)
{
  apitexture tex;
  float a, b, c, d;
  int e;
  errcode rc;
  char texname[TEXNAMELEN];

  fscanf(dfile, "%s", texname);

  rc = GetString(dfile, "RGB");
  fscanf(dfile, "%f %f %f", &a, &b, &c);
  tex.col.r = a;
  tex.col.g = b;
  tex.col.b = c;
  tex.diffuse = (a + b + c) / 3.0;

  rc = GetString(dfile, "AMB");
  fscanf(dfile, "%f %f %f", &a, &b, &c);
  tex.ambient = ((a + b + c) / 3.0);

  rc |= GetString(dfile, "EMIS");
  fscanf(dfile, "%f %f %f", &a, &b, &c);

  rc |= GetString(dfile, "SPEC");
  fscanf(dfile, "%f %f %f", &a, &b, &c);
  tex.specular = (a + b + c) / 3.0;

  rc |= GetString(dfile, "SHI");
  fscanf(dfile, "%d", &e);

  rc |= GetString(dfile, "TRANS");
  fscanf(dfile, "%f", &d);
  tex.opacity = (d > 0.99) ? 0.0 : (1.0 - d);
  tex.texturefunc = 0;

  add_texture(rt_texture(scene, &tex), texname);

  return rc;
}

static void RmatIdentity(RotMat rmat)
{
  int i, j;
  for (j = 0; j < 3; j++)
  {
    for (i = 0; i < 3; i++)
    {
      if (i == j)
        rmat[j][i] = 1.0;
      else
        rmat[j][i] = 0.0;
    }
  }
}

static void RmatMult(RotMat A, RotMat B, RotMat C)
{
  int i, j, k;

  for (k = 0; k < 3; k++)
  {
    for (j = 0; j < 3; j++)
    {
      A[k][j] = 0.0;
      for (i = 0; i < 3; i++)
      {
        A[k][j] += B[k][i] * C[i][j];
      }
    }
  }
}

static void RmatTmatMult(TransMat NT, RotMat R, TransMat T)
{
  int i, j;
  for (j = 0; j < 3; j++)
  {
    NT[j] = 0.0;
    for (i = 0; i < 3; i++)
    {
      NT[j] += R[j][i] * T[i];
    }
  }
}

static void tlist_add_tri(tri_list **tlist, int v0, int v1, int v2,
                          int smooth, int texnum)
{
  tri_list *newlist;

  newlist = (tri_list *)malloc(sizeof(tri_list));
  newlist->v0 = v0;
  newlist->v1 = v1;
  newlist->v2 = v2;
  newlist->smooth = smooth;
  newlist->texnum = texnum;
  newlist->next = *tlist;

  *tlist = newlist;
}

static void tlist_delete(tri_list **tlist)
{
  tri_list *tmp;
  tri_list *next;

  tmp = *tlist;

  while (tmp != NULL)
  {
    next = tmp->next;
    free(tmp);
    tmp = next;
  }

  *tlist = NULL;
}

static void clear_normals(apivector *normals, int numverts)
{
  apivector tmp;
  int i;

  tmp.x = tmp.y = tmp.z = 0.0;

  for (i = 0; i < numverts; i++)
  {
    normals[i] = tmp;
  }
}

static void normalize(apivector *vec)
{
  double length;
  length = sqrt((vec->x * vec->x) + (vec->y * vec->y) + (vec->z * vec->z));
  vec->x /= length;
  vec->y /= length;
  vec->z /= length;
}

static void renormalize_normals(apivector *normals, int numverts)
{
  int i;

  for (i = 0; i < numverts; i++)
  {
    normalize(&normals[i]);
  }
}

static apivector tri_normal(apivector *v0, apivector *v1, apivector *v2)
{
  apivector U, V;
  apivector norm;

  U.x = v1->x - v0->x;
  U.y = v1->y - v0->y;
  U.z = v1->z - v0->z;

  V.x = v2->x - v0->x;
  V.y = v2->y - v0->y;
  V.z = v2->z - v0->z;

  norm.x = (U.y * V.z) - (U.z * V.y);
  norm.y = (U.z * V.x) - (U.x * V.z);
  norm.z = (U.x * V.y) - (U.y * V.x);

  normalize(&norm);

  return norm;
}

static void gen_triangles(SceneHandle scene, tri_list *tlist,
                          apivector *vertex, apivector *normal)
{
  tri_list *cur;

  cur = tlist;
  while (cur != NULL)
  {
    if (cur->smooth)
    {
      rt_stri(scene, textable[cur->texnum].tex,
              vertex[cur->v0], vertex[cur->v1], vertex[cur->v2],
              normal[cur->v0], normal[cur->v1], normal[cur->v2]);
    }
    else
    {
      rt_tri(scene, textable[cur->texnum].tex,
             vertex[cur->v0], vertex[cur->v1], vertex[cur->v2]);
    }

    cur = cur->next;
  }
}

static errcode GetRecurseObject(SceneHandle scene, FILE *dfile,
                                RotMat rmat, TransMat tmat)
{
  char token[256], objname[128], name[128], texname[128], urlname[100];
  RotMat localrmat, newrmat;
  TransMat localtmat, newtmat;
  float txrepa, txrepb, a, b;
  int numvert, numsurf, surf, materialnum, numrefs, numkids, data;
  int i, j;
  apivector *vertexarray = NULL;
  apivector *normalarray = NULL;
  int *refarray = NULL;
  tri_list *tlist = NULL;
  errcode rc = PARSENOERR;

  /* zero out variables */
  numvert = numsurf = surf = materialnum = numrefs = numkids = data = 0;

  RmatIdentity(localrmat);
  localtmat[0] = 0.0;
  localtmat[1] = 0.0;
  localtmat[2] = 0.0;
  fscanf(dfile, "%s", objname);
  fscanf(dfile, "%s", token);
  if (!stringcmp(token, "NAME"))
  {
    GetAC3DString(dfile, name);
    fscanf(dfile, "%s", token);
  }
  if (!stringcmp(token, "DATA"))
  {
    fscanf(dfile, "%d", &data);
    fscanf(dfile, "%s", token);
  }
  if (!stringcmp(token, "TEXTURE"))
  {
    fscanf(dfile, "%s", texname);
    fscanf(dfile, "%s", token);
  }
  if (!stringcmp(token, "TEXREP"))
  {
    fscanf(dfile, "%f %f", &txrepa, &txrepb);
    fscanf(dfile, "%s", token);
  }
  if (!stringcmp(token, "ROT"))
  {
    for (j = 0; j < 3; j++)
    {
      for (i = 0; i < 3; i++)
      {
        fscanf(dfile, "%f", &localrmat[j][i]);
      }
    }
    fscanf(dfile, "%s", token);
  }
  if (!stringcmp(token, "LOC"))
  {
    for (j = 0; j < 3; j++)
    {
      fscanf(dfile, "%f", &localtmat[j]);
    }
    fscanf(dfile, "%s", token);
  }
  if (!stringcmp(token, "ROT"))
  {
    for (j = 0; j < 3; j++)
    {
      for (i = 0; i < 3; i++)
      {
        fscanf(dfile, "%f", &localrmat[j][i]);
      }
    }
    fscanf(dfile, "%s", token);
  }

  /* Perform Matrix Transforms for local coordinate system */
  RmatTmatMult(newtmat, rmat, localtmat);
  newtmat[0] += tmat[0];
  newtmat[1] += tmat[1];
  newtmat[2] += tmat[2];
  RmatMult(newrmat, rmat, localrmat);

  if (!stringcmp(token, "URL"))
  {
    fscanf(dfile, "%s", urlname);
    fscanf(dfile, "%s", token);
  }
  if (!stringcmp(token, "TEXTURE"))
  {
    GetAC3DString(dfile, token);
    fscanf(dfile, "%s", token);
  }
  if (!stringcmp(token, "NUMVERT"))
  {
    TransMat vtx, tvtx;

    fscanf(dfile, "%d", &numvert);

    vertexarray = (apivector *)malloc(numvert * sizeof(apivector));
    normalarray = (apivector *)malloc(numvert * sizeof(apivector));

    /* initialize the normal array */
    clear_normals(normalarray, numvert);

    /* load and transform vertices */
    for (i = 0; i < numvert; i++)
    {
      fscanf(dfile, "%f %f %f", &vtx[0], &vtx[1], &vtx[2]);
      /* transform vertices */
      RmatTmatMult(tvtx, newrmat, vtx);
      vertexarray[i].x = tvtx[0] + newtmat[0];
      vertexarray[i].y = tvtx[1] + newtmat[1];
      vertexarray[i].z = tvtx[2] + newtmat[2];
    }

    fscanf(dfile, "%s", token);
  }
  if (!stringcmp(token, "NUMSURF"))
  {
    fscanf(dfile, "%d", &numsurf);
    fscanf(dfile, "%s", token);

    for (j = 0; j < numsurf; j++)
    {
      numrefs = surf = materialnum = 0;

      if (!stringcmp(token, "SURF"))
      {

/* COMPILER BUG!!! */
/* This is messed up friend.. */
/* if done using a normal fscanf() the program nails its */
/* stack, and seg faults.  This *must* be a compiler or  */
/* libc bug. */
#if 1
        fscanf(dfile, "%s", token);
        sscanf(token, "%x", &surf);
#else
        fscanf(dfile, "%x", &surf);
#endif
        fscanf(dfile, "%s", token);
      }
      if (!stringcmp(token, "MAT"))
      {
        fscanf(dfile, "%d", &materialnum);
        fscanf(dfile, "%s", token);
      }
      if (!stringcmp(token, "REFS"))
        fscanf(dfile, "%d", &numrefs);
      else
        return (rc |= PARSEBADSYNTAX);

      refarray = (int *)malloc(numrefs * sizeof(int));
      for (i = 0; i < numrefs; i++)
      {
        fscanf(dfile, "%d %f %f", &refarray[i], &a, &b);
      }

      /* generate triangles/polygons here */
      /* ignore all lines, points and other non-surface primatives */
      if ((surf & 0xF) == 0)
      {
        int v0, vold, vnew;
        apivector trinorm;

        /* add in surface normal to vertices */
        trinorm = tri_normal(&vertexarray[refarray[1]],
                             &vertexarray[refarray[0]],
                             &vertexarray[refarray[2]]);

        for (i = 0; i < numrefs; i++)
        {
          normalarray[refarray[i]].x += trinorm.x;
          normalarray[refarray[i]].y += trinorm.y;
          normalarray[refarray[i]].z += trinorm.z;
        }

        v0 = refarray[0];
        vold = refarray[1];

        for (i = 2; i < numrefs; i++)
        {
          vnew = refarray[i];
          tlist_add_tri(&tlist, vold, v0, vnew, surf & 0x10, materialnum);
          vold = vnew;
        }
      }

      free(refarray);
      refarray = NULL;
      fscanf(dfile, "%s", token);
    }
  }

  if ((vertexarray != NULL) && (normalarray != NULL))
  {
    /* now that all vertex normals have been summed, we'll renormalize */
    renormalize_normals(normalarray, numvert);

    gen_triangles(scene, tlist, vertexarray, normalarray);
    tlist_delete(&tlist);
  }

  /* free vertex and normal arrays */
  if (vertexarray != NULL)
    free(vertexarray);
  vertexarray = NULL;

  if (normalarray != NULL)
    free(normalarray);
  normalarray = NULL;

  if (!stringcmp(token, "KIDS"))
    fscanf(dfile, "%d", &numkids);
  else
    return (rc |= PARSEBADSYNTAX);

  /* Recurse to handle child geometry */
  while (numkids > 0)
  {
    rc |= GetString(dfile, "OBJECT");
    rc |= GetRecurseObject(scene, dfile, newrmat, newtmat);
    numkids--;
  }

  return rc;
}

static errcode GetObject(FILE *dfile, SceneHandle scene)
{
  RotMat defaultrmat;
  TransMat defaulttmat;
  errcode rc;

  RmatIdentity(defaultrmat);
  defaulttmat[0] = 0.0;
  defaulttmat[1] = 0.0;
  defaulttmat[2] = 0.0;

  rc = GetRecurseObject(scene, dfile, defaultrmat, defaulttmat);

  return rc;
}
```

## High-Level Architecture

The parser is structured into four main functional zones:

```c
[ ParseAC3D (Entry point) ]
       │
       ├─► [ GetScenedefs ]  --> Sets up default camera, output, and hack light
       │
       └─► [ GetScene (Loop) ]
                 │
                 ├──► [ GetMaterial ] --> Registers standard AC3D materials 
                 │                        into global texture lookup table
                 │
                 └──► [ GetObject ] 
                           │
                           └─► [ GetRecurseObject ] --> Recursively parses hierarchical nodes,
                                                        transforms vertices, computes normals,
                                                        and generates triangles
```

## Layer-by-Layer Breakdown

### Layer A: String & File Buffering Helpers

Because the parser needs to handle case-insensitive configuration keywords and parse strings enclosed in quotation marks, it implements custom string handlers:

- `stringcmp`: A case-insensitive string comparison utility. It forces character components to uppercase using `toupper` to ensure keywords like `Material`, `material`, or `MATERIAL` are matched consistently.
- `GetAC3DString`: Scans a stream forward until it hits an opening double quote (`"`), reads the characters inside, and null-terminates the string when it hits the closing double quote. Used to read texture paths and object names.

### Layer B: Material Parsing & State Registration

AC3D files list materials at the top of the file before any geometry.

- **The Global Texture Table (`textable`)**: This is a lookup table holding up to `NUMTEXS` textures.
- `GetMaterial`: Reads the material blocks and extracts standard physical parameters:
    - **Ambient (`AMB`)**, **Diffuse (`RGB`)**, and **Specular (`SPEC`)** colors.
    - **Opacity (`TRANS`)**: Converted from transmission (where `0.0` is opaque) to Tachyon's internal opacity setting ($1.0 - d$).
    - `add_texture`: Pushes the newly generated texture pointer (`rt_texture`) into the table using its file name as the lookup key.

### Layer C: Linear Algebra & Matrix Transformations

Because AC3D models can contain nested child components, each sub-object defines its position and rotation locally. To render these correctly in world space, the parser tracks and concatenates transformations down the scene graph.

- `RmatIdentity`: Creates a standard $3 \times 3$ identity matrix (no rotation).
- `RmatMult`: Multiplies two $3 \times 3$ matrices together. Used to concatenate a child node's local rotation with its parent's cumulative rotation.
- `RmatTmatMult`: Multiplies a $3 \times 3$ rotation matrix by a $3$-component translation vector:

$$
\mathbf{T}_{\text{new}} = \mathbf{R} \times \mathbf{T}_{\text{local}}
$$

## Polygon Triangulation

Tachyon renders triangles, but AC3D can define polygons with $N$ vertices (where $N \ge 3$). The parser breaks down these polygons into a "triangle fan" starting from the first vertex:

```
    V0 ────────── V1
    │ \          /
    │  \        /
    │   \  T1  / 
    │    \    /  
    │ T2  \  /   
    │      \/    
    V3 ─── V2

```

- `tlist_add_tri`: Adds a node to a linked list representing a triangle containing the vertex indices (`v0`, `v1`, `v2`), its shading type (`smooth`), and the material index.
- `gen_triangles`: Iterates over the generated linked list and instantiates either standard flat triangles (`rt_tri`) or smooth, vertex-interpolated triangles (`rt_stri`) in Tachyon.

### Layer E: Recursive Tree Traversal (`GetRecurseObject`)

This is the core of the geometry parsing pipeline. Since AC3D files utilize parent-child nesting, this function recursively processes each node:

1. **Read Local Coordinate Transforms**: Parses local rotation (`ROT`) and local translation offset (`LOC`).
2. **Concatenate with Parent Transforms**:

```c
RmatTmatMult(newtmat, rmat, localtmat); // Transform local offset by parent rotation
// Add cumulative parent translation offset
newtmat[0] += tmat[0];
newtmat[1] += tmat[1];
newtmat[2] += tmat[2];
RmatMult(newrmat, rmat, localrmat);     // Combine rotations
```

- **rocess Vertices (`NUMVERT`)**: Reads each vertex, multiplies it by the cumulative rotation matrix, and translates it into global world space coordinates.
- **Process Surfaces (`NUMSURF`)**: Reads the polygons, generates smooth vertex normals if applicable, and populates the triangle linked list.
- **Recurse Children (`KIDS`)**: If the node contains children, it parses them recursively, passing down the updated transformation matrices:

```c
while (numkids > 0) {
  rc |= GetString(dfile, "OBJECT");
  rc |= GetRecurseObject(scene, dfile, newrmat, newtmat);
  numkids--;
}
```

## Hierarchical Coordinate Transformations

These snippets calculate how a nested child object's local translation and rotation are accumulated with its parent's transformations, projecting local vertices into correct global world-space coordinates.

Matrix-Vector Multiplication

Computes $\mathbf{T}_{\text{global}} = \mathbf{R}_{\text{parent}} \times \mathbf{T}_{\text{local}}$.

```c
static void RmatTmatMult(TransMat NT, RotMat R, TransMat T)
{
  int i, j;
  for (j = 0; j < 3; j++)
  {
    NT[j] = 0.0;
    for (i = 0; i < 3; i++)
    {
      NT[j] += R[j][i] * T[i];
    }
  }
}
```

## **Cumulative World-Space Projection**

This block in `GetRecurseObject` applies the rotation to the local translation offset, offsets it by the parent's current position, combines the rotation matrices, and transforms the raw coordinates of every vertex into world space.

```c
/* Perform Matrix Transforms for local coordinate system */
RmatTmatMult(newtmat, rmat, localtmat);
newtmat[0] += tmat[0];
newtmat[1] += tmat[1];
newtmat[2] += tmat[2];
RmatMult(newrmat, rmat, localrmat);

/* ... later, during vertex loading ... */
for (i = 0; i < numvert; i++)
{
  fscanf(dfile, "%f %f %f", &vtx[0], &vtx[1], &vtx[2]);
  /* transform vertices to global space */
  RmatTmatMult(tvtx, newrmat, vtx);
  vertexarray[i].x = tvtx[0] + newtmat[0];
  vertexarray[i].y = tvtx[1] + newtmat[1];
  vertexarray[i].z = tvtx[2] + newtmat[2];
}

```

## Triangle Normal Calculation

This function computes a flat surface normal vector perpendicular to a triangle's plane using the vector cross product of two edges ($\mathbf{U} \times \mathbf{V}$), then normalizes it to a unit vector.

```c
static apivector tri_normal(apivector *v0, apivector *v1, apivector *v2)
{
  apivector U, V;
  apivector norm;

  // Edge vectors
  U.x = v1->x - v0->x;
  U.y = v1->y - v0->y;
  U.z = v1->z - v0->z;

  V.x = v2->x - v0->x;
  V.y = v2->y - v0->y;
  V.z = v2->z - v0->z;

  // Cross product
  norm.x = (U.y * V.z) - (U.z * V.y);
  norm.y = (U.z * V.x) - (U.x * V.z);
  norm.z = (U.x * V.y) - (U.y * V.x);

  normalize(&norm);

  return norm;
}
```

## Polygon Triangulation (The "Triangle Fan" Loop)

Since AC3D supports polygons with $N$ vertices, but the ray tracer works primarily with triangles, this loop breaks down multi-vertex flat faces into a series of adjacent triangles anchored around the first vertex (`v0`).

```c
v0 = refarray[0];
vold = refarray[1];

for (i = 2; i < numrefs; i++)
{
  vnew = refarray[i];
  // Creates triangle: (vold, v0, vnew)
  tlist_add_tri(&tlist, vold, v0, vnew, surf & 0x10, materialnum);
  vold = vnew; // Move to the next edge
}
```

## Normal Accumulation for Smooth Shading

To prepare smooth-shaded surfaces, this block sums up the flat geometric normal of a face into the normal array slot of each vertex that shares it. Once all faces are parsed, `renormalize_normals` averages these values to provide a smooth, continuous curvature across adjacent polygons.

```c
/* Calculate flat normal of the current face */
trinorm = tri_normal(&vertexarray[refarray[1]],
                     &vertexarray[refarray[0]],
                     &vertexarray[refarray[2]]);

/* Accumulate this normal vector across all participating vertices */
for (i = 0; i < numrefs; i++)
{
  normalarray[refarray[i]].x += trinorm.x;
  normalarray[refarray[i]].y += trinorm.y;
  normalarray[refarray[i]].z += trinorm.z;
}
```