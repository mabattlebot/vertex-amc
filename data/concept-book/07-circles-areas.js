const c = 'Polygons, Circles & Areas';
module.exports = [
{ id: 'circle-basics', n: 'Circles, arcs and sectors', c, lv: 1, src: 'Volume 1, chapter 9 and section 10.4', amc: ['arc', 'circ'], need: ['angles-parallel'],
  why: 'An arc or a sector is a fraction of a whole circle. Find the fraction and the rest is easy.',
  fig: fig(200, 180, 'A circle with a sector shaded and its central angle marked', W('M100 90 L170 90 A70 70 0 0 0 135 29.4 Z', 'f'), O(100, 90, 70), L(100, 90, 170, 90, 'h'), L(100, 90, 135, 29.4, 'h'), D(100, 90), X(122, 82, 'θ'), X(130, 107, 'r')),
  ideas: [
    ['Two formulas', R`Circumference $2\pi r$ and area $\pi r^2$. The number $\pi$ is defined as circumference divided by diameter, and it is the same for every circle.`],
    ['Slices are fractions', R`A sector with central angle $\theta$ degrees is $\dfrac\theta{360}$ of the circle. Its arc length is $\dfrac\theta{360}\cdot2\pi r$ and its area is $\dfrac\theta{360}\cdot\pi r^2$.`],
    ['Segments', R`The region between a chord and its arc is a <b>segment</b>. Its area is the sector minus the triangle formed by the two radii and the chord.`],
    ['Chords and radii', R`The line from the center perpendicular to a chord cuts it in half. This gives a right triangle with the radius as hypotenuse.`]],
  key: [R`Circumference $2\pi r$, area $\pi r^2$`, R`Arc $=\dfrac\theta{360}\cdot2\pi r$, sector $=\dfrac\theta{360}\cdot\pi r^2$`, 'Segment = sector − triangle'],
  ex: { q: R`A chord of a circle with radius $6$ has a central angle of $60^\circ$. Find the area of the smaller segment it cuts off.`, steps: [
    [R`Sector: $\dfrac{60}{360}\cdot36\pi=6\pi$.`, 'One sixth of the circle.'],
    [R`The triangle is equilateral with side $6$: area $\dfrac{36\sqrt3}4=9\sqrt3$.`, R`Two radii with a $60^\circ$ angle between them.`],
    [R`Segment: $6\pi-9\sqrt3$.`, 'Sector minus triangle.']] },
  watch: ['Check whether you were given the radius or the diameter.', 'Arc measure is in degrees. Arc length is a distance.'],
  pr: [
    [R`A sector has radius $9$ and central angle $80^\circ$. What is its area, exactly?`, '18pi', R`What fraction of the circle is it?`, R`$\dfrac{80}{360}=\dfrac29$, and $\dfrac29\cdot81\pi=18\pi$.`, () => 80 / 360 * 81 * Math.PI],
    [R`A chord of length $16$ is $6$ from the center of a circle. What is the radius?`, '10', R`Half the chord, the distance and the radius.`, R`$\sqrt{8^2+6^2}=10$.`, () => Math.hypot(8, 6)],
    [R`A wheel of radius $15$ inches rolls without slipping for $600\pi$ inches. How many full turns does it make?`, '20', R`One turn covers one circumference.`, R`$\dfrac{600\pi}{30\pi}=20$.`, () => 600 / 30],
    [R`A sector with radius $10$ has a perimeter of $32$ (two radii and the arc). What is its area?`, '60', R`Find the arc first.`, R`The arc is $12$. The area is $\dfrac12\cdot r\cdot\text{arc}=60$.`, () => 12 / (20 * Math.PI) * 100 * Math.PI]] },

{ id: 'circle-angles', n: 'Angles in circles', c, lv: 2, src: 'Volume 1, section 10.5', amc: ['circ', 'ang'], need: ['circle-basics', 'isosceles-angle-chasing'],
  why: 'Every angle made by lines meeting a circle can be read from arcs. One rule, the inscribed angle rule, gives all the others.',
  fig: fig(220, 200, 'An inscribed angle and the central angle on the same arc', O(110, 100, 80), L(110, 20, 47, 149.3, 'h'), L(110, 20, 173, 149.3, 'h'), L(110, 100, 47, 149.3, 'd'), L(110, 100, 173, 149.3, 'd'), D(110, 100), X(104, 48, 'x'), X(102, 126, '2x')),
  ideas: [
    ['Inscribed angle: half the arc', R`If the vertex is <b>on</b> the circle, the angle is half the arc it cuts off. Reason: draw the radius to the vertex. It makes isosceles triangles, and exterior angles double.`],
    ['Two consequences', R`Inscribed angles on the same arc are equal. An angle inscribed in a semicircle is $90^\circ$, so a diameter always produces a right angle.`],
    ['Vertex inside or outside', R`Two chords crossing <b>inside</b>: the angle is half the <b>sum</b> of the two opposite arcs. Two secants or tangents meeting <b>outside</b>: half the <b>difference</b> of the arcs.`],
    ['Tangents', R`A tangent is perpendicular to the radius at the point where it touches. The angle between a tangent and a chord is half the arc between them.`]],
  key: [R`On the circle: $\dfrac12$ arc`, R`Inside: $\dfrac12$(sum of arcs)`, R`Outside: $\dfrac12$(difference of arcs)`, R`Diameter gives a $90^\circ$ inscribed angle; tangent $\perp$ radius`],
  ex: { q: R`Points $A,B,C,D$ lie in order on a circle. Arc $AB$ is $70^\circ$, arc $BC$ is $50^\circ$ and arc $CD$ is $130^\circ$. Find the acute angle between $AC$ and $BD$.`, steps: [
    [R`Arc $DA=360-70-50-130=110^\circ$.`, 'All arcs add to a full circle.'],
    [R`$AC$ and $BD$ cross inside. One angle cuts off arcs $AB$ and $CD$: $\dfrac{70+130}2=100^\circ$.`, 'Half the sum.'],
    [R`The other cuts $BC$ and $DA$: $\dfrac{50+110}2=80^\circ$. That is the acute angle.`, R`The two answers must add to $180^\circ$, which is a good check.`]] },
  watch: ['Central angle = arc. Inscribed angle = half the arc. Mixing these up is the most common error.'],
  pr: [
    [R`Points $A,B,C$ are on a circle with center $O$, and $\angle ACB=37^\circ$. How many degrees is angle $AOB$?`, '74', R`Central versus inscribed.`, R`Double it: $74$.`, () => 2 * 37],
    [R`$AB$ is a diameter and $C$ is on the circle with $AC=12$ and $BC=16$. What is the radius?`, '10', R`What is angle $C$?`, R`Angle $C$ is $90^\circ$, so $AB=20$ and the radius is $10$.`, () => Math.hypot(12, 16) / 2],
    [R`Two secants from a point $P$ outside a circle cut off arcs of $110^\circ$ and $36^\circ$ between them. How many degrees is the angle at $P$?`, '37', R`Half the difference.`, R`$\dfrac{110-36}2=37$.`, () => (110 - 36) / 2],
    [R`Tangents from $P$ touch a circle at $A$ and $B$, and $\angle APB=48^\circ$. $C$ is on the major arc $AB$. How many degrees is angle $ACB$?`, '66', R`Find central angle $AOB$ first.`, R`In quadrilateral $PAOB$, $\angle AOB=360-90-90-48=132$. Half is $66$.`, () => (180 - 48) / 2]] },

{ id: 'quadrilaterals', n: 'Special quadrilaterals', c, lv: 1, src: 'Volume 1, chapter 12', amc: ['poly4', 'area'], need: ['congruent-triangles', 'pythagorean-theorem'],
  why: 'Parallelograms, rhombuses, rectangles and trapezoids each come with free facts about sides, angles and diagonals.',
  ideas: [
    ['The family tree', R`A <b>parallelogram</b> has two pairs of parallel sides. A <b>rectangle</b> is one with right angles, a <b>rhombus</b> is one with four equal sides, and a <b>square</b> is both. A <b>trapezoid</b> has a pair of parallel sides. The angles of any quadrilateral add to $360^\circ$.`],
    ['Diagonals tell you which one', R`Parallelogram: the diagonals cut each other in half. Rectangle: they are also equal. Rhombus: they are also perpendicular and bisect the angles.`],
    ['Areas', R`Parallelogram: base times height. Trapezoid: average of the parallel sides times height. Rhombus, kite, or any quadrilateral with perpendicular diagonals: $\dfrac12d_1d_2$.`],
    ['Trapezoid tricks', R`Drop two heights to make a rectangle and right triangles, or slide one leg to make a triangle and a parallelogram. The median (joining the midpoints of the legs) is the average of the parallel sides.`]],
  key: [R`Trapezoid: $\dfrac{b_1+b_2}2\cdot h$`, R`Perpendicular diagonals: $\dfrac12d_1d_2$`, R`Parallelogram: $d_1^2+d_2^2=2(a^2+b^2)$`],
  ex: { q: R`An isosceles trapezoid has parallel sides $10$ and $26$ and legs of $17$. Find its area.`, steps: [
    [R`Drop heights from the ends of the short side. The long side splits into $8+10+8$.`, 'The figure is symmetric, so the two ends are equal.'],
    [R`Height: $\sqrt{17^2-8^2}=15$.`, R`$8$-$15$-$17$ triangle.`],
    [R`Area: $\dfrac{10+26}2\cdot15=270$.`, 'Average base times height.']] },
  watch: [R`The area of a parallelogram is not the product of its sides, unless it is a rectangle.`],
  pr: [
    [R`A rhombus has diagonals $16$ and $30$. What is its perimeter?`, '68', R`The diagonals cut each other in half at right angles.`, R`The side is $\sqrt{8^2+15^2}=17$, so the perimeter is $68$.`, () => 4 * Math.hypot(8, 15)],
    [R`Two consecutive angles of a parallelogram are $(3x+10)^\circ$ and $(2x+20)^\circ$. How many degrees is the smaller angle?`, '80', R`Consecutive angles are supplementary.`, R`$5x+30=180$, so $x=30$. The angles are $100^\circ$ and $80^\circ$.`, () => { const x = 150 / 5; return Math.min(3 * x + 10, 2 * x + 20) }],
    [R`A trapezoid has area $132$, height $11$, and one parallel side $4$ longer than the other. How long is the longer side?`, '14', R`Find the average of the parallel sides.`, R`The average is $12$, so the sides are $10$ and $14$.`, () => 132 / 11 + 2],
    [R`Trapezoid $ABCD$ has parallel sides $AB=9$ and $CD=23$, and legs $13$ and $15$. What is its area?`, '192', R`Slide one leg to make a triangle.`, R`The triangle has sides $13,15,14$ and area $84$, so its height is $12$. The area is $16\cdot12=192$.`, () => (9 + 23) / 2 * (2 * heron(13, 15, 14) / 14)]] },

{ id: 'polygons', n: 'Polygons and regular polygons', c, lv: 1, src: 'Volume 1, chapter 13', amc: ['poly4', 'ang'], need: ['quadrilaterals', 'special-right-triangles'],
  why: 'Any polygon can be cut into triangles, which gives its angles and its area.',
  fig: fig(220, 190, 'A regular hexagon divided into six equilateral triangles', P([[190, 95], [150, 25.7], [70, 25.7], [30, 95], [70, 164.3], [150, 164.3]]), L(30, 95, 190, 95, 'd'), L(70, 25.7, 150, 164.3, 'd'), L(150, 25.7, 70, 164.3, 'd'), D(110, 95)),
  ideas: [
    ['Angle sum', R`From one vertex, an $n$-gon splits into $n-2$ triangles. So the interior angles add to $180(n-2)$ degrees.`],
    ['Exterior angles are simpler', R`Walking around a convex polygon you turn through $360^\circ$ in all. In a regular $n$-gon each exterior angle is $\dfrac{360}n$, and the interior angle is $180$ minus that. For most problems this is the fastest way.`],
    ['Diagonals', R`Each vertex connects to $n-3$ others by diagonals, and each diagonal is counted twice: $\dfrac{n(n-3)}2$.`],
    ['The regular hexagon', R`It is six equilateral triangles. With side $s$: area $\dfrac{3\sqrt3}2s^2$, long diagonal $2s$, short diagonal $s\sqrt3$.`]],
  key: [R`Interior angle sum: $180(n-2)$`, R`Regular: exterior angle $\dfrac{360}n$`, R`Diagonals: $\dfrac{n(n-3)}2$`, R`Regular hexagon: $\dfrac{3\sqrt3}2s^2$`],
  ex: { q: R`Each interior angle of a regular polygon is $156^\circ$. How many diagonals does it have?`, steps: [
    [R`Exterior angle: $24^\circ$, so $n=\dfrac{360}{24}=15$.`, 'The exterior angle leads straight to the number of sides.'],
    [R`Diagonals: $\dfrac{15\cdot12}2=90$.`, 'Each vertex has 12, and each is counted twice.']] },
  watch: [R`The formula $\dfrac{360}n$ for one exterior angle needs a <b>regular</b> polygon.`],
  pr: [
    [R`What is the sum of the interior angles of a $12$-sided polygon, in degrees?`, '1800', R`Ten triangles.`, R`$180\cdot10=1800$.`, () => 180 * 10],
    [R`A polygon has $35$ diagonals. How many sides does it have?`, '10', R`$n(n-3)=70$.`, R`$10\cdot7=70$, so $n=10$.`, () => first(3, n => n * (n - 3) / 2 == 35)],
    [R`A regular hexagon has area $54\sqrt3$. What is its side length?`, '6', R`Six equilateral triangles.`, R`$\dfrac{3\sqrt3}2s^2=54\sqrt3$ gives $s^2=36$.`, () => solve(s => 1.5 * Math.sqrt(3) * s * s - 54 * Math.sqrt(3), 0, 100)],
    [R`A regular octagon has side $2$. What is its area, exactly?`, '8+8sqrt(2)', R`Cut the corners off a square.`, R`The square has side $2+2\sqrt2$, with area $12+8\sqrt2$. The four corners have total area $4$, leaving $8+8\sqrt2$.`, () => { const r = 1 / Math.sin(Math.PI / 8); return poly(range(0, 7).map(k => [r * Math.cos(k * Math.PI / 4), r * Math.sin(k * Math.PI / 4)])) }]] },

{ id: 'area-ratios', n: 'Area ratios', c, lv: 2, src: 'Volume 1, sections 15.1 and 15.2', amc: ['area', 'sim'], need: ['similar-triangles', 'triangle-area'],
  why: 'You can compare areas without knowing any of them. Look for shared heights, shared bases and similar shapes.',
  fig: fig(280, 170, 'A triangle split by a segment from a vertex into two parts whose areas are in the ratio of the bases', P([[120, 20], [120, 20], [20, 145], [100, 145]], 'f'), P([[120, 20], [20, 145], [260, 145]]), L(120, 20, 100, 145, 'h'), X(54, 163, '1'), X(176, 163, '2')),
  ideas: [
    ['Same height: compare bases', R`If $D$ is on $BC$, then triangles $ABD$ and $ACD$ have the same height from $A$. So their areas are in the ratio $BD:DC$.`],
    ['Same base: compare heights', R`Moving a vertex along a line parallel to the base does not change the area.`],
    ['Similar figures: square the ratio', R`Lengths in ratio $k$ give areas in ratio $k^2$. A pizza with twice the diameter has four times the area.`],
    ['Chain the steps', R`To compare a small triangle with the whole, go through a triangle in between. If $D$ is $\dfrac13$ of the way along $AB$ and $E$ is $\dfrac25$ along $AC$, then $[ADE]=\dfrac13\cdot\dfrac25[ABC]$.`]],
  key: ['Same height: areas are in the ratio of the bases', R`Similar with ratio $k$: areas in ratio $k^2$`, R`Shared angle: $\dfrac{[ADE]}{[ABC]}=\dfrac{AD}{AB}\cdot\dfrac{AE}{AC}$`],
  ex: { q: R`In triangle $ABC$ with area $60$, $D$ is on $AB$ with $AD:DB=1:2$, $E$ is the midpoint of $BC$, and $F$ is on $CA$ with $CF:FA=1:3$. Find the area of $DEF$.`, steps: [
    [R`$[ADF]=\dfrac13\cdot\dfrac34\cdot60=15$.`, R`Corner at $A$: $\dfrac{AD}{AB}=\dfrac13$, $\dfrac{AF}{AC}=\dfrac34$.`],
    [R`$[BDE]=\dfrac23\cdot\dfrac12\cdot60=20$ and $[CEF]=\dfrac12\cdot\dfrac14\cdot60=7.5$.`, 'The other two corners in the same way.'],
    [R`$[DEF]=60-15-20-7.5=17.5$.`, 'Subtract the corners from the whole.']] },
  watch: ['Scaling lengths by 3 scales areas by 9, not 3.'],
  pr: [
    [R`Point $D$ is on side $BC$ of triangle $ABC$ with $BD=5$ and $DC=7$. If the area of $ABC$ is $84$, what is the area of $ABD$?`, '35', R`Same height.`, R`$\dfrac5{12}\cdot84=35$.`, () => 84 * 5 / 12],
    [R`The midpoints of the sides of a square with area $72$ are joined to make a smaller square. What is its area?`, '36', R`What do the four corners add to?`, R`Each corner is $\dfrac18$ of the square, so half remains: $36$.`, () => { const s = Math.sqrt(72), h = s / 2; return poly([[h, 0], [s, h], [h, s], [0, h]]) }],
    [R`Point $D$ is on $AB$ with $AD=2\cdot DB$, and $E$ is on $AC$ with $CE=2\cdot AE$. The area of $ABC$ is $90$. What is the area of $ADE$?`, '20', R`Use the shared angle $A$.`, R`$\dfrac23\cdot\dfrac13\cdot90=20$.`, () => { const A = [0, 0], B = [12, 0], C = [0, 15]; return poly([A, [8, 0], [0, 5]]) }],
    [R`Lines parallel to base $BC$ cut the height of a triangle into three equal parts. The area of the middle strip is $24$. What is the area of the whole triangle?`, '72', R`The triangles from the top have areas in ratio $1:4:9$.`, R`The strips are in the ratio $1:3:5$. The middle strip is $\dfrac39$ of the whole, so the whole is $72$.`, () => 24 / ((4 - 1) / 9)]] },

{ id: 'composite-areas', n: 'Shaded and complicated areas', c, lv: 2, src: 'Volume 1, section 15.3', amc: ['area', 'arc'], need: ['circle-basics', 'area-ratios'],
  why: 'Odd-looking regions are always built from shapes you know. The art is in choosing what to add and subtract.',
  fig: fig(180, 180, 'A square with a quarter circle inside it and the leftover corner shaded', W('M20 160 L20 20 L160 20 L160 160 Z', 'f'), W('M20 160 L160 160 A140 140 0 0 0 20 20 Z', 'bg'), P([[20, 20], [160, 20], [160, 160], [20, 160]]), W('M160 160 A140 140 0 0 0 20 20', 'h')),
  ideas: [
    ['Whole minus unwanted', R`A shaded region left over in a square, circle or rectangle is usually the whole shape minus some easy pieces.`],
    ['Cut into friendly pieces', R`Draw radii to the points where curves meet. Regions bounded by arcs become sectors plus or minus triangles.`],
    ['Overlaps', R`If two shapes cover a region, then (sum of the areas) $-$ (area covered) $=$ overlap. For two quarter circles in a square of side $1$: $2\cdot\dfrac\pi4-1=\dfrac\pi2-1$.`],
    ['Move pieces', R`Sometimes a piece can be cut off and moved so that the region becomes a square or a triangle, with no $\pi$ left.`]],
  key: ['Shaded = whole − unshaded', 'Overlap = sum of parts − union', R`Ring between circles of radii $R>r$: $\pi(R^2-r^2)$`],
  ex: { q: R`Four quarter circles of radius $5$ are centered at the corners of a square with side $10$. Find the area of the region in the middle that they do not cover.`, steps: [
    [R`The four quarter circles make one full circle: $25\pi$.`, 'Their radius is half the side, so they just touch.'],
    [R`Middle: $100-25\pi$.`, 'Whole square minus the circle.']] },
  watch: ['Estimate with a rough number to be sure the area is positive and sensible.'],
  pr: [
    [R`Two circles have the same center, and a chord of the larger one is tangent to the smaller one. The chord has length $14$. What is the area of the ring between the circles, exactly?`, '49pi', R`Draw radii to the tangent point and to the end of the chord.`, R`$R^2-r^2=7^2$, so the area is $49\pi$.`, () => { const r = 3, Rr = Math.hypot(3, 7); return Math.PI * (Rr * Rr - r * r) }],
    [R`Quarter circles of radius $6$ centered at opposite corners of a $6$ by $6$ square overlap in a leaf shape. What is the area of the leaf, exactly?`, '18pi-36', R`Sum of the parts minus the square.`, R`$2\cdot9\pi-36=18\pi-36$.`, () => { const N = 2000; let k = 0; const h = 6 / N; let s = 0; for (let i = 0; i < N * 50; i++) { const x = (i + .5) * 6 / (N * 50); s += Math.max(0, Math.sqrt(36 - x * x) - (6 - Math.sqrt(36 - (6 - x) ** 2))) * 6 / (N * 50) } return s }],
    [R`A semicircle is drawn outward on each side of a square with side $4$. What is the total area of the figure (square and semicircles), exactly?`, '16+8pi', R`Four semicircles make two circles.`, R`$16+2\cdot4\pi=16+8\pi$.`, () => 16 + 2 * Math.PI * 4],
    [R`A regular hexagon with side $4$ is inscribed in a circle. What is the area inside the circle but outside the hexagon, exactly?`, '16pi-24sqrt(3)', R`The radius equals the side.`, R`$16\pi-\dfrac{3\sqrt3}2\cdot16=16\pi-24\sqrt3$.`, () => 16 * Math.PI - 6 * Math.sqrt(3) / 4 * 16]] },

{ id: 'power-of-a-point', n: 'Tangents and power of a point', c, lv: 2, src: 'Volume 1, chapter 17', amc: ['pop', 'circ'], need: ['circle-angles', 'similar-triangles'],
  why: 'Draw any line through a point and a circle. The product of the two distances is always the same.',
  fig: fig(300, 190, 'A secant and a tangent drawn from the same outside point to a circle', O(190, 95, 70), L(20, 95, 260, 95, 'h'), L(20, 95, 162.2, 30.9), D(20, 95), X(12, 115, 'P'), X(106, 113, 'A'), X(266, 100, 'B'), X(150, 24, 'T')),
  ideas: [
    ['Two chords crossing inside', R`If chords $AB$ and $CD$ meet at $P$, then $PA\cdot PB=PC\cdot PD$. Equal inscribed angles make triangles $PAC$ and $PDB$ similar.`],
    ['From outside', R`For two secants from $P$: $PA\cdot PB=PC\cdot PD$, where both distances are measured <b>from</b> $P$. For a tangent $PT$ the two points merge: $PT^2=PA\cdot PB$.`],
    ['Two equal tangents', R`The two tangent segments from an outside point are equal. For the circle inscribed in a triangle, name them $x,y,z$, with $x+y$, $y+z$ and $z+x$ as the sides.`],
    ['The value itself', R`If $P$ is at distance $d$ from the center, the product is $|d^2-r^2|$.`]],
  key: [R`$PA\cdot PB=PC\cdot PD$`, R`$PT^2=PA\cdot PB$`, R`Tangents from one point are equal`, R`Tangent length from the vertex $A$ to the incircle: $s-a$`],
  ex: { q: R`From $P$ outside a circle, a secant meets it at $A$ and then $B$ with $PA=4$ and $AB=12$. Find the tangent length $PT$. If the radius is $10$, how far is $P$ from the center?`, steps: [
    [R`$PB=PA+AB=16$.`, R`Measure from $P$, not from $A$.`],
    [R`$PT^2=4\cdot16=64$, so $PT=8$.`, 'Tangent squared equals the product.'],
    [R`$d^2=r^2+PT^2=164$, so $d=2\sqrt{41}$.`, 'Tangent and radius are perpendicular.']] },
  watch: [R`For secants, use the whole length $PB$, not just the part $AB$ inside the circle.`],
  pr: [
    [R`Chords $AB$ and $CD$ meet at $P$ inside a circle, with $PA=6$, $PB=10$ and $PC=4$. What is $CD$?`, '19', R`Find $PD$ first.`, R`$PD=\dfrac{60}4=15$, so $CD=19$.`, () => 4 + 60 / 4],
    [R`A tangent from $P$ has length $12$, and a secant from $P$ passes through the center and first meets the circle at a distance $8$ from $P$. What is the radius?`, '5', R`$12^2=8(8+2r)$.`, R`$144=64+16r$, so $r=5$.`, () => solve(r => 8 * (8 + 2 * r) - 144, 0, 100)],
    [R`A circle inscribed in a triangle with sides $9$, $11$ and $14$ touches the side of length $14$ at a point. How long is the longer piece of that side?`, '8', R`Equal tangents: $x+y=9$, $y+z=14$, $x+z=11$.`, R`$x+y+z=17$, so $y=6$ and $z=8$. The longer piece is $8$.`, () => 17 - 9],
    [R`Quadrilateral $ABCD$ has a circle inside it that touches all four sides. $AB=10$, $BC=13$ and $CD=15$. What is $DA$?`, '12', R`Equal tangents at each corner.`, R`$AB+CD=BC+DA$, so $DA=25-13=12$.`, () => 10 + 15 - 13]] },
];
