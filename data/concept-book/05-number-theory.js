const c = 'Number Theory';
module.exports = [
{ id: 'divisibility-rules', n: 'Divisibility rules', c, lv: 1, src: 'Volume 1, sections 5.1 and 5.5', amc: ['prime', 'digit'], need: [],
  why: 'You can test whether a huge number is divisible by a small one just by looking at its digits. Each rule has a short reason.',
  ideas: [
    ['Look at the end: 2, 4, 5, 8, 10', R`$100$ is a multiple of $4$, so everything above the last two digits is too. Only the last two digits decide divisibility by $4$. In the same way, the last digit decides $2$, $5$ and $10$, and the last three decide $8$.`],
    ['Add the digits: 3 and 9', R`$10=9+1$, so each power of $10$ leaves remainder $1$ when divided by $9$ (or $3$). A number and its digit sum therefore have the <b>same remainder</b>. $7416$: digits add to $18$, so $9$ divides it.`],
    ['Alternate the signs: 11', R`$10=11-1$, so powers of $10$ act like $1,-1,1,-1,\ldots$. For $91828$: $8-2+8-1+9=22$, a multiple of $11$, so $11$ divides it.`],
    ['Combine rules', R`For $12$, test $3$ and $4$. For $18$, test $2$ and $9$. The two parts must share no common factor: testing $2$ and $6$ is not enough for $12$.`]],
  key: [R`$4$: last two digits. $8$: last three digits`, R`$3$ and $9$: digit sum`, R`$11$: alternating digit sum is a multiple of $11$ (including $0$)`],
  ex: { q: R`Find the digit $A$ if the number $5A3A2$ is divisible by $9$.`, steps: [
    [R`Digit sum: $5+A+3+A+2=10+2A$.`, R`Divisibility by $9$ depends only on this.`],
    [R`$10+2A$ must be a multiple of $9$. For $0\le A\le9$ it is between $10$ and $28$, so it is $18$ or $27$.`, R`It is also even.`],
    [R`$10+2A=18$, so $A=4$.`, R`$27$ is odd and impossible.`]] },
  watch: [R`$0$ is a multiple of every number, so an alternating sum of $0$ passes the test for $11$.`],
  pr: [
    [R`What digit $d$ makes $37d4$ divisible by $11$?`, '8', R`Alternate from the right: $4-d+7-3$.`, R`$8-d$ must be a multiple of $11$. For a digit $d$ it is between $-1$ and $8$, so it is $0$ and $d=8$.`, () => first(0, d => (3704 + 10 * d) % 11 == 0)],
    [R`What is the largest three-digit number divisible by both $4$ and $9$?`, '972', R`Divisible by $36$.`, R`$36\cdot27=972$.`, () => 999 - first(0, k => (999 - k) % 36 == 0)],
    [R`The six-digit number $2A71B4$ is divisible by $9$ and $A,B$ are digits. What is the largest possible value of $A+B$?`, '13', R`The known digits add to $14$.`, R`$14+A+B$ is a multiple of $9$, so $A+B=4$ or $13$.`, () => Math.max(...tuples(2, range(0, 9)).filter(([a, b]) => (14 + a + b) % 9 == 0).map(([a, b]) => a + b))]] },

{ id: 'prime-factorization', n: 'Primes and prime factorization', c, lv: 1, src: 'Volume 1, section 5.6', amc: ['prime'], need: ['divisibility-rules'],
  why: 'Every whole number above 1 is built from primes in exactly one way. That "DNA" answers questions about divisors, squares and factorials.',
  ideas: [
    ['Break it all the way down', R`$1260=126\cdot10=2\cdot63\cdot2\cdot5=2^2\cdot3^2\cdot5\cdot7$. Any route gives the same primes in the end. $1$ is not prime, and $2$ is the only even prime.`],
    ['Test only up to the square root', R`If $n=ab$, then one of the factors is at most $\sqrt n$. To check $151$, test primes up to $12$: $2,3,5,7,11$ all fail, so $151$ is prime.`],
    ['Reading the exponents', R`$n$ is a perfect square exactly when every exponent is even, and a perfect cube when every exponent is a multiple of $3$. And $a$ divides $b$ exactly when no prime of $a$ has a larger exponent than it has in $b$.`],
    ['Primes in a factorial', R`The exponent of $3$ in $20!$: multiples of $3$ give $6$, and multiples of $9$ give $2$ more, for a total of $8$. In general $\left\lfloor\dfrac np\right\rfloor+\left\lfloor\dfrac n{p^2}\right\rfloor+\cdots$.`]],
  key: [R`A composite $n$ has a prime factor at most $\sqrt n$`, R`Exponent of $p$ in $n!$: $\left\lfloor\frac np\right\rfloor+\left\lfloor\frac n{p^2}\right\rfloor+\cdots$`, 'Perfect square: all exponents even'],
  ex: { q: R`How many zeros are at the end of $130!$?`, steps: [
    [R`Each zero needs a factor $10=2\cdot5$. There are plenty of $2$s, so count $5$s.`, 'The scarcer prime decides.'],
    [R`$\left\lfloor\frac{130}5\right\rfloor=26$, $\left\lfloor\frac{130}{25}\right\rfloor=5$, $\left\lfloor\frac{130}{125}\right\rfloor=1$.`, R`Multiples of $25$ contain a second $5$, and $125$ contains a third.`],
    [R`$26+5+1=32$ zeros.`, 'Add them.']] },
  watch: [R`$91=7\cdot13$, $51=3\cdot17$ and $119=7\cdot17$ look prime but are not.`],
  pr: [
    [R`What is the largest prime factor of $2310+210$?`, '7', R`Factor out $210$.`, R`$210\cdot12=2^3\cdot3^2\cdot5\cdot7$. The largest prime is $7$.`, () => Math.max(...divs(2520).filter(isPrime))],
    [R`What is the smallest positive integer $n$ such that $360n$ is a perfect cube?`, '75', R`$360=2^3\cdot3^2\cdot5$.`, R`We need one more $3$ and two more $5$s: $3\cdot25=75$.`, () => first(1, n => Math.round(Math.cbrt(360 * n)) ** 3 == 360 * n)],
    [R`What is the largest $k$ for which $6^k$ divides $50!$?`, '22', R`Which is scarcer, $2$ or $3$?`, R`The $3$s: $16+5+1=22$. There are more $2$s, so $k=22$.`, () => { let f = 1n; for (let i = 2n; i <= 50n; i++) f *= i; let k = 0; while (f % 6n == 0n) { f /= 6n; k++ } return k }],
    [R`How many primes are between $80$ and $110$?`, '7', R`Test by $2,3,5,7$.`, R`$83,89,97,101,103,107,109$: that is $7$.`, () => cnt(80, 110, isPrime)]] },

{ id: 'counting-divisors', n: 'Number and sum of divisors', c, lv: 2, src: 'Volume 1, section 25.3; Volume 2, chapter 23', amc: ['ndiv'], need: ['prime-factorization', 'multiplication-principle'],
  why: 'You can count the divisors of a number without listing them. Every divisor is a set of exponent choices.',
  ideas: [
    ['A divisor is a choice of exponents', R`$200=2^3\cdot5^2$. A divisor is $2^a5^b$ with $a\in\{0,1,2,3\}$ and $b\in\{0,1,2\}$. That is $4\cdot3=12$ divisors. Rule: add $1$ to each exponent and multiply.`],
    ['Special divisors: restrict the choices', R`<b>Odd</b> divisors: the exponent of $2$ must be $0$. <b>Even</b>: at least $1$. <b>Perfect squares</b>: only even exponents. Multiples of $20$: $a\ge2$ and $b\ge1$.`],
    ['Odd number of divisors', R`Divisors pair up as $d$ and $\dfrac nd$. Only a perfect square has a divisor paired with itself. So squares, and only squares, have an odd number of divisors.`],
    ['Sum of divisors', R`$(1+2+4+8)(1+5+25)$ expands into every divisor of $200$ exactly once, so their sum is $15\cdot31=465$.`]],
  key: [R`$n=p^aq^b\cdots$ has $(a+1)(b+1)\cdots$ divisors`, R`Sum of divisors: $(1+p+\cdots+p^a)(1+q+\cdots+q^b)\cdots$`, R`Product of divisors: $n^{(\text{number of divisors})/2}$`],
  ex: { q: R`How many divisors of $2^4\cdot3^5\cdot7^2$ are multiples of $42$?`, steps: [
    [R`$42=2\cdot3\cdot7$, so each exponent must be at least $1$.`, 'A multiple contains all of those primes.'],
    [R`Choices: $4$ for $2$, $5$ for $3$, $2$ for $7$.`, R`Exponents $1$ to $4$, $1$ to $5$, and $1$ to $2$.`],
    [R`$4\cdot5\cdot2=40$.`, 'Independent choices multiply.']] },
  watch: [R`Do not forget the exponent $0$: it gives divisors such as $1$.`],
  pr: [
    [R`How many positive divisors does $720$ have?`, '30', R`$720=2^4\cdot3^2\cdot5$.`, R`$5\cdot3\cdot2=30$.`, () => divs(720).length],
    [R`How many even positive divisors does $1800$ have?`, '27', R`$1800=2^3\cdot3^2\cdot5^2$.`, R`$3\cdot3\cdot3=27$.`, () => divs(1800).filter(d => d % 2 == 0).length],
    [R`What is the smallest positive integer with exactly $10$ divisors?`, '48', R`$10=10\cdot1=5\cdot2$.`, R`Exponents $(9)$ or $(4,1)$: $2^9=512$ or $2^4\cdot3=48$.`, () => first(1, n => divs(n).length == 10)],
    [R`What is the sum of the positive divisors of $180$?`, '546', R`$180=2^2\cdot3^2\cdot5$.`, R`$(1+2+4)(1+3+9)(1+5)=7\cdot13\cdot6=546$.`, () => divs(180).reduce((a, b) => a + b)]] },

{ id: 'gcd-lcm', n: 'GCD and LCM', c, lv: 1, src: 'Volume 1, section 5.7', amc: ['gcd'], need: ['prime-factorization'],
  why: 'The greatest common divisor is what two numbers share; the least common multiple is where their cycles meet.',
  ideas: [
    ['Read them from the primes', R`$72=2^3\cdot3^2$ and $60=2^2\cdot3\cdot5$. For the GCD take the <b>smaller</b> exponent of each prime: $2^2\cdot3=12$. For the LCM take the <b>larger</b>: $2^3\cdot3^2\cdot5=360$.`],
    ['The product rule', R`For two numbers, $\gcd(a,b)\cdot\text{lcm}(a,b)=ab$, because the smaller and larger exponents together are both exponents. (This does not extend to three numbers.)`],
    ['Euclid: subtract and shrink', R`$\gcd(a,b)=\gcd(b,a-b)$, since any common divisor also divides the difference. Repeating with remainders is fast: $\gcd(1071,462)=\gcd(462,147)=\gcd(147,21)=21$.`],
    ['Factor out the GCD', R`Write $a=gx$ and $b=gy$ where $x$ and $y$ share no factor. Then $\text{lcm}=gxy$. This solves "find the numbers" problems.`]],
  key: [R`$\gcd(a,b)\cdot\text{lcm}(a,b)=ab$`, R`$\gcd(a,b)=\gcd(b,\,a\bmod b)$`, 'Events with periods $a$ and $b$ coincide every $\\text{lcm}(a,b)$'],
  ex: { q: R`Two numbers have GCD $6$, LCM $210$, and sum $72$. What are they?`, steps: [
    [R`Let them be $6x$ and $6y$ with $\gcd(x,y)=1$.`, 'Pull out the common part.'],
    [R`$6xy=210$ gives $xy=35$, and $6(x+y)=72$ gives $x+y=12$.`, 'Translate each fact.'],
    [R`$x,y=5,7$, so the numbers are $30$ and $42$.`, 'Sum $12$, product $35$.']] },
  watch: ['"Same time again" problems need the LCM. "Largest equal groups" problems need the GCD.'],
  pr: [
    [R`What is $\gcd(504,180)$?`, '36', R`Factor, or use Euclid.`, R`$\gcd(504,180)=\gcd(180,144)=\gcd(144,36)=36$.`, () => gcd(504, 180)],
    [R`Three lights flash every $12$, $18$ and $30$ seconds. They flash together now. In how many seconds will all three next flash together?`, '180', R`Take the LCM.`, R`$2^2\cdot3^2\cdot5=180$.`, () => lcm(lcm(12, 18), 30)],
    [R`Two positive integers have product $1920$ and GCD $8$. What is their LCM?`, '240', R`Use the product rule.`, R`$1920\div8=240$.`, () => { for (const a of divs(1920)) if (gcd(a, 1920 / a) == 8) return lcm(a, 1920 / a) }],
    [R`For how many integers $n$ from $1$ to $100$ is $\gcd(n,n+15)>1$?`, '47', R`The GCD divides the difference.`, R`$\gcd(n,15)>1$ means $3$ or $5$ divides $n$: $33+20-6=47$.`, () => cnt(1, 100, n => gcd(n, n + 15) > 1)]] },

{ id: 'number-bases', n: 'Number bases', c, lv: 1, src: 'Volume 1, section 5.2', amc: ['base'], need: ['integer-exponents'],
  why: 'Our digits count ones, tens and hundreds only because we group by ten. Any grouping size works.',
  ideas: [
    ['Reading a number in base b', R`$243_5$ means $2\cdot5^2+4\cdot5+3=73$. The digits of base $b$ run from $0$ to $b-1$, so $7$ can never be a digit in base $5$.`],
    ['Converting into base b', R`Divide by $b$ again and again and read the remainders from last to first. For $73$ in base $6$: $73=12\cdot6+1$, $12=2\cdot6+0$, $2=0\cdot6+2$. So $73=201_6$.`],
    ['Arithmetic with carries', R`Work column by column, but carry when you reach $b$, not ten. In base $7$: $5+4=9=12_7$, so write $2$ and carry $1$.`],
    ['Number of digits', R`A number has $k$ digits in base $b$ when $b^{k-1}\le n<b^k$.`]],
  key: [R`$\overline{d_2d_1d_0}_b=d_2b^2+d_1b+d_0$`, R`$k$ digits in base $b$: $b^{k-1}\le n<b^k$`],
  ex: { q: R`In base $b$, $25_b+34_b=62_b$. What is $b$?`, steps: [
    [R`Units column: $5+4=9$, but the digit written is $2$. So $9=b+2$.`, R`One group of $b$ was carried.`],
    [R`$b=7$.`, 'Solve.'],
    [R`Check in base ten: $19+25=44$ and $62_7=44$.`, R`$25_7=19$, $34_7=25$.`]] },
  watch: ['Every digit must be smaller than the base. This often gives the smallest possible base.'],
  pr: [
    [R`What is $314_6$ in base ten?`, '118', R`Powers of $6$.`, R`$3\cdot36+6+4=118$.`, () => parseInt('314', 6)],
    [R`Write $100$ in base $4$ and give its digits as an ordinary number.`, '1210', R`Divide by $4$ repeatedly.`, R`$100=64+2\cdot16+4+0=1210_4$.`, () => +(100).toString(4)],
    [R`For which base $b$ is $121_b=100$ (base ten)?`, '9', R`$b^2+2b+1$ is a perfect square.`, R`$(b+1)^2=100$, so $b=9$.`, () => first(3, b => b * b + 2 * b + 1 == 100)],
    [R`How many positive integers have exactly $3$ digits in base $7$ and also exactly $3$ digits in base $9$?`, '262', R`Write both ranges.`, R`Base $7$: $49$ to $342$. Base $9$: $81$ to $728$. Both: $81$ to $342$, which is $262$ numbers.`, () => cnt(1, 1000, n => n.toString(7).length == 3 && n.toString(9).length == 3)]] },

{ id: 'last-digits', n: 'Units digits and last digits', c, lv: 1, src: 'Volume 1, section 5.3', amc: ['units'], need: ['integer-exponents'],
  why: 'The last digit of a sum or product depends only on the last digits you started with. So enormous powers are easy.',
  ideas: [
    ['Ignore everything else', R`The units digit of $487\cdot93$ is that of $7\cdot3=21$, which is $1$. The other digits only affect higher places.`],
    ['Powers run in cycles', R`Powers of $7$ end in $7,9,3,1$ and then repeat. All cycles have length $1$, $2$ or $4$. Digits $0,1,5,6$ never change; $4$ and $9$ alternate.`],
    ['Use the remainder modulo 4', R`For $7^{222}$: $222=4\cdot55+2$, so it ends like $7^2$, in $9$. If the remainder is $0$, use the <b>fourth</b> entry of the cycle.`],
    ['Two digits', R`For the last two digits, keep two digits at each step, or find a power that ends in $01$: $7^4=2401$, so $7^{4k}$ always ends in $01$.`]],
  key: [R`Units-digit cycles: $2,4,8,6$; $3,9,7,1$; $7,9,3,1$; $8,4,2,6$`, R`Remainder $0$ modulo $4$ means the fourth entry`],
  ex: { q: R`What is the units digit of $3^{2026}+8^{2027}$?`, steps: [
    [R`$2026=4\cdot506+2$: $3^{2026}$ ends in $9$.`, R`Cycle $3,9,7,1$.`],
    [R`$2027$ leaves remainder $3$: $8^{2027}$ ends in $2$.`, R`Cycle $8,4,2,6$.`],
    [R`$9+2=11$, so the units digit is $1$.`, 'Take the last digit once more.']] },
  watch: ['For a difference, a negative result means add 10: a number ending in $3$ minus a smaller one ending in $7$ ends in $6$.'],
  pr: [
    [R`What is the units digit of $2^{75}$?`, '8', R`$75=4\cdot18+3$.`, R`Third entry of $2,4,8,6$, which is $8$.`, () => modpow(2, 75, 10)],
    [R`What is the units digit of $1!+2!+3!+\cdots+50!$?`, '3', R`From $5!$ on, the units digit is $0$.`, R`$1+2+6+24=33$, so the units digit is $3$.`, () => sum(1, 4, fact) % 10],
    [R`What is the units digit of $7^{100}-4^{101}$?`, '7', R`Find each units digit.`, R`$7^{100}$ ends in $1$ and $4^{101}$ in $4$. $11-4=7$.`, () => ((modpow(7, 100, 10) - modpow(4, 101, 10)) % 10 + 10) % 10],
    [R`What are the last two digits of $7^{2025}$? (Enter them as a number.)`, '7', R`$7^4=2401$.`, R`$2025=4\cdot506+1$, so $7^{2025}$ ends in $01\cdot07=07$.`, () => modpow(7, 2025, 100)]] },

{ id: 'modular-arithmetic', n: 'Modular arithmetic', c, lv: 2, src: 'Volume 1, section 5.4', amc: ['mod'], need: ['divisibility-rules', 'last-digits'],
  why: 'Clock arithmetic. When only the remainder matters, you may replace any number by its remainder at any time.',
  ideas: [
    ['Congruence', R`$a\equiv b\pmod m$ means $a$ and $b$ leave the same remainder when divided by $m$, or equivalently that $m$ divides $a-b$. So $38\equiv3\pmod7$, and also $38\equiv-4\pmod7$.`],
    ['Reduce as you go', R`You may add, subtract, multiply and take powers of congruences. For $83\cdot59\pmod8$: $3\cdot3=9\equiv1$. No large product is needed.`],
    ['Negative remainders are your friends', R`$50^{100}\pmod{17}$: $50\equiv-1$, so the answer is $(-1)^{100}=1$. Look for powers that hit $1$ or $-1$.`],
    ['Division needs care', R`$6\equiv16\pmod{10}$ but $3\not\equiv8\pmod{10}$. You may cancel a factor only if it shares nothing with the modulus. Otherwise divide the modulus too: $3\equiv8\pmod5$.`]],
  key: [R`$a\equiv b\pmod m$ means $m\mid a-b$`, R`If $a\equiv b$, then $a+c\equiv b+c$, $ac\equiv bc$ and $a^n\equiv b^n$`, R`Squares are $0$ or $1$ modulo $4$, and $0$ or $1$ modulo $3$`],
  ex: { q: R`What is the remainder when $5^{80}$ is divided by $13$?`, steps: [
    [R`$5^2=25\equiv-1\pmod{13}$.`, R`Hunt for a power near a multiple of $13$.`],
    [R`$5^{80}=(5^2)^{40}\equiv(-1)^{40}=1$.`, 'An even power of $-1$.'],
    [R`The remainder is $1$.`, 'Remainders must be between $0$ and $12$.']] },
  watch: [R`Exponents are <b>not</b> reduced modulo $m$. $2^{10}\pmod7$ is not $2^{3}$ because $10\equiv3$. (Here the cycle length is $3$, so it is $2^1=2$.)`],
  pr: [
    [R`What is the remainder when $47\cdot48\cdot49$ is divided by $23$?`, '6', R`Reduce each factor first.`, R`$1\cdot2\cdot3=6$.`, () => 47 * 48 * 49 % 23],
    [R`What is the remainder when $2^{100}$ is divided by $9$?`, '7', R`$2^3\equiv-1\pmod9$.`, R`$2^{99}\equiv(-1)^{33}=-1$, so $2^{100}\equiv-2\equiv7$.`, () => modpow(2, 100, 9)],
    [R`If $n$ leaves remainder $5$ when divided by $8$, what remainder does $n^2+3n$ leave when divided by $8$?`, '0', R`Replace $n$ by $5$.`, R`$25+15=40\equiv0$.`, () => (5 * 5 + 15) % 8],
    [R`A shop opens every day except Sunday. Today is Wednesday, and starting tomorrow the owner counts the days the shop is open. How many days from today is the $100$th open day?`, '117', R`Each full week has $6$ open days.`, R`$96$ open days take $16$ weeks, or $112$ days, ending on a Wednesday. The next four are Thursday, Friday, Saturday and Monday, which takes $5$ more days. That is $117$.`, () => { let d = 3, k = 0, n = 0; while (k < 100) { n++; d = (d + 1) % 7; if (d != 0) k++ } return n }]] },

{ id: 'congruences-crt', n: 'Linear congruences and the Chinese remainder theorem', c, lv: 3, src: 'Volume 2, chapter 23', amc: ['crt', 'mod'], need: ['modular-arithmetic', 'gcd-lcm'],
  why: '"Leaves 2 when divided by 5 and 3 when divided by 7" has a systematic answer.',
  ideas: [
    ['Solving $ax\\equiv b$', R`For $5x\equiv3\pmod7$, find the inverse of $5$: $5\cdot3=15\equiv1$. Multiply by $3$: $x\equiv9\equiv2$. For small moduli you can also add the modulus to the right side until it divides: $3,10$, and $10=5\cdot2$.`],
    ['When solutions exist', R`$ax\equiv b\pmod m$ has a solution only if $\gcd(a,m)$ divides $b$. $4x\equiv3\pmod6$ is impossible, because the left side minus a multiple of $6$ is always even.`],
    ['Combining two conditions', R`Take the larger modulus and list: for $x\equiv3\pmod7$, try $3,10,17,\ldots$ until $x\equiv2\pmod5$. $17$ works. All solutions then repeat every $\text{lcm}(5,7)=35$.`],
    ['Look for a common shift', R`If $n$ leaves $4$ when divided by $5$ and $6$ when divided by $7$, then $n+1$ is divisible by both. So $n=35k-1$.`]],
  key: [R`$ax\equiv b\pmod m$ is solvable exactly when $\gcd(a,m)\mid b$`, R`If $\gcd(m,n)=1$, the two conditions have one solution modulo $mn$`],
  ex: { q: R`Find the smallest positive $n$ with $n\equiv1\pmod4$, $n\equiv2\pmod5$ and $n\equiv6\pmod7$.`, steps: [
    [R`$n\equiv6\pmod7$: $6,13,20,27,\ldots$. Those with $n\equiv2\pmod5$: $27$.`, 'Start with the largest modulus.'],
    [R`Now step by $35$: $27,62,97,\ldots$. Remainders modulo $4$: $3,2,1$.`, R`Adding $35$ keeps the first two conditions.`],
    [R`$n=97$.`, R`The next solution is $97+140$.`]] },
  watch: ['After combining two conditions, step by the LCM of their moduli.'],
  pr: [
    [R`What is the smallest positive integer $x$ with $7x\equiv4\pmod{11}$?`, '10', R`Find the inverse of $7$ modulo $11$.`, R`$7\cdot8=56\equiv1$, so $x\equiv32\equiv10$.`, () => first(1, x => 7 * x % 11 == 4)],
    [R`What is the smallest positive integer that leaves remainder $3$ when divided by $8$ and remainder $4$ when divided by $9$?`, '67', R`Look at $n+5$.`, R`$n+5$ is divisible by $72$, so $n=67$.`, () => first(1, n => n % 8 == 3 && n % 9 == 4)],
    [R`How many integers from $1$ to $1000$ leave remainder $2$ when divided by $3$, by $4$ and by $5$?`, '17', R`$n-2$ is a multiple of $60$.`, R`$2,62,\ldots,962$: that is $17$ integers.`, () => cnt(1, 1000, n => n % 3 == 2 && n % 4 == 2 && n % 5 == 2)]] },

{ id: 'fermat-euler', n: "Fermat's little theorem and Euler's theorem", c, lv: 3, src: 'Volume 2, chapter 23', amc: ['mod', 'units'], need: ['modular-arithmetic', 'counting-divisors'],
  why: 'These theorems tell you a cycle length in advance, so gigantic exponents shrink immediately.',
  ideas: [
    ['Fermat', R`If $p$ is prime and does not divide $a$, then $a^{p-1}\equiv1\pmod p$. So modulo $p$, exponents may be reduced modulo $p-1$. For $3^{100}\pmod{11}$: $3^{10}\equiv1$, so the answer is $1$.`],
    ['Why it is true', R`Multiply $1,2,\ldots,p-1$ each by $a$. Modulo $p$ you get the same numbers in a different order. So the two products are equal: $a^{p-1}(p-1)!\equiv(p-1)!$, and $(p-1)!$ can be cancelled.`],
    ["Euler's phi function", R`$\phi(n)$ counts the integers from $1$ to $n$ that share no factor with $n$. Each prime $p$ of $n$ removes a fraction $\dfrac1p$: $\phi(60)=60\cdot\dfrac12\cdot\dfrac23\cdot\dfrac45=16$.`],
    ['Euler', R`If $\gcd(a,n)=1$, then $a^{\phi(n)}\equiv1\pmod n$. This covers moduli that are not prime. The true cycle length always divides $\phi(n)$.`]],
  key: [R`$a^{p-1}\equiv1\pmod p$ when $p\nmid a$`, R`$\phi(n)=n\prod_{p\mid n}\left(1-\dfrac1p\right)$`, R`$a^{\phi(n)}\equiv1\pmod n$ when $\gcd(a,n)=1$`],
  ex: { q: R`Find the remainder when $5^{305}$ is divided by $18$.`, steps: [
    [R`$\phi(18)=18\cdot\dfrac12\cdot\dfrac23=6$, and $\gcd(5,18)=1$.`, R`So $5^6\equiv1\pmod{18}$.`],
    [R`$305=6\cdot50+5$, so $5^{305}\equiv5^5$.`, 'Reduce the exponent modulo $6$.'],
    [R`$5^2=25\equiv7$, $5^4\equiv49\equiv13$, $5^5\equiv65\equiv11$.`, 'Build up by squaring.']] },
  watch: [R`Both theorems need $a$ and the modulus to share no factor.`],
  pr: [
    [R`What is the remainder when $2^{125}$ is divided by $31$?`, '1', R`$2^5=32$.`, R`$2^5\equiv1$, and $125=5\cdot25$, so the remainder is $1$.`, () => modpow(2, 125, 31)],
    [R`What is $\phi(100)$?`, '40', R`The primes are $2$ and $5$.`, R`$100\cdot\dfrac12\cdot\dfrac45=40$.`, () => cnt(1, 100, k => gcd(k, 100) == 1)],
    [R`What is the remainder when $3^{1000}$ is divided by $17$?`, '16', R`Reduce $1000$ modulo $16$.`, R`$1000=16\cdot62+8$. $3^4=81\equiv13\equiv-4$, so $3^8\equiv16$.`, () => modpow(3, 1000, 17)]] },

{ id: 'diophantine', n: 'Diophantine equations', c, lv: 3, src: 'Volume 2, chapter 24', amc: ['dioph', 'sfft'], need: ['gcd-lcm', 'special-factorizations', 'modular-arithmetic'],
  why: 'When only integers are allowed, one equation can pin down several unknowns. Three tools do most of the work.',
  ideas: [
    ['Linear: find one, then step', R`$5x+3y=50$ has the solution $(10,0)$. Increase $y$ by $5$ and decrease $x$ by $3$ to keep the balance: $(7,5),(4,10),(1,15)$. In general, $ax+by=c$ has integer solutions exactly when $\gcd(a,b)$ divides $c$.`],
    ['Factor', R`Rewrite the equation as (something)(something) $=$ constant and list factor pairs. $x^2-y^2=21$ is $(x-y)(x+y)=1\cdot21$ or $3\cdot7$, giving $(11,10)$ and $(5,2)$.`],
    ['Use a modulus to prove impossibility', R`Squares are $0$ or $1$ modulo $4$, so a sum of two squares is never $3$ modulo $4$. Hence $x^2+y^2=2027$ has no integer solutions.`],
    ['The coin problem', R`If $a$ and $b$ share no factor, the largest total that cannot be made from $a$s and $b$s is $ab-a-b$. With $5$s and $7$s it is $23$.`]],
  key: [R`$ax+by=c$ is solvable in integers exactly when $\gcd(a,b)\mid c$`, R`From one solution, step by $\left(\frac bg,-\frac ag\right)$, $g=\gcd(a,b)$`, R`Largest impossible total: $ab-a-b$ when $\gcd(a,b)=1$`],
  ex: { q: R`In how many ways can you spend exactly $\$100$ on $\$8$ books and $\$6$ pens?`, steps: [
    [R`$8b+6p=100$ becomes $4b+3p=50$.`, R`Divide by the GCD, $2$.`],
    [R`Modulo $3$: $b\equiv50\equiv2$. So $b=2,5,8,11$.`, R`$4\equiv1\pmod3$, so $b$ alone must match.`],
    [R`$p=14,10,6,2$. That is $4$ ways.`, R`$b=14$ would make $p$ negative.`]] },
  watch: [R`In $(x-y)(x+y)=n$ both factors have the same parity. If $n\equiv2\pmod4$, there is no solution.`],
  pr: [
    [R`How many pairs of positive integers satisfy $7x+4y=100$?`, '3', R`Work modulo $4$.`, R`$7x\equiv0\pmod4$, so $x=4,8,12$, with $y=18,11,4$. That is $3$.`, () => cnt(1, 20, x => (100 - 7 * x) > 0 && (100 - 7 * x) % 4 == 0)],
    [R`What is the largest number of points that cannot be scored in a game where each score is worth $4$ or $9$ points?`, '23', R`$ab-a-b$.`, R`$36-13=23$.`, () => { let b = 0; for (const n of range(1, 200)) if (!range(0, 50).some(k => n - 9 * k >= 0 && (n - 9 * k) % 4 == 0)) b = n; return b }],
    [R`How many pairs of positive integers $(x,y)$ satisfy $x^2-y^2=96$?`, '4', R`Both factors must be even.`, R`$96=2\cdot48=4\cdot24=6\cdot16=8\cdot12$, each giving one pair: $4$.`, () => tuples(2, range(1, 60)).filter(([x, y]) => x * x - y * y == 96).length],
    [R`Positive integers satisfy $\dfrac1x+\dfrac1y=\dfrac16$ with $x\le y$. How many solutions are there?`, '5', R`Clear fractions and factor: $(x-6)(y-6)=36$.`, R`Factor pairs of $36$: $1\cdot36,2\cdot18,3\cdot12,4\cdot9,6\cdot6$. That is $5$.`, () => { let k = 0; for (const x of range(1, 100)) for (const y of range(x, 100)) if (6 * (x + y) == x * y) k++; return k }]] },
];
