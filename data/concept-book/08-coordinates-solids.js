const c = 'Coordinates, Solids & Motion';
module.exports = [
{ id: 'lines-slope', n: 'Lines and slope', c, lv: 1, src: 'Volume 1, sections 16.1 to 16.4', amc: ['coord'], need: ['linear-equations'],
  why: 'The coordinate plane turns pictures into equations. Slope is the number that says how steep a line is and which way it leans.',
  fig: fig(260, 180, 'A line through two points with its rise and run drawn', L(20, 160, 240, 160, 'd'), L(40, 10, 40, 175, 'd'), L(30, 150, 230, 30, 'h'), L(80, 120, 180, 120, 'd'), L(180, 120, 180, 60, 'd'), D(80, 120), D(180, 60), X(118, 136, 'run'), X(186, 95, 'rise')),
  ideas: [
    ['Slope is rise over run', R`Between $(x_1,y_1)$ and $(x_2,y_2)$ the slope is $\dfrac{y_2-y_1}{x_2-x_1}$. Horizontal lines have slope $0$. Vertical lines have no slope.`],
    ['Write the equation', R`Knowing a slope $m$ and a point: $y-y_1=m(x-x_1)$. With the $y$-intercept: $y=mx+b$. In $Ax+By=C$ the slope is $-\dfrac AB$.`],
    ['Parallel and perpendicular', R`Parallel lines have equal slopes. Perpendicular lines have slopes whose product is $-1$, so flip and change the sign: $\dfrac23$ becomes $-\dfrac32$.`],
    ['Intersections', 'The point where two lines meet satisfies both equations. Solve the system.']],
  key: [R`$m=\dfrac{y_2-y_1}{x_2-x_1}$`, R`$y-y_1=m(x-x_1)$ and $y=mx+b$`, R`Perpendicular: $m_1m_2=-1$`],
  ex: { q: R`Find the point where the perpendicular from $(7,1)$ meets the line $y=2x-3$.`, steps: [
    [R`The perpendicular has slope $-\dfrac12$: $y-1=-\dfrac12(x-7)$.`, 'Flip and change sign.'],
    [R`Substitute $y=2x-3$: $2x-4=-\dfrac12x+\dfrac72$, so $x=3$.`, 'The point is on both lines.'],
    [R`$y=3$, so the point is $(3,3)$.`, 'Use the original line.']] },
  watch: [R`Subtract coordinates in the same order on top and bottom.`],
  pr: [
    [R`A line passes through $(2,5)$ and $(6,17)$. What is its $y$-intercept?`, '-1', R`Find the slope.`, R`The slope is $3$, so $b=5-6=-1$.`, () => 5 - 2 * (17 - 5) / (6 - 2)],
    [R`For what value of $k$ are $3x+4y=8$ and $kx-6y=1$ perpendicular?`, '8', R`Write both slopes.`, R`$-\dfrac34\cdot\dfrac k6=-1$ gives $k=8$.`, () => solve(k => -3 / 4 * k / 6 + 1, 0, 100)],
    [R`What is the area of the triangle formed by the line $5x+2y=20$ and the coordinate axes?`, '20', R`Find the intercepts.`, R`$(4,0)$ and $(0,10)$: $\dfrac12\cdot4\cdot10=20$.`, () => poly([[0, 0], [4, 0], [0, 10]])],
    [R`The points $(1,4)$, $(5,k)$ and $(11,-1)$ lie on one line. What is $k$?`, '2', R`Equal slopes.`, R`The slope is $\dfrac{-5}{10}=-\dfrac12$, so $k=4-2=2$.`, () => solve(k => cross([1, 4], [5, k], [11, -1]), -50, 50)]] },

{ id: 'distance-circles-coordinates', n: 'Distance, midpoint and circle equations', c, lv: 1, src: 'Volume 1, sections 16.5 to 16.7', amc: ['coord', 'circ'], need: ['lines-slope', 'pythagorean-theorem'],
  why: 'The distance formula is the Pythagorean theorem in disguise, and a circle is just all the points at one distance.',
  ideas: [
    ['Distance and midpoint', R`Distance: $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$. Midpoint: average the coordinates. To go a fraction $t$ of the way from $A$ to $B$, compute $A+t(B-A)$.`],
    ['Circle', R`$(x-h)^2+(y-k)^2=r^2$ is the circle with center $(h,k)$ and radius $r$. If the equation is multiplied out, complete the square in $x$ and in $y$.`],
    ['Place axes wisely', R`In a pure geometry problem you may choose the axes. Put a right angle or a midpoint at the origin, so that many coordinates are $0$.`],
    ['Point to line', R`The distance from $(x_0,y_0)$ to $Ax+By+C=0$ is $\dfrac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.`]],
  key: [R`$d=\sqrt{(\Delta x)^2+(\Delta y)^2}$`, R`$(x-h)^2+(y-k)^2=r^2$`, R`Point to line: $\dfrac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$`],
  ex: { q: R`Find the center and radius of $x^2+y^2-8x+6y=11$.`, steps: [
    [R`$(x^2-8x)+(y^2+6y)=11$.`, 'Group the variables.'],
    [R`$(x-4)^2+(y+3)^2=11+16+9=36$.`, R`Add $16$ and $9$ to both sides to complete the squares.`],
    [R`Center $(4,-3)$, radius $6$.`, R`$y+3=y-(-3)$.`]] },
  watch: [R`$(x+3)^2$ means the center's $x$-coordinate is $-3$.`, R`The right side is $r^2$, not $r$.`],
  pr: [
    [R`$M(4,-1)$ is the midpoint of $AB$, and $A$ is $(1,3)$. $B$ is $(p,q)$. What is $p+q$?`, '2', R`Double the midpoint and subtract.`, R`$B=(7,-5)$, so the sum is $2$.`, () => 2 * 4 - 1 + 2 * -1 - 3],
    [R`What is the radius of the circle $x^2+y^2+10x-4y+13=0$?`, '4', R`Complete both squares.`, R`$(x+5)^2+(y-2)^2=25+4-13=16$.`, () => Math.sqrt(25 + 4 - 13)],
    [R`How far is the point $(6,5)$ from the line $3x-4y=12$?`, '14/5', R`Use the point-to-line formula.`, R`$\dfrac{|18-20-12|}5=\dfrac{14}5$.`, () => minOf(x => dist([x, (3 * x - 12) / 4], [6, 5]), -20, 30)],
    [R`How many points with integer coordinates lie on the circle $x^2+y^2=25$?`, '12', R`$25=0+25=9+16$.`, R`$4$ on the axes and $8$ of the form $(\pm3,\pm4),(\pm4,\pm3)$: $12$.`, () => tuples(2, range(-5, 5)).filter(([x, y]) => x * x + y * y == 25).length]] },

{ id: 'boxes-cubes', n: 'Boxes and cubes', c, lv: 1, src: 'Volume 1, section 18.3', amc: ['solid'], need: ['pythagorean-theorem'],
  why: 'Most 3D problems become easy when you find the right flat slice. Boxes are the best place to learn how.',
  fig: fig(240, 180, 'A box with its space diagonal', P([[30, 60], [160, 60], [160, 160], [30, 160]]), W('M30 60 L75 25 L205 25 L160 60'), W('M205 25 L205 125 L160 160'), W('M30 160 L75 125 L205 125 M75 125 L75 25', 'd'), L(30, 160, 205, 25, 'h')),
  ideas: [
    ['Volume and surface', R`A box $a\times b\times c$ has volume $abc$ and surface area $2(ab+bc+ca)$. A cube has $s^3$ and $6s^2$.`],
    ['The space diagonal', R`Use the Pythagorean theorem twice: first across the floor, then up. Length: $\sqrt{a^2+b^2+c^2}$.`],
    ['Combine the formulas', R`$(a+b+c)^2=(a^2+b^2+c^2)+2(ab+bc+ca)$. So the sum of the edges, the diagonal and the surface area are linked, and you can find one from the other two without finding $a,b,c$.`],
    ['Painted cubes', R`When a painted $n\times n\times n$ cube is cut into unit cubes: $8$ have three painted faces, $12(n-2)$ have two, $6(n-2)^2$ have one, and $(n-2)^3$ have none.`]],
  key: [R`Volume $abc$, surface $2(ab+bc+ca)$, diagonal $\sqrt{a^2+b^2+c^2}$`, R`Cube diagonal: $s\sqrt3$`, R`Product of three face areas $=$ (volume)$^2$`],
  ex: { q: R`Three faces of a box that meet at a corner have areas $12$, $15$ and $20$. Find the volume and the length of the space diagonal.`, steps: [
    [R`$ab=12$, $ac=15$, $bc=20$. Multiply: $(abc)^2=3600$.`, 'Each edge appears in exactly two of the faces.'],
    [R`Volume $60$.`, 'Take the square root.'],
    [R`$c=\dfrac{60}{12}=5$, $b=4$, $a=3$. Diagonal $\sqrt{50}=5\sqrt2$.`, 'Divide the volume by each face area.']] },
  watch: ['Doubling every edge multiplies the volume by 8 and the surface area by 4.'],
  pr: [
    [R`What is the length of the space diagonal of a $6\times10\times15$ box?`, '19', R`Square, add, take the root.`, R`$\sqrt{36+100+225}=19$.`, () => Math.hypot(6, 10, 15)],
    [R`A cube has surface area $150$. What is its volume?`, '125', R`Find the edge.`, R`$6s^2=150$, so $s=5$ and $s^3=125$.`, () => Math.sqrt(150 / 6) ** 3],
    [R`The outside of a $5\times5\times5$ cube is painted, and it is cut into unit cubes. How many of them have exactly two painted faces?`, '36', R`They lie along the edges.`, R`$12(5-2)=36$.`, () => tuples(3, range(1, 5)).filter(t => t.filter(x => x == 1 || x == 5).length == 2).length],
    [R`The edges of a box add to $48$ in total and its space diagonal is $8$. What is its surface area?`, '80', R`$4(a+b+c)=48$.`, R`$144=64+2(ab+bc+ca)$, so the surface area is $80$.`, () => 12 ** 2 - 64]] },

{ id: 'prisms-cylinders', n: 'Prisms, cylinders and unrolling', c, lv: 2, src: 'Volume 1, section 18.4', amc: ['solid'], need: ['boxes-cubes', 'circle-basics'],
  why: 'If every horizontal slice is the same shape, volume is just that area times the height. Unrolling the side turns a curved problem into a flat one.',
  ideas: [
    ['Volume by slices', R`For a prism or cylinder, volume $=$ (base area)(height). For a cylinder this is $\pi r^2h$.`],
    ['Surface by unrolling', R`Cut a cylinder down the side and unroll it: a rectangle $h$ tall and $2\pi r$ wide. So the side area is $2\pi rh$, and with top and bottom the total is $2\pi rh+2\pi r^2$. For any right prism the side area is (base perimeter)(height).`],
    ['Shortest paths on a surface', R`On a flat sheet, the shortest path is straight. Unfold the solid, draw the straight segment, and use the Pythagorean theorem. For a box there are several ways to unfold, so compare them.`],
    ['Water problems', R`When water is poured or an object is dropped in, the total volume does not change. Rise in level $=\dfrac{\text{volume added}}{\text{base area}}$.`]],
  key: [R`Cylinder: $V=\pi r^2h$, side area $2\pi rh$`, R`Any prism: $V=(\text{base area})\cdot h$`, 'Shortest path: unfold and draw a straight line'],
  ex: { q: R`A thread winds exactly once around a cylinder with circumference $9$ and height $12$, from the bottom edge to the point directly above on the top edge. How short can it be?`, steps: [
    [R`Unroll the side into a $9\times12$ rectangle.`, 'Flat surfaces have straight shortest paths.'],
    [R`The start is one corner and the end the opposite corner.`, 'Once around means the full width.'],
    [R`Length: $\sqrt{9^2+12^2}=15$.`, R`A $3$-$4$-$5$ triangle.`]] },
  watch: ['"Lateral" or "side" area leaves out the top and bottom.'],
  pr: [
    [R`A cylinder has radius $3$ and side area $48\pi$. What is its volume, exactly?`, '72pi', R`Find the height.`, R`$6\pi h=48\pi$ gives $h=8$, and $V=9\cdot8\pi=72\pi$.`, () => 9 * 8 * Math.PI],
    [R`A metal cube with edge $6$ is dropped into a tank with a $12\times9$ rectangular base, and water covers it completely without spilling. By how much does the water level rise?`, '2', R`Volume added over base area.`, R`$\dfrac{216}{108}=2$.`, () => 216 / 108],
    [R`An ant walks on the surface of a $3\times4\times5$ box from one corner to the opposite corner. What is the square of the length of the shortest path?`, '74', R`Three ways to unfold.`, R`$(3+4)^2+5^2=74$, $(3+5)^2+4^2=80$, $(4+5)^2+3^2=90$. The least is $74$.`, () => Math.min(49 + 25, 64 + 16, 81 + 9)],
    [R`A prism is $10$ tall, and its base is a right triangle with legs $5$ and $12$. What is its total surface area?`, '360', R`Base perimeter times height, plus two bases.`, R`$30\cdot10+2\cdot30=360$.`, () => 30 * 10 + 60]] },

{ id: 'pyramids-cones-spheres', n: 'Pyramids, cones and spheres', c, lv: 2, src: 'Volume 1, sections 18.2 and 18.5', amc: ['solid', 'sim'], need: ['prisms-cylinders', 'similar-triangles'],
  why: 'Solids that come to a point hold exactly one third of the matching prism. Spheres have two short formulas of their own.',
  fig: fig(220, 180, 'A cone with its height, radius and slant height', W('M40 145 A70 18 0 0 0 180 145'), W('M40 145 A70 18 0 0 1 180 145', 'd'), L(40, 145, 110, 20), L(180, 145, 110, 20, 'h'), L(110, 20, 110, 145, 'd'), L(110, 145, 180, 145, 'd'), X(96, 95, 'h'), X(138, 140, 'r'), X(152, 82, 's')),
  ideas: [
    ['One third', R`Pyramid or cone: $V=\dfrac13(\text{base area})(\text{height})$. For a cone, $\dfrac13\pi r^2h$.`],
    ['Slant height', R`In a cone, $s=\sqrt{r^2+h^2}$. Unrolled, the side is a sector of radius $s$ whose arc is the base circumference $2\pi r$, so the side area is $\pi rs$.`],
    ['Spheres', R`$V=\dfrac43\pi r^3$ and surface area $4\pi r^2$. For a sphere touching or containing other solids, slice through its center.`],
    ['Cut-off cones and pyramids', R`A slice parallel to the base leaves a small copy on top. If the lengths are in ratio $k$, the volumes are in ratio $k^3$. Subtract the small one from the whole.`]],
  key: [R`Pyramid and cone: $V=\dfrac13Bh$`, R`Cone side area: $\pi rs$`, R`Sphere: $V=\dfrac43\pi r^3$, area $4\pi r^2$`, R`Lengths $k$, areas $k^2$, volumes $k^3$`],
  ex: { q: R`A cone-shaped cup is $12$ deep with top radius $4$. It is filled with water to a depth of $6$. What fraction of the cup is full, and how much water is that?`, steps: [
    [R`The water is a small cone similar to the cup, with ratio $\dfrac6{12}=\dfrac12$.`, 'Its sides follow the sides of the cup.'],
    [R`Fraction: $\left(\dfrac12\right)^3=\dfrac18$.`, 'Volumes use the cube of the ratio.'],
    [R`Cup: $\dfrac13\pi\cdot16\cdot12=64\pi$, so the water is $8\pi$.`, R`Half the depth, but only an eighth of the volume.`]] },
  watch: ['Height and slant height are different. Volume uses the height.', 'Half the depth of a cone is not half the volume.'],
  pr: [
    [R`A pyramid has a square base with side $10$ and height $12$. What is its total surface area?`, '360', R`Find the slant height of each triangular face.`, R`Slant $\sqrt{5^2+12^2}=13$. Four faces: $4\cdot65=260$, plus the base $100$: $360$.`, () => 100 + 4 * .5 * 10 * Math.hypot(5, 12)],
    [R`A sphere has volume $288\pi$. What is its surface area, exactly?`, '144pi', R`$\dfrac43r^3=288$.`, R`$r^3=216$, so $r=6$ and the area is $4\cdot36\pi=144\pi$.`, () => 4 * Math.PI * Math.cbrt(216) ** 2],
    [R`A half circle of paper with radius $10$ is rolled into a cone. What is the radius of the base of the cone?`, '5', R`The arc becomes the base circumference.`, R`Arc $10\pi=2\pi r$, so $r=5$.`, () => 10 * Math.PI / (2 * Math.PI)],
    [R`A sphere just fits inside a cube. What is the ratio of the volume of the cube to the volume of the sphere, times $\pi$?`, '6', R`Let the radius be $1$, so the edge is $2$.`, R`$\dfrac{8}{\frac43\pi}\cdot\pi=6$.`, () => 8 / (4 / 3 * Math.PI) * Math.PI]] },

{ id: 'polyhedra', n: 'Polyhedra and thinking in 3D', c, lv: 2, src: 'Volume 1, sections 18.6 and 18.7', amc: ['solid'], need: ['pyramids-cones-spheres'],
  why: 'Counting faces, edges and corners has a beautiful rule, and choosing the right cross-section solves the length problems.',
  ideas: [
    ["Euler's rule", R`For any polyhedron without holes, $V-E+F=2$. A cube: $8-12+6=2$.`],
    ['Count edges from faces', R`Each edge belongs to two faces. A solid with $12$ pentagons and $20$ hexagons has $\dfrac{12\cdot5+20\cdot6}2=90$ edges, so $V=90-32+2=60$. That is a soccer ball.`],
    ['The five regular solids', R`Tetrahedron ($4$ triangles), cube ($6$ squares), octahedron ($8$ triangles), dodecahedron ($12$ pentagons), icosahedron ($20$ triangles).`],
    ['Slice, then use flat geometry', R`Pick a plane through the important points: centers, vertices, tangent points. In a regular tetrahedron with edge $s$, the height is $s\sqrt{\dfrac23}$, found from the triangle with the apex, the center of the base and a base vertex. Placing coordinates on a cube also works well.`]],
  key: [R`$V-E+F=2$`, R`$2E=$ total number of sides of all faces`, R`Regular tetrahedron: volume $\dfrac{s^3\sqrt2}{12}$`],
  ex: { q: R`Four corners of a cube with edge $6$, no two joined by an edge, form a regular tetrahedron. Find its volume.`, steps: [
    [R`The tetrahedron is the cube with four corner pieces cut off.`, 'Subtracting is easier than finding the height.'],
    [R`Each corner piece is a pyramid with three perpendicular edges of $6$: volume $\dfrac13\cdot18\cdot6=36$.`, R`Base area $\dfrac12\cdot6\cdot6$.`],
    [R`$216-4\cdot36=72$.`, 'One third of the cube.']] },
  watch: ['Each edge is shared by 2 faces, but a corner may be shared by 3 or more.'],
  pr: [
    [R`A polyhedron has $9$ faces and $16$ edges. How many vertices does it have?`, '9', R`Euler's rule.`, R`$V=2+16-9=9$.`, () => 2 + 16 - 9],
    [R`A polyhedron has $8$ triangular faces and $6$ square faces, and no others. How many vertices does it have?`, '12', R`Count edges first.`, R`$E=\dfrac{24+24}2=24$ and $V=2+24-14=12$.`, () => 2 + (8 * 3 + 6 * 4) / 2 - 14],
    [R`A cube has edge $4$. What is the area of the triangle formed by three corners that are each joined by an edge to the same fourth corner, exactly?`, '8sqrt(3)', R`Each side of the triangle is a face diagonal.`, R`The side is $4\sqrt2$, so the area is $\dfrac{\sqrt3}4\cdot32=8\sqrt3$.`, () => { const s = dist([4, 0, 0], [0, 4, 0]); return heron(s, s, s) }],
    [R`The centers of the six faces of a cube with edge $6$ are the corners of an octahedron. What is its volume?`, '36', R`It is two pyramids with a shared square base.`, R`The base has diagonals $6$ and area $18$. Each pyramid has height $3$: $2\cdot\dfrac13\cdot18\cdot3=36$.`, () => 2 / 3 * poly([[3, 0], [0, 3], [-3, 0], [0, -3]]) * 3]] },

{ id: 'transformations', n: 'Slides, turns, flips and stretches', c, lv: 1, src: 'Volume 1, chapter 19', amc: ['coord'], need: ['lines-slope', 'congruent-triangles'],
  why: 'Moving a figure can put scattered pieces side by side. Reflections in particular solve shortest-path problems in one line.',
  ideas: [
    ['Moves that keep size', R`A <b>translation</b> slides, a <b>rotation</b> turns about a point, and a <b>reflection</b> flips over a line. All lengths and angles stay the same.`],
    ['Coordinate rules', R`Over the $x$-axis: $(x,y)\to(x,-y)$. Over $y=x$: swap to $(y,x)$. Turning $90^\circ$ counterclockwise about the origin: $(x,y)\to(-y,x)$. Turning $180^\circ$: $(-x,-y)$.`],
    ['Dilations', R`A dilation with center $O$ and scale $k$ multiplies every distance from $O$ by $k$. Lengths are multiplied by $k$ and areas by $k^2$.`],
    ['Shortest path by reflection', R`To go from $A$ to a line and then to $B$, reflect $B$ over the line. The path has the same length as one from $A$ to the reflected point, which is shortest when straight.`]],
  key: [R`$90^\circ$ counterclockwise: $(x,y)\to(-y,x)$`, R`Over $y=x$: $(x,y)\to(y,x)$`, 'Two reflections over parallel lines make a slide; over crossing lines, a rotation by twice the angle'],
  ex: { q: R`You are at $(0,4)$ and want to touch the $x$-axis and then reach $(9,8)$. What is the shortest distance?`, steps: [
    [R`Reflect the destination over the $x$-axis: $(9,-8)$.`, 'Each path to the real point has a mirror path of the same length.'],
    [R`Straight distance from $(0,4)$ to $(9,-8)$: $\sqrt{81+144}=15$.`, 'The straight path automatically crosses the axis.']] },
  watch: ['Order matters: a flip followed by a turn is usually different from the turn followed by the flip.'],
  pr: [
    [R`The point $(5,2)$ is rotated $90^\circ$ counterclockwise about the origin and then reflected over the $x$-axis, landing at $(a,b)$. What is $ab$?`, '10', R`Do one step at a time.`, R`$(5,2)\to(-2,5)\to(-2,-5)$. The product is $10$.`, () => { let [x, y] = [5, 2];[x, y] = [-y, x]; y = -y; return x * y }],
    [R`The point $(3,-1)$ is reflected over the line $y=x+2$ to the point $(a,b)$. What is $a+b$?`, '2', R`For $y=x+k$, $(x,y)\to(y-k,x+k)$.`, R`$(-1-2,3+2)=(-3,5)$, with sum $2$.`, () => { const p = [3, -1], t = (p[0] - p[1] + 2) / 2; return p[0] - 2 * t + p[1] + 2 * t }],
    [R`A path starts at $(1,5)$, touches the $y$-axis, and ends at $(7,11)$. What is the shortest possible length?`, '10', R`Reflect one endpoint over the $y$-axis.`, R`From $(-1,5)$ to $(7,11)$: $\sqrt{64+36}=10$.`, () => minOf(t => Math.hypot(1, t - 5) + Math.hypot(7, 11 - t), 0, 20)],
    [R`A triangle with area $12$ is dilated with scale factor $\dfrac52$. What is the area of the image?`, '75', R`Square the scale factor.`, R`$12\cdot\dfrac{25}4=75$.`, () => 12 * 2.5 ** 2]] },
];
