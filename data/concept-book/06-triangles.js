const c = 'Lines, Angles & Triangles';
module.exports = [
{ id: 'angles-parallel', n: 'Angles and parallel lines', c, lv: 1, src: 'Volume 1, sections 10.1 to 10.3', amc: ['ang'], need: [],
  why: 'A few facts about lines let you walk through a figure, filling in angle after angle until you reach the one you want.',
  fig: fig(320, 170, 'Two parallel lines cut by a slanted line, with equal angles marked a and the other angles marked b', L(20, 50, 300, 50), L(20, 125, 300, 125), L(90, 160, 230, 15, 'h'), X(212, 45, 'a'), X(140, 120, 'a'), X(170, 45, 'b'), X(98, 120, 'b')),
  ideas: [
    ['Around a point and along a line', R`Angles that together form a straight line add to $180^\circ$ (<b>supplementary</b>). Angles around a point add to $360^\circ$. Opposite angles where two lines cross (<b>vertical</b>) are equal, since each one is the supplement of the same angle.`],
    ['A line across two parallels', R`It makes the same picture twice. So there are only two sizes of angle, $a$ and $b$, with $a+b=180^\circ$. Angles that look equal are equal; the rest add to $180^\circ$.`],
    ['Triangle and exterior angles', R`The angles of a triangle add to $180^\circ$. An <b>exterior</b> angle, made by extending a side, equals the sum of the two interior angles that do not touch it.`],
    ['Stuck? Draw a parallel', R`For a bent path between two parallel lines, draw a third parallel through the bend. It splits the bent angle into two pieces you know.`]],
  key: [R`Straight line: $180^\circ$. Full turn: $360^\circ$`, R`Triangle angles add to $180^\circ$`, 'Exterior angle $=$ sum of the two remote interior angles'],
  ex: { q: R`In triangle $ABC$, angle $B$ is $20^\circ$ more than angle $A$, and the exterior angle at $C$ is $110^\circ$. Find angle $A$.`, steps: [
    [R`$A+B=110^\circ$.`, R`The exterior angle at $C$ equals the sum of the other two interior angles.`],
    [R`$A+(A+20)=110$, so $A=45^\circ$.`, 'One variable, one equation.']] },
  watch: ['Alternate and corresponding angles are equal only when the lines really are parallel.'],
  pr: [
    [R`Two angles are supplementary, and one is $4$ times the other. How many degrees is the larger?`, '144', R`Five equal parts.`, R`$180\div5=36$, and $4\cdot36=144$.`, () => 180 * 4 / 5],
    [R`The angles of a triangle are in the ratio $2:3:7$. What is the largest angle, in degrees?`, '105', R`Twelve parts.`, R`$15^\circ$ each, so $7\cdot15=105$.`, () => 180 * 7 / 12],
    [R`Lines $\ell$ and $m$ are parallel. A point $P$ lies between them. A segment from $P$ to $\ell$ makes a $35^\circ$ angle with $\ell$, and a segment from $P$ to $m$ makes a $50^\circ$ angle with $m$, both angles opening toward the same side (both to the right). How many degrees is the angle at $P$ on that side?`, '85', R`Draw a parallel through $P$.`, R`The new line splits the angle into $35^\circ$ and $50^\circ$, for a total of $85^\circ$.`, () => { const t = d => d * Math.PI / 180, a = [Math.cos(t(35)), Math.sin(t(35))], b = [Math.cos(t(50)), -Math.sin(t(50))]; return Math.acos(a[0] * b[0] + a[1] * b[1]) * 180 / Math.PI }]] },

{ id: 'isosceles-angle-chasing', n: 'Isosceles triangles and angle chasing', c, lv: 1, src: 'Volume 1, section 11.1 and chapter 14', amc: ['ang', 'tri'], need: ['angles-parallel'],
  why: 'Equal sides give equal angles. Angle chasing is the habit of naming an unknown angle and following it around the figure.',
  ideas: [
    ['Equal sides face equal angles', R`In a triangle with two equal sides, the angles opposite them are equal, and the converse holds too. All three sides equal means all angles are $60^\circ$. In a triangle the longest side faces the largest angle.`],
    ['Name it x and follow it', R`Mark one unknown angle $x$. Use isosceles triangles, straight lines and exterior angles to write others in terms of $x$. Sooner or later some angles must add to $180^\circ$.`],
    ['Hidden isosceles triangles', R`Any two radii of a circle make one. So do equal segments drawn from the same point, and squares sitting next to equilateral triangles: they share a side length, so extra equal sides appear.`]],
  key: ['Equal sides are opposite equal angles', R`Isosceles with apex angle $\alpha$: each base angle is $\dfrac{180^\circ-\alpha}2$`],
  ex: { q: R`$ABCD$ is a square, and $E$ is a point inside it with triangle $ABE$ equilateral. Find angle $DEC$.`, steps: [
    [R`$\angle DAE=90^\circ-60^\circ=30^\circ$, and $AD=AB=AE$.`, 'The square and the equilateral triangle share side lengths.'],
    [R`In isosceles triangle $ADE$, $\angle AED=\dfrac{180-30}2=75^\circ$. In the same way $\angle BEC=75^\circ$.`, 'Base angles.'],
    [R`Around $E$: $360-60-75-75=150^\circ$.`, 'All angles at a point add to a full turn.']] },
  watch: ['If a problem says a triangle is isosceles without saying which sides are equal, check every case.'],
  pr: [
    [R`An isosceles triangle has one angle of $100^\circ$. How many degrees is each of the other two?`, '40', R`Can $100^\circ$ be a base angle?`, R`Two angles of $100^\circ$ are too much, so it is the apex: $\dfrac{80}2=40$.`, () => (180 - 100) / 2],
    [R`In triangle $ABC$, $AB=AC$. Point $D$ is on $AC$ with $BD=BC=AD$. How many degrees is angle $A$?`, '36', R`Let $A=x$ and chase.`, R`$\angle ABD=x$, so $\angle BDC=2x=\angle C=\angle ABC$. Then $x+2x+2x=180$, giving $x=36$.`, () => 180 / 5],
    [R`Equilateral triangle $ABE$ is drawn <b>outside</b> square $ABCD$. How many degrees is angle $DEC$?`, '30', R`Find angle $AED$ first.`, R`$\angle DAE=150^\circ$ and $AD=AE$, so $\angle AED=15^\circ$. The same happens on the other side, so $\angle DEC=60-15-15=30$.`, () => { const E = [.5, -Math.sqrt(3) / 2], D = [0, 1], C = [1, 1], a = [D[0] - E[0], D[1] - E[1]], b = [C[0] - E[0], C[1] - E[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI }]] },

{ id: 'triangle-centers', n: 'Medians, altitudes, bisectors and centers', c, lv: 2, src: 'Volume 1, section 11.2', amc: ['tri', 'inr'], need: ['isosceles-angle-chasing'],
  why: 'Each kind of special line in a triangle meets at one point, and each of those points has a property that problems rely on.',
  fig: fig(300, 200, 'A triangle with its three medians meeting at the centroid', P([[30, 170], [270, 170], [110, 25]]), L(30, 170, 190, 97.5, 'h'), L(270, 170, 70, 97.5, 'h'), L(110, 25, 150, 170, 'h'), D(136.7, 121.7), X(146, 118, 'G')),
  ideas: [
    ['Medians and the centroid', R`A <b>median</b> joins a vertex to the midpoint of the opposite side. The three meet at the <b>centroid</b> $G$, which cuts each median $2:1$, with the longer piece next to the vertex. In coordinates, $G$ is the average of the vertices.`],
    ['Angle bisectors and the incenter', R`Points on an angle bisector are equally far from the two sides. So the three bisectors meet at a point equally far from all three sides: the <b>incenter</b>, the center of the inscribed circle.`],
    ['Perpendicular bisectors and the circumcenter', R`Points on a perpendicular bisector are equally far from the two endpoints. The three meet at the <b>circumcenter</b>, the center of the circle through the vertices. In a right triangle, it is the midpoint of the hypotenuse.`],
    ['Altitudes and the orthocenter', R`An <b>altitude</b> goes from a vertex perpendicular to the opposite side (or its extension). The three meet at the <b>orthocenter</b>.`]],
  key: [R`Centroid: $AG:GM=2:1$ and $G=\dfrac{A+B+C}3$`, 'In a right triangle, the median to the hypotenuse is half the hypotenuse', R`Angle at the incenter: $\angle BIC=90^\circ+\dfrac A2$`],
  ex: { q: R`In triangle $ABC$, angle $A$ is $70^\circ$ and $I$ is the incenter. Find angle $BIC$.`, steps: [
    [R`$B+C=110^\circ$.`, 'Angles of the triangle.'],
    [R`In triangle $BIC$ the other two angles are $\dfrac B2$ and $\dfrac C2$, which add to $55^\circ$.`, R`$I$ lies on the angle bisectors.`],
    [R`$\angle BIC=180-55=125^\circ$.`, R`This matches $90^\circ+\dfrac{70^\circ}2$.`]] },
  watch: ['The centroid, incenter, circumcenter and orthocenter are usually four different points. In an equilateral triangle they are the same.'],
  pr: [
    [R`Median $AM$ of a triangle has length $18$ and $G$ is the centroid. What is $AG$?`, '12', R`$2:1$ from the vertex.`, R`$\dfrac23\cdot18=12$.`, () => 18 * 2 / 3],
    [R`A right triangle has legs $10$ and $24$. How long is the median to the hypotenuse?`, '13', R`Find the hypotenuse.`, R`The hypotenuse is $26$, and the median is half of it.`, () => dist([0, 0], [5, 12])],
    [R`A triangle has vertices $(1,2)$, $(7,4)$ and $(4,12)$. Its centroid is $(a,b)$. What is $a+b$?`, '10', R`Average the coordinates.`, R`$(4,6)$, with sum $10$.`, () => (1 + 7 + 4) / 3 + (2 + 4 + 12) / 3],
    [R`Medians $AD$ and $BE$ of triangle $ABC$ are perpendicular, with $AD=9$ and $BE=12$. What is the area of $ABC$?`, '72', R`Find the area of triangle $ABG$ first.`, R`$AG=6$ and $BG=8$ with a right angle at $G$, so $[ABG]=24$, one third of the total: $72$.`, () => { const A = [6, 0], B = [0, 8], C = [-6, -8]; return poly([A, B, C]) }]] },

{ id: 'triangle-inequality', n: 'The triangle inequality', c, lv: 1, src: 'Volume 1, section 11.3', amc: ['trineq'], need: [],
  why: 'Not every three lengths make a triangle. The straight path is always the shortest, and that is all this rule says.',
  ideas: [
    ['Sum of two beats the third', R`Sides $a,b,c$ form a triangle exactly when each is less than the sum of the other two. In practice, check only the <b>longest</b>: it must be less than the sum of the other two.`],
    ['The range for a third side', R`With sides $5$ and $9$, the third side $x$ satisfies $9-5<x<9+5$: between the difference and the sum.`],
    ['Acute, right or obtuse', R`Let $c$ be the longest side. If $a^2+b^2=c^2$, the triangle is right. If $a^2+b^2>c^2$ it is acute, and if $a^2+b^2<c^2$ it is obtuse.`]],
  key: [R`$|a-b|<c<a+b$`, R`Longest side $c$: compare $a^2+b^2$ with $c^2$`],
  ex: { q: R`How many triangles have integer sides and perimeter $15$?`, steps: [
    [R`The longest side is less than half the perimeter: at most $7$. It is at least $5$.`, R`$c<a+b=15-c$, and the longest is at least the average.`],
    [R`$c=7$, $a+b=8$: $(1,7),(2,6),(3,5),(4,4)$, which is $4$. $c=6$, $a+b=9$: $(3,6),(4,5)$, which is $2$. $c=5$: $(5,5)$, which is $1$.`, R`Keep $a\le b\le c$ to avoid repeats.`],
    [R`$4+2+1=7$ triangles.`, 'Add the cases.']] },
  watch: [R`Lengths $3,4,7$ form a flat line segment, not a triangle.`],
  pr: [
    [R`Two sides of a triangle are $8$ and $13$. How many integer lengths are possible for the third side?`, '15', R`Between the difference and the sum.`, R`$5<x<21$ gives $6$ to $20$, which is $15$ values.`, () => cnt(1, 50, x => x > 5 && x < 21)],
    [R`A triangle has sides $x$, $x+3$ and $16$, with $x$ an integer. What is the smallest possible value of $x$?`, '7', R`$16$ must be less than the other two together.`, R`$2x+3>16$ gives $x\ge7$. Check: $7,10,16$ works.`, () => first(1, x => 2 * x + 3 > 16 && 16 + x > x + 3 && 16 + x + 3 > x)],
    [R`A triangle has sides $7$, $9$ and an integer $n$. For how many values of $n$ is it acute?`, '6', R`Consider $n$ longest, and $9$ longest.`, R`If $n$ is longest: $n^2<130$, so $n\le11$. If $9$ is longest: $n^2>32$, so $n\ge6$. That gives $6,\ldots,11$: $6$ values.`, () => cnt(3, 15, n => { const [a, b, k] = [7, 9, n].sort((x, y) => x - y); return a + b > k && a * a + b * b > k * k })]] },

{ id: 'pythagorean-theorem', n: 'The Pythagorean theorem', c, lv: 1, src: 'Volume 1, section 11.4', amc: ['pyth'], need: ['simplifying-radicals'],
  why: 'If you know two sides of a right triangle, you know the third. Finding or drawing the right triangle is the real skill.',
  ideas: [
    ['The statement', R`In a right triangle with legs $a,b$ and hypotenuse $c$: $a^2+b^2=c^2$. The converse is true too: if the sides satisfy it, the triangle has a right angle.`],
    ['Triples save time', R`$(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$ and all their multiples. Legs $21$ and $28$ are $7\cdot(3,4)$, so the hypotenuse is $35$.`],
    ['Make the right triangle', R`Drop an altitude, draw a radius to a tangent point, or draw a line parallel to a side. Most lengths in contest geometry are found this way.`],
    ['Two triangles sharing a height', R`If an altitude splits a triangle, write the theorem twice and subtract. The height disappears.`]],
  key: [R`$a^2+b^2=c^2$`, R`Triples: $3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$, $7$-$24$-$25$`, R`All primitive triples: $2rs,\ r^2-s^2,\ r^2+s^2$`],
  ex: { q: R`A triangle has sides $13$, $14$ and $15$. Find the height to the side of length $14$.`, steps: [
    [R`The height $h$ splits $14$ into $x$ and $14-x$: $h^2+x^2=169$ and $h^2+(14-x)^2=225$.`, 'Two right triangles share the height.'],
    [R`Subtract: $(14-x)^2-x^2=56$, so $196-28x=56$ and $x=5$.`, R`$h^2$ cancels, and so does $x^2$.`],
    [R`$h=\sqrt{169-25}=12$.`, R`A $5$-$12$-$13$ triangle glued to a $9$-$12$-$15$ triangle.`]] },
  watch: ['The hypotenuse is always opposite the right angle and always the longest.', R`Sides $5$ and $12$ do not force $13$. The unknown side could be a leg.`],
  pr: [
    [R`A rectangle is $20$ by $48$. How long is its diagonal?`, '52', R`Divide both by $4$.`, R`$4\cdot(5,12,13)$ gives $52$.`, () => Math.hypot(20, 48)],
    [R`A $17$ foot ladder leans on a wall with its foot $8$ feet from the wall. The top slides down $7$ feet. How far is the foot from the wall now, in feet?`, '15', R`Find the first height.`, R`The height was $15$ and becomes $8$. The foot is at $\sqrt{289-64}=15$.`, () => Math.sqrt(17 ** 2 - (Math.sqrt(17 ** 2 - 64) - 7) ** 2)],
    [R`An isosceles triangle has sides $25$, $25$ and $14$. What is its area?`, '168', R`Drop the altitude to the base.`, R`Half the base is $7$, so the height is $24$ and the area $\dfrac12\cdot14\cdot24=168$.`, () => heron(25, 25, 14)],
    [R`Point $P$ is inside rectangle $ABCD$ with $PA=7$, $PB=9$ and $PC=11$. What is $PD^2$?`, '89', R`Compare $PA^2+PC^2$ with $PB^2+PD^2$.`, R`They are equal, since both add the same four squares. $49+121-81=89$.`, () => { const x = 2; const y = Math.sqrt(49 - x * x), w = x + Math.sqrt(81 - y * y), h = y + Math.sqrt(121 - (w - x) ** 2); return x * x + (h - y) ** 2 }]] },

{ id: 'special-right-triangles', n: 'Special right triangles', c, lv: 1, src: 'Volume 1, section 11.7', amc: ['pyth'], need: ['pythagorean-theorem'],
  why: 'Two shapes appear constantly. Knowing their side ratios lets you skip the algebra.',
  fig: fig(330, 150, 'A 45-45-90 triangle and a 30-60-90 triangle with side ratios', P([[20, 125], [120, 125], [20, 25]]), X(65, 142, '1'), X(8, 80, '1'), X(82, 70, '√2'), P([[170, 125], [310, 125], [170, 44]]), X(235, 142, '√3'), X(156, 90, '1'), X(248, 78, '2')),
  ideas: [
    [R`$45$-$45$-$90$: half a square`, R`Cut a square along its diagonal. The sides are $s,s,s\sqrt2$. From leg to hypotenuse multiply by $\sqrt2$; from hypotenuse to leg divide by $\sqrt2$.`],
    [R`$30$-$60$-$90$: half an equilateral triangle`, R`Cut an equilateral triangle of side $2x$ down the middle. The short leg is $x$, the hypotenuse $2x$, and the long leg $x\sqrt3$. The short leg is opposite $30^\circ$.`],
    ['Cut other shapes into these', R`Angles of $120^\circ$, $135^\circ$ and $75^\circ=30^\circ+45^\circ$ are signals. Drop an altitude that creates one of the special triangles.`]],
  key: [R`$45$-$45$-$90$: $1:1:\sqrt2$`, R`$30$-$60$-$90$: $1:\sqrt3:2$`, R`Equilateral with side $s$: height $\dfrac{s\sqrt3}2$, area $\dfrac{s^2\sqrt3}4$`],
  ex: { q: R`Triangle $ABC$ has $\angle A=45^\circ$, $\angle B=30^\circ$ and $AC=6\sqrt2$. Find $AB$.`, steps: [
    [R`Drop altitude $CD$ to $AB$.`, 'It creates both special triangles at once.'],
    [R`In the $45$-$45$-$90$ triangle $ACD$: $AD=CD=\dfrac{6\sqrt2}{\sqrt2}=6$.`, 'Hypotenuse to leg: divide.'],
    [R`In the $30$-$60$-$90$ triangle $BCD$, $CD$ is the short leg, so $BD=6\sqrt3$.`, R`$CD$ is opposite $30^\circ$.`],
    [R`$AB=6+6\sqrt3$.`, 'Add the two parts.']] },
  watch: [R`In a $30$-$60$-$90$ triangle, always find the short leg first.`],
  pr: [
    [R`The diagonal of a square is $10$. What is the area of the square?`, '50', R`Side is $\dfrac{10}{\sqrt2}$.`, R`$\dfrac{100}2=50$.`, () => (10 / Math.SQRT2) ** 2],
    [R`An equilateral triangle has height $9$. What is its side length, exactly?`, '6sqrt(3)', R`The height is the long leg.`, R`Short leg $\dfrac9{\sqrt3}=3\sqrt3$, so the side is $6\sqrt3$.`, () => 18 / Math.sqrt(3)],
    [R`A triangle has two sides of length $8$ with a $120^\circ$ angle between them. What is its area, exactly?`, '16sqrt(3)', R`Drop the altitude from the $120^\circ$ angle.`, R`It makes two $30$-$60$-$90$ triangles with hypotenuse $8$: height $4$, base $8\sqrt3$. The area is $16\sqrt3$.`, () => .5 * 64 * Math.sin(rad(120))]] },

{ id: 'congruent-triangles', n: 'Congruent triangles', c, lv: 1, src: 'Volume 1, section 11.5', amc: ['tri', 'ang'], need: ['angles-parallel'],
  why: 'If two triangles are exact copies, every length and angle carries over. That is the standard way to show two things are equal.',
  ideas: [
    ['Four tests for any triangles', R`<b>SSS</b>: three sides. <b>SAS</b>: two sides and the angle <b>between</b> them. <b>ASA</b> and <b>AAS</b>: two angles and a side in matching positions.`],
    ['Extra tests for right triangles', R`<b>HL</b>: hypotenuse and one leg. The third side is then forced by the Pythagorean theorem.`],
    ['Tests that fail', R`<b>SSA</b> can give two different triangles. <b>AAA</b> gives the same shape but possibly another size.`],
    ['Hunting strategy', R`Mark everything you know to be equal. Shared sides are free. Then ask which pair of triangles contains the two things you want to compare. Name triangles in matching order, so $\triangle ABC\cong\triangle DEF$ means $A\to D$, $B\to E$, $C\to F$.`]],
  key: ['SSS, SAS, ASA, AAS always work; HL for right triangles', 'SSA and AAA do not prove congruence'],
  ex: { q: R`Points $E$ and $F$ are on sides $BC$ and $CD$ of square $ABCD$ with $BE=CF$. Show that $AE=BF$ and $AE\perp BF$.`, steps: [
    [R`$AB=BC$, $\angle ABE=\angle BCF=90^\circ$, $BE=CF$.`, 'Sides and angles of a square.'],
    [R`So $\triangle ABE\cong\triangle BCF$ by SAS, and $AE=BF$.`, 'Matching parts of congruent triangles are equal.'],
    [R`Also $\angle BAE=\angle CBF$. Since $\angle BAE+\angle AEB=90^\circ$, we get $\angle CBF+\angle AEB=90^\circ$.`, 'Swap one equal angle for the other.'],
    [R`In the small triangle where $AE$ meets $BF$, two angles add to $90^\circ$, so the third is a right angle.`, 'The lines are perpendicular.']] },
  watch: ['The angle in SAS must be between the two sides.'],
  pr: [
    [R`$\triangle ABC\cong\triangle DEF$, with $AB=2x+3$, $DE=17$, $BC=y$ and $EF=3x-5$. What is $y$?`, '16', R`Match the letters.`, R`$2x+3=17$ gives $x=7$, so $y=3\cdot7-5=16$.`, () => 3 * ((17 - 3) / 2) - 5],
    [R`In square $ABCD$ with side $12$, $E$ is on $BC$ with $BE=5$, and $F$ is on $CD$ with $CF=5$. $AE$ and $BF$ meet at $P$. What is $BP$, as a fraction?`, '60/13', R`$BP$ is an altitude of triangle $ABE$.`, R`$AE\perp BF$ and $AE=13$. The area of $ABE$ is $30=\dfrac12\cdot13\cdot BP$, so $BP=\dfrac{60}{13}$.`, () => 12 * 5 / 13],
    [R`Segments $AB$ and $CD$ bisect each other at $M$. If $AC=9$, $AM=5$ and $CM=7$, what is the perimeter of triangle $BMD$?`, '21', R`Which triangle is $BMD$ a copy of?`, R`$\triangle AMC\cong\triangle BMD$ by SAS, so the perimeter is $5+7+9=21$.`, () => 5 + 7 + 9]] },

{ id: 'similar-triangles', n: 'Similar triangles', c, lv: 1, src: 'Volume 1, section 11.6', amc: ['sim'], need: ['congruent-triangles', 'proportions'],
  why: 'Same shape, different size. This is the single most useful idea in contest geometry.',
  fig: fig(300, 190, 'A triangle with a segment DE parallel to its base BC', P([[130, 15], [30, 170], [270, 170]]), L(81.6, 90, 197.7, 90, 'h'), X(125, 12, 'A'), X(14, 180, 'B'), X(276, 180, 'C'), X(64, 92, 'D'), X(203, 92, 'E')),
  ideas: [
    ['Two angles are enough', R`If two angles of one triangle equal two angles of another, the third pair matches as well and the triangles are <b>similar</b> (AA). All matching sides then have the same ratio $k$. Two proportional sides with equal angles between them (SAS) also suffices.`],
    ['Where they hide', R`<b>Parallel lines</b> create equal angles: a line $DE$ parallel to $BC$ cuts off a small copy of the triangle. Crossing segments between parallels make a bow-tie of similar triangles. Shared angles plus right angles work as well.`],
    ['Altitude to the hypotenuse', R`It splits a right triangle into two triangles similar to each other and to the whole. If the hypotenuse is cut into $p$ and $q$, then $h^2=pq$.`],
    ['Areas use the square', R`If the sides are in the ratio $k$, the areas are in the ratio $k^2$. Heights, medians and perimeters are in the ratio $k$.`]],
  key: [R`AA similarity: sides in ratio $k$, areas in ratio $k^2$`, R`Altitude to the hypotenuse: $h^2=pq$, leg$^2=$ (adjacent piece)(hypotenuse)`, 'A midline is parallel to the third side and half as long'],
  ex: { q: R`In triangle $ABC$, $D$ is on $AB$ and $E$ on $AC$ with $DE\parallel BC$. If $AD=6$, $DB=9$ and $DE=8$, find $BC$ and the ratio of the areas of $ADE$ and $DBCE$.`, steps: [
    [R`$\triangle ADE\sim\triangle ABC$ with $k=\dfrac{AD}{AB}=\dfrac6{15}=\dfrac25$.`, R`Use the whole side $AB$, not just $DB$.`],
    [R`$BC=8\cdot\dfrac52=20$.`, 'Scale up.'],
    [R`Areas: $\dfrac4{25}$ of the whole is $ADE$, leaving $\dfrac{21}{25}$. The ratio is $4:21$.`, 'Square the ratio, then subtract.']] },
  watch: [R`$\dfrac{AD}{DB}$ is not the similarity ratio. $\dfrac{AD}{AB}$ is.`, 'Write the triangles in matching order before setting up proportions.'],
  pr: [
    [R`A $6$ foot person casts a $4$ foot shadow while a tree casts a $30$ foot shadow. How many feet tall is the tree?`, '45', R`Same sun angle, similar triangles.`, R`$\dfrac64=\dfrac h{30}$, so $h=45$.`, () => 30 * 6 / 4],
    [R`The altitude to the hypotenuse of a right triangle cuts it into pieces of length $4$ and $25$. What is the altitude?`, '10', R`$h^2=pq$.`, R`$h=\sqrt{100}=10$.`, () => Math.sqrt(4 * 25)],
    [R`Trapezoid $ABCD$ has parallel sides $AB=5$ and $CD=15$. Its diagonals meet at $P$. If the area of triangle $ABP$ is $10$, what is the area of triangle $CDP$?`, '90', R`$ABP$ and $CDP$ form a bow-tie.`, R`The ratio is $1:3$, so the areas are in the ratio $1:9$.`, () => 10 * (15 / 5) ** 2],
    [R`Vertical poles of heights $20$ and $30$ stand on level ground. A wire runs from the top of each pole to the foot of the other. How high above the ground do the wires cross?`, '12', R`Each wire makes a similar triangle with the crossing height.`, R`$\dfrac1h=\dfrac1{20}+\dfrac1{30}=\dfrac1{12}$.`, () => { const x = solve(x => 20 * (1 - x) - 30 * x, 0, 1); return 30 * x }]] },

{ id: 'angle-bisector-theorem', n: 'The angle bisector theorem', c, lv: 2, src: 'Volume 1, section 11.6', amc: ['bis'], need: ['similar-triangles'],
  why: 'An angle bisector cuts the opposite side in the same ratio as the two sides next to it.',
  fig: fig(300, 180, 'Triangle ABC with the bisector from A meeting BC at D', P([[100, 20], [25, 160], [275, 160]]), L(100, 20, 119.4, 160, 'h'), X(94, 14, 'A'), X(10, 170, 'B'), X(280, 170, 'C'), X(112, 176, 'D')),
  ideas: [
    ['The statement', R`If $AD$ bisects angle $A$ and $D$ is on $BC$, then $\dfrac{BD}{DC}=\dfrac{AB}{AC}$. The longer side gets the longer piece.`],
    ['Why it holds', R`Triangles $ABD$ and $ACD$ share the height from $A$, so their areas are in the ratio $BD:DC$. But $D$ is equally far from $AB$ and $AC$, so the areas are also in the ratio $AB:AC$.`],
    ['Using it', R`Call the pieces $AB\cdot k$ and $AC\cdot k$. They add to $BC$, which gives $k$. The incenter also uses this ratio: $\dfrac{AI}{ID}=\dfrac{AB+AC}{BC}$.`]],
  key: [R`$\dfrac{BD}{DC}=\dfrac{AB}{AC}$`, R`$BD=\dfrac{a\,c}{b+c}$ with $a=BC$, $b=CA$, $c=AB$`],
  ex: { q: R`A right triangle has legs $AB=9$ and $BC=12$. The bisector of angle $A$ meets $BC$ at $D$. Find $AD$.`, steps: [
    [R`$AC=15$.`, R`$3$-$4$-$5$ scaled by $3$.`],
    [R`$BD:DC=9:15=3:5$, so $BD=\dfrac38\cdot12=\dfrac92$.`, R`The pieces add to $12$.`],
    [R`$AD=\sqrt{81+\dfrac{81}4}=\dfrac{9\sqrt5}2$.`, R`Right triangle $ABD$.`]] },
  watch: ['The bisector does not usually hit the midpoint. That happens only when the two sides are equal.'],
  pr: [
    [R`In triangle $ABC$, $AB=8$, $AC=12$ and $BC=15$. The bisector of angle $A$ meets $BC$ at $D$. What is $BD$?`, '6', R`The ratio is $2:3$.`, R`$\dfrac25\cdot15=6$.`, () => 15 * 8 / 20],
    [R`$AD$ bisects angle $A$ of triangle $ABC$ with $BD=4$ and $DC=6$. If the perimeter is $35$, what is $AB$?`, '10', R`$AB+AC=25$.`, R`$AB:AC=2:3$, so $AB=10$ and $AC=15$.`, () => (35 - 10) * 4 / 10],
    [R`A triangle has sides $AB=10$, $AC=14$ and area $72$. $AD$ bisects angle $A$. What is the area of triangle $ABD$?`, '30', R`Areas split like $BD:DC$.`, R`$\dfrac{10}{24}\cdot72=30$.`, () => 72 * 10 / 24]] },

{ id: 'triangle-area', n: 'Area of a triangle', c, lv: 1, src: 'Volume 1, section 11.8; Volume 2, chapter 3', amc: ['tri', 'heron', 'inr'], need: ['pythagorean-theorem'],
  why: 'There are several formulas for one area. Setting two of them equal is a classic way to find a length.',
  ideas: [
    ['Base times height', R`$\dfrac12bh$, using any side as the base with the height perpendicular to it. For a right triangle the legs serve as base and height.`],
    ['Two sides and the angle between', R`$\dfrac12ab\sin C$, because the height to side $a$ is $b\sin C$.`],
    ["Three sides: Heron's formula", R`Let $s$ be half the perimeter. The area is $\sqrt{s(s-a)(s-b)(s-c)}$.`],
    ['Inradius and circumradius', R`Connecting the incenter to the vertices splits the triangle into three with height $r$, so the area is $rs$. The circumradius satisfies $\text{area}=\dfrac{abc}{4R}$.`]],
  key: [R`$\dfrac12bh=\dfrac12ab\sin C=\sqrt{s(s-a)(s-b)(s-c)}$`, R`Area $=rs=\dfrac{abc}{4R}$`, R`Right triangle: $r=\dfrac{a+b-c}2$ and $R=\dfrac c2$`],
  ex: { q: R`For the triangle with sides $7$, $15$ and $20$, find the area, the inradius and the shortest altitude.`, steps: [
    [R`$s=21$. Area $=\sqrt{21\cdot14\cdot6\cdot1}=\sqrt{1764}=42$.`, "Heron's formula suits three known sides."],
    [R`$r=\dfrac{42}{21}=2$.`, R`From area $=rs$.`],
    [R`The shortest altitude goes to the longest side: $\dfrac{2\cdot42}{20}=\dfrac{21}5$.`, 'The same area with a different base.']] },
  watch: [R`$s$ is <b>half</b> the perimeter.`, 'The height may fall outside an obtuse triangle.'],
  pr: [
    [R`What is the area of a triangle with sides $9$, $10$ and $17$?`, '36', R`$s=18$.`, R`$\sqrt{18\cdot9\cdot8\cdot1}=\sqrt{1296}=36$.`, () => heron(9, 10, 17)],
    [R`What is the inradius of a right triangle with legs $20$ and $21$?`, '6', R`Find the hypotenuse, then use $\dfrac{a+b-c}2$.`, R`The hypotenuse is $29$, so $r=\dfrac{41-29}2=6$.`, () => 20 * 21 / 2 / ((20 + 21 + 29) / 2)],
    [R`What is the circumradius of the triangle with sides $13$, $14$ and $15$, as a fraction?`, '65/8', R`The area is $84$.`, R`$R=\dfrac{13\cdot14\cdot15}{4\cdot84}=\dfrac{65}8$.`, () => 13 * 14 * 15 / 4 / heron(13, 14, 15)],
    [R`A triangle has two sides of $10$ and $12$ with a $30^\circ$ angle between them. What is its area?`, '30', R`$\sin30^\circ=\dfrac12$.`, R`$\dfrac12\cdot10\cdot12\cdot\dfrac12=30$.`, () => .5 * 120 * Math.sin(rad(30))]] },

{ id: 'right-triangle-trig', n: 'Right triangle trigonometry', c, lv: 2, src: 'Volume 1, section 11.7', amc: ['trig'], need: ['special-right-triangles', 'similar-triangles'],
  why: 'All right triangles with the same acute angle are similar, so their side ratios depend only on the angle. Trigonometry gives those ratios names.',
  fig: fig(280, 160, 'A right triangle with the angle A, its opposite side, adjacent side and hypotenuse', P([[30, 135], [240, 135], [240, 25]]), W('M228 135 L228 123 L240 123'), W('M70 135 A40 40 0 0 0 65 116.5', 'h'), X(76, 128, 'A'), X(52, 72, 'hypotenuse'), X(110, 152, 'adjacent'), X(246, 85, 'opp.')),
  ideas: [
    ['Three ratios', R`For an acute angle $A$: $\sin A=\dfrac{\text{opposite}}{\text{hypotenuse}}$, $\cos A=\dfrac{\text{adjacent}}{\text{hypotenuse}}$, $\tan A=\dfrac{\text{opposite}}{\text{adjacent}}$. Their reciprocals are $\csc$, $\sec$ and $\cot$.`],
    ['Special values', R`From the special triangles: $\sin30^\circ=\dfrac12$, $\sin45^\circ=\dfrac{\sqrt2}2$, $\sin60^\circ=\dfrac{\sqrt3}2$. Cosine runs the other way. If you forget, sketch the triangle.`],
    ['One ratio gives all', R`If $\tan A=\dfrac34$, draw a triangle with legs $3$ and $4$. The hypotenuse is $5$, so $\sin A=\dfrac35$ and $\cos A=\dfrac45$.`],
    ['Two identities', R`$\sin^2A+\cos^2A=1$ is the Pythagorean theorem divided by $c^2$. And $\sin A=\cos(90^\circ-A)$, since what is opposite one acute angle is adjacent to the other.`]],
  key: [R`$\sin^2A+\cos^2A=1$ and $\tan A=\dfrac{\sin A}{\cos A}$`, R`$\sin A=\cos(90^\circ-A)$`, R`$\sin30^\circ=\frac12$, $\sin45^\circ=\frac{\sqrt2}2$, $\sin60^\circ=\frac{\sqrt3}2$`],
  ex: { q: R`Angle $A$ is acute and $\sin A=\dfrac{5}{13}$. Find $\tan A+\sec A$.`, steps: [
    [R`Draw a right triangle with opposite side $5$ and hypotenuse $13$. The adjacent side is $12$.`, 'Only the ratio matters, so pick easy lengths.'],
    [R`$\tan A=\dfrac5{12}$ and $\sec A=\dfrac{13}{12}$.`, R`$\sec$ is one over cosine.`],
    [R`The sum is $\dfrac{18}{12}=\dfrac32$.`, 'Add.']] },
  watch: ['"Opposite" and "adjacent" depend on which angle you use.', 'Check that a calculator is in degree mode.'],
  pr: [
    [R`If $\cos A=\dfrac{8}{17}$ for an acute angle $A$, what is $\tan A$, as a fraction?`, '15/8', R`Draw the triangle.`, R`The opposite side is $15$, so $\tan A=\dfrac{15}8$.`, () => Math.tan(Math.acos(8 / 17))],
    [R`From a point $60$ meters from the base of a tower on level ground, the angle of elevation of the top is $30^\circ$. How tall is the tower in meters, exactly?`, '20sqrt(3)', R`$\tan30^\circ=\dfrac{h}{60}$.`, R`$h=\dfrac{60}{\sqrt3}=20\sqrt3$.`, () => 60 * Math.tan(rad(30))],
    [R`For what acute angle $x$, in degrees, is $\sin(2x+10^\circ)=\cos(x+20^\circ)$?`, '20', R`Sine equals cosine of the complement.`, R`$(2x+10)+(x+20)=90$ gives $x=20$.`, () => solve(x => Math.sin(rad(2 * x + 10)) - Math.cos(rad(x + 20)), 1, 39)]] },
];
