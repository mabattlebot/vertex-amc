const c = 'Functions & Inequalities', Q = 'Sequences & Series';
module.exports = [
{ id: 'functions', n: 'Functions, domain and range', c, lv: 1, src: 'Volume 1, sections 21.1 to 21.3', amc: ['func'], need: ['linear-equations'],
  why: 'A function is a machine: one input goes in, exactly one output comes out. Clear notation makes complicated problems readable.',
  ideas: [
    [R`Reading $f(x)$`, R`$f(x)=x^2-3$ is a recipe: square the input, subtract $3$. The input can be anything. $f(5)=22$, $f(-1)=-2$, and $f(a+1)=(a+1)^2-3$. Replace every $x$ with the whole input, in parentheses.`],
    ['Domain: what may go in', R`Watch for two problems. A denominator cannot be $0$, and an even root cannot have a negative inside. Logs need a positive inside. For $\dfrac{\sqrt{x-2}}{x-7}$ the domain is $x\ge2$ with $x\ne7$.`],
    ['Range: what can come out', R`Ask which outputs $y$ are possible. Since $x^2\ge0$, the range of $x^2-3$ is $y\ge-3$. If it is not obvious, set $y=f(x)$, solve for $x$, and see which $y$ cause trouble.`],
    ['Working from a shifted rule', R`If $f(x+2)=x^2+1$, then to find $f(9)$ choose the $x$ that makes the input $9$: $x=7$, so $f(9)=50$.`]],
  key: ['One input gives exactly one output (the vertical line test)', R`Domain: no zero denominators, no even roots of negatives`],
  ex: { q: R`If $f(2x-1)=x^2+x$, find $f(5)$ and a formula for $f(t)$.`, steps: [
    [R`$2x-1=5$ when $x=3$, so $f(5)=9+3=12$.`, R`Find the $x$ that makes the inside equal the input you want.`],
    [R`In general $t=2x-1$ means $x=\dfrac{t+1}2$.`, 'The same step with a letter.'],
    [R`$f(t)=\dfrac{(t+1)^2}{4}+\dfrac{t+1}2=\dfrac{(t+1)(t+3)}4$.`, R`Check: $t=5$ gives $\dfrac{6\cdot8}4=12$.`]] },
  watch: [R`$f(a+b)$ is not $f(a)+f(b)$ in general.`, 'Put parentheses around whatever you substitute.'],
  pr: [
    [R`If $f(x)=3x^2-2x$, what is $f(-4)$?`, '56', R`Square $-4$ before multiplying.`, R`$3\cdot16+8=56$.`, () => 3 * 16 + 8],
    [R`How many integers are in the domain of $g(x)=\dfrac{\sqrt{20-x^2}}{x-1}$?`, '8', R`Which integers have $x^2\le20$?`, R`$-4$ through $4$ is $9$ integers. Remove $x=1$ to leave $8$.`, () => cnt(-30, 30, x => 20 - x * x >= 0 && x != 1)],
    [R`If $f(3x+1)=x^2-4$, what is $f(10)$?`, '5', R`Which $x$ makes $3x+1=10$?`, R`$x=3$, so $f(10)=9-4=5$.`, () => ((10 - 1) / 3) ** 2 - 4],
    [R`What number is not in the range of $f(x)=\dfrac{2x+3}{x-5}$?`, '2', R`Set $y=f(x)$ and solve for $x$.`, R`$y(x-5)=2x+3$ gives $x=\dfrac{5y+3}{y-2}$, which fails only when $y=2$.`, () => { for (const y of range(-20, 20)) { if (y - 2 == 0) return y } }]] },

{ id: 'composition-inverse', n: 'Composition and inverse functions', c, lv: 2, src: 'Volume 1, section 21.3; Volume 2, chapter 7', amc: ['fcomp'], need: ['functions'],
  why: 'Feeding one machine into another, or running a machine backward, are the two basic things to do with functions.',
  ideas: [
    ['Work from the inside out', R`$f(g(x))$ means: do $g$ first, then $f$. With $f(x)=2x+1$ and $g(x)=x^2$: $f(g(3))=f(9)=19$, but $g(f(3))=g(7)=49$. Order matters.`],
    ['Repeating a function', R`$f(f(x))$ is written $f^2(x)$. When a problem asks for $f$ applied $100$ times, compute a few and look for a cycle. For $f(x)=\dfrac{1}{1-x}$, starting at $2$: $2\to-1\to\dfrac12\to2$, a cycle of length $3$.`],
    ['Inverses undo', R`$f^{-1}(y)$ is the input that gives $y$. Swap roles: set $y=f(x)$ and solve for $x$. If $f(x)=\dfrac{x-4}3$, then $f^{-1}(y)=3y+4$. To find $f^{-1}(7)$ alone, just solve $f(x)=7$.`],
    ['When an inverse exists', R`Two inputs must never share an output. $x^2$ has no inverse on all real numbers, but it does for $x\ge0$. Graphs of $f$ and $f^{-1}$ are mirror images across $y=x$.`]],
  key: [R`$(f\circ g)(x)=f(g(x))$`, R`$f(f^{-1}(y))=y$`, R`$f^{-1}(y)$ means: solve $f(x)=y$`],
  ex: { q: R`Let $f(x)=\dfrac{x}{x-1}$. Find $f$ applied $2027$ times to $5$.`, steps: [
    [R`$f(5)=\dfrac54$.`, 'Start computing.'],
    [R`$f\left(\dfrac54\right)=\dfrac{5/4}{1/4}=5$.`, R`Back to the start, so the cycle has length $2$.`],
    [R`$2027$ is odd, so the result is $\dfrac54$.`, 'An odd number of steps equals one step.']] },
  watch: [R`$f^{-1}(x)$ is not $\dfrac1{f(x)}$.`, R`$f^2(x)$ here means $f(f(x))$, not the square of $f(x)$. (But $\sin^2x$ is the usual exception and means $(\sin x)^2$.)`],
  pr: [
    [R`If $f(x)=x^2+2$ and $g(x)=3x-1$, what is $f(g(2))-g(f(2))$?`, '10', R`Compute each inside first.`, R`$f(5)=27$ and $g(6)=17$. The difference is $10$.`, () => (5 * 5 + 2) - (3 * 6 - 1)],
    [R`If $f(x)=\dfrac{2x+1}{x-3}$, what is $f^{-1}(3)$?`, '10', R`Solve $f(x)=3$.`, R`$2x+1=3x-9$, so $x=10$.`, () => solve(x => (2 * x + 1) / (x - 3) - 3, 4, 100)],
    [R`Let $f(x)=1-\dfrac1x$. What is $f(f(\cdots f(4)\cdots))$ with $50$ copies of $f$?`, '-1/3', R`Compute until it cycles.`, R`$4\to\dfrac34\to-\dfrac13\to4$. The cycle has length $3$ and $50$ leaves remainder $2$, so the answer is $-\dfrac13$.`, () => { let x = 4; for (let i = 0; i < 50; i++) x = 1 - 1 / x; return x }]] },

{ id: 'even-odd-transform', n: 'Even and odd functions, and moving graphs', c, lv: 2, src: 'Volume 1, sections 21.2, 21.4 and 21.6', amc: ['func'], need: ['functions'],
  why: 'Know a few basic graphs and how to slide and stretch them, and you rarely have to plot points.',
  fig: fig(320, 170, 'The graph of the absolute value of x, and the same graph moved right 2 and up 1', L(10, 140, 310, 140, 'd'), L(110, 10, 110, 160, 'd'), W('M20 50 L110 140 L200 50'), W('M80 40 L160 120 L240 40', 'h'), D(110, 140), D(160, 120), X(30, 42, 'y=|x|'), X(262, 60, 'y=|x−2|+1')),
  ideas: [
    ['Even and odd symmetry', R`$f$ is <b>even</b> if $f(-x)=f(x)$: the graph is a mirror image across the $y$-axis, like $x^2$. It is <b>odd</b> if $f(-x)=-f(x)$: a half turn about the origin leaves it alone, like $x^3$. An odd function defined at $0$ has $f(0)=0$.`],
    ['Outside changes move it up or stretch it', R`$f(x)+3$ rises by $3$. $2f(x)$ doubles every height. $-f(x)$ flips it over the $x$-axis. Outside changes do what you expect.`],
    ['Inside changes work backward', R`$f(x+3)$ shifts <b>left</b> by $3$, because the input reaches any given value $3$ units sooner. $f(2x)$ squeezes the graph to half its width, and $f(-x)$ flips it over the $y$-axis.`]],
  key: [R`Even: $f(-x)=f(x)$. Odd: $f(-x)=-f(x)$`, R`$f(x-h)+k$: right $h$, up $k$`, R`$f(ax)$: horizontal scale by $\dfrac1a$`],
  ex: { q: R`$f$ is odd, and $g(x)=f(x)+2x^2+5$. If $g(3)=30$, what is $g(-3)$?`, steps: [
    [R`$30=f(3)+18+5$, so $f(3)=7$.`, 'Separate the known part from the mystery part.'],
    [R`$f(-3)=-7$.`, 'That is what odd means.'],
    [R`$g(-3)=-7+18+5=16$.`, R`$2x^2+5$ is even, so it did not change.`]] },
  watch: [R`$f(x+3)$ moves left, not right.`, 'Most functions are neither even nor odd.'],
  pr: [
    [R`$f(x)=ax^5+bx^3+cx+4$ and $f(2)=19$. What is $f(-2)$?`, '-11', R`Everything except the $4$ is odd.`, R`The odd part at $2$ is $15$, so at $-2$ it is $-15$, and $f(-2)=-15+4=-11$.`, () => { const a = 1, b = -3, k = (15 - 32 + 24) / 2; return a * -32 + b * -8 + k * -2 + 4 }],
    [R`The graph of $y=x^2$ is moved $4$ right and $3$ down. What is the $y$-coordinate of the new graph at $x=9$?`, '22', R`Write the new formula.`, R`$y=(x-4)^2-3$, and at $x=9$ this is $25-3=22$.`, () => (9 - 4) ** 2 - 3],
    [R`The graph of $y=f(x)$ meets the $x$-axis at $x=-6$ and $x=10$ only. What is the sum of the $x$-intercepts of $y=f(2x-4)$?`, '6', R`Set $2x-4$ equal to each old intercept.`, R`$2x-4=-6$ gives $x=-1$, and $2x-4=10$ gives $x=7$. The sum is $6$.`, () => (-6 + 4) / 2 + (10 + 4) / 2]] },

{ id: 'absolute-value', n: 'Absolute value', c, lv: 1, src: 'Volume 1, sections 21.5 and 22.4', amc: ['absin'], need: ['linear-equations'],
  why: 'Absolute value means distance. Reading it that way often solves the problem with a picture instead of cases.',
  ideas: [
    ['Distance on the number line', R`$|x|$ is the distance from $x$ to $0$, and $|x-a|$ is the distance from $x$ to $a$. So $|x-5|=3$ asks: which numbers are $3$ away from $5$? They are $2$ and $8$. Note $|x+4|$ is the distance to $-4$.`],
    ['Two cases for equations', R`$|A|=N$ means $A=N$ or $A=-N$ (and needs $N\ge0$). If the right side contains $x$, check your answers, because the right side must not be negative.`],
    ['Inequalities', R`$|x-a|<r$ means close to $a$: $a-r<x<a+r$, one interval. $|x-a|>r$ means far from $a$: $x<a-r$ <b>or</b> $x>a+r$, two pieces.`],
    ['Sums of distances', R`$|x-2|+|x-9|$ is the total distance to $2$ and to $9$. Anywhere between them it is exactly $7$, the minimum. With several points, the minimum is at the median.`]],
  key: [R`$|x-a|$ is the distance from $x$ to $a$`, R`$|x-a|\le r$ means $a-r\le x\le a+r$`, R`$|x-a|+|x-b|\ge|a-b|$`],
  ex: { q: R`Solve $|2x-3|=x+6$.`, steps: [
    [R`Case 1: $2x-3=x+6$ gives $x=9$.`, 'The inside equals the right side.'],
    [R`Case 2: $2x-3=-(x+6)$ gives $x=-1$.`, 'Or the inside is its opposite.'],
    [R`Check: $x=9$ gives $15=15$. $x=-1$ gives $5=5$. Both work.`, R`Right sides $15$ and $5$ are not negative, so neither solution is false.`]] },
  watch: [R`$|x|=-4$ has no solutions.`, R`$|x-3|<5$ is not the same as $x-3<5$. The lower bound matters.`],
  pr: [
    [R`What is the sum of all solutions of $|3x-6|=15$?`, '4', R`Two cases.`, R`$x=7$ or $x=-3$, with sum $4$.`, () => [7, -3].filter(x => Math.abs(3 * x - 6) == 15).reduce((a, b) => a + b, 0)],
    [R`How many integers satisfy $|x+2|\le7$?`, '15', R`Within $7$ of $-2$.`, R`From $-9$ to $5$ inclusive: $15$ integers.`, () => cnt(-50, 50, x => Math.abs(x + 2) <= 7)],
    [R`What is the smallest possible value of $|x-1|+|x-4|+|x-10|$?`, '9', R`Stand at the middle point.`, R`At $x=4$ the total is $3+0+6=9$.`, () => Math.min(...range(-200, 200).map(k => k / 10).map(x => Math.abs(x - 1) + Math.abs(x - 4) + Math.abs(x - 10)))],
    [R`What is the area of the region $|x|+|y|\le6$?`, '72', R`Sketch it. What shape are the corners $(\pm6,0),(0,\pm6)$?`, R`A square with diagonals $12$, so its area is $\dfrac{12\cdot12}2=72$.`, () => poly([[6, 0], [0, 6], [-6, 0], [0, -6]])]] },

{ id: 'floor-function', n: 'Floor, ceiling and fractional part', c, lv: 2, src: 'Volume 1, section 21.5', amc: ['floor'], need: ['functions'],
  why: 'Whenever a problem counts whole things (full boxes, multiples below a limit), the floor function is working in the background.',
  ideas: [
    ['Round down, always', R`$\lfloor x\rfloor$ is the greatest integer that is at most $x$. So $\lfloor4.9\rfloor=4$, and $\lfloor-2.3\rfloor=-3$, since $-3$ is the integer <b>below</b>. The ceiling $\lceil x\rceil$ rounds up.`],
    ['Trap the value', R`$\lfloor x\rfloor=n$ means $n\le x<n+1$. This turns a floor equation into an inequality.`],
    ['Split the number', R`Write $x=n+f$ with integer part $n$ and fractional part $f$, where $0\le f<1$. Then handle each part separately. $f=\{x\}=x-\lfloor x\rfloor$.`],
    ['Counting multiples', R`The number of positive multiples of $k$ up to $N$ is $\left\lfloor\dfrac Nk\right\rfloor$.`]],
  key: [R`$\lfloor x\rfloor=n$ means $n\le x<n+1$`, R`$x=\lfloor x\rfloor+\{x\}$ with $0\le\{x\}<1$`, R`$\lfloor x+n\rfloor=\lfloor x\rfloor+n$ for an integer $n$`],
  ex: { q: R`Solve $x+\lfloor x\rfloor=13.4$.`, steps: [
    [R`Let $x=n+f$. Then $2n+f=13.4$.`, 'Split into whole and fractional parts.'],
    [R`$2n$ is an integer and $0\le f<1$, so $2n$ must be $13$ and $f=0.4$. But $13$ is odd.`, R`$n$ has to be an integer.`],
    [R`There is no solution.`, R`By contrast, $x+\lfloor x\rfloor=12.4$ gives $n=6$ and $x=6.4$.`]] },
  watch: [R`$\lfloor-0.5\rfloor=-1$, not $0$.`, R`$\lfloor2x\rfloor$ is not $2\lfloor x\rfloor$. Try $x=1.5$.`],
  pr: [
    [R`Evaluate $\lfloor-7.2\rfloor+\lceil-3.8\rceil+\lfloor5.99\rfloor$.`, '-6', R`Down, up, down.`, R`$-8+(-3)+5=-6$.`, () => Math.floor(-7.2) + Math.ceil(-3.8) + Math.floor(5.99)],
    [R`How many positive integers $n\le200$ are multiples of $6$ but not of $9$?`, '22', R`Multiples of both are multiples of $18$.`, R`$\lfloor200/6\rfloor=33$ and $\lfloor200/18\rfloor=11$, so $33-11=22$.`, () => cnt(1, 200, n => n % 6 == 0 && n % 9)],
    [R`For how many positive integers $n$ is $\lfloor\sqrt n\rfloor=8$?`, '17', R`$8\le\sqrt n<9$.`, R`$64\le n\le80$ gives $17$ integers.`, () => cnt(1, 500, n => Math.floor(Math.sqrt(n)) == 8)],
    [R`Find $x$ if $x\lfloor x\rfloor=27$ and $x>0$.`, '27/5', R`What is $\lfloor x\rfloor$? Note $5^2=25$ and $6^2=36$.`, R`$\lfloor x\rfloor=5$, so $x=\dfrac{27}5=5.4$, and its floor is indeed $5$.`, () => range(1, 27).map(n => 27 / n).find((x, i) => Math.floor(x) == i + 1)]] },

{ id: 'functional-equations', n: 'Functional equations', c, lv: 3, src: 'Volume 2, chapter 7', amc: ['fcomp'], need: ['composition-inverse', 'systems'],
  why: 'Here the unknown is a whole function. Clever substitutions turn it into ordinary equations.',
  ideas: [
    ['Plug in friendly values', R`From $f(x+y)=f(x)+f(y)$, set $y=0$: $f(x)=f(x)+f(0)$, so $f(0)=0$. Try $0$, $1$, $y=x$ and $y=-x$ first. They reveal the skeleton of the function.`],
    ['Make a second equation', R`$2f(x)+f\left(\dfrac1x\right)=6x$ involves two unknowns, $f(x)$ and $f(\frac1x)$. Replace $x$ by $\dfrac1x$ to get another equation in the same two unknowns, then solve the system.`],
    ['Step along a chain', R`With $f(n+1)=f(n)+n$, write out the steps from a known value and add them. The middle terms cancel.`],
    ['Always test the answer', 'Substitution finds what the function must be. Put it back into the original rule to confirm that it works.']],
  key: [R`Try $x=0$, $x=1$, $y=x$, $y=-x$`, R`If swapping $x\to\frac1x$ or $x\to a-x$ returns to the start, make two equations and solve`],
  ex: { q: R`Find $f(2)$ if $f(x)+2f\left(\dfrac1x\right)=3x$ for all $x\ne0$.`, steps: [
    [R`Put $x=2$: $f(2)+2f\left(\frac12\right)=6$.`, 'One equation, two unknowns.'],
    [R`Put $x=\frac12$: $f\left(\frac12\right)+2f(2)=\frac32$.`, R`The same two unknowns, because the reciprocal of $\frac12$ is $2$.`],
    [R`Double the second and subtract the first: $3f(2)=3-6=-3$, so $f(2)=-1$.`, R`Eliminate $f(\frac12)$.`]] },
  watch: [R`One value such as $f(1)=5$ does not mean $f(x)=5x$. Use the rule to prove it.`],
  pr: [
    [R`$f(x+y)=f(x)+f(y)$ for all real $x,y$ and $f(3)=12$. What is $f(10)$?`, '40', R`Find $f(1)$ first.`, R`$f(3)=3f(1)$, so $f(1)=4$ and $f(10)=40$.`, () => 12 / 3 * 10],
    [R`$f(x)+3f(8-x)=x$ for all real $x$. What is $f(2)$?`, '2', R`Put in $x=2$ and $x=6$.`, R`$f(2)+3f(6)=2$ and $f(6)+3f(2)=6$. Then $8f(2)=18-2=16$, so $f(2)=2$.`, () => (3 * 6 - 2) / 8],
    [R`$f(1)=5$ and $f(n+1)=f(n)+2n$ for positive integers $n$. What is $f(20)$?`, '385', R`Add up the steps.`, R`$f(20)=5+2(1+2+\cdots+19)=5+380=385$.`, () => { let f = 5; for (let n = 1; n < 20; n++) f += 2 * n; return f }],
    [R`$f(xy)=f(x)+f(y)$ for all positive $x,y$. If $f(2)=3$ and $f(5)=7$, what is $f(200)$?`, '23', R`$200=2^3\cdot5^2$.`, R`$3\cdot3+2\cdot7=23$.`, () => 3 * 3 + 2 * 7]] },

{ id: 'inequalities', n: 'Solving inequalities', c, lv: 2, src: 'Volume 1, sections 22.1 to 22.3', amc: ['absin'], need: ['factoring-quadratics'],
  why: 'Inequalities behave like equations with one trap: multiplying by a negative reverses the sign.',
  ideas: [
    ['The one rule that changes', R`Adding and subtracting are safe. Multiplying or dividing by a <b>negative</b> flips the sign: $-2x<10$ gives $x>-5$. So never multiply by an expression whose sign you do not know.`],
    ['Quadratics: roots, then signs', R`For $x^2-x-12<0$, factor: $(x-4)(x+3)<0$. The roots $-3$ and $4$ cut the line into three pieces. Test one number in each. Only the middle piece makes the product negative, so $-3<x<4$.`],
    ['Fractions: move everything to one side', R`For $\dfrac{5}{x-1}\ge1$, do not multiply by $x-1$. Subtract: $\dfrac{6-x}{x-1}\ge0$, then use a sign chart with the points $1$ and $6$. The answer is $1<x\le6$, with $1$ left out because it makes a zero denominator.`],
    ['Reciprocals', R`If $a$ and $b$ have the same sign, taking reciprocals reverses the inequality: $3<5$ but $\dfrac13>\dfrac15$.`]],
  key: [R`$(x-r)(x-s)<0$ with $r<s$: between the roots`, R`$(x-r)(x-s)>0$ with $r<s$: outside the roots`, 'Multiplying by a negative reverses the sign'],
  ex: { q: R`How many integers satisfy $\dfrac{x+4}{x-3}\le0$?`, steps: [
    [R`The key points are $-4$ (top is zero) and $3$ (bottom is zero).`, 'The sign can change only there.'],
    [R`Between them the top is positive and the bottom negative, so the fraction is negative.`, R`Test $x=0$: $\dfrac4{-3}<0$.`],
    [R`So $-4\le x<3$: the integers $-4,\ldots,2$, which is $7$.`, R`$-4$ is allowed because $0\le0$. $3$ is not, because of division by zero.`]] },
  watch: [R`Do not cross-multiply when a variable is in a denominator.`, R`$x^2>9$ means $x>3$ or $x<-3$.`],
  pr: [
    [R`How many integers satisfy $x^2-5x-14\le0$?`, '10', R`Factor and look between the roots.`, R`$(x-7)(x+2)\le0$, so $-2\le x\le7$: $10$ integers.`, () => cnt(-50, 50, x => x * x - 5 * x - 14 <= 0)],
    [R`What is the largest integer $x$ with $\dfrac{x}{4}-\dfrac{x-1}{6}<2$?`, '21', R`Multiply by $12$, a positive number.`, R`$3x-2x+2<24$, so $x<22$ and the largest integer is $21$.`, () => { let b = NaN; for (const x of range(-100, 100)) if (3 * x - 2 * (x - 1) < 24) b = x; return b }],
    [R`How many integers satisfy $\dfrac{12}{x}>x-4$ and $x>0$?`, '5', R`Since $x>0$, multiplying by $x$ is safe.`, R`$x^2-4x-12<0$ gives $(x-6)(x+2)<0$, so $0<x<6$: $5$ integers.`, () => cnt(1, 100, x => 12 / x > x - 4)]] },

{ id: 'am-gm-cauchy', n: 'AM-GM, Cauchy and the trivial inequality', c, lv: 3, src: 'Volume 1, section 22.5; Volume 2, chapter 14', amc: ['amgm', 'opt'], need: ['inequalities', 'symmetric-manipulation'],
  why: 'Squares are never negative. From that single fact grow the two inequalities that solve most contest maximum and minimum problems.',
  ideas: [
    ['The trivial inequality', R`$x^2\ge0$. So $(a-b)^2\ge0$, which rearranges to $a^2+b^2\ge2ab$. Completing the square to find a minimum is the same idea.`],
    ['AM-GM', R`For nonnegative numbers, the arithmetic mean is at least the geometric mean: $\dfrac{a+b}2\ge\sqrt{ab}$, with equality only when $a=b$. The same holds for $n$ numbers. <b>Fixed sum: the product is largest when all are equal. Fixed product: the sum is smallest when all are equal.</b>`],
    ['Split terms to fit', R`To maximize $xy$ when $3x+2y=24$, apply AM-GM to $3x$ and $2y$: $12\ge\sqrt{6xy}$, so $xy\le24$, reached when $3x=2y=12$.`],
    ['Cauchy-Schwarz', R`$(a^2+b^2)(x^2+y^2)\ge(ax+by)^2$, with equality when $\dfrac ax=\dfrac by$. It bounds $ax+by$ when you know the sums of squares.`]],
  key: [R`$\dfrac{a_1+\cdots+a_n}{n}\ge\sqrt[n]{a_1\cdots a_n}$ for $a_i\ge0$`, R`$(a^2+b^2)(x^2+y^2)\ge(ax+by)^2$`, R`$x+\dfrac kx\ge2\sqrt k$ for $x,k>0$`],
  ex: { q: R`Find the minimum of $4x+\dfrac9x$ for $x>0$.`, steps: [
    [R`The product $4x\cdot\dfrac9x=36$ is constant.`, 'A fixed product means AM-GM gives a minimum sum.'],
    [R`$4x+\dfrac9x\ge2\sqrt{36}=12$.`, R`AM-GM with two terms.`],
    [R`Equality needs $4x=\dfrac9x$, so $x=\dfrac32$. The minimum is $12$.`, 'A bound counts as a minimum only if it can be reached.']] },
  watch: ['Always check that equality is possible under the given conditions.', 'AM-GM needs nonnegative numbers.'],
  pr: [
    [R`Positive numbers have $x+y=14$. What is the largest possible value of $xy$?`, '49', R`Equal is best.`, R`$xy\le7^2=49$, at $x=y=7$.`, () => maxOf(x => x * (14 - x), 0, 14)],
    [R`What is the minimum of $x+\dfrac{25}{x-2}$ for $x>2$?`, '12', R`Let $u=x-2$.`, R`$u+\dfrac{25}u+2\ge10+2=12$, at $u=5$.`, () => minOf(x => x + 25 / (x - 2), 2.01, 40)],
    [R`If $x^2+y^2=20$, what is the largest possible value of $x+2y$?`, '10', R`Cauchy with $(1,2)$ and $(x,y)$.`, R`$(x+2y)^2\le5\cdot20=100$, with equality at $x=2$, $y=4$.`, () => maxOf(t => Math.sqrt(20) * (Math.cos(t) + 2 * Math.sin(t)), 0, 6.283185307)],
    [R`Positive numbers satisfy $xyz=8$. What is the minimum of $x+y+z$?`, '6', R`AM-GM on three numbers.`, R`$\dfrac{x+y+z}3\ge\sqrt[3]8=2$, so the minimum is $6$.`, () => { let m = 1e9; for (let x = .1; x < 6; x += .05) for (let y = .1; y < 6; y += .05) m = Math.min(m, x + y + 8 / x / y); return Math.round(m * 100) / 100 }]] },

{ id: 'defined-operations', n: 'Made-up operations', c, lv: 1, src: 'Volume 1, chapter 23', amc: ['func'], need: ['functions'],
  why: 'Strange symbols look scary but are only instructions. Follow them literally and the problem is easy.',
  ideas: [
    ['Substitute exactly', R`If $a\star b=a^2-3b$, then $5\star2=25-6=19$. The first number plays the part of $a$, the second of $b$. Work inside parentheses first.`],
    ['Test the familiar properties', R`Order may matter: $a\star b$ need not equal $b\star a$ (commutative). Grouping may matter too: $(a\star b)\star c$ need not equal $a\star(b\star c)$ (associative). One example is enough to show that a property fails.`],
    ['Identity and inverse', R`An <b>identity</b> $e$ leaves everything unchanged: $a\star e=a$ for all $a$. An <b>inverse</b> of $a$ brings you back to $e$. To find $e$, solve $a\star e=a$ and see whether the same $e$ works for every $a$.`]],
  key: [R`Commutative: $a\star b=b\star a$`, R`Associative: $(a\star b)\star c=a\star(b\star c)$`, R`Identity: $a\star e=e\star a=a$`],
  ex: { q: R`Let $a\star b=a+b-ab$. Find the identity, and the inverse of $3$.`, steps: [
    [R`$a+e-ae=a$ means $e(1-a)=0$ for all $a$, so $e=0$.`, R`It must hold for every $a$, not just $a=1$.`],
    [R`Inverse of $3$: $3+b-3b=0$, so $b=\dfrac32$.`, R`Solve $3\star b=e$.`]] },
  watch: ['The symbols are placeholders. Do not assume a star means multiplication.'],
  pr: [
    [R`If $a\diamond b=2a+b^2$, what is $(1\diamond2)\diamond3$?`, '21', R`Parentheses first.`, R`$1\diamond2=6$ and $6\diamond3=12+9=21$.`, () => 2 * (2 + 4) + 9],
    [R`If $x\ast y=\dfrac{xy}{x+y}$ and $6\ast y=4$, what is $y$?`, '12', R`Write the equation and clear the fraction.`, R`$6y=24+4y$, so $y=12$.`, () => solve(y => 6 * y / (6 + y) - 4, 1, 100)],
    [R`The operation $a\star b=a+b+4$ has an identity $e$. What is the inverse of $10$?`, '-18', R`First solve $a+e+4=a$.`, R`$e=-4$. Then $10+b+4=-4$ gives $b=-18$.`, () => -4 - 4 - 10]] },

{ id: 'limits', n: 'Limits: what happens in the long run', c, lv: 3, src: 'Volume 2, chapter 8', amc: ['func'], need: ['functions', 'rationalizing'],
  why: 'Limits describe what a function approaches, even at a place where it is undefined. They are the doorway to calculus.',
  ideas: [
    ['Approaching without arriving', R`$\dfrac{x^2-9}{x-3}$ is undefined at $3$, but for every other $x$ it equals $x+3$. As $x$ gets close to $3$, the value gets close to $6$. We write $\lim_{x\to3}\dfrac{x^2-9}{x-3}=6$.`],
    ['Cancel the troublemaker', R`When plugging in gives $\dfrac00$, some factor is causing it. Factor and cancel, or multiply by the conjugate if there are roots.`],
    ['Going to infinity: biggest terms win', R`For large $x$, only the highest powers matter. $\dfrac{3x^2+5x}{2x^2-7}\to\dfrac32$. If the bottom has the higher degree, the limit is $0$. If the top does, the value grows without bound.`]],
  key: [R`$\dfrac00$: factor and cancel, or use a conjugate`, R`As $x\to\infty$, compare the leading terms`],
  ex: { q: R`Find $\lim_{x\to0}\dfrac{\sqrt{x+16}-4}{x}$.`, steps: [
    [R`Plugging in gives $\dfrac00$, so multiply by the conjugate $\sqrt{x+16}+4$.`, 'Roots call for conjugates.'],
    [R`Top: $(x+16)-16=x$. The $x$ cancels, leaving $\dfrac{1}{\sqrt{x+16}+4}$.`, 'The factor that caused the trouble is gone.'],
    [R`Now plug in $0$: $\dfrac18$.`, 'Nothing is undefined any more.']] },
  watch: [R`$\dfrac00$ is not an answer. It is a signal to simplify.`, 'A limit can fail to exist, for example when the two sides approach different values.'],
  pr: [
    [R`Find $\lim_{x\to5}\dfrac{x^2-2x-15}{x-5}$.`, '8', R`Factor the top.`, R`$\dfrac{(x-5)(x+3)}{x-5}=x+3\to8$.`, () => { const h = 1e-6, f = x => (x * x - 2 * x - 15) / (x - 5); return Math.round((f(5 + h) + f(5 - h)) / 2 * 1e4) / 1e4 }],
    [R`Find $\lim_{x\to\infty}\dfrac{6x^3-x}{4x^3+9x^2}$ as a fraction.`, '3/2', R`Compare leading terms.`, R`$\dfrac{6x^3}{4x^3}=\dfrac32$.`, () => { const x = 1e8; return Math.round((6 * x ** 3 - x) / (4 * x ** 3 + 9 * x * x) * 1e5) / 1e5 }],
    [R`Find $\lim_{x\to9}\dfrac{x-9}{\sqrt x-3}$.`, '6', R`The top is a difference of squares in $\sqrt x$.`, R`$\dfrac{(\sqrt x-3)(\sqrt x+3)}{\sqrt x-3}=\sqrt x+3\to6$.`, () => Math.round((1e-5) / (Math.sqrt(9 + 1e-5) - 3) * 1e4) / 1e4]] },

{ id: 'arithmetic-series', n: 'Arithmetic sequences and series', c: Q, lv: 1, src: 'Volume 1, sections 24.1 and 24.6', amc: ['aseq'], need: ['linear-equations'],
  why: 'Equal steps make everything predictable: any term, any sum, and the average is always in the middle.',
  ideas: [
    ['Count the steps, not the terms', R`From the first term $a$ to the $n$th there are $n-1$ steps of size $d$, so $a_n=a+(n-1)d$. For $7,11,15,\ldots$ the $20$th term is $7+19\cdot4=83$.`],
    ['Pair the ends', R`First plus last equals second plus second-to-last, and so on. So the sum is the number of terms times the average of the ends: $S=n\cdot\dfrac{a_1+a_n}2$.`],
    ['The middle is the mean', R`Each term is the average of its neighbors. With an odd number of terms, the sum is $n$ times the middle term. Five consecutive multiples of $3$ adding to $90$ have middle term $18$.`],
    ['Two famous sums', R`$1+2+\cdots+n=\dfrac{n(n+1)}2$, and the first $n$ odd numbers add to $n^2$.`]],
  key: [R`$a_n=a_1+(n-1)d$`, R`$S_n=\dfrac{n(a_1+a_n)}2$`, R`$1+2+\cdots+n=\dfrac{n(n+1)}2$`],
  ex: { q: R`The $4$th term of an arithmetic sequence is $17$ and the $10$th is $41$. What is the sum of the first $13$ terms?`, steps: [
    [R`From the $4$th to the $10$th is $6$ steps, covering $24$. So $d=4$.`, 'Differences between terms reveal the step.'],
    [R`The middle of $13$ terms is the $7$th: $17+3\cdot4=29$.`, R`An odd number of terms has a true middle.`],
    [R`$13\cdot29=377$.`, 'Sum equals count times middle.']] },
  watch: [R`The number of terms from $a_1$ to $a_n$ is $\dfrac{a_n-a_1}d+1$. Do not forget the $+1$.`],
  pr: [
    [R`What is the $50$th term of $3,10,17,24,\ldots$?`, '346', R`How many steps of $7$?`, R`$3+49\cdot7=346$.`, () => 3 + 49 * 7],
    [R`What is the sum of all multiples of $4$ from $20$ to $200$ inclusive?`, '5060', R`Count the terms first.`, R`There are $\dfrac{180}4+1=46$ terms with average $110$: $5060$.`, () => sum(20, 200, n => n % 4 ? 0 : n)],
    [R`Nine consecutive odd integers add to $333$. What is the largest?`, '45', R`Find the middle one.`, R`The middle is $37$, and the largest is four steps of $2$ later: $45$.`, () => first(1, n => n % 2 && sum(0, 8, i => n - 2 * i) == 333)],
    [R`The sum of the first $n$ terms of an arithmetic sequence is $3n^2+2n$ for every $n$. What is the $10$th term?`, '59', R`Subtract consecutive sums.`, R`$S_{10}-S_9=320-261=59$.`, () => (300 + 20) - (243 + 18)]] },

{ id: 'geometric-series', n: 'Geometric sequences and series', c: Q, lv: 2, src: 'Volume 1, sections 24.2, 24.3 and 24.6', amc: ['gseq'], need: ['integer-exponents', 'arithmetic-series'],
  why: 'Repeated multiplication grows or shrinks fast. If it shrinks, even infinitely many terms can have a finite sum.',
  ideas: [
    ['Terms', R`Each term is the previous one times a fixed ratio $r$: $a_n=ar^{n-1}$. The middle of three terms is the geometric mean of its neighbors: $b^2=ac$.`],
    ['Multiply, shift, subtract', R`Let $S=a+ar+\cdots+ar^{n-1}$. Then $rS$ is the same list moved one place. Subtract: $S-rS=a-ar^n$, so $S=\dfrac{a(1-r^n)}{1-r}$. Remember the trick and you never need to memorize the formula.`],
    ['Infinite sums', R`If $|r|<1$, then $r^n$ fades to $0$ and $S=\dfrac{a}{1-r}$. For example $6+2+\dfrac23+\cdots=\dfrac6{1-\frac13}=9$. If $|r|\ge1$ (and $a\ne0$), there is no finite sum.`]],
  key: [R`$a_n=ar^{n-1}$`, R`$S_n=\dfrac{a(1-r^n)}{1-r}$ for $r\ne1$`, R`$S_\infty=\dfrac a{1-r}$ for $|r|<1$`],
  ex: { q: R`An infinite geometric series has sum $12$, and its terms after the first add to $3$. Find its third term.`, steps: [
    [R`First term: $12-3=9$.`, 'The whole minus everything after the first.'],
    [R`$\dfrac9{1-r}=12$ gives $r=\dfrac14$.`, 'Solve the sum formula for the ratio.'],
    [R`Third term: $9\cdot\dfrac1{16}=\dfrac9{16}$.`, R`$ar^2$.`]] },
  watch: [R`The infinite formula needs $|r|<1$. Check it.`, R`The first term of the series is whatever comes first, not always $1$.`],
  pr: [
    [R`Evaluate $1+3+9+\cdots+3^7$.`, '3280', R`Eight terms with ratio $3$.`, R`$\dfrac{3^8-1}{2}=3280$.`, () => sum(0, 7, k => 3 ** k)],
    [R`Evaluate $8-4+2-1+\cdots$ (infinite).`, '16/3', R`What is the ratio?`, R`$r=-\dfrac12$, so the sum is $\dfrac8{3/2}=\dfrac{16}3$.`, () => sum(0, 60, k => 8 * (-.5) ** k)],
    [R`The numbers $x$, $x+6$, $x+18$ form a geometric sequence. What is $x$?`, '6', R`Middle squared equals the product of the outer two.`, R`$x^2+12x+36=x^2+18x$, so $x=6$.`, () => solve(x => (x + 6) ** 2 - x * (x + 18), .1, 100)],
    [R`A ball is dropped from $10$ meters and always bounces back to $\dfrac35$ of its height. What total distance does it travel, in meters?`, '40', R`Down once, then up and down for each bounce.`, R`$10+2\cdot\dfrac{6}{1-\frac35}=10+30=40$.`, () => 10 + 2 * sum(1, 200, k => 10 * .6 ** k)]] },

{ id: 'sigma-notation', n: 'Summation notation and power sums', c: Q, lv: 2, src: 'Volume 1, section 24.4; Volume 2, chapter 16', amc: ['aseq'], need: ['arithmetic-series'],
  why: 'The sigma symbol is just a compact loop: plug in each value and add. A few formulas then finish the job.',
  ideas: [
    ['Read it as a loop', R`$\displaystyle\sum_{k=2}^{5}(3k-1)$ means: let $k=2,3,4,5$, compute $3k-1$ each time, and add: $5+8+11+14=38$. The letter $k$ does not appear in the answer.`],
    ['Split and pull out', R`Sums split over addition, and constants come out: $\sum(3k-1)=3\sum k-\sum1$. Note that $\sum_{k=1}^n1=n$.`],
    ['Three formulas worth knowing', R`$\sum k=\dfrac{n(n+1)}2$, $\sum k^2=\dfrac{n(n+1)(2n+1)}6$, and $\sum k^3=\left(\dfrac{n(n+1)}2\right)^2$, for $k$ from $1$ to $n$. The cubes add to the square of the triangular number.`],
    ['Starting later', R`To sum from $k=11$ to $20$, take the sum to $20$ minus the sum to $10$.`]],
  key: [R`$\sum_{k=1}^n k=\dfrac{n(n+1)}2$`, R`$\sum_{k=1}^n k^2=\dfrac{n(n+1)(2n+1)}6$`, R`$\sum_{k=1}^n k^3=\left(\dfrac{n(n+1)}2\right)^2$`],
  ex: { q: R`Evaluate $1\cdot3+2\cdot4+3\cdot5+\cdots+12\cdot14$.`, steps: [
    [R`The general term is $k(k+2)=k^2+2k$, for $k=1$ to $12$.`, R`Naming the $k$th term is the key step.`],
    [R`$\sum k^2=\dfrac{12\cdot13\cdot25}6=650$ and $2\sum k=2\cdot78=156$.`, 'Split and use the formulas.'],
    [R`Total: $806$.`, 'Add the parts.']] },
  watch: ['Check the first and last values of the index. They are the usual source of errors.', R`$\sum a_kb_k$ is not $\sum a_k\cdot\sum b_k$.`],
  pr: [
    [R`Evaluate $\displaystyle\sum_{k=1}^{20}(2k+3)$.`, '480', R`Split it.`, R`$2\cdot210+60=480$.`, () => sum(1, 20, k => 2 * k + 3)],
    [R`Evaluate $11^2+12^2+\cdots+20^2$.`, '2485', R`Subtract two sums.`, R`$2870-385=2485$.`, () => sum(11, 20, k => k * k)],
    [R`For which $n$ is $1^3+2^3+\cdots+n^3=2025$?`, '9', R`Take the square root.`, R`$\sqrt{2025}=45=\dfrac{9\cdot10}2$, so $n=9$.`, () => first(1, n => sum(1, n, k => k ** 3) == 2025)]] },

{ id: 'telescoping', n: 'Telescoping sums and products', c: Q, lv: 2, src: 'Volume 2, chapter 16', amc: ['tele'], need: ['rationalizing', 'sigma-notation'],
  why: 'A long sum can collapse to its first and last pieces, like a folding telescope.',
  ideas: [
    ['Split each term into a difference', R`$\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$. Now add: $\left(1-\dfrac12\right)+\left(\dfrac12-\dfrac13\right)+\cdots$. Each piece cancels with its neighbor, and only the ends survive.`],
    ['Wider gaps need a factor', R`$\dfrac1{k(k+3)}=\dfrac13\left(\dfrac1k-\dfrac1{k+3}\right)$. When the gap is $3$, <b>three</b> pieces survive at each end.`],
    ['Radicals telescope too', R`Rationalizing gives $\dfrac1{\sqrt k+\sqrt{k+1}}=\sqrt{k+1}-\sqrt k$.`],
    ['Products', R`In $\dfrac32\cdot\dfrac43\cdot\dfrac54\cdots\dfrac{n+1}n$, each top cancels the next bottom, leaving $\dfrac{n+1}2$. Factor $1-\dfrac1{k^2}$ as $\dfrac{(k-1)(k+1)}{k\cdot k}$ to see two chains.`]],
  key: [R`$\dfrac1{k(k+d)}=\dfrac1d\left(\dfrac1k-\dfrac1{k+d}\right)$`, R`$\dfrac1{\sqrt{k+1}+\sqrt k}=\sqrt{k+1}-\sqrt k$`],
  ex: { q: R`Evaluate $\dfrac1{2\cdot5}+\dfrac1{5\cdot8}+\dfrac1{8\cdot11}+\cdots+\dfrac1{29\cdot32}$.`, steps: [
    [R`Each term is $\dfrac13\left(\dfrac1a-\dfrac1{a+3}\right)$.`, R`The two factors differ by $3$.`],
    [R`Everything between cancels: $\dfrac13\left(\dfrac12-\dfrac1{32}\right)$.`, R`$-\dfrac15$ meets $+\dfrac15$, and so on.`],
    [R`$\dfrac13\cdot\dfrac{15}{32}=\dfrac5{32}$.`, 'Only the two ends are left.']] },
  watch: ['Write out the first two and last two terms to see exactly what survives.'],
  pr: [
    [R`Evaluate $\dfrac1{1\cdot2}+\dfrac1{2\cdot3}+\cdots+\dfrac1{19\cdot20}$.`, '19/20', R`$\dfrac1k-\dfrac1{k+1}$.`, R`$1-\dfrac1{20}=\dfrac{19}{20}$.`, () => sum(1, 19, k => 1 / (k * (k + 1)))],
    [R`Evaluate $\dfrac1{\sqrt4+\sqrt5}+\dfrac1{\sqrt5+\sqrt6}+\cdots+\dfrac1{\sqrt{80}+\sqrt{81}}$.`, '7', R`Rationalize each term.`, R`$\sqrt{81}-\sqrt4=7$.`, () => sum(4, 80, k => 1 / (Math.sqrt(k) + Math.sqrt(k + 1)))],
    [R`Evaluate $\left(1-\dfrac14\right)\left(1-\dfrac19\right)\left(1-\dfrac1{16}\right)\cdots\left(1-\dfrac1{100}\right)$.`, '11/20', R`Factor each as a difference of squares.`, R`One chain gives $\dfrac1{10}$, the other $\dfrac{11}2$. The product is $\dfrac{11}{20}$.`, () => range(2, 10).reduce((p, k) => p * (1 - 1 / k / k), 1)],
    [R`Evaluate the infinite sum $\dfrac1{1\cdot3}+\dfrac1{2\cdot4}+\dfrac1{3\cdot5}+\cdots$.`, '3/4', R`The gap is $2$, so two pieces survive.`, R`$\dfrac12\left(1+\dfrac12\right)=\dfrac34$.`, () => { const N = 200000; return Math.round(sum(1, N, k => 1 / (k * (k + 2))) * 1e4) / 1e4 }]] },

{ id: 'recursive-sequences', n: 'Recursive sequences and Fibonacci', c: Q, lv: 2, src: 'Volume 1, section 24.5; Volume 2, chapter 16', amc: ['rec'], need: ['arithmetic-series', 'geometric-series'],
  why: 'Some sequences are defined by how each term comes from earlier ones. Computing a few terms carefully usually shows the way.',
  ideas: [
    ['Build it term by term', R`The Fibonacci numbers begin $1,1$, and each later term is the sum of the previous two: $1,1,2,3,5,8,13,21,\ldots$. To use a recursion, you need the rule <b>and</b> the starting values.`],
    ['Look for a cycle', R`Units digits, remainders and fractions often repeat. If a cycle has length $L$, divide the position by $L$ and use the remainder.`],
    ['Add up the changes', R`If $a_{n+1}=a_n+(\text{something})$, then $a_n$ is $a_1$ plus all the somethings.`],
    ['Closed forms', R`For $a_{n+1}=pa_n+qa_{n-1}$, try $a_n=x^n$. It works when $x^2=px+q$. If the roots are $r\ne s$, then $a_n=Ar^n+Bs^n$, with $A$ and $B$ chosen to fit the first two terms.`]],
  key: [R`$F_{n+2}=F_{n+1}+F_n$`, R`$F_1+F_2+\cdots+F_n=F_{n+2}-1$ (with $F_1=F_2=1$)`, R`Characteristic equation: $x^2=px+q$`],
  ex: { q: R`$a_1=1$, $a_2=5$ and $a_{n+1}=5a_n-6a_{n-1}$. Find a formula for $a_n$.`, steps: [
    [R`Solve $x^2=5x-6$: $x=2$ or $3$.`, R`Substituting $a_n=x^n$ and dividing by the smallest power.`],
    [R`$a_n=A\cdot2^n+B\cdot3^n$, with $2A+3B=1$ and $4A+9B=5$.`, 'Match the two starting values.'],
    [R`$A=-1$, $B=1$, so $a_n=3^n-2^n$.`, R`Check: $a_3=25-6=19=27-8$.`]] },
  watch: [R`Check whether the sequence starts at index $0$ or $1$.`],
  pr: [
    [R`$a_1=3$, $a_2=4$, and each later term is the sum of the previous two. What is $a_9$?`, '123', R`Just build it.`, R`$3,4,7,11,18,29,47,76,123$.`, () => { let [a, b] = [3, 4]; for (let i = 3; i <= 9; i++) [a, b] = [b, a + b]; return b }],
    [R`$a_1=2$, $a_2=6$, and $a_{n+1}=\dfrac{a_n}{a_{n-1}}$. What is $a_{100}$?`, '1/2', R`Compute until it repeats.`, R`$2,6,3,\dfrac12,\dfrac16,\dfrac13,2,6,\ldots$ has period $6$. $100$ leaves remainder $4$, so $a_{100}=a_4=\dfrac12$.`, () => { let a = 2, b = 6; for (let i = 3; i <= 100; i++) [a, b] = [b, b / a]; return b }],
    [R`$a_1=1$ and $a_{n+1}=2a_n+1$. What is $a_{10}$?`, '1023', R`Look at $a_n+1$.`, R`$1,3,7,15,\ldots$ is $2^n-1$, so $a_{10}=1023$.`, () => { let a = 1; for (let i = 1; i < 10; i++) a = 2 * a + 1; return a }]] },

{ id: 'infinite-expressions', n: 'Infinite radicals and continued fractions', c: Q, lv: 2, src: 'Volume 2, chapter 18', amc: ['rec', 'quad'], need: ['quadratic-formula'],
  why: 'An expression that repeats forever contains a copy of itself. That gives an equation.',
  ideas: [
    ['Find the copy of itself', R`Let $x=\sqrt{12+\sqrt{12+\sqrt{12+\cdots}}}$. Under the first root sits $12$ plus the same infinite expression, so $x=\sqrt{12+x}$. Then $x^2-x-12=0$, and $x=4$ because $x>0$.`],
    ['Continued fractions', R`In $x=1+\dfrac1{1+\frac1{1+\cdots}}$, the denominator is again $x$. So $x=1+\dfrac1x$, giving the golden ratio $\dfrac{1+\sqrt5}2$.`],
    ['Expanding an ordinary fraction', R`Take out the whole part, flip what is left, and repeat: $\dfrac{30}{13}=2+\dfrac4{13}=2+\dfrac1{3+\frac14}$. This is the Euclidean algorithm in disguise, and rational numbers always stop.`]],
  key: [R`$x=\sqrt{a+x}$ leads to $x^2-x-a=0$`, R`$x=b+\dfrac1x$ leads to $x^2-bx-1=0$`, 'Keep the root with the correct sign'],
  ex: { q: R`Find $x=\dfrac{6}{1+\dfrac6{1+\dfrac6{1+\cdots}}}$.`, steps: [
    [R`The part after the first $1+$ is $x$ again, so $x=\dfrac6{1+x}$.`, 'Cover the outer layer and look at what is left.'],
    [R`$x^2+x-6=0$, so $x=2$ or $x=-3$.`, 'Clear the fraction and factor.'],
    [R`$x=2$.`, 'All the parts are positive.']] },
  watch: ['Reject the root with the wrong sign.', 'For a pattern that repeats every two layers, go in two layers before replacing.'],
  pr: [
    [R`Evaluate $\sqrt{30+\sqrt{30+\sqrt{30+\cdots}}}$.`, '6', R`$x=\sqrt{30+x}$.`, R`$x^2-x-30=(x-6)(x+5)=0$, so $x=6$.`, () => { let x = 1; for (let i = 0; i < 80; i++) x = Math.sqrt(30 + x); return x }],
    [R`$\dfrac{43}{30}=1+\dfrac{1}{a+\frac1{b+\frac1c}}$ with positive integers $a,b,c$ and $c>1$. What is $a+b+c$?`, '9', R`Take out whole parts and flip.`, R`$\dfrac{30}{13}=2+\dfrac4{13}$ and $\dfrac{13}4=3+\dfrac14$, so $2+3+4=9$.`, () => { let [p, q] = [30, 13], s = 0; while (q) { s += Math.floor(p / q); [p, q] = [q, p % q] } return s }],
    [R`Let $x=2+\dfrac{1}{2+\frac1{2+\cdots}}$. What is $x$, exactly?`, '1+sqrt(2)', R`$x=2+\dfrac1x$.`, R`$x^2-2x-1=0$, so $x=1+\sqrt2$.`, () => { let x = 2; for (let i = 0; i < 80; i++) x = 2 + 1 / x; return x }]] },
];
