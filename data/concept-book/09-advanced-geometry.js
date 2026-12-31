const c = 'Advanced Geometry & Trigonometry';
module.exports = [
{ id: 'unit-circle', n: 'Trigonometry for any angle', c, lv: 2, src: 'Volume 2, chapters 1 and 2', amc: ['trig'], need: ['right-triangle-trig', 'distance-circles-coordinates'],
  why: 'A right triangle only handles angles below 90 degrees. The unit circle extends sine and cosine to every angle.',
  fig: fig(290, 210, 'The unit circle with a point at angle theta whose coordinates are cosine and sine', O(110, 105, 80), L(15, 105, 205, 105, 'd'), L(110, 10, 110, 200, 'd'), L(110, 105, 166.6, 48.4, 'h'), L(166.6, 48.4, 166.6, 105, 'd'), D(166.6, 48.4), X(130, 98, 'θ'), X(176, 44, '(cos θ, sin θ)')),
  ideas: [
    ['Coordinates on a circle', R`Turn counterclockwise by $\theta$ from the positive $x$-axis on a circle of radius $1$. The point you reach is $(\cos\theta,\sin\theta)$. So the signs follow the quadrant, and both values lie between $-1$ and $1$.`],
    ['Reference angles', R`Find the acute angle to the $x$-axis, use its value, then fix the sign. $\cos150^\circ$: the reference angle is $30^\circ$, in the second quadrant where $x<0$, so $-\dfrac{\sqrt3}2$.`],
    ['Radians', R`One radian is the angle whose arc equals the radius. So $180^\circ=\pi$ radians. With radians, arc length is $r\theta$ and sector area is $\dfrac12r^2\theta$.`],
    ['Graphs', R`Sine and cosine repeat every $2\pi$. In $y=A\sin(Bx)+C$, the height above the middle is $|A|$, the period is $\dfrac{2\pi}{|B|}$, and the middle is $y=C$.`]],
  key: [R`$\pi$ radians $=180^\circ$`, R`$\sin(180^\circ-\theta)=\sin\theta$ and $\cos(180^\circ-\theta)=-\cos\theta$`, R`$\sin(-\theta)=-\sin\theta$ and $\cos(-\theta)=\cos\theta$`],
  ex: { q: R`Find all $\theta$ with $0^\circ\le\theta<360^\circ$ and $2\sin\theta=-1$.`, steps: [
    [R`$\sin\theta=-\dfrac12$, so the reference angle is $30^\circ$.`, R`$\sin30^\circ=\frac12$.`],
    [R`Sine is negative below the $x$-axis: quadrants three and four.`, 'Sine is the height of the point.'],
    [R`$\theta=180+30=210^\circ$ and $\theta=360-30=330^\circ$.`, 'Measure from the axis in each quadrant.']] },
  watch: ['Most trigonometric equations have two solutions in each full turn. Look for the second one.'],
  pr: [
    [R`What is $\cos240^\circ+\sin330^\circ$?`, '-1', R`Both have reference angles with value $\dfrac12$.`, R`$-\dfrac12-\dfrac12=-1$.`, () => Math.cos(rad(240)) + Math.sin(rad(330))],
    [R`An arc of a circle with radius $12$ has a central angle of $\dfrac{5\pi}6$ radians. How long is it, exactly?`, '10pi', R`$r\theta$.`, R`$12\cdot\dfrac{5\pi}6=10\pi$.`, () => 12 * 5 * Math.PI / 6],
    [R`What is the largest value of $7-3\cos(4x)$?`, '10', R`Cosine is between $-1$ and $1$.`, R`At $\cos=-1$ it is $7+3=10$.`, () => maxOf(x => 7 - 3 * Math.cos(4 * x), 0, Math.PI)],
    [R`How many solutions does $\sin3x=\dfrac12$ have with $0^\circ\le x<360^\circ$?`, '6', R`As $x$ goes around once, $3x$ goes around three times.`, R`Two solutions per turn, three turns: $6$.`, () => cnt(0, 359, x => Math.abs(Math.sin(rad(3 * x)) - .5) < 1e-9)]] },

{ id: 'trig-identities', n: 'Trigonometric identities', c, lv: 3, src: 'Volume 2, chapter 2', amc: ['trig'], need: ['unit-circle'],
  why: 'A small family of formulas lets you rewrite an ugly expression as a simple one. You only need to remember two or three.',
  ideas: [
    ['Start from the Pythagorean identity', R`$\sin^2x+\cos^2x=1$. Divide by $\cos^2x$ to get $\tan^2x+1=\sec^2x$.`],
    ['Sums', R`$\sin(a+b)=\sin a\cos b+\cos a\sin b$ and $\cos(a+b)=\cos a\cos b-\sin a\sin b$. For differences, change the sign of $b$. Then $\sin75^\circ=\sin(45^\circ+30^\circ)=\dfrac{\sqrt6+\sqrt2}4$.`],
    ['Doubles and halves', R`Set $a=b$: $\sin2a=2\sin a\cos a$ and $\cos2a=\cos^2a-\sin^2a=1-2\sin^2a=2\cos^2a-1$. Solving the last two for the squares gives the half-angle formulas.`],
    ['Square and combine', R`If you know $\sin x+\cos x=k$, square it: $1+2\sin x\cos x=k^2$. This gives $\sin2x=k^2-1$ at once.`]],
  key: [R`$\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b$`, R`$\cos(a\pm b)=\cos a\cos b\mp\sin a\sin b$`, R`$\sin2a=2\sin a\cos a$ and $\cos2a=1-2\sin^2a$`, R`$\tan(a+b)=\dfrac{\tan a+\tan b}{1-\tan a\tan b}$`],
  ex: { q: R`Evaluate $\cos20^\circ\cos40^\circ\cos80^\circ$.`, steps: [
    [R`Call it $P$ and multiply by $2\sin20^\circ$: $2\sin20^\circ\cos20^\circ=\sin40^\circ$.`, 'Create a double angle.'],
    [R`Again: $2\sin40^\circ\cos40^\circ=\sin80^\circ$, and $2\sin80^\circ\cos80^\circ=\sin160^\circ$.`, 'Each doubling uses up one cosine.'],
    [R`So $8P\sin20^\circ=\sin160^\circ=\sin20^\circ$, and $P=\dfrac18$.`, R`$160^\circ=180^\circ-20^\circ$.`]] },
  watch: [R`$\sin(a+b)$ is not $\sin a+\sin b$.`],
  pr: [
    [R`If $\sin x+\cos x=\dfrac65$, what is $\sin2x$, as a fraction?`, '11/25', R`Square both sides.`, R`$1+\sin2x=\dfrac{36}{25}$, so $\sin2x=\dfrac{11}{25}$.`, () => { const x = solve(x => Math.sin(x) + Math.cos(x) - 1.2, 0, .7); return Math.sin(2 * x) }],
    [R`If $\sin x=\dfrac13$, what is $\cos2x$, as a fraction?`, '7/9', R`$1-2\sin^2x$.`, R`$1-\dfrac29=\dfrac79$.`, () => Math.cos(2 * Math.asin(1 / 3))],
    [R`If $\tan a=2$ and $\tan b=3$, what is $\tan(a+b)$?`, '-1', R`Use the tangent sum formula.`, R`$\dfrac5{1-6}=-1$.`, () => Math.tan(Math.atan(2) + Math.atan(3))],
    [R`Evaluate $\sin^21^\circ+\sin^22^\circ+\cdots+\sin^290^\circ$, as a fraction.`, '91/2', R`Pair $k$ with $90-k$.`, R`$44$ pairs each give $1$, then $\sin^245^\circ=\dfrac12$ and $\sin^290^\circ=1$: $45.5=\dfrac{91}2$.`, () => sum(1, 90, k => Math.sin(rad(k)) ** 2)]] },

{ id: 'law-of-sines-cosines', n: 'Laws of sines and cosines', c, lv: 2, src: 'Volume 2, chapter 3', amc: ['trig', 'tri'], need: ['unit-circle', 'triangle-area'],
  why: 'These two laws solve any triangle, not just right ones.',
  ideas: [
    ['Law of cosines', R`$c^2=a^2+b^2-2ab\cos C$. It is the Pythagorean theorem with a correction. Use it when you know two sides and the angle between them, or all three sides.`],
    ['Law of sines', R`$\dfrac a{\sin A}=\dfrac b{\sin B}=\dfrac c{\sin C}=2R$, where $R$ is the circumradius. Use it when you know an angle and the opposite side.`],
    ['Which to use', R`SAS or SSS: cosines. ASA or AAS: sines. With SSA there may be two triangles, because $\sin B=\sin(180^\circ-B)$.`],
    ['Friendly angles', R`For $60^\circ$: $c^2=a^2+b^2-ab$. For $120^\circ$: $c^2=a^2+b^2+ab$. For $90^\circ$ you get Pythagoras back.`]],
  key: [R`$c^2=a^2+b^2-2ab\cos C$`, R`$\dfrac a{\sin A}=\dfrac b{\sin B}=\dfrac c{\sin C}=2R$`],
  ex: { q: R`A triangle has sides $5$, $7$ and $8$. Find the angle opposite the side of length $7$ and the circumradius.`, steps: [
    [R`$49=25+64-80\cos B$, so $\cos B=\dfrac12$.`, 'Three sides known: law of cosines.'],
    [R`$B=60^\circ$.`, 'A special value.'],
    [R`$2R=\dfrac7{\sin60^\circ}=\dfrac{14}{\sqrt3}$, so $R=\dfrac{7\sqrt3}3$.`, 'Now a side and its opposite angle are known.']] },
  watch: ['A negative cosine is fine. It means that the angle is obtuse.'],
  pr: [
    [R`A triangle has sides $7$ and $8$ with a $120^\circ$ angle between them. How long is the third side?`, '13', R`$\cos120^\circ=-\dfrac12$.`, R`$49+64+56=169$, so $13$.`, () => Math.sqrt(49 + 64 - 112 * Math.cos(rad(120)))],
    [R`In triangle $ABC$, $\angle A=45^\circ$, $\angle B=30^\circ$ and $BC=10$. What is $AC$, exactly?`, '5sqrt(2)', R`Side over sine of the opposite angle.`, R`$AC=\dfrac{10\cdot\frac12}{\frac{\sqrt2}2}=5\sqrt2$.`, () => 10 * Math.sin(rad(30)) / Math.sin(rad(45))],
    [R`A triangle has sides $4$, $5$ and $6$. What is the cosine of its largest angle, as a fraction?`, '1/8', R`It is opposite the longest side.`, R`$36=16+25-40\cos C$ gives $\cos C=\dfrac18$.`, () => (16 + 25 - 36) / 40],
    [R`A chord of length $18$ cuts off an inscribed angle of $30^\circ$. What is the radius of the circle?`, '18', R`$2R=\dfrac{a}{\sin A}$.`, R`$2R=\dfrac{18}{1/2}=36$, so $R=18$.`, () => 18 / Math.sin(rad(30)) / 2]] },

{ id: 'cevians', n: "Cevians: Stewart, Ceva and Menelaus", c, lv: 3, src: 'Volume 2, chapters 3 and 21', amc: ['cev', 'mult', 'bis'], need: ['angle-bisector-theorem', 'area-ratios', 'law-of-sines-cosines'],
  why: 'A cevian is a segment from a vertex to the opposite side. These theorems give its length and tell you when three of them meet.',
  fig: fig(300, 190, 'Three cevians of a triangle meeting at a point', P([[130, 20], [25, 170], [275, 170]]), L(130, 20, 126.7,170, 'h'), L(25, 170, 186.9,78.8, 'h'), L(275, 170, 79.1,92.7, 'h'), D(128,112), X(126, 14, 'A'), X(8, 178, 'B'), X(280, 178, 'C'), X(118, 186, 'D'), X(194, 76, 'E'), X(64, 90, 'F')),
  ideas: [
    ['Length of a cevian (Stewart)', R`Let $D$ divide $BC=a$ into $BD=m$ and $DC=n$. Then $b^2m+c^2n=a(d^2+mn)$, where $d=AD$. It comes from the law of cosines at $D$, used on both sides. For a median: $4d^2=2b^2+2c^2-a^2$.`],
    ['When three meet (Ceva)', R`$AD$, $BE$, $CF$ pass through one point exactly when $\dfrac{AF}{FB}\cdot\dfrac{BD}{DC}\cdot\dfrac{CE}{EA}=1$. Go around the triangle in order.`],
    ['Points on a line (Menelaus)', R`If a line crosses the sides (or extensions) at $D,E,F$, then the same product, using lengths, is also $1$. One or three of the points are on extensions.`],
    ['Mass points', R`Put weights on the vertices so that each cevian foot is a balance point. If $BD:DC=2:3$, give $B$ weight $3$ and $C$ weight $2$. The foot carries the sum, and the lengths along $AD$ balance too.`]],
  key: [R`Stewart: $b^2m+c^2n=a(d^2+mn)$`, R`Ceva: $\dfrac{AF}{FB}\cdot\dfrac{BD}{DC}\cdot\dfrac{CE}{EA}=1$`, R`Angle bisector: $d^2=bc-mn$`],
  ex: { q: R`In triangle $ABC$, $D$ is on $BC$ with $BD:DC=1:2$ and $E$ is on $CA$ with $CE:EA=3:4$. $AD$ and $BE$ meet at $P$. Find $AP:PD$.`, steps: [
    [R`Weights for $BC$: $B$ gets $2$ and $C$ gets $1$. Then $D$ carries $3$.`, 'A longer arm needs a lighter weight.'],
    [R`For $CA$: weight at $C$ times $CE$ equals weight at $A$ times $EA$: $1\cdot3=A\cdot4$, so $A$ gets $\dfrac34$.`, R`$C$ already has weight $1$.`],
    [R`On $AD$: $AP:PD=D:A=3:\dfrac34=4:1$.`, R`$P$ balances $A$ and $D$.`]] },
  watch: ['In mass points the weights are opposite to the lengths: the nearer end is heavier.'],
  pr: [
    [R`A triangle has sides $7$, $9$ and $8$. What is the length of the median to the side of length $8$?`, '7', R`$4d^2=2b^2+2c^2-a^2$.`, R`$4d^2=98+162-64=196$, so $d=7$.`, () => Math.sqrt((2 * 49 + 2 * 81 - 64) / 4)],
    [R`Cevians $AD$, $BE$ and $CF$ of triangle $ABC$ meet at a point. If $AF:FB=2:3$ and $BD:DC=5:4$, then $CE:EA=6:k$. What is $k$?`, '5', R`Ceva's product is $1$.`, R`$\dfrac23\cdot\dfrac54\cdot\dfrac6k=\dfrac5k=1$, so $k=5$.`, () => 2 / 3 * 5 / 4 * 6],
    [R`In triangle $ABC$, $AB=6$, $AC=9$ and $BC=10$. The bisector of angle $A$ meets $BC$ at $D$. What is $AD^2$?`, '30', R`$d^2=bc-mn$.`, R`$BD=4$, $DC=6$, so $AD^2=54-24=30$.`, () => { const cosB = (36 + 100 - 81) / 120; return 36 + 16 - 48 * cosB }],
    [R`In triangle $ABC$, $D$ is the midpoint of $BC$ and $E$ is on $AC$ with $AE:EC=1:2$. $AD$ and $BE$ meet at $P$. What is $\dfrac{BP}{PE}$?`, '3', R`Assign weights, starting with $B=C=1$.`, R`$A$ gets $2$, so $E$ carries $3$ and $B$ carries $1$. Then $BP:PE=3:1$.`, () => { const x = solve(t => { const E = [0, 1 / 3], B = [1, 0], P = [B[0] + t * (E[0] - B[0]), B[1] + t * (E[1] - B[1])]; return P[0] - P[1] }, 0, 1); return x / (1 - x) }]] },

{ id: 'cyclic-ptolemy', n: "Cyclic quadrilaterals and Ptolemy's theorem", c, lv: 3, src: 'Volume 2, chapter 4', amc: ['insc', 'ptol'], need: ['circle-angles', 'similar-triangles'],
  why: 'When four points lie on one circle, their angles and lengths are tied together. Spotting such a circle is a powerful move.',
  fig: fig(220, 200, 'A quadrilateral inscribed in a circle with its diagonals', O(110, 100, 80), P([[46, 52], [158, 36], [185, 126.5], [60, 162.4]]), L(46, 52, 185, 126.5, 'h'), L(158, 36, 60, 162.4, 'h'), X(32, 48, 'A'), X(162, 30, 'B'), X(192, 134, 'C'), X(46, 180, 'D')),
  ideas: [
    ['Opposite angles', R`A quadrilateral $ABCD$ is cyclic exactly when opposite angles add to $180^\circ$. The two inscribed angles together cover the whole circle.`],
    ['Same segment, same angle', R`If $\angle ACB=\angle ADB$ with $C$ and $D$ on the same side of $AB$, then $A,B,C,D$ are on one circle. Two right angles facing the same segment put all four points on the circle with that segment as diameter.`],
    ["Ptolemy's theorem", R`In a cyclic quadrilateral, the product of the diagonals equals the sum of the products of opposite sides: $AC\cdot BD=AB\cdot CD+BC\cdot DA$.`],
    ["Brahmagupta's formula", R`The area of a cyclic quadrilateral is $\sqrt{(s-a)(s-b)(s-c)(s-d)}$, where $s$ is half the perimeter. Heron's formula is the case $d=0$.`]],
  key: [R`Cyclic: opposite angles add to $180^\circ$`, R`$AC\cdot BD=AB\cdot CD+BC\cdot DA$`, R`Area $=\sqrt{(s-a)(s-b)(s-c)(s-d)}$`],
  ex: { q: R`Equilateral triangle $ABC$ is inscribed in a circle, and $P$ is on arc $BC$ not containing $A$, with $PB=3$ and $PC=5$. Find $PA$.`, steps: [
    [R`$ABPC$ is cyclic with diagonals $PA$ and $BC$.`, 'All four points are on the circle.'],
    [R`Ptolemy: $PA\cdot BC=AB\cdot PC+AC\cdot PB$.`, 'Diagonals on the left, opposite sides on the right.'],
    [R`All sides of the triangle are equal, so divide them out: $PA=PB+PC=8$.`, 'The side length was never needed.']] },
  watch: ['Check the order of the points. Ptolemy needs to know which segments are the diagonals.'],
  pr: [
    [R`$ABCD$ is inscribed in a circle, $\angle A=(4x)^\circ$ and $\angle C=(5x)^\circ$. How many degrees is angle $C$?`, '100', R`Opposite angles.`, R`$9x=180$, so $x=20$ and $\angle C=100$.`, () => 180 * 5 / 9],
    [R`A cyclic quadrilateral has sides $AB=3$, $BC=4$, $CD=4$, $DA=5$ and $AC=5$. What is $BD$, as a fraction?`, '32/5', R`Ptolemy.`, R`$5\cdot BD=3\cdot4+4\cdot5=32$, so $BD=\dfrac{32}5$.`, () => (3 * 4 + 4 * 5) / 5],
    [R`An isosceles trapezoid has parallel sides $5$ and $11$ and diagonals of length $10$. How long is each leg, exactly?`, '3sqrt(5)', R`Every isosceles trapezoid is cyclic.`, R`$100=55+x^2$, so $x=\sqrt{45}=3\sqrt5$.`, () => { const h = Math.sqrt(100 - 64); return Math.hypot(3, h) }],
    [R`A cyclic quadrilateral has sides $2$, $5$, $7$ and $10$. What is its area, exactly?`, '10sqrt(7)', R`$s=12$.`, R`$\sqrt{10\cdot7\cdot5\cdot2}=\sqrt{700}=10\sqrt7$.`, () => Math.sqrt(10 * 7 * 5 * 2)]] },

{ id: 'conics', n: 'Parabolas, ellipses and hyperbolas', c, lv: 3, src: 'Volume 2, chapter 5', amc: ['coord'], need: ['distance-circles-coordinates', 'quadratic-formula'],
  why: 'Three curves, each defined by a rule about distances. The equations follow from the rules.',
  fig: fig(260, 160, 'An ellipse with its two foci and a point on it', W('M20 80 A110 65 0 1 0 240 80 A110 65 0 1 0 20 80'), D(41.3, 80), D(218.7, 80), L(41.3, 80, 170, 26.6, 'h'), L(218.7, 80, 170, 26.6, 'h'), D(170, 26.6), X(30, 100, 'F₁'), X(212, 100, 'F₂')),
  ideas: [
    ['Parabola', R`All points equally far from a point (focus) and a line (directrix). $y=\dfrac1{4p}x^2$ has focus $(0,p)$ and directrix $y=-p$. For $y=ax^2+bx+c$ the vertex is at $x=-\dfrac b{2a}$.`],
    ['Ellipse', R`All points whose distances to two foci have a fixed <b>sum</b> $2a$. $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ with $a>b$ has foci $(\pm c,0)$ where $c^2=a^2-b^2$. Its area is $\pi ab$.`],
    ['Hyperbola', R`Fixed <b>difference</b> of distances. $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ has $c^2=a^2+b^2$ and approaches the lines $y=\pm\dfrac bax$.`],
    ['Recognize and tidy up', R`Complete the square to find the center. Same sign on $x^2$ and $y^2$: ellipse (or circle). Opposite signs: hyperbola. Only one square: parabola.`]],
  key: [R`Ellipse: sum $2a$, $c^2=a^2-b^2$, area $\pi ab$`, R`Hyperbola: difference $2a$, $c^2=a^2+b^2$`, R`Parabola $y=\dfrac{x^2}{4p}$: focus $(0,p)$`],
  ex: { q: R`Describe the curve $4x^2+9y^2-16x+18y=11$ and find its foci.`, steps: [
    [R`$4(x-2)^2+9(y+1)^2=11+16+9=36$.`, 'Complete both squares, remembering the outside factors.'],
    [R`$\dfrac{(x-2)^2}9+\dfrac{(y+1)^2}4=1$: an ellipse centered at $(2,-1)$ with $a=3$, $b=2$.`, R`Divide by $36$.`],
    [R`$c=\sqrt5$, so the foci are $(2\pm\sqrt5,-1)$.`, 'Along the longer axis, measured from the center.']] },
  watch: [R`For an ellipse $c^2=a^2-b^2$, but for a hyperbola $c^2=a^2+b^2$.`],
  pr: [
    [R`What is the distance between the foci of $\dfrac{x^2}{169}+\dfrac{y^2}{25}=1$?`, '24', R`$c^2=a^2-b^2$.`, R`$c=12$, so the distance is $24$.`, () => 2 * Math.sqrt(169 - 25)],
    [R`What is the area inside the ellipse $9x^2+16y^2=144$, exactly?`, '12pi', R`Divide by $144$.`, R`$a=4$, $b=3$, area $12\pi$.`, () => 4 * maxOf(() => sum(0, 199999, i => 3 * Math.sqrt(1 - ((i + .5) / 200000) ** 2) * 4 / 200000), 0, 0, 1)],
    [R`The parabola $y=\dfrac{x^2}{12}$ has focus $(0,p)$. What is $p$?`, '3', R`Compare with $\dfrac{x^2}{4p}$.`, R`$4p=12$, so $p=3$.`, () => solve(p => Math.hypot(12, 12 - p) - (12 + p), 0, 50)],
    [R`What is the vertex's $y$-coordinate for $y=2x^2-12x+25$?`, '7', R`$x=-\dfrac b{2a}$.`, R`At $x=3$: $18-36+25=7$.`, () => minOf(x => 2 * x * x - 12 * x + 25, 0, 6)]] },

{ id: 'polar-coordinates', n: 'Polar coordinates', c, lv: 3, src: 'Volume 2, chapter 5', amc: ['coord', 'trig'], need: ['unit-circle'],
  why: 'Instead of "how far right and up", say "how far and in what direction". Circles and rotations become simple.',
  ideas: [
    ['Two ways to name a point', R`$(r,\theta)$ means: face the angle $\theta$, then walk $r$. Convert with $x=r\cos\theta$, $y=r\sin\theta$. Back: $r^2=x^2+y^2$ and $\tan\theta=\dfrac yx$.`],
    ['Many names for one point', R`Adding $360^\circ$ to $\theta$ changes nothing. Negative $r$ means walk backward: $(-2,30^\circ)$ is $(2,210^\circ)$.`],
    ['Simple graphs', R`$r=5$ is a circle about the origin. $\theta=40^\circ$ is a line. For $r=6\cos\theta$, multiply by $r$: $x^2+y^2=6x$, a circle with center $(3,0)$ and radius $3$.`]],
  key: [R`$x=r\cos\theta,\ y=r\sin\theta$`, R`$r^2=x^2+y^2$`, R`Distance: $d^2=r_1^2+r_2^2-2r_1r_2\cos(\theta_1-\theta_2)$`],
  ex: { q: R`Write $(-3,3\sqrt3)$ in polar form with $r>0$ and $0^\circ\le\theta<360^\circ$.`, steps: [
    [R`$r=\sqrt{9+27}=6$.`, 'Distance from the origin.'],
    [R`$\cos\theta=-\dfrac12$ and $\sin\theta=\dfrac{\sqrt3}2$, so $\theta=120^\circ$.`, 'The point is in the second quadrant.'],
    [R`$(6,120^\circ)$.`, R`$\tan\theta=-\sqrt3$ alone would also allow $300^\circ$, so check the quadrant.`]] },
  watch: ['Always check the quadrant when finding the angle.'],
  pr: [
    [R`The polar point $(8,150^\circ)$ has rectangular coordinates $(x,y)$. What is $y$?`, '4', R`$y=r\sin\theta$.`, R`$8\cdot\dfrac12=4$.`, () => 8 * Math.sin(rad(150))],
    [R`What is the distance between the polar points $(5,20^\circ)$ and $(8,80^\circ)$?`, '7', R`Law of cosines with a $60^\circ$ angle.`, R`$25+64-40=49$, so $7$.`, () => dist([5 * Math.cos(rad(20)), 5 * Math.sin(rad(20))], [8 * Math.cos(rad(80)), 8 * Math.sin(rad(80))])],
    [R`What is the area enclosed by $r=10\sin\theta$, exactly?`, '25pi', R`Multiply by $r$ and complete the square.`, R`$x^2+(y-5)^2=25$, so the area is $25\pi$.`, () => { const N = 20000; return sum(0, N - 1, i => .5 * (10 * Math.sin((i + .5) * Math.PI / N)) ** 2 * Math.PI / N) }]] },

{ id: 'vectors', n: 'Vectors and the dot product', c, lv: 3, src: 'Volume 2, chapters 10 and 12', amc: ['coord', 'solid'], need: ['law-of-sines-cosines', 'distance-circles-coordinates'],
  why: 'A vector is an arrow with a length and a direction. One simple product tells you the angle between any two of them, even in space.',
  ideas: [
    ['Adding arrows', R`Add coordinates: $(1,4)+(3,-2)=(4,2)$. That is walking one arrow after the other. The arrow from $A$ to $B$ is $B-A$.`],
    ['Dot product', R`$(a,b)\cdot(c,d)=ac+bd$. It also equals $|\mathbf u||\mathbf v|\cos\theta$. So two nonzero vectors are perpendicular exactly when their dot product is $0$. In space, add a third product.`],
    ['Length from the dot product', R`$\mathbf u\cdot\mathbf u=|\mathbf u|^2$, and it multiplies out like algebra: $|\mathbf u+\mathbf v|^2=|\mathbf u|^2+2\mathbf u\cdot\mathbf v+|\mathbf v|^2$.`],
    ['Cross product in space', R`$\mathbf u\times\mathbf v$ is perpendicular to both, and its length is the area of the parallelogram they span. Half of it is the area of the triangle. The plane $ax+by+cz=d$ is perpendicular to $(a,b,c)$.`]],
  key: [R`$\mathbf u\cdot\mathbf v=u_1v_1+u_2v_2+u_3v_3=|\mathbf u||\mathbf v|\cos\theta$`, R`Perpendicular: $\mathbf u\cdot\mathbf v=0$`, R`$|\mathbf u\times\mathbf v|=|\mathbf u||\mathbf v|\sin\theta$`],
  ex: { q: R`Find the angle at $A=(1,0,2)$ in the triangle with $B=(2,1,2)$ and $C=(1,1,3)$.`, steps: [
    [R`$\overrightarrow{AB}=(1,1,0)$ and $\overrightarrow{AC}=(0,1,1)$.`, 'End minus start.'],
    [R`Dot product: $0+1+0=1$. Lengths: $\sqrt2$ and $\sqrt2$.`, 'Everything needed for the cosine.'],
    [R`$\cos A=\dfrac1{2}$, so $A=60^\circ$.`, 'No picture of 3D space was needed.']] },
  watch: ['The dot product is a number. The cross product is a vector.'],
  pr: [
    [R`For what $k$ are $(3,k,-2)$ and $(4,-1,5)$ perpendicular?`, '2', R`Dot product zero.`, R`$12-k-10=0$, so $k=2$.`, () => solve(k => 12 - k - 10, -50, 50)],
    [R`Vectors $\mathbf u$ and $\mathbf v$ have lengths $5$ and $3$ with a $60^\circ$ angle between them. What is $|\mathbf u+\mathbf v|$?`, '7', R`Square it.`, R`$25+2\cdot\dfrac{15}2+9=49$, so $7$.`, () => Math.hypot(5 + 3 * Math.cos(rad(60)), 3 * Math.sin(rad(60)))],
    [R`What is the distance from the origin to the plane $2x+3y+6z=35$?`, '5', R`Divide by the length of $(2,3,6)$.`, R`$\dfrac{35}{\sqrt{4+9+36}}=5$.`, () => 35 / Math.hypot(2, 3, 6)]] },

{ id: 'matrices-determinants', n: 'Matrices and determinants', c, lv: 3, src: 'Volume 2, chapters 10 and 11', amc: ['lin', 'area'], need: ['systems', 'vectors'],
  why: 'A matrix is a machine that moves points in the plane. Its determinant tells you how much it stretches areas.',
  ideas: [
    ['Multiplying', R`Row times column: $\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix}=\begin{pmatrix}5+12\\15+24\end{pmatrix}$. The order matters: in general $AB\ne BA$.`],
    ['Columns show the movement', R`The first column is where $(1,0)$ goes and the second is where $(0,1)$ goes. So a rotation by $\theta$ is $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.`],
    ['Determinant', R`$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$. Its absolute value is the area of the parallelogram spanned by the columns. If it is $0$, the columns are parallel.`],
    ['Systems of equations', R`$ax+by=e$, $cx+dy=f$ has exactly one solution when $ad-bc\ne0$. When it is $0$, the lines are parallel: no solutions, or infinitely many.`]],
  key: [R`$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$`, R`$\det(AB)=\det A\cdot\det B$`, R`Inverse: $\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$`],
  ex: { q: R`For what value of $k$ does $3x+ky=6$, $4x+8y=8$ have infinitely many solutions?`, steps: [
    [R`Determinant zero: $24-4k=0$, so $k=6$.`, 'One solution only if this is not zero.'],
    [R`Check: $3x+6y=6$ is $x+2y=2$, and $4x+8y=8$ is $x+2y=2$.`, 'The same line, so there are infinitely many solutions.'],
    [R`$k=6$.`, 'If the right sides had not matched, there would be none.']] },
  watch: ['Determinant zero alone does not say whether there are none or infinitely many solutions. Compare the equations.'],
  pr: [
    [R`What is the determinant of $\begin{pmatrix}7&3\\4&5\end{pmatrix}$?`, '23', R`$ad-bc$.`, R`$35-12=23$.`, () => 7 * 5 - 3 * 4],
    [R`For what $k$ does the system $2x+5y=1$, $6x+ky=4$ have no solution?`, '15', R`Parallel lines.`, R`$2k-30=0$, so $k=15$, and the right sides do not match ($3\ne4$).`, () => solve(k => 2 * k - 30, 0, 100)],
    [R`The matrix $\begin{pmatrix}3&1\\2&4\end{pmatrix}$ is applied to every point of a shape with area $7$. What is the area of the new shape?`, '70', R`Areas are multiplied by the determinant.`, R`The determinant is $10$, so the area is $70$.`, () => 7 * poly([[0, 0], [3, 2], [4, 6], [1, 4]])],
    [R`Let $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. What is the sum of the four entries of $A^{20}$?`, '22', R`Compute $A^2$ and $A^3$.`, R`$A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$, so the sum is $1+20+0+1=22$.`, () => { let m = [1, 0, 0, 1]; for (let i = 0; i < 20; i++) m = [m[0], m[0] + m[1], m[2], m[2] + m[3]]; return m.reduce((a, b) => a + b) }]] },

{ id: 'shoelace-pick', n: "The shoelace formula and Pick's theorem", c, lv: 2, src: 'Volume 2, chapter 12', amc: ['shoe', 'area'], need: ['lines-slope', 'triangle-area'],
  why: 'If you have the corners of a polygon, you can get its area without drawing anything.',
  ideas: [
    ['Triangle with one corner at the origin', R`If the others are $(a,b)$ and $(c,d)$, the area is $\dfrac12|ad-bc|$. If no corner is at the origin, slide the triangle until one is.`],
    ['Shoelace', R`List the corners in order around the polygon and repeat the first at the end. Multiply each $x$ by the <b>next</b> $y$, add, and subtract each $y$ times the next $x$. Take half of the absolute value.`],
    ["Pick's theorem", R`If all corners have integer coordinates, the area is $I+\dfrac B2-1$, with $I$ lattice points inside and $B$ on the boundary. A side whose coordinate changes are $\Delta x$ and $\Delta y$ contributes $\gcd(\Delta x,\Delta y)$ boundary points.`]],
  key: [R`$\dfrac12\left|\sum(x_iy_{i+1}-x_{i+1}y_i)\right|$`, R`Pick: $A=I+\dfrac B2-1$`, R`Lattice points on a segment: $\gcd(\Delta x,\Delta y)+1$`],
  ex: { q: R`Find the area and the number of interior lattice points of the triangle $(0,0)$, $(8,2)$, $(3,9)$.`, steps: [
    [R`Area: $\dfrac12|8\cdot9-2\cdot3|=33$.`, 'One corner is at the origin.'],
    [R`Boundary points: $\gcd(8,2)+\gcd(5,7)+\gcd(3,9)=2+1+3=6$.`, 'One count for each side.'],
    [R`$33=I+3-1$, so $I=31$.`, "Pick's theorem, solved for the inside points."]] },
  watch: ['The corners must be listed in order around the shape, not at random.'],
  pr: [
    [R`What is the area of the quadrilateral with corners $(1,1)$, $(6,2)$, $(7,6)$, $(2,5)$ in order?`, '19', R`Shoelace, or notice that it is a parallelogram.`, R`Sides $(5,1)$ and $(1,4)$: $20-1=19$.`, () => poly([[1, 1], [6, 2], [7, 6], [2, 5]])],
    [R`What is the area of the triangle with corners $(2,3)$, $(7,5)$ and $(4,11)$?`, '18', R`Slide $(2,3)$ to the origin.`, R`$(5,2)$ and $(2,8)$: $\dfrac12(40-4)=18$.`, () => poly([[2, 3], [7, 5], [4, 11]])],
    [R`A lattice polygon has $12$ points on its boundary and area $20$. How many lattice points are strictly inside?`, '15', R`$A=I+\dfrac B2-1$.`, R`$20=I+6-1$, so $I=15$.`, () => 20 - 6 + 1],
    [R`How many lattice points lie on the segment from $(3,4)$ to $(45,67)$, including the ends?`, '22', R`GCD of the changes.`, R`$\gcd(42,63)=21$, plus $1$ is $22$.`, () => cnt(3, 45, x => (x - 3) * 63 % 42 == 0)]] },

{ id: 'locus', n: 'Locus: all the points that work', c, lv: 3, src: 'Volume 2, chapter 20', amc: ['circ', 'coord'], need: ['circle-angles', 'distance-circles-coordinates'],
  why: 'A locus is the full set of points satisfying a condition. Knowing the common ones tells you where a hidden point can be.',
  ideas: [
    ['The standard ones', R`At distance $r$ from a point: a circle. Equally far from two points: the perpendicular bisector. Equally far from two lines: the angle bisectors. Seeing $AB$ at $90^\circ$: the circle with diameter $AB$.`],
    ['Two conditions: intersect', R`A point satisfying two conditions lies on both loci. Count the places where they cross.`],
    ['Use coordinates when unsure', R`Let the point be $(x,y)$, write the condition as an equation, and recognize the curve. For example, points twice as far from $(6,0)$ as from $(0,0)$ satisfy $(x-6)^2+y^2=4(x^2+y^2)$, which is a circle.`],
    ['Prove both directions', 'Show that every point on your curve works, and that every point that works is on your curve.']],
  key: ['Equidistant from two points: perpendicular bisector', 'Right angle over a segment: circle on that diameter', R`Fixed ratio of distances (not $1$): a circle`],
  ex: { q: R`$A$ and $B$ are $10$ apart. What is the locus of midpoints $M$ of $AP$, where $P$ moves around the circle with center $B$ and radius $6$?`, steps: [
    [R`$M$ is the image of $P$ under a dilation centered at $A$ with scale $\dfrac12$.`, R`$M$ is always halfway from $A$ to $P$.`],
    [R`A dilation takes a circle to a circle: the center goes to the midpoint of $AB$, and the radius becomes $3$.`, 'All lengths halve.'],
    [R`The locus is the circle of radius $3$ centered at the midpoint of $AB$.`, 'Every point of the new circle is reached, since dilations can be reversed.']] },
  watch: ['Check whether special points have to be excluded, such as the endpoints of a segment.'],
  pr: [
    [R`How many points in the plane are $5$ from the origin and also $4$ from the line $x=6$?`, '2', R`The second locus is two vertical lines.`, R`$x=2$ meets the circle twice. $x=10$ misses it. That makes $2$.`, () => [2, 10].reduce((s, x) => s + (25 - x * x > 0 ? 2 : 25 == x * x ? 1 : 0), 0)],
    [R`Points $P$ satisfy $PA=2\cdot PB$ with $A=(0,0)$ and $B=(9,0)$. They form a circle. What is its radius?`, '6', R`Find the two points on the $x$-axis.`, R`$x=6$ and $x=18$, so the diameter is $12$ and the radius $6$.`, () => (18 - 6) / 2],
    [R`Point $P$ moves so that $\angle APB=90^\circ$, where $AB=14$. What is the largest possible area of triangle $APB$?`, '49', R`Where can $P$ be?`, R`$P$ is on a circle of radius $7$, so the greatest height is $7$ and the area $49$.`, () => maxOf(t => 98 * Math.sin(t) * Math.cos(t), 0, Math.PI / 2)]] },
];
