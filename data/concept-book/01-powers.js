const c = 'Exponents, Radicals & Logs';
module.exports = [
{ id: 'integer-exponents', n: 'Integer exponents', c, lv: 1, src: 'Volume 1, section 1.1', amc: ['exp'], need: [],
  why: 'An exponent is shorthand for repeated multiplication. Once you see the factors behind the shorthand, every exponent rule is just counting factors.',
  ideas: [
    ['Multiply by adding exponents', R`$3^4\cdot3^2$ means four $3$s times two more $3$s. That is six $3$s in all, so $3^4\cdot3^2=3^6$. In general $a^m\cdot a^n=a^{m+n}$. The base has to match: $2^3\cdot5^2$ cannot be merged.`],
    ['Divide by subtracting exponents', R`In $\dfrac{7^5}{7^3}$, three $7$s on the bottom cancel three on top, leaving $7^{5-3}=7^2$. Keep the same rule going past zero: $\dfrac{7^3}{7^3}=7^0$, and that fraction is plainly $1$, so $a^0=1$. Also $\dfrac{7^2}{7^5}=7^{-3}$, which is $\dfrac1{7^3}$. A negative exponent means "in the denominator", not "negative number".`],
    ['A power of a power multiplies', R`$(5^2)^3$ is three copies of $5^2$, which is $2\cdot3=6$ fives: $(a^m)^n=a^{mn}$. A power also spreads over a product, $(ab)^n=a^nb^n$, but never over a sum.`]],
  key: [R`$a^m a^n=a^{m+n}$`, R`$\dfrac{a^m}{a^n}=a^{m-n}$`, R`$(a^m)^n=a^{mn}$`, R`$a^0=1$ and $a^{-n}=\dfrac1{a^n}$ for $a\ne0$`],
  ex: { q: R`Simplify $\dfrac{6^5\cdot4^{-1}}{2^2\cdot3^3}$.`, steps: [
    [R`Write everything with prime bases: $6^5=2^5\cdot3^5$ and $4^{-1}=2^{-2}$.`, 'Exponent rules only work on matching bases, and primes are the most basic bases there are.'],
    [R`Collect the $2$s: $5-2-2=1$. Collect the $3$s: $5-3=2$.`, 'Factors on top count positive, factors on the bottom count negative.'],
    [R`The result is $2^1\cdot3^2=18$.`, 'Only after everything is collected do we multiply out.']] },
  watch: [R`$2^{3^2}$ is $2^9$, because the tower is worked from the top. $(2^3)^2$ is $2^6$.`, R`$(a+b)^2$ is not $a^2+b^2$. Powers spread over products only.`],
  pr: [
    [R`Evaluate $\dfrac{10^4\cdot6^3}{2^6\cdot5^4}$.`, '54', R`Break $10$ and $6$ into primes first.`, R`On top: $2^4\cdot5^4\cdot2^3\cdot3^3=2^7\cdot3^3\cdot5^4$. Divide by $2^6\cdot5^4$ to get $2\cdot3^3=54$.`, () => 10 ** 4 * 6 ** 3 / (2 ** 6 * 5 ** 4)],
    [R`If $2^x\cdot8^2=4^7$, what is $x$?`, '8', R`Write $8$ and $4$ as powers of $2$.`, R`$2^x\cdot2^6=2^{14}$, so $x+6=14$ and $x=8$.`, () => first(0, x => 2 ** x * 64 == 4 ** 7)],
    [R`What is $3^{-1}+3^{-2}+3^{-3}$, as a fraction?`, '13/27', R`Each term is a unit fraction. Use $27$ as the common denominator.`, R`$\dfrac13+\dfrac19+\dfrac1{27}=\dfrac{9+3+1}{27}=\dfrac{13}{27}$.`, () => 1 / 3 + 1 / 9 + 1 / 27],
    [R`Find $n$ if $4^{10}+4^{10}+4^{10}+4^{10}=2^n$.`, '22', R`Adding four equal things is multiplying by $4$.`, R`The sum is $4\cdot4^{10}=4^{11}=2^{22}$, so $n=22$.`, () => Math.log2(4 * 4 ** 10)]] },

{ id: 'fractional-exponents', n: 'Fractional exponents', c, lv: 1, src: 'Volume 1, section 1.2', amc: ['exp'], need: ['integer-exponents'],
  why: 'Roots are powers in disguise. Writing a root as a fractional exponent lets you reuse every rule you already know.',
  ideas: [
    [R`A root is a power of $1/n$`, R`What should $9^{1/2}$ mean? If the rules still hold, $(9^{1/2})^2=9^1=9$, so $9^{1/2}$ is the number whose square is $9$: that is $\sqrt9=3$. In the same way $a^{1/n}=\sqrt[n]{a}$.`],
    ['Bottom is the root, top is the power', R`$27^{2/3}$ says "cube root, then square". Take the root first so the numbers stay small: $\sqrt[3]{27}=3$, then $3^2=9$. A minus sign still means reciprocal: $27^{-2/3}=\dfrac19$.`],
    ['One root or two?', R`$\sqrt{49}$ means the positive root only, $7$. But the equation $x^2=49$ asks for every number that works, so $x=\pm7$. The symbol gives one value; the equation gives all of them.`]],
  key: [R`$a^{1/n}=\sqrt[n]{a}$`, R`$a^{m/n}=\left(\sqrt[n]{a}\right)^m$`, R`$\sqrt{x^2}=|x|$`],
  ex: { q: R`Evaluate $\dfrac{16^{3/4}\cdot4^{1/2}}{8^{2/3}}$.`, steps: [
    [R`$16^{3/4}=(\sqrt[4]{16})^3=2^3=8$.`, 'Root first, power second keeps the arithmetic small.'],
    [R`$4^{1/2}=2$ and $8^{2/3}=(\sqrt[3]8)^2=4$.`, 'Each piece is a familiar root.'],
    [R`$\dfrac{8\cdot2}{4}=4$.`, 'Combine at the end.']] },
  watch: [R`An even root of a negative number is not real, but an odd root is fine: $\sqrt[3]{-8}=-2$.`, R`$\sqrt{x^2}$ is $|x|$, not always $x$. Try $x=-5$.`],
  pr: [
    [R`Evaluate $32^{3/5}$.`, '8', R`What number to the fifth power is $32$?`, R`$\sqrt[5]{32}=2$ and $2^3=8$.`, () => 32 ** .6],
    [R`Evaluate $\left(\dfrac{4}{25}\right)^{-3/2}$ as a fraction.`, '125/8', R`Deal with the minus sign by flipping the fraction.`, R`Flip: $\left(\dfrac{25}4\right)^{3/2}=\left(\dfrac52\right)^3=\dfrac{125}8$.`, () => (4 / 25) ** -1.5],
    [R`If $\sqrt{x\sqrt{x}}=27$ and $x>0$, what is $x$?`, '81', R`Write the left side as a single power of $x$.`, R`$x\sqrt x=x^{3/2}$ and its square root is $x^{3/4}$. So $x=27^{4/3}=3^4=81$.`, () => solve(x => Math.sqrt(x * Math.sqrt(x)) - 27, 1, 1000)]] },

{ id: 'simplifying-radicals', n: 'Simplifying radicals', c, lv: 1, src: 'Volume 1, section 1.3', amc: ['exp'], need: ['fractional-exponents'],
  why: 'Contest answers are written in simplest radical form, and simplified radicals reveal cancellations you would otherwise miss.',
  ideas: [
    ['Pull out perfect squares', R`$\sqrt{ab}=\sqrt a\,\sqrt b$ when $a,b\ge0$. So $\sqrt{75}=\sqrt{25}\,\sqrt3=5\sqrt3$. Look for the largest perfect square that divides the number.`],
    ['The sure method: prime factors', R`When the square is hard to spot, factor. $\sqrt{504}=\sqrt{2^3\cdot3^2\cdot7}$. Each <b>pair</b> of equal primes escapes as one: a pair of $2$s and a pair of $3$s leave, and $2\cdot7$ stays: $6\sqrt{14}$. For cube roots, take groups of three.`],
    ['Only like radicals add', R`$\sqrt{12}+\sqrt{27}$ looks stuck, but $2\sqrt3+3\sqrt3=5\sqrt3$. Treat $\sqrt3$ like a variable: simplify first, then combine.`]],
  key: [R`$\sqrt{ab}=\sqrt a\sqrt b$ and $\sqrt{\dfrac ab}=\dfrac{\sqrt a}{\sqrt b}$ (nonnegative $a$, positive $b$)`, R`$\sqrt{k^2m}=k\sqrt m$ for $k\ge0$`],
  ex: { q: R`Simplify $\sqrt{98}-\sqrt{18}+\sqrt{32}$.`, steps: [
    [R`$\sqrt{98}=7\sqrt2$, $\sqrt{18}=3\sqrt2$, $\sqrt{32}=4\sqrt2$.`, R`$98=49\cdot2$, $18=9\cdot2$ and $32=16\cdot2$.`],
    [R`$7\sqrt2-3\sqrt2+4\sqrt2=8\sqrt2$.`, R`All three are multiples of the same radical, so combine the coefficients.`]] },
  watch: [R`$\sqrt{a+b}\ne\sqrt a+\sqrt b$. Check: $\sqrt{9+16}=5$, not $7$.`, R`Reduce the index when you can: $\sqrt[4]{25}=25^{1/4}=5^{1/2}=\sqrt5$.`],
  pr: [
    [R`Simplify $\sqrt{180}$. (You can type 2sqrt(3) for $2\sqrt3$.)`, '6sqrt(5)', R`$180=36\cdot5$.`, R`$\sqrt{36}\cdot\sqrt5=6\sqrt5$.`, () => Math.sqrt(180)],
    [R`$\sqrt{45}+\sqrt{20}=k\sqrt5$. What is $k$?`, '5', R`Simplify each radical on its own.`, R`$3\sqrt5+2\sqrt5=5\sqrt5$, so $k=5$.`, () => (Math.sqrt(45) + Math.sqrt(20)) / Math.sqrt(5)],
    [R`What is the smallest positive integer $n$ for which $\sqrt{84n}$ is an integer?`, '21', R`Every prime in $84n$ must come in pairs.`, R`$84=2^2\cdot3\cdot7$. The $3$ and the $7$ each need a partner, so $n=21$ and $\sqrt{84\cdot21}=42$.`, () => first(1, n => Number.isInteger(Math.sqrt(84 * n)))]] },

{ id: 'rationalizing', n: 'Rationalizing denominators', c, lv: 1, src: 'Volume 1, section 1.4', amc: ['exp', 'simp'], need: ['simplifying-radicals'],
  why: 'Clearing roots from a denominator makes answers comparable, and the conjugate trick behind it powers telescoping sums and complex division.',
  ideas: [
    ['One radical: complete it', R`For $\dfrac{6}{\sqrt3}$ multiply top and bottom by $\sqrt3$: $\dfrac{6\sqrt3}{3}=2\sqrt3$. For a cube root, supply the missing factors: $\dfrac1{\sqrt[3]2}=\dfrac{\sqrt[3]4}{\sqrt[3]8}=\dfrac{\sqrt[3]4}2$.`],
    ['Two terms: use the conjugate', R`For $\dfrac1{\sqrt5-2}$, multiply by the <b>conjugate</b> $\sqrt5+2$ (same terms, opposite sign). The bottom becomes $(\sqrt5)^2-2^2=1$, so the answer is $\sqrt5+2$. It works because $(p-q)(p+q)=p^2-q^2$ squares both terms and kills the cross terms.`],
    ['Three terms: group, then repeat', R`With $1+\sqrt2+\sqrt3$, treat $(1+\sqrt2)$ as one term. Multiplying by $(1+\sqrt2)-\sqrt3$ gives $3+2\sqrt2-3=2\sqrt2$, and only one simple radical is left.`]],
  key: [R`$\dfrac{1}{\sqrt a}=\dfrac{\sqrt a}{a}$`, R`$\dfrac1{\sqrt a+\sqrt b}=\dfrac{\sqrt a-\sqrt b}{a-b}$ for $a\ne b$`],
  ex: { q: R`Write $\dfrac{4}{\sqrt7+\sqrt5}$ with a rational denominator.`, steps: [
    [R`Multiply top and bottom by $\sqrt7-\sqrt5$.`, 'It is the conjugate of the denominator, and multiplying by the same thing on both levels does not change the value.'],
    [R`Bottom: $7-5=2$.`, 'Difference of squares.'],
    [R`Result: $\dfrac{4(\sqrt7-\sqrt5)}2=2\sqrt7-2\sqrt5$.`, 'Cancel the common factor last.']] },
  watch: [R`Multiplying $\sqrt5-2$ by itself does not help: $(\sqrt5-2)^2=9-4\sqrt5$ still has a root.`, 'Always multiply the top as well as the bottom.'],
  pr: [
    [R`$\dfrac{15}{\sqrt5}=k\sqrt5$. What is $k$?`, '3', R`Multiply by $\dfrac{\sqrt5}{\sqrt5}$.`, R`$\dfrac{15\sqrt5}5=3\sqrt5$, so $k=3$.`, () => 15 / 5],
    [R`$\dfrac{2}{3-\sqrt7}=a+\sqrt b$ for integers $a$ and $b$. What is $a+b$?`, '10', R`Use the conjugate $3+\sqrt7$.`, R`$\dfrac{2(3+\sqrt7)}{9-7}=3+\sqrt7$, so $a+b=3+7=10$.`, () => { for (const a of range(-20, 20)) for (const b of range(2, 60)) if (!Number.isInteger(Math.sqrt(b)) && Math.abs(2 / (3 - Math.sqrt(7)) - a - Math.sqrt(b)) < 1e-9) return a + b }],
    [R`Evaluate $\dfrac1{\sqrt{10}+3}+\dfrac1{\sqrt{10}-3}$. Give the exact value.`, '2sqrt(10)', R`Rationalize each fraction. Both denominators become $1$.`, R`The fractions are $\sqrt{10}-3$ and $\sqrt{10}+3$. Their sum is $2\sqrt{10}$.`, () => 1 / (Math.sqrt(10) + 3) + 1 / (Math.sqrt(10) - 3)]] },

{ id: 'logarithms', n: 'What a logarithm means', c, lv: 2, src: 'Volume 1, section 1.5', amc: ['log'], need: ['fractional-exponents'],
  why: 'A logarithm answers one question: "what exponent do I need?" If you can translate between the two forms, most log problems become exponent problems.',
  ideas: [
    ['A log is an exponent', R`$\log_2 32$ asks: $2$ to <b>what power</b> gives $32$? Since $2^5=32$, the answer is $5$. The two statements $\log_b a=x$ and $b^x=a$ say exactly the same thing.`],
    ['Translate, match bases, compare', R`To find $\log_8 16$, set it equal to $x$ and rewrite: $8^x=16$. Use the base $2$: $2^{3x}=2^4$. Equal bases force equal exponents, so $3x=4$ and $x=\dfrac43$.`],
    ['What is allowed', R`The base must be positive and not $1$, and the number inside must be positive, because a positive base never produces zero or a negative. The <b>result</b> can be anything: $\log_2\dfrac18=-3$.`]],
  key: [R`$\log_b a=x$ means $b^x=a$`, R`$\log_b 1=0$ and $\log_b b=1$`, R`$b^{\log_b a}=a$`],
  ex: { q: R`Solve $\log_x 27=\dfrac32$ for $x$.`, steps: [
    [R`Rewrite as $x^{3/2}=27$.`, 'The base is the unknown here, so exponential form is the only way in.'],
    [R`Raise both sides to the $\dfrac23$ power: $x=27^{2/3}$.`, R`$\dfrac32\cdot\dfrac23=1$, which leaves $x$ alone.`],
    [R`$27^{2/3}=(\sqrt[3]{27})^2=9$.`, R`Check: $9^{3/2}=3^3=27$.`]] },
  watch: [R`A plain $\log$ with no base usually means base $10$.`, 'After solving, check that every log in the original problem has a positive inside.'],
  pr: [
    [R`What is $\log_4 8$, as a fraction?`, '3/2', R`Set $4^x=8$ and use base $2$.`, R`$2^{2x}=2^3$, so $x=\dfrac32$.`, () => Math.log(8) / Math.log(4)],
    [R`Solve $\log_3(2x-5)=4$.`, '43', R`Rewrite in exponential form.`, R`$2x-5=3^4=81$, so $x=43$.`, () => solve(x => Math.log(2 * x - 5) / Math.log(3) - 4, 3, 1000)],
    [R`If $\log_2(\log_3(\log_2 x))=1$, what is $x$?`, '512', R`Peel from the outside in.`, R`The outer log gives $\log_3(\log_2x)=2$. Then $\log_2x=9$, so $x=2^9=512$.`, () => 2 ** (3 ** 2)]] },

{ id: 'log-properties', n: 'Laws of logarithms', c, lv: 2, src: 'Volume 1, chapter 1; Volume 2, chapter 1', amc: ['log'], need: ['logarithms'],
  why: 'Logs turn multiplication into addition and powers into multiplication. These laws let you break a hard log into pieces you know.',
  ideas: [
    ['Product, quotient, power', R`Because logs are exponents, they obey the exponent rules in reverse. Multiplying numbers <b>adds</b> logs, dividing <b>subtracts</b>, and a power <b>comes out front</b>: $\log_2(8\cdot4)=3+2$, and $\log_2 8^5=5\cdot3$.`],
    ['Change of base', R`$\log_b a=\dfrac{\log_c a}{\log_c b}$ for any base $c$. Two consequences are worth knowing: logs <b>chain</b>, $\log_a b\cdot\log_b d=\log_a d$, and flipping swaps, $\log_a b=\dfrac1{\log_b a}$.`],
    ['Same power on both parts', R`$\log_{b^n}a^n=\log_b a$. So $\log_{25}49=\log_5 7$. This often matches up bases instantly.`],
    ['Counting digits', R`A positive integer $N$ has $\lfloor\log_{10}N\rfloor+1$ digits. With $\log_{10}2\approx0.3010$, $2^{50}$ has $\lfloor15.05\rfloor+1=16$ digits.`]],
  key: [R`$\log_b(xy)=\log_b x+\log_b y$`, R`$\log_b x^k=k\log_b x$`, R`$\log_b a=\dfrac{\log_c a}{\log_c b}$`, R`$\log_a b\cdot\log_b a=1$`],
  ex: { q: R`Solve $\log_2 x+\log_2(x-6)=4$.`, steps: [
    [R`Combine: $\log_2\big(x(x-6)\big)=4$.`, 'A sum of logs with the same base is the log of the product.'],
    [R`Rewrite: $x^2-6x=16$, so $(x-8)(x+2)=0$.`, R`$2^4=16$ turns the log equation into a quadratic.`],
    [R`Keep $x=8$, reject $x=-2$.`, R`$\log_2(-2)$ does not exist, so $-2$ is not a solution of the original equation.`]] },
  watch: [R`$\log(x+y)$ is <b>not</b> $\log x+\log y$.`, R`$(\log x)^2$ and $\log x^2$ are different. The second is $2\log x$ (for $x>0$).`],
  pr: [
    [R`Evaluate $\log_6 4+\log_6 9$.`, '2', R`Combine into one log.`, R`$\log_6 36=2$.`, () => Math.log(36) / Math.log(6)],
    [R`Evaluate $\log_3 5\cdot\log_5 7\cdot\log_7 81$.`, '4', R`The logs chain together.`, R`The $5$ and $7$ cancel by change of base, leaving $\log_3 81=4$.`, () => Math.log(5) / Math.log(3) * Math.log(7) / Math.log(5) * Math.log(81) / Math.log(7)],
    [R`Using $\log_{10}2\approx0.30103$ and $\log_{10}3\approx0.47712$, how many digits does $6^{40}$ have?`, '32', R`$\log_{10}6=\log_{10}2+\log_{10}3$.`, R`$40\cdot0.77815\approx31.13$, so $6^{40}$ has $31+1=32$ digits.`, () => String(6n ** 40n).length],
    [R`What is the product of all $x$ satisfying $(\log_2 x)^2-5\log_2 x+4=0$?`, '32', R`Let $y=\log_2x$.`, R`$(y-1)(y-4)=0$, so $x=2$ or $x=16$. The product is $32$.`, () => 2 ** 1 * 2 ** 4]] },
];
