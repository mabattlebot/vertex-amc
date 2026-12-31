const c = 'Quadratics & Polynomials', N = 'Number Systems & Complex Numbers';
module.exports = [
{ id: 'factoring-quadratics', n: 'Factoring quadratics', c, lv: 1, src: 'Volume 1, sections 6.1 and 6.2', amc: ['quad'], need: ['linear-equations'],
  why: 'A product is zero only when one of its factors is zero. Factoring turns one hard equation into two easy ones.',
  ideas: [
    ['The zero product idea', R`If $(x-4)(x+1)=0$, then $x-4=0$ or $x+1=0$, so $x=4$ or $x=-1$. This only works when the other side is $0$, so move everything to one side first.`],
    ['Find two numbers from a sum and a product', R`$(x+u)(x+v)=x^2+(u+v)x+uv$. To factor $x^2-2x-24$, find numbers with product $-24$ and sum $-2$: they are $-6$ and $4$. So it is $(x-6)(x+4)$.`],
    ['When the leading coefficient is not 1', R`For $6x^2+7x-3$, multiply the ends: $6\cdot(-3)=-18$. Find two numbers with product $-18$ and sum $7$: $9$ and $-2$. Split the middle: $6x^2+9x-2x-3=3x(2x+3)-(2x+3)=(3x-1)(2x+3)$.`],
    ['Three patterns to know on sight', R`$x^2-a^2=(x-a)(x+a)$. $x^2\pm2ax+a^2=(x\pm a)^2$. With no constant term, $x^2+bx=x(x+b)$.`]],
  key: [R`$x^2+(u+v)x+uv=(x+u)(x+v)$`, R`$a^2-b^2=(a-b)(a+b)$`, R`$a^2\pm2ab+b^2=(a\pm b)^2$`],
  ex: { q: R`Solve $2x^2=x+15$.`, steps: [
    [R`Move everything over: $2x^2-x-15=0$.`, 'The zero product idea needs a $0$.'],
    [R`Product $2\cdot(-15)=-30$, sum $-1$: use $-6$ and $5$.`, 'The signs differ because the product is negative.'],
    [R`$2x^2-6x+5x-15=2x(x-3)+5(x-3)=(2x+5)(x-3)$.`, 'Group in pairs. A shared factor must appear.'],
    [R`$x=3$ or $x=-\dfrac52$.`, 'Set each factor to zero.']] },
  watch: [R`Never divide both sides by $x$: from $x^2=5x$ you would lose the solution $x=0$.`, R`The roots of $(x-6)(x+4)$ are $6$ and $-4$. The signs flip.`],
  pr: [
    [R`What is the larger solution of $x^2-3x-40=0$?`, '8', R`Two numbers with product $-40$ and sum $-3$.`, R`$(x-8)(x+5)=0$, so the solutions are $8$ and $-5$.`, () => (3 + Math.sqrt(9 + 160)) / 2],
    [R`What is the positive solution of $3x^2+10x-8=0$, as a fraction?`, '2/3', R`Product $-24$, sum $10$.`, R`$3x^2+12x-2x-8=(3x-2)(x+4)$, so $x=\dfrac23$.`, () => (-10 + Math.sqrt(100 + 96)) / 6],
    [R`For how many positive integers $b$ does $x^2+bx+36$ factor into $(x+u)(x+v)$ with $u,v$ integers?`, '5', R`List the factor pairs of $36$.`, R`Pairs: $1\cdot36$, $2\cdot18$, $3\cdot12$, $4\cdot9$, $6\cdot6$, with sums $37,20,15,13,12$. That is $5$ values.`, () => new Set(divs(36).map(d => d + 36 / d)).size]] },

{ id: 'quadratic-formula', n: 'Completing the square and the quadratic formula', c, lv: 2, src: 'Volume 1, section 6.3', amc: ['quad'], need: ['factoring-quadratics', 'simplifying-radicals'],
  why: 'Not every quadratic factors nicely. Completing the square always works, and it also finds maximums and minimums.',
  ideas: [
    ['Make a perfect square', R`To handle $x^2+8x+3=0$, note that $x^2+8x+16$ is $(x+4)^2$. Half of $8$ is $4$, and $4^2=16$. So $x^2+8x=-3$ becomes $(x+4)^2=13$, giving $x=-4\pm\sqrt{13}$.`],
    ['Do it once for all quadratics', R`Completing the square on $ax^2+bx+c=0$ gives $$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}.$$ The two roots sit the same distance on either side of $x=-\dfrac b{2a}$.`],
    ['The discriminant tells you the kind of roots', R`Let $\Delta=b^2-4ac$. If $\Delta>0$ there are two real roots, if $\Delta=0$ there is one repeated root, and if $\Delta<0$ there are no real roots, just a pair of complex conjugates. With integer coefficients, the roots are rational exactly when $\Delta$ is a perfect square.`],
    ['Vertex form', R`$x^2-6x+14=(x-3)^2+5$. A square is never negative, so the smallest value is $5$, reached at $x=3$.`]],
  key: [R`$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$`, R`$\Delta=b^2-4ac$ decides: two, one or no real roots`, R`The vertex is at $x=-\dfrac{b}{2a}$`],
  ex: { q: R`For which values of $k$ does $x^2+kx+(k+3)=0$ have exactly one real solution?`, steps: [
    [R`Set the discriminant to zero: $k^2-4(k+3)=0$.`, 'One real solution means a repeated root.'],
    [R`$k^2-4k-12=0$ factors as $(k-6)(k+2)=0$.`, 'Product $-12$, sum $-4$.'],
    [R`$k=6$ or $k=-2$.`, R`Check $k=6$: $x^2+6x+9=(x+3)^2$.`]] },
  watch: [R`The whole numerator is over $2a$, including the $-b$.`, R`If one root of a quadratic with rational coefficients is $2+\sqrt3$, the other is $2-\sqrt3$.`],
  pr: [
    [R`What is the smallest value of $x^2-10x+31$?`, '6', R`Complete the square.`, R`$(x-5)^2+6$ is smallest at $x=5$, where it equals $6$.`, () => minOf(x => x * x - 10 * x + 31, 0, 10)],
    [R`The larger root of $x^2-4x-6=0$ is $a+\sqrt b$ for integers $a,b$. What is $a+b$?`, '12', R`$(x-2)^2=?$`, R`$(x-2)^2=10$, so the larger root is $2+\sqrt{10}$ and $a+b=12$.`, () => { const r = 2 + Math.sqrt(10); return Math.abs(r * r - 4 * r - 6) < 1e-9 ? 12 : NaN }],
    [R`How many integers $m$ make $x^2+mx+9=0$ have no real solutions?`, '11', R`The discriminant must be negative.`, R`$m^2<36$, so $m$ runs from $-5$ to $5$: $11$ integers.`, () => cnt(-50, 50, m => m * m - 36 < 0)],
    [R`What is the maximum value of $7+12x-2x^2$?`, '25', R`Factor $-2$ from the $x$ terms.`, R`$-2(x-3)^2+25$ is at most $25$.`, () => maxOf(x => 7 + 12 * x - 2 * x * x, 0, 6)]] },

{ id: 'disguised-quadratics', n: 'Equations that become quadratics', c, lv: 2, src: 'Volume 1, section 6.4', amc: ['quad', 'sym'], need: ['quadratic-formula'],
  why: 'Many scary equations are ordinary quadratics wearing a costume. Spot the repeated piece and rename it.',
  ideas: [
    ['Something and its square', R`$x^4-13x^2+36=0$ contains $x^2$ and $(x^2)^2$. Let $u=x^2$: $u^2-13u+36=(u-4)(u-9)$. So $x^2=4$ or $9$, and $x=\pm2,\pm3$. The same idea handles $4^x$ and $2^x$, since $4^x=(2^x)^2$.`],
    ['Fractions: multiply through', R`In $x+\dfrac{12}{x}=7$, multiply by $x$: $x^2-7x+12=0$, so $x=3$ or $4$.`],
    ['Square roots: isolate, then square', R`Get the root alone on one side before squaring. With two roots, you may need to square twice.`],
    ['Always check: extraneous roots', R`Squaring and multiplying by expressions can create false solutions. $\sqrt{x}=-3$ squares to $x=9$, yet $\sqrt9\ne-3$. Substitute every candidate into the <b>original</b> equation.`]],
  key: [R`Let $u$ be the repeated piece, solve for $u$, then go back to $x$`, 'After squaring, test every candidate'],
  ex: { q: R`Solve $\sqrt{2x+7}=x+2$.`, steps: [
    [R`Square both sides: $2x+7=x^2+4x+4$.`, 'The root is already alone.'],
    [R`$x^2+2x-3=0$, so $(x+3)(x-1)=0$.`, 'An ordinary quadratic.'],
    [R`Test $x=1$: $\sqrt9=3$ works. Test $x=-3$: $\sqrt1=1$ but $x+2=-1$. Reject it.`, 'Squaring cannot tell $1$ from $-1$, which is how the false root got in.'],
    [R`The only solution is $x=1$.`, 'One survivor.']] },
  watch: [R`Solving for $u$ is not the end. Convert back to $x$.`, R`If $u=2^x$, a negative $u$ gives no solution.`],
  pr: [
    [R`What is the sum of the squares of all real solutions of $x^4-10x^2+9=0$?`, '20', R`Let $u=x^2$.`, R`$u=1$ or $9$, so $x=\pm1,\pm3$. The squares add to $1+1+9+9=20$.`, () => [1, -1, 3, -3].filter(x => x ** 4 - 10 * x * x + 9 == 0).reduce((s, x) => s + x * x, 0)],
    [R`Solve $9^x-6\cdot3^x-27=0$ for real $x$.`, '2', R`Let $u=3^x$.`, R`$(u-9)(u+3)=0$. Since $3^x>0$, $3^x=9$ and $x=2$.`, () => solve(x => 9 ** x - 6 * 3 ** x - 27, 1.2, 5)],
    [R`What is the only real solution of $x-\sqrt{x}=12$?`, '16', R`Let $u=\sqrt x$, which cannot be negative.`, R`$u^2-u-12=(u-4)(u+3)$, so $\sqrt x=4$ and $x=16$.`, () => solve(x => x - Math.sqrt(x) - 12, 1, 100)],
    [R`Find the sum of the solutions of $\dfrac{6}{x}+\dfrac{6}{x+1}=5$.`, '7/5', R`Multiply by $x(x+1)$.`, R`$12x+6=5x^2+5x$, so $5x^2-7x-6=0$, which has roots $2$ and $-\dfrac35$. The sum is $\dfrac75$.`, () => { const f = x => 6 / x + 6 / (x + 1) - 5; return solve(f, 1, 5) + solve(f, -.99, -.01) }]] },

{ id: 'nested-radicals', n: 'Square roots of radical expressions', c, lv: 2, src: 'Volume 1, section 6.5', amc: ['exp', 'simp'], need: ['disguised-quadratics'],
  why: 'An expression such as a root inside a root often collapses to something simple, and contests expect you to notice.',
  ideas: [
    ['Run the square backward', R`$(\sqrt a+\sqrt b)^2=(a+b)+2\sqrt{ab}$. So to simplify $\sqrt{8+2\sqrt{15}}$, look for two numbers with <b>sum</b> $8$ and <b>product</b> $15$. They are $5$ and $3$, so the root is $\sqrt5+\sqrt3$.`],
    [R`Create the $2$ first`, R`The method needs a $2$ in front of the inner root. $\sqrt{9+4\sqrt5}$: rewrite $4\sqrt5=2\sqrt{20}$. Sum $9$, product $20$: $5$ and $4$. The answer is $\sqrt5+2$.`],
    ['Minus signs: keep it positive', R`$\sqrt{8-2\sqrt{15}}=\sqrt5-\sqrt3$, with the larger one first, because a square root is never negative.`],
    ['Pairs: square the sum', R`For $\sqrt{A+B}\pm\sqrt{A-B}$, call it $x$ and compute $x^2$. The cross term often becomes a plain number.`]],
  key: [R`$\sqrt{(a+b)+2\sqrt{ab}}=\sqrt a+\sqrt b$`, R`$\sqrt{(a+b)-2\sqrt{ab}}=\sqrt a-\sqrt b$ for $a\ge b$`],
  ex: { q: R`Simplify $\sqrt{17-12\sqrt2}$.`, steps: [
    [R`Rewrite $12\sqrt2=2\sqrt{72}$.`, R`$12\sqrt2=2\cdot6\sqrt2$ and $6\sqrt2=\sqrt{72}$.`],
    [R`Find two numbers with sum $17$ and product $72$: $9$ and $8$.`, R`This is the same search as factoring $x^2-17x+72$.`],
    [R`$\sqrt9-\sqrt8=3-2\sqrt2$.`, R`Larger first. Check: $(3-2\sqrt2)^2=9+8-12\sqrt2$.`]] },
  watch: [R`$\sqrt{a+b\sqrt c}$ does not always simplify. If no nice pair exists, it stays as it is.`],
  pr: [
    [R`$\sqrt{11+2\sqrt{30}}=\sqrt a+\sqrt b$ with $a>b$ integers. What is $a-b$?`, '1', R`Sum $11$, product $30$.`, R`$6$ and $5$, so $a-b=1$.`, () => Math.abs(Math.sqrt(11 + 2 * Math.sqrt(30)) - Math.sqrt(6) - Math.sqrt(5)) < 1e-9 ? 1 : NaN],
    [R`$\sqrt{28-10\sqrt3}=m-\sqrt n$ for positive integers $m,n$. What is $m+n$?`, '8', R`$10\sqrt3=2\sqrt{75}$.`, R`Sum $28$, product $75$: $25$ and $3$. So it is $5-\sqrt3$, and $m+n=8$.`, () => { for (const m of range(1, 30)) for (const n of range(2, 60)) if (!Number.isInteger(Math.sqrt(n)) && Math.abs(m - Math.sqrt(n) - Math.sqrt(28 - 10 * Math.sqrt(3))) < 1e-9) return m + n }],
    [R`Evaluate $\sqrt{7+4\sqrt3}+\sqrt{7-4\sqrt3}$.`, '4', R`Simplify each one, or square the whole thing.`, R`They are $2+\sqrt3$ and $2-\sqrt3$, with sum $4$.`, () => Math.sqrt(7 + 4 * Math.sqrt(3)) + Math.sqrt(7 - 4 * Math.sqrt(3))]] },

{ id: 'special-factorizations', n: 'Special factorizations', c, lv: 2, src: 'Volume 1, section 7.1', amc: ['quad', 'simp', 'sfft'], need: ['factoring-quadratics'],
  why: 'A handful of identities turns huge arithmetic into small arithmetic and exposes hidden factors.',
  ideas: [
    ['Difference of squares, everywhere', R`$a^2-b^2=(a-b)(a+b)$. So $57^2-43^2=14\cdot100=1400$ with no squaring. It repeats: $x^4-1=(x-1)(x+1)(x^2+1)$.`],
    ['Cubes', R`$a^3-b^3=(a-b)(a^2+ab+b^2)$ and $a^3+b^3=(a+b)(a^2-ab+b^2)$. The sign in the short factor matches the original; the middle sign of the long factor is the opposite.`],
    ['Force a square to appear', R`$x^4+4$ looks prime, but add and subtract $4x^2$: $(x^2+2)^2-(2x)^2=(x^2-2x+2)(x^2+2x+2)$.`],
    ["Simon's favorite trick", R`For $xy+3x+2y$, add the constant that completes a product: $xy+3x+2y+6=(x+2)(y+3)$. This turns integer equations into factor hunts.`]],
  key: [R`$a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)$`, R`$x^n-1=(x-1)(x^{n-1}+\cdots+x+1)$`, R`$xy+ax+by+ab=(x+b)(y+a)$`],
  ex: { q: R`Find all pairs of positive integers with $xy-2x-3y=1$ and $x>3$.`, steps: [
    [R`Add $6$: $xy-2x-3y+6=7$, so $(x-3)(y-2)=7$.`, R`$(x-3)(y-2)$ expands to $xy-2x-3y+6$.`],
    [R`$7$ is prime, so the factors are $1\cdot7$ or $7\cdot1$.`, R`Both factors are positive because $x>3$.`],
    [R`$(x,y)=(4,9)$ or $(10,3)$.`, 'Shift each factor back.']] },
  watch: [R`$a^2+b^2$ does not factor over the real numbers.`, R`$a^3+b^3$ is not $(a+b)^3$.`],
  pr: [
    [R`Evaluate $503\cdot497$.`, '249991', R`Both numbers are $3$ away from $500$.`, R`$500^2-3^2=250000-9=249991$.`, () => 503 * 497],
    [R`What is the largest prime factor of $2^{12}-1$?`, '13', R`Factor as a difference of squares, then use cubes.`, R`$(2^6-1)(2^6+1)=63\cdot65=3^2\cdot7\cdot5\cdot13$.`, () => Math.max(...divs(4095).filter(isPrime))],
    [R`For positive integers $x<y$ with $xy+x+y=34$, what is $x+y$?`, '10', R`Add $1$ to both sides.`, R`$(x+1)(y+1)=35=5\cdot7$ (using $1$ would make a variable $0$). So $x=4$, $y=6$.`, () => { for (const x of range(1, 34)) for (const y of range(x + 1, 34)) if (x * y + x + y == 34) return x + y }],
    [R`If $a-b=3$ and $a^3-b^3=117$, what is $a^2+ab+b^2$?`, '39', R`Factor the difference of cubes.`, R`$117=3(a^2+ab+b^2)$, so the value is $39$.`, () => { const b = solve(b => (b + 3) ** 3 - b ** 3 - 117, 0, 50), a = b + 3; return a * a + a * b + b * b }]] },

{ id: 'symmetric-manipulation', n: 'Clever manipulation: sums, products and powers', c, lv: 2, src: 'Volume 1, section 7.2; Volume 2, chapter 13', amc: ['sym'], need: ['special-factorizations'],
  why: 'You can often find what is asked without ever finding the variables. The sum and the product are enough.',
  ideas: [
    ['Everything comes from $x+y$ and $xy$', R`$x^2+y^2=(x+y)^2-2xy$ and $x^3+y^3=(x+y)^3-3xy(x+y)$. Also $\dfrac1x+\dfrac1y=\dfrac{x+y}{xy}$. If you know the sum and product, you know all of these.`],
    ['A number and its reciprocal', R`Here the product is $1$. If $x+\dfrac1x=t$, then $x^2+\dfrac1{x^2}=t^2-2$ and $x^3+\dfrac1{x^3}=t^3-3t$.`],
    ['Climb by squaring and cubing', R`For a sixth power, do not expand $(x+\frac1x)^6$. Find the square expression first, then cube that. Small steps beat one big one.`],
    ['Three variables', R`$(x+y+z)^2=x^2+y^2+z^2+2(xy+yz+zx)$ links the three standard quantities.`]],
  key: [R`$x^2+y^2=(x+y)^2-2xy$`, R`$x^3+y^3=(x+y)^3-3xy(x+y)$`, R`$x^2+\dfrac1{x^2}=\left(x+\dfrac1x\right)^2-2$`],
  ex: { q: R`If $x+y=6$ and $x^2+y^2=28$, find $x^3+y^3$.`, steps: [
    [R`Find the product: $36=28+2xy$, so $xy=4$.`, R`Squaring the sum connects all three quantities.`],
    [R`$x^3+y^3=6^3-3\cdot4\cdot6=216-72=144$.`, R`The cube identity needs only the sum and product.`]] },
  watch: [R`$x-\dfrac1x$ is different: $x^2+\dfrac1{x^2}=\left(x-\dfrac1x\right)^2+2$, with a plus.`, R`The variables may be irrational or even complex. The identities still hold.`],
  pr: [
    [R`If $a+b=9$ and $ab=11$, what is $a^2+b^2$?`, '59', R`Square the sum.`, R`$81-22=59$.`, () => { const s = Math.sqrt(81 - 44), a = (9 + s) / 2, b = (9 - s) / 2; return a * a + b * b }],
    [R`If $x+\dfrac1x=4$, what is $x^4+\dfrac1{x^4}$?`, '194', R`Square twice.`, R`$x^2+\dfrac1{x^2}=14$, then $14^2-2=194$.`, () => { const x = 2 + Math.sqrt(3); return x ** 4 + x ** -4 }],
    [R`If $x-\dfrac1x=2$, what is $x^3-\dfrac1{x^3}$?`, '14', R`Cube the given equation.`, R`$8=x^3-\dfrac1{x^3}-3\left(x-\dfrac1x\right)$, so the value is $8+6=14$.`, () => { const x = 1 + Math.sqrt(2); return x ** 3 - x ** -3 }],
    [R`If $x+y+z=10$ and $xy+yz+zx=31$, what is $x^2+y^2+z^2$?`, '38', R`Square the sum of all three.`, R`$100-62=38$.`, () => { for (const x of range(-9, 19)) for (const y of range(-9, 19)) { const z = 10 - x - y; if (x * y + y * z + z * x == 31) return x * x + y * y + z * z } return 100 - 62 }]] },

{ id: 'vieta', n: "Vieta's formulas", c, lv: 2, src: 'Volume 1, chapter 6; Volume 2, chapter 6', amc: ['vieta'], need: ['quadratic-formula', 'symmetric-manipulation'],
  why: 'The coefficients of a polynomial already contain the sum and product of its roots. You can answer questions about roots without solving.',
  ideas: [
    ['Where it comes from', R`If $r$ and $s$ are the roots, then $x^2+bx+c=(x-r)(x-s)=x^2-(r+s)x+rs$. Matching coefficients: $r+s=-b$ and $rs=c$. With a leading coefficient $a$, divide by it first.`],
    ['Cubics and beyond', R`For $x^3+bx^2+cx+d$ with roots $r,s,t$: $r+s+t=-b$, $rs+st+tr=c$, and $rst=-d$. The signs alternate, starting with minus.`],
    ['Combine with manipulation', R`Any symmetric expression in the roots reduces to these. For example $\dfrac1r+\dfrac1s=\dfrac{r+s}{rs}$ and $r^2+s^2=(r+s)^2-2rs$.`],
    ['Shift or flip the roots', R`Reversing the coefficients gives the polynomial whose roots are the reciprocals. Replacing $x$ with $x-k$ adds $k$ to every root.`]],
  key: [R`$ax^2+bx+c$: sum $-\dfrac ba$, product $\dfrac ca$`, R`$x^3+bx^2+cx+d$: sum $-b$, pairs $c$, product $-d$`],
  ex: { q: R`The roots of $x^2-7x+3=0$ are $r$ and $s$. Find $(r-2)(s-2)$.`, steps: [
    [R`$r+s=7$ and $rs=3$.`, 'Read them from the coefficients.'],
    [R`$(r-2)(s-2)=rs-2(r+s)+4=3-14+4=-7$.`, 'Expand and substitute.'],
    [R`Shortcut: this is $f(2)=4-14+3=-7$.`, R`Since $f(x)=(x-r)(x-s)$, plugging in $2$ gives $(2-r)(2-s)$, the same product.`]] },
  watch: [R`The sum is <b>minus</b> $b$. Forgetting the sign is the most common error.`, 'Divide by the leading coefficient before reading off sums and products.'],
  pr: [
    [R`The roots of $2x^2-9x+5=0$ are $r$ and $s$. What is $\dfrac1r+\dfrac1s$?`, '9/5', R`Combine over a common denominator.`, R`$\dfrac{r+s}{rs}=\dfrac{9/2}{5/2}=\dfrac95$.`, () => { const q = Math.sqrt(41); return 4 / (9 + q) + 4 / (9 - q) }],
    [R`The roots of $x^3-6x^2+5x+8=0$ are $r,s,t$. What is $r^2+s^2+t^2$?`, '26', R`Use the square of the sum.`, R`$6^2-2\cdot5=26$.`, () => { const f = x => x ** 3 - 6 * x * x + 5 * x + 8, r = [solve(f, -2, 0), solve(f, 1.5, 3), solve(f, 4, 6)]; return r.reduce((a, x) => a + x * x, 0) }],
    [R`One root of $x^2+kx+48=0$ is three times the other, and both roots are positive. What is $k$?`, '-16', R`Call the roots $r$ and $3r$.`, R`$3r^2=48$ gives $r=4$. The sum $4+12=16$ equals $-k$, so $k=-16$.`, () => -(4 + 12) * (4 * 12 == 48 ? 1 : NaN)],
    [R`The equation $x^2-5x+3=0$ has roots $r,s$. What is $r^3+s^3$?`, '80', R`$r^3+s^3=(r+s)^3-3rs(r+s)$.`, R`$125-45=80$.`, () => { const q = Math.sqrt(13); return ((5 + q) / 2) ** 3 + ((5 - q) / 2) ** 3 }]] },

{ id: 'polynomial-division', n: 'Remainders, factors and roots of polynomials', c, lv: 3, src: 'Volume 2, chapter 6', amc: ['poly'], need: ['vieta'],
  why: 'Plugging in a number does the same job as long division. That one fact solves most polynomial problems.',
  ideas: [
    ['The remainder theorem', R`Dividing $f(x)$ by $x-a$ gives $f(x)=(x-a)q(x)+R$. Put $x=a$: the first part vanishes and $f(a)=R$. So the remainder is just $f(a)$, and $x-a$ is a factor exactly when $f(a)=0$.`],
    ['Bigger divisors', R`Dividing by a quadratic leaves a remainder $ax+b$. Plug in the two roots of the quadratic and solve for $a$ and $b$.`],
    ['Hunting for rational roots', R`If the integer polynomial $a_nx^n+\cdots+a_0$ has a root $\dfrac pq$ in lowest terms, then $p$ divides $a_0$ and $q$ divides $a_n$. That leaves a short list to test. After finding one root, divide it out and continue.`],
    ['Useful inputs', R`$f(1)$ is the sum of the coefficients. $f(0)$ is the constant term. $\dfrac{f(1)+f(-1)}2$ is the sum of the coefficients of even powers.`]],
  key: [R`Remainder of $f(x)\div(x-a)$ is $f(a)$`, R`Rational roots: $\pm\dfrac{\text{divisor of }a_0}{\text{divisor of }a_n}$`, R`Sum of coefficients: $f(1)$`],
  ex: { q: R`Find the remainder when $x^{20}+3x$ is divided by $x^2-1$.`, steps: [
    [R`Write $x^{20}+3x=(x^2-1)q(x)+ax+b$.`, 'The remainder has a smaller degree than the divisor.'],
    [R`$x=1$: $4=a+b$. $x=-1$: $-2=-a+b$.`, R`These are the roots of $x^2-1$, so the unknown quotient disappears.`],
    [R`$b=1$ and $a=3$, so the remainder is $3x+1$.`, 'Add and subtract the two equations.']] },
  watch: [R`Dividing by $x+2$ means plugging in $-2$.`, 'The rational root list gives candidates only. Test them.'],
  pr: [
    [R`What is the remainder when $x^3-4x^2+7$ is divided by $x-3$?`, '-2', R`Plug in $3$.`, R`$27-36+7=-2$.`, () => 27 - 36 + 7],
    [R`If $x+2$ is a factor of $x^3+kx^2-5x+6$, what is $k$?`, '-2', R`$f(-2)=0$.`, R`$-8+4k+10+6=0$, so $4k=-8$ and $k=-2$.`, () => solve(k => -8 + 4 * k + 10 + 6, -50, 50)],
    [R`What is the largest root of $2x^3-3x^2-11x+6=0$?`, '3', R`Try divisors of $6$ over divisors of $2$.`, R`$f(3)=54-27-33+6=0$. Dividing leaves $2x^2+3x-2=(2x-1)(x+2)$, so the roots are $3,\dfrac12,-2$.`, () => solve(x => 2 * x ** 3 - 3 * x * x - 11 * x + 6, 2, 10)],
    [R`What is the sum of the coefficients of $(3x^2-x-1)^5$ after it is expanded?`, '1', R`Plug in $1$.`, R`$(3-1-1)^5=1$.`, () => { let p = [1]; for (let i = 0; i < 5; i++) { const q = Array(p.length + 2).fill(0); p.forEach((v, j) => { q[j] -= v; q[j + 1] -= v; q[j + 2] += 3 * v }); p = q } return p.reduce((a, b) => a + b) }]] },

{ id: 'rationals-decimals', n: 'Fractions and repeating decimals', c: N, lv: 1, src: 'Volume 1, section 8.1', amc: ['frac'], need: ['linear-equations'],
  why: 'Every fraction is a terminating or repeating decimal, and every such decimal is a fraction. You should be able to move both ways.',
  ideas: [
    ['Repeating decimal to fraction', R`Let $x=0.\overline{36}$. The block has $2$ digits, so $100x=36.\overline{36}$. Subtract: $99x=36$, and $x=\dfrac{4}{11}$. The tails cancel, and that is the whole trick.`],
    ['When the repeat starts late', R`For $x=0.1\overline{6}$: $10x=1.\overline6$ and $100x=16.\overline6$. Subtract: $90x=15$, so $x=\dfrac16$.`],
    ['Which fractions terminate?', R`A terminating decimal is something over a power of $10$. So a fraction in lowest terms terminates exactly when its denominator has no prime factors other than $2$ and $5$.`],
    ['Comparing fractions', R`To compare $\dfrac ab$ and $\dfrac cd$ (positive), compare $ad$ with $bc$. For $\dfrac7{11}$ and $\dfrac58$: $56$ against $55$, so $\dfrac7{11}$ is larger.`]],
  key: [R`$0.\overline{ab}=\dfrac{\overline{ab}}{99}$`, R`$\dfrac ab>\dfrac cd$ exactly when $ad>bc$ (positive denominators)`],
  ex: { q: R`Write $0.4\overline{12}$ as a fraction in lowest terms.`, steps: [
    [R`Let $x=0.4\overline{12}$. Then $10x=4.\overline{12}$ and $1000x=412.\overline{12}$.`, 'Choose two multiples whose tails match.'],
    [R`Subtract: $990x=408$.`, 'The tails cancel.'],
    [R`$x=\dfrac{408}{990}=\dfrac{68}{165}$.`, 'Divide top and bottom by $6$.']] },
  watch: ['Reduce the fraction before testing whether it terminates.', R`$0.\overline9$ is exactly $1$. The method above proves it.`],
  pr: [
    [R`Write $0.\overline{54}$ as a fraction in lowest terms.`, '6/11', R`Put $54$ over $99$.`, R`$\dfrac{54}{99}=\dfrac6{11}$.`, () => { let s = 0; for (let i = 0; i < 9; i++) s += 54 / 100 ** (i + 1); return s }],
    [R`How many of the fractions $\dfrac1{2},\dfrac13,\dfrac14,\ldots,\dfrac1{25}$ have terminating decimals?`, '8', R`The denominator may use only $2$s and $5$s.`, R`Powers of $2$: $2,4,8,16$. Powers of $5$: $5,25$. Mixtures: $10,20$. That is $8$ denominators.`, () => cnt(2, 25, n => { while (n % 2 == 0) n /= 2; while (n % 5 == 0) n /= 5; return n == 1 })],
    [R`What is the $50$th digit after the decimal point of $\dfrac{3}{7}$?`, '2', R`$\dfrac37=0.\overline{428571}$.`, R`The block has length $6$ and $50=6\cdot8+2$, so it is the second digit of the block, $2$.`, () => { let r = 3, d = 0; for (let i = 0; i < 50; i++) { r *= 10; d = Math.floor(r / 7); r %= 7 } return d }]] },

{ id: 'irrational-numbers', n: 'Lowest terms and irrational numbers', c: N, lv: 2, src: 'Volume 1, sections 8.2 and 8.3', amc: ['logic', 'prime'], need: ['rationals-decimals', 'simplifying-radicals'],
  why: 'Some lengths are not fractions at all. The proof is short, and it shows how powerful "lowest terms" is.',
  ideas: [
    [R`Why $\sqrt3$ is irrational`, R`Suppose $\sqrt3=\dfrac pq$ in lowest terms. Then $p^2=3q^2$, so $3$ divides $p^2$ and therefore $3$ divides $p$. Write $p=3m$: then $9m^2=3q^2$, so $q^2=3m^2$ and $3$ divides $q$ as well. But then the fraction was not in lowest terms. The assumption must be false.`],
    ['The general rule', R`$\sqrt n$ is a whole number when $n$ is a perfect square and irrational otherwise. There is no in-between.`],
    ['Matching rational and irrational parts', R`If $a+b\sqrt2=5-3\sqrt2$ with $a,b$ rational, then $a=5$ and $b=-3$. Otherwise $\sqrt2$ could be solved for as a fraction. One equation gives two facts.`],
    ['The number families', R`Integers sit inside rationals, rationals inside reals, and reals inside complex numbers. Each step was added so that more equations have solutions.`]],
  key: [R`$\sqrt n$ is rational only when $n$ is a perfect square`, R`$a+b\sqrt c=d+e\sqrt c$ with rational $a,b,d,e$ and irrational $\sqrt c$ forces $a=d$, $b=e$`],
  ex: { q: R`Find rational numbers $a,b$ with $(a+\sqrt5)(2-\sqrt5)=b+\sqrt5$.`, steps: [
    [R`Expand: $2a-5+(2-a)\sqrt5$.`, R`Collect the rational part and the $\sqrt5$ part.`],
    [R`Match the $\sqrt5$ parts: $2-a=1$, so $a=1$.`, 'The two parts cannot trade with each other.'],
    [R`Match the rational parts: $b=2a-5=-3$.`, 'One equation settled two unknowns.']] },
  watch: [R`The sum of two irrational numbers can be rational: $\sqrt2+(3-\sqrt2)=3$.`],
  pr: [
    [R`How many of $\sqrt1,\sqrt2,\sqrt3,\ldots,\sqrt{150}$ are irrational?`, '138', R`Count the perfect squares.`, R`$12^2=144\le150$, so $12$ are integers and $150-12=138$ are irrational.`, () => cnt(1, 150, n => !Number.isInteger(Math.sqrt(n)))],
    [R`Rational numbers $a$ and $b$ satisfy $(3+\sqrt2)(a+b\sqrt2)=7$. What is $a$?`, '3', R`Rationalize $\dfrac7{3+\sqrt2}$.`, R`$\dfrac{7(3-\sqrt2)}{9-2}=3-\sqrt2$, so $a=3$ and $b=-1$.`, () => { for (const a of range(-9, 9)) for (const b of range(-9, 9)) if (Math.abs((3 + Math.SQRT2) * (a + b * Math.SQRT2) - 7) < 1e-9) return a }],
    [R`What is the smallest integer $n>1$ for which $\sqrt n$ and $\sqrt[3]n$ are both rational?`, '64', R`$n$ must be a square and a cube.`, R`$n$ is a sixth power, and $2^6=64$.`, () => first(2, n => Number.isInteger(Math.sqrt(n)) && Math.round(Math.cbrt(n)) ** 3 == n)]] },

{ id: 'complex-arithmetic', n: 'Complex number arithmetic', c: N, lv: 2, src: 'Volume 1, chapter 2', amc: ['cplx'], need: ['rationalizing'],
  why: R`Accept one new number, $i$ with $i^2=-1$, and every quadratic has solutions. The arithmetic is ordinary algebra with one extra rule.`,
  ideas: [
    [R`Powers of $i$ cycle`, R`$i^1=i$, $i^2=-1$, $i^3=-i$, $i^4=1$, and then it repeats. For $i^{n}$, only the remainder of $n$ divided by $4$ matters: $i^{75}=i^3=-i$.`],
    ['Add and multiply like binomials', R`$(3+2i)(1-4i)=3-12i+2i-8i^2=3-10i+8=11-10i$. Replace $i^2$ by $-1$ whenever it appears.`],
    ['Divide with the conjugate', R`The conjugate of $a+bi$ is $a-bi$, written $\overline z$. Their product is $a^2+b^2$, a real number. So $\dfrac{1}{2+i}=\dfrac{2-i}{5}$, the same trick as rationalizing.`],
    ['Two equations in one', R`If $a+bi=c+di$ with real letters, then $a=c$ and $b=d$. Real and imaginary parts match separately.`]],
  key: [R`$i^2=-1$ and $i^4=1$`, R`$(a+bi)(a-bi)=a^2+b^2$`, R`$\overline{z+w}=\overline z+\overline w$ and $\overline{zw}=\overline z\cdot\overline w$`],
  ex: { q: R`Write $\dfrac{5+i}{2-3i}$ in the form $a+bi$.`, steps: [
    [R`Multiply top and bottom by $2+3i$.`, 'It is the conjugate of the denominator.'],
    [R`Top: $10+15i+2i+3i^2=7+17i$. Bottom: $4+9=13$.`, R`$3i^2=-3$.`],
    [R`$\dfrac7{13}+\dfrac{17}{13}i$.`, 'Split into real and imaginary parts.']] },
  watch: [R`$\sqrt{-4}\cdot\sqrt{-9}=(2i)(3i)=-6$, not $\sqrt{36}=6$. Convert to $i$ first.`, R`The imaginary part of $3+5i$ is the real number $5$, not $5i$.`],
  pr: [
    [R`What is $i^{10}+i^{20}+i^{30}+i^{40}$?`, '0', R`Reduce each exponent modulo $4$.`, R`$-1+1-1+1=0$.`, () => [10, 20, 30, 40].reduce((s, n) => s + [1, 0, -1, 0][n % 4], 0)],
    [R`If $(2+3i)(4-i)=a+bi$, what is $a+b$?`, '21', R`Expand, using $i^2=-1$.`, R`$8-2i+12i-3i^2=11+10i$, so $a+b=21$.`, () => (8 + 3) + (12 - 2)],
    [R`Evaluate $(1+i)^8$.`, '16', R`Square repeatedly.`, R`$(1+i)^2=2i$, $(2i)^2=-4$, and $(-4)^2=16$.`, () => { let a = 1, b = 0; for (let i = 0; i < 8; i++) [a, b] = [a - b, a + b]; return a + (b ? NaN : 0) }],
    [R`Real numbers satisfy $(x+yi)(1+2i)=11+7i$. What is $x$?`, '5', R`Divide using the conjugate $1-2i$.`, R`$\dfrac{(11+7i)(1-2i)}5=\dfrac{25-15i}5=5-3i$, so $x=5$.`, () => (11 + 14) / 5]] },

{ id: 'complex-plane', n: 'The complex plane and roots of unity', c: N, lv: 3, src: 'Volume 2, chapter 9', amc: ['cplx'], need: ['complex-arithmetic'],
  why: 'Drawn as points, complex numbers multiply by rotating and stretching. Powers and roots become simple geometry.',
  fig: fig(300, 220, 'The complex plane with the six sixth roots of unity on the unit circle', O(150, 110, 80), L(40, 110, 260, 110, 'd'), L(150, 15, 150, 205, 'd'), P([[230, 110], [190, 41], [110, 41], [70, 110], [110, 179], [190, 179]], 'h'), D(230, 110), D(190, 41), D(110, 41), D(70, 110), D(110, 179), D(190, 179), X(248, 128, '1'), X(203, 36, 'ω')),
  ideas: [
    ['Size and direction', R`Plot $a+bi$ at the point $(a,b)$. Its <b>magnitude</b> is $|z|=\sqrt{a^2+b^2}$, the distance from the origin, and its angle $\theta$ is measured from the positive real axis. So $z=r(\cos\theta+i\sin\theta)$, also written $re^{i\theta}$.`],
    ['Multiplying rotates and stretches', R`Multiply the magnitudes and <b>add the angles</b>. Multiplying by $i$ is a quarter turn. Useful fact: $|zw|=|z||w|$.`],
    ["De Moivre's theorem", R`$z^n$ has magnitude $r^n$ and angle $n\theta$. For $(1+i)^{10}$: $r=\sqrt2$, $\theta=45^\circ$, so the magnitude is $32$ and the angle $450^\circ=90^\circ$. The answer is $32i$.`],
    ['Roots of unity', R`The solutions of $z^n=1$ are $n$ points equally spaced on the unit circle, one of them at $1$. For $n>1$ they add to $0$. If $\omega$ is a root other than $1$, then $1+\omega+\cdots+\omega^{n-1}=0$.`]],
  key: [R`$|a+bi|=\sqrt{a^2+b^2}$ and $z\overline z=|z|^2$`, R`$\big(r(\cos\theta+i\sin\theta)\big)^n=r^n(\cos n\theta+i\sin n\theta)$`, R`The $n$th roots of unity sum to $0$ for $n\ge2$`],
  ex: { q: R`How many solutions of $z^{12}=1$ also satisfy $z^8=1$?`, steps: [
    [R`The solutions of $z^{12}=1$ have angles that are multiples of $30^\circ$. Those of $z^8=1$ use multiples of $45^\circ$.`, R`Divide $360^\circ$ by the power.`],
    [R`Common angles are multiples of $90^\circ$.`, R`$\text{lcm}(30,45)=90$.`],
    [R`That gives $4$ solutions: $1,i,-1,-i$.`, R`In general there are $\gcd(12,8)=4$.`]] },
  watch: ['Check the quadrant when you find an angle.', R`$|z+w|$ is not $|z|+|w|$ in general; it is at most that much.`],
  pr: [
    [R`What is $|(3+4i)(5-12i)|$?`, '65', R`Multiply the magnitudes.`, R`$5\cdot13=65$.`, () => Math.hypot(15 + 48, 20 - 36)],
    [R`$(\sqrt3+i)^6$ is a real number. What is it?`, '-64', R`The magnitude is $2$ and the angle is $30^\circ$.`, R`$2^6=64$ at angle $180^\circ$, which is $-64$.`, () => { let a = 1, b = 0; for (let i = 0; i < 6; i++) [a, b] = [a * Math.sqrt(3) - b, a + b * Math.sqrt(3)]; return a }],
    [R`Let $\omega\ne1$ satisfy $\omega^3=1$. What is $(1+\omega)(1+\omega^2)$?`, '1', R`Use $1+\omega+\omega^2=0$.`, R`$1+\omega=-\omega^2$ and $1+\omega^2=-\omega$. The product is $\omega^3=1$.`, () => 1 + 2 * Math.cos(rad(120)) + 1],
    [R`The solutions of $z^6=1$ are the vertices of a regular hexagon. What is its area?`, '3sqrt(3)/2', R`Split it into $6$ equilateral triangles.`, R`Each has side $1$ and area $\dfrac{\sqrt3}4$, so the total is $\dfrac{3\sqrt3}2$.`, () => poly(range(0, 5).map(k => [Math.cos(k * Math.PI / 3), Math.sin(k * Math.PI / 3)]))]] },
];
