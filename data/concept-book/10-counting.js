const c = 'Counting';
module.exports = [
{ id: 'multiplication-principle', n: 'The multiplication principle', c, lv: 1, src: 'Volume 1, sections 25.1 and 25.2', amc: ['mult'], need: [],
  why: 'If you make one choice after another, multiply the numbers of options. Almost all counting grows from this.',
  ideas: [
    ['Counting a list', R`From $a$ to $b$ there are $b-a+1$ integers, not $b-a$. From $17$ to $53$ there are $37$.`],
    ['Multiply independent choices', R`With $4$ shirts and $3$ pants there are $4\cdot3=12$ outfits, because each shirt goes with every pair of pants.`],
    ['Draw slots', R`Draw a blank for each choice and write the number of options in it. For $3$-digit numbers: $9\cdot10\cdot10$, since the first digit cannot be $0$.`],
    ['And versus or', R`Do one thing <b>and</b> then another: multiply. Do one thing <b>or</b> another, with no overlap: add.`]],
  key: [R`Integers from $a$ to $b$: $b-a+1$`, 'AND: multiply. OR (no overlap): add'],
  ex: { q: R`How many $4$-digit numbers have all odd digits, none of them repeated?`, steps: [
    [R`Four slots, with odd digits $1,3,5,7,9$.`, 'Set up a slot for each choice.'],
    [R`$5$ choices, then $4$, then $3$, then $2$.`, 'Each used digit is no longer available.'],
    [R`$5\cdot4\cdot3\cdot2=120$.`, 'Multiply.']] },
  watch: ['Be careful with first digits: a number cannot start with 0.'],
  pr: [
    [R`How many multiples of $7$ are between $100$ and $500$?`, '57', R`First and last multiples.`, R`$7\cdot15=105$ to $7\cdot71=497$: $71-15+1=57$.`, () => cnt(100, 500, n => n % 7 == 0)],
    [R`How many license plates have $2$ different letters followed by $3$ digits (digits may repeat), using $26$ letters?`, '650000', R`Slots: $26,25,10,10,10$.`, R`$650\cdot1000=650000$.`, () => 26 * 25 * 1000],
    [R`How many even $3$-digit numbers have no digit equal to $5$?`, '360', R`Slots: first, second, last.`, R`$8\cdot9\cdot5=360$.`, () => cnt(100, 999, n => n % 2 == 0 && !digits(n).includes(5))],
    [R`Each of $6$ friends goes to one of $3$ movies. In how many ways can this happen?`, '729', R`Each friend makes a choice.`, R`$3^6=729$.`, () => tuples(6, [0, 1, 2]).length]] },

{ id: 'counting-restrictions', n: 'Restrictions and casework', c, lv: 1, src: 'Volume 1, sections 25.4 and 25.6', amc: ['mult', 'case'], need: ['multiplication-principle'],
  why: 'Real problems come with conditions. Handle the pickiest slot first, or split into cases that do not overlap.',
  ideas: [
    ['Most restricted first', R`Even $3$-digit numbers with different digits: the last digit is the picky one, and so is the first. Filling slots in the wrong order leaves you not knowing how many options are left.`],
    ['Split into cases', R`If the number of options depends on an earlier choice, split. For the problem above: last digit $0$ gives $9\cdot8=72$; last digit $2,4,6,8$ gives $4\cdot8\cdot8=256$. Total $328$.`],
    ['Good cases', 'Every outcome must be in exactly one case. If something can be in two cases, you are counting it twice.'],
    ['Organized listing', 'When numbers are small, list in a fixed order (largest first, or alphabetical). A system prevents misses.']],
  key: ['Fill the most restricted position first', 'Cases must cover everything and never overlap'],
  ex: { q: R`How many ways can you make $\$30$ from $\$10$, $\$5$ and $\$1$ bills if you use at most ten bills in all?`, steps: [
    [R`Three tens: $1$ way ($3$ bills).`, 'Split by the number of tens, the largest bill.'],
    [R`Two tens leave $\$10$ and at most $8$ bills: $5+5$, or $5$ and five $1$s ($6$ bills). $10$ ones is too many. So $2$ ways.`, 'Then go through the fives in order.'],
    [R`One ten leaves $\$20$ and at most $9$ bills: four fives, or three fives and five ones ($8$ bills). $2$ ways.`, R`Two fives need $10$ ones.`],
    [R`No tens: six fives, or five fives and five ones ($10$ bills). $2$ ways. Total: $1+2+2+2=7$.`, 'Add the cases.']] },
  watch: ['After solving by cases, test the method on a smaller version you can list by hand.'],
  pr: [
    [R`How many odd $3$-digit numbers have three different digits?`, '320', R`Last digit, then first, then middle.`, R`$5\cdot8\cdot8=320$.`, () => cnt(100, 999, n => n % 2 && new Set(digits(n)).size == 3)],
    [R`How many $3$-digit numbers have a middle digit equal to the average of the other two?`, '45', R`The first and last digits must have the same parity.`, R`First digit $1$ to $9$, and for each there are $5$ last digits of the same parity: $45$.`, () => cnt(100, 999, n => { const [a, b, k] = digits(n); return 2 * b == a + k })],
    [R`Five people sit in a row of five chairs. Ana refuses to sit at either end. How many seatings are there?`, '72', R`Seat Ana first.`, R`$3\cdot4!=72$.`, () => perms([0, 1, 2, 3, 4]).filter(p => p[0] != 0 && p[4] != 0).length],
    [R`How many positive integers less than $1000$ have digits that add to $5$?`, '21', R`Think of it as three digits, allowing leading zeros.`, R`List by the first digit $0$ to $5$: $6+5+4+3+2+1=21$.`, () => cnt(1, 999, n => dsum(n) == 5)]] },

{ id: 'permutations', n: 'Permutations and factorials', c, lv: 1, src: 'Volume 1, section 25.5', amc: ['perm', 'fact'], need: ['multiplication-principle'],
  why: 'How many orders can things go in? Lines, circles and "must sit together" problems all come from factorials.',
  ideas: [
    ['Factorial', R`$n$ different things can be lined up in $n!=n(n-1)\cdots2\cdot1$ ways. By agreement $0!=1$. Factorials cancel well: $\dfrac{10!}{8!}=10\cdot9$.`],
    ['Choosing some, in order', R`Filling $r$ ordered places from $n$ things: $n(n-1)\cdots$ for $r$ factors, or $\dfrac{n!}{(n-r)!}$.`],
    ['Together: glue them', R`Treat the group as one object, arrange, then arrange inside the group. For <b>apart</b>, seat the others first and place the special ones in the gaps, or subtract the "together" count.`],
    ['Circles', R`Around a round table only the relative order matters. Fix one person, then arrange the rest: $(n-1)!$. If the ring can also be flipped over, like a bracelet, divide by $2$ (for $n\ge3$).`]],
  key: [R`$n$ in a row: $n!$`, R`$r$ of $n$ in order: $\dfrac{n!}{(n-r)!}$`, R`Round table: $(n-1)!$`],
  ex: { q: R`Four adults and three children stand in a line, with no two children next to each other. How many ways?`, steps: [
    [R`Line up the adults: $4!=24$.`, 'Place the unrestricted people first.'],
    [R`They create $5$ gaps, including the two ends: _A_A_A_A_.`, 'At most one child can go in each gap.'],
    [R`Place three different children in different gaps: $5\cdot4\cdot3=60$.`, 'Order matters because the children are different people.'],
    [R`$24\cdot60=1440$.`, 'Multiply.']] },
  watch: ['For "no two together", with three or more people, subtracting "all together" is wrong. Use gaps.'],
  pr: [
    [R`What is $\dfrac{12!}{10!\cdot4!}$, as a fraction?`, '11/2', R`Cancel first.`, R`$\dfrac{12\cdot11}{24}=\dfrac{11}2$.`, () => fact(12) / fact(10) / 24],
    [R`From $9$ runners, in how many ways can gold, silver and bronze be given?`, '504', R`Three ordered choices.`, R`$9\cdot8\cdot7=504$.`, () => 9 * 8 * 7],
    [R`In how many ways can $6$ people sit around a round table if two of them, Max and Lea, must sit next to each other? (Rotations count as the same.)`, '48', R`Glue Max and Lea.`, R`$5$ objects in a circle: $4!=24$, times $2$ orders inside: $48$.`, () => perms([1, 2, 3, 4, 5]).filter(p => p[0] == 1 || p[4] == 1).length],
    [R`Three math books and four novels, all different, are placed on a shelf so that the math books are all together. How many ways?`, '720', R`$5$ objects, then arrange inside.`, R`$5!\cdot3!=720$.`, () => perms([0, 1, 2, 3, 4, 5, 6]).filter(p => { const i = [0, 1, 2].map(x => p.indexOf(x)); return Math.max(...i) - Math.min(...i) == 2 }).length]] },

{ id: 'combinations', n: 'Combinations', c, lv: 1, src: 'Volume 1, section 25.8', amc: ['comb'], need: ['permutations'],
  why: 'Choosing a group is different from arranging it. A committee of Ana, Ben and Cy is the same however you list them.',
  ideas: [
    ['Divide out the order', R`Choose $3$ of $8$ in order: $8\cdot7\cdot6$. Each group was counted $3!$ times, so $\dbinom83=\dfrac{8\cdot7\cdot6}{3\cdot2\cdot1}=56$.`],
    ['Choosing is also leaving out', R`$\dbinom nr=\dbinom n{n-r}$. So $\dbinom{20}{18}=\dbinom{20}2=190$.`],
    ['Build in steps', R`A team of $2$ boys from $5$ and $3$ girls from $6$: $\dbinom52\cdot\dbinom63=200$.`],
    ['Geometry counts', R`Two points make a segment, three points not in a line make a triangle, two horizontal and two vertical lines make a rectangle. Each question becomes "choose".`]],
  key: [R`$\dbinom nr=\dfrac{n!}{r!(n-r)!}$`, R`$\dbinom nr=\dbinom n{n-r}$`, 'Order matters: permutation. Order does not: combination'],
  ex: { q: R`How many rectangles are in a grid $5$ squares wide and $3$ squares tall?`, steps: [
    [R`There are $6$ vertical and $4$ horizontal lines.`, 'One more line than squares in each direction.'],
    [R`A rectangle is two vertical and two horizontal lines: $\dbinom62\cdot\dbinom42$.`, 'Choose its sides.'],
    [R`$15\cdot6=90$.`, 'Every rectangle is counted exactly once.']] },
  watch: ['Ask: would swapping two of my choices give a different result? If not, use combinations.'],
  pr: [
    [R`In how many ways can a committee of $4$ be chosen from $10$ people?`, '210', R`$\dbinom{10}4$.`, R`$\dfrac{10\cdot9\cdot8\cdot7}{24}=210$.`, () => subsets(range(1, 10), 4).length],
    [R`At a party everyone shakes hands with everyone else once, for $66$ handshakes. How many people are there?`, '12', R`$\dbinom n2=66$.`, R`$n(n-1)=132$, so $n=12$.`, () => first(2, n => choose(n, 2) == 66)],
    [R`Six points are on one line and four are on a parallel line. How many triangles have their corners at three of these points?`, '96', R`Two from one line and one from the other.`, R`$\dbinom62\cdot4+6\cdot\dbinom42=60+36=96$.`, () => { const p = [...range(1, 6).map(x => [x, 0]), ...range(1, 4).map(x => [x, 1])]; return subsets(p, 3).filter(t => poly(t) > 0).length }],
    [R`A club has $5$ boys and $4$ girls. How many teams of $3$ have at least one boy and at least one girl?`, '70', R`Two cases, or subtract.`, R`$\dbinom93-\dbinom53-\dbinom43=84-10-4=70$.`, () => subsets(range(1, 9), 3).filter(t => t.some(x => x < 6) && t.some(x => x > 5)).length]] },

{ id: 'complementary-counting', n: 'Counting what you do not want', c, lv: 1, src: 'Volume 1, section 25.7', amc: ['compl'], need: ['counting-restrictions'],
  why: 'Sometimes the opposite is much easier to count. Then subtract from the total.',
  ideas: [
    ['Total minus bad', R`"At least one" is the usual signal. The opposite is "none", which is one easy case instead of many.`],
    ['State the opposite exactly', R`The opposite of "at least two" is "zero or one". The opposite of "all different" is "some two equal", which includes three equal.`],
    ['Example', R`$4$-digit numbers with at least one $7$: there are $9000$ in all, and $8\cdot9\cdot9\cdot9=5832$ with no $7$, leaving $3168$.`]],
  key: ['Wanted = total − unwanted', R`Opposite of "at least one" is "none"`],
  ex: { q: R`How many $5$-letter strings of A, B, C contain at least two A's?`, steps: [
    [R`Total: $3^5=243$.`, 'All strings.'],
    [R`No A: $2^5=32$. Exactly one A: $5\cdot2^4=80$.`, R`The opposite of "at least two" has two cases.`],
    [R`$243-32-80=131$.`, 'Subtract the unwanted.']] },
  watch: ['Make sure your total and your unwanted set are counted in the same way (both ordered or both unordered).'],
  pr: [
    [R`How many $3$-digit numbers contain at least one even digit?`, '775', R`The opposite: all digits odd.`, R`$900-125=775$.`, () => cnt(100, 999, n => digits(n).some(d => d % 2 == 0))],
    [R`A coin is flipped $8$ times. How many sequences have at least $2$ heads?`, '247', R`Subtract $0$ and $1$ heads.`, R`$256-1-8=247$.`, () => tuples(8, [0, 1]).filter(t => t.filter(x => x).length >= 2).length],
    [R`From $6$ married couples, in how many ways can $3$ people be chosen so that no two are married to each other?`, '160', R`Total minus those with a couple, or choose couples first.`, R`Total $\dbinom{12}3=220$. With a couple: $6\cdot10=60$. That leaves $160$.`, () => subsets(range(0, 11), 3).filter(t => new Set(t.map(x => x >> 1)).size == 3).length]] },

{ id: 'arrangements-repeats', n: 'Arrangements with repeated items', c, lv: 2, src: 'Volume 1, sections 25.8 and 25.9', amc: ['perm', 'path'], need: ['permutations', 'combinations'],
  why: 'If some objects are identical, swapping them changes nothing. Divide by the number of invisible swaps.',
  fig: fig(240, 170, 'A grid with one shortest path from the lower left to the upper right corner', ...range(0, 4).map(i => L(30 + 45 * i, 15, 30 + 45 * i, 150)), ...range(0, 3).map(j => L(30, 15 + 45 * j, 210, 15 + 45 * j)), W('M30 150 L75 150 L75 105 L165 105 L165 60 L165 15 L210 15', 'h'), D(30, 150), D(210, 15)),
  ideas: [
    ['Divide by the repeats', R`BANANA has $6$ letters with three A's and two N's: $\dfrac{6!}{3!\,2!}=60$ arrangements.`],
    ['Or choose places', R`The same count: choose $3$ places for the A's, then $2$ of the remaining $3$ for the N's: $\dbinom63\dbinom32=60$.`],
    ['Grid paths are words', R`A shortest path $4$ right and $3$ up is an arrangement of RRRRUUU, so there are $\dbinom73=35$. To force the path through a point, multiply the counts for the two halves.`],
    ['Label the corners', R`If the grid has holes, write at each corner the number of ways to reach it: the sum of the numbers to its left and below.`]],
  key: [R`$\dfrac{n!}{a!\,b!\,c!\cdots}$ with repeats $a,b,c,\ldots$`, R`Paths $m$ right and $n$ up: $\dbinom{m+n}m$`],
  ex: { q: R`How many arrangements of LEVEL have the two L's apart?`, steps: [
    [R`Total: $\dfrac{5!}{2!\,2!}=30$.`, R`Two L's and two E's.`],
    [R`L's together: glue LL, then arrange LL, E, V, E: $\dfrac{4!}{2!}=12$.`, R`The E's still repeat.`],
    [R`$30-12=18$.`, 'Total minus together.']] },
  watch: ['When you glue identical letters, there is no extra factor for arranging them inside.'],
  pr: [
    [R`How many arrangements are there of the letters in COMMITTEE?`, '45360', R`$9$ letters; M, T and E each appear twice.`, R`$\dfrac{9!}{2!2!2!}=\dfrac{362880}8=45360$.`, () => fact(9) / 8],
    [R`How many shortest paths go from $(0,0)$ to $(5,4)$, moving right or up one unit at a time, and pass through $(2,2)$?`, '60', R`Two parts.`, R`$\dbinom42\cdot\dbinom52=6\cdot10=60$.`, () => { const w = (x, y) => x < 0 || y < 0 ? 0 : x + y == 0 ? 1 : w(x - 1, y) + w(x, y - 1); return w(2, 2) * w(3, 2) }],
    [R`How many different $6$-digit numbers use the digits $1,1,2,2,2,3$?`, '60', R`Divide by the repeats.`, R`$\dfrac{720}{2\cdot6}=60$.`, () => new Set(perms([1, 1, 2, 2, 2, 3]).map(p => p.join(''))).size]] },

{ id: 'binomial-theorem', n: 'The binomial theorem', c, lv: 2, src: 'Volume 1, section 25.10; Volume 2, chapter 15', amc: ['binom'], need: ['combinations', 'integer-exponents'],
  why: 'Expanding a big power by hand is hopeless, but each coefficient is just a counting problem.',
  ideas: [
    ['Why combinations appear', R`$(x+y)^5$ is five brackets multiplied. To get $x^3y^2$, choose which $2$ of the $5$ brackets supply the $y$: $\dbinom52=10$ ways.`],
    ['The theorem', R`$(x+y)^n=\dbinom n0x^n+\dbinom n1x^{n-1}y+\cdots+\dbinom nny^n$. The exponents in each term add to $n$.`],
    ['Finding one term', R`Write the general term $\dbinom nr(\text{first})^{n-r}(\text{second})^r$, including signs and coefficients, and find the $r$ that gives the power you want.`],
    ['Plug in to get sums', R`Setting all variables to $1$ gives the sum of the coefficients. For $(3x-1)^6$ that is $2^6=64$. With $x=y=1$ you learn $\dbinom n0+\cdots+\dbinom nn=2^n$.`]],
  key: [R`Term $r$: $\dbinom nrx^{n-r}y^r$`, R`$\sum_r\dbinom nr=2^n$`, R`Sum of coefficients: set variables to $1$`],
  ex: { q: R`Find the constant term of $\left(2x^2-\dfrac1x\right)^9$.`, steps: [
    [R`General term: $\dbinom9r(2x^2)^{9-r}\left(-\dfrac1x\right)^r$.`, 'Write it with everything included.'],
    [R`Power of $x$: $2(9-r)-r=18-3r$. It is $0$ when $r=6$.`, 'A constant term has no $x$.'],
    [R`$\dbinom96\cdot2^3\cdot(-1)^6=84\cdot8=672$.`, 'Do not forget the coefficient and the sign.']] },
  watch: [R`$(2x)^3$ is $8x^3$. Coefficients inside are raised to the power as well.`],
  pr: [
    [R`What is the coefficient of $x^4$ in $(x+3)^6$?`, '135', R`$r=2$.`, R`$\dbinom62\cdot9=135$.`, () => 15 * 9],
    [R`What is the coefficient of $x^3y^4$ in $(2x-y)^7$?`, '280', R`Keep the $2^3$.`, R`$\dbinom74\cdot8\cdot1=280$.`, () => choose(7, 4) * 8],
    [R`What is the sum of the coefficients of $(x^2-3x+4)^5$?`, '32', R`Set $x=1$.`, R`$2^5=32$.`, () => { let p = [1]; for (let i = 0; i < 5; i++) { const q = Array(p.length + 2).fill(0); p.forEach((a, k) => { q[k] += 4 * a; q[k + 1] -= 3 * a; q[k + 2] += a }); p = q } return p.reduce((a, b) => a + b) }],
    [R`What are the last three digits of $11^{10}$?`, '601', R`$(1+10)^{10}$.`, R`$1+10\cdot10+45\cdot100+\cdots$. The rest are multiples of $1000$: $1+100+4500=4601$, so $601$.`, () => modpow(11, 10, 1000)]] },

{ id: 'pascal-identities', n: "Pascal's triangle and its identities", c, lv: 2, src: 'Volume 2, chapter 15', amc: ['symc', 'binom'], need: ['binomial-theorem'],
  why: 'Many sums of binomial coefficients can be done with no algebra: count the same thing in two ways.',
  ideas: [
    ["Pascal's rule", R`$\dbinom nr=\dbinom{n-1}{r-1}+\dbinom{n-1}r$. A group of $r$ either includes a particular person or does not.`],
    ['Hockey stick', R`$\dbinom rr+\dbinom{r+1}r+\cdots+\dbinom nr=\dbinom{n+1}{r+1}$. Sort the groups of $r+1$ by their largest member.`],
    ['Alternating sums', R`$\dbinom n0-\dbinom n1+\dbinom n2-\cdots=0$ for $n\ge1$. So sets have as many even-sized subsets as odd-sized ones: $2^{n-1}$ each.`],
    ['Vandermonde', R`$\dbinom m0\dbinom nr+\dbinom m1\dbinom n{r-1}+\cdots=\dbinom{m+n}r$: choose from two groups at once. In particular $\sum\dbinom nk^2=\dbinom{2n}n$.`]],
  key: [R`$\dbinom nr+\dbinom n{r+1}=\dbinom{n+1}{r+1}$`, R`Hockey stick: $\sum_{k=r}^n\dbinom kr=\dbinom{n+1}{r+1}$`, R`$\sum_k\dbinom nk^2=\dbinom{2n}n$`],
  ex: { q: R`Evaluate $1\cdot\dbinom81+2\cdot\dbinom82+\cdots+8\cdot\dbinom88$.`, steps: [
    [R`$k\dbinom8k$ counts committees of $k$ people from $8$, with one member as chair.`, 'Look for a story that matches the formula.'],
    [R`Count another way: choose the chair first ($8$ ways), then any subset of the other $7$ ($2^7$ ways).`, 'The same committees in a different order.'],
    [R`$8\cdot128=1024$.`, 'Two counts of the same thing must agree.']] },
  watch: [R`The top row of Pascal's triangle is row $0$.`],
  pr: [
    [R`Evaluate $\dbinom33+\dbinom43+\dbinom53+\cdots+\dbinom{10}3$.`, '330', R`Hockey stick.`, R`$\dbinom{11}4=330$.`, () => sum(3, 10, k => choose(k, 3))],
    [R`How many subsets of a set with $9$ elements have an odd number of elements?`, '256', R`Half of all subsets.`, R`$2^8=256$.`, () => subsets(range(1, 9)).filter(s => s.length % 2).length],
    [R`Evaluate $\dbinom50^2+\dbinom51^2+\cdots+\dbinom55^2$.`, '252', R`Vandermonde.`, R`$\dbinom{10}5=252$.`, () => sum(0, 5, k => choose(5, k) ** 2)],
    [R`If $\dbinom{12}5+\dbinom{12}6=\dbinom n6$, what is $n$?`, '13', R`Pascal's rule.`, R`$n=13$.`, () => first(7, n => choose(n, 6) == choose(12, 5) + choose(12, 6))]] },

{ id: 'stars-and-bars', n: 'Stars and bars', c, lv: 2, src: 'Volume 2, chapter 17', amc: ['stars'], need: ['arrangements-repeats'],
  why: 'Sharing identical items among different people looks hard until you turn it into a word made of stars and bars.',
  fig: fig(300, 60, 'Seven stars split by two bars into groups of 3, 0 and 4', X(20, 38, '★ ★ ★'), L(100, 15, 100, 48, 'h'), L(125, 15, 125, 48, 'h'), X(145, 38, '★ ★ ★ ★')),
  ideas: [
    ['The picture', R`Give $7$ identical cookies to $3$ children: write $7$ stars and $2$ bars. The bars separate the shares. Any arrangement works, so $\dbinom92=36$ ways.`],
    ['The rule', R`The number of solutions of $x_1+x_2+\cdots+x_k=n$ in <b>nonnegative</b> integers is $\dbinom{n+k-1}{k-1}$.`],
    ['Everyone gets at least one', R`Hand out one each first, then share the rest: $\dbinom{n-1}{k-1}$ solutions in <b>positive</b> integers. Any lower limits work in the same way.`],
    ['At most', R`For $x_1+x_2+x_3\le n$, add an extra variable that collects the leftovers and use equality. For upper limits on one variable, subtract the cases that break the limit.`]],
  key: [R`Nonnegative: $\dbinom{n+k-1}{k-1}$`, R`Positive: $\dbinom{n-1}{k-1}$`],
  ex: { q: R`In how many ways can $12$ identical pencils be given to $4$ students if each gets at least $1$ and Kim gets at least $3$?`, steps: [
    [R`First hand out the required $1+1+1+3=6$ pencils.`, 'Meet the lower limits first.'],
    [R`$6$ pencils remain with no conditions: $6$ stars and $3$ bars.`, 'Four students need three bars.'],
    [R`$\dbinom93=84$.`, 'Choose where the bars go.']] },
  watch: ['Stars and bars needs identical items and different receivers. Different items are given out by the multiplication principle.'],
  pr: [
    [R`How many solutions in nonnegative integers does $a+b+c+d=8$ have?`, '165', R`$8$ stars, $3$ bars.`, R`$\dbinom{11}3=165$.`, () => tuples(3, range(0, 8)).filter(t => t[0] + t[1] + t[2] <= 8).length],
    [R`A shop sells $5$ kinds of bagels. How many different boxes of $6$ bagels are possible?`, '210', R`Only the number of each kind matters.`, R`$\dbinom{10}4=210$.`, () => tuples(4, range(0, 6)).filter(t => t.reduce((a, b) => a + b) <= 6).length],
    [R`How many triples of positive integers satisfy $x+y+z=11$?`, '45', R`Hand out one each first.`, R`$\dbinom{10}2=45$.`, () => tuples(3, range(1, 11)).filter(([x, y, z]) => x + y + z == 11).length],
    [R`How many triples of nonnegative integers satisfy $x+y+z\le6$?`, '84', R`Add a variable for the leftovers.`, R`$x+y+z+w=6$ has $\dbinom93=84$ solutions.`, () => tuples(3, range(0, 6)).filter(([x, y, z]) => x + y + z <= 6).length]] },

{ id: 'inclusion-exclusion', n: 'Inclusion and exclusion', c, lv: 2, src: 'Volume 1, section 27.3; Volume 2, chapter 17', amc: ['pie', 'venn'], need: ['combinations'],
  why: 'When groups overlap, adding them counts the shared members twice. Correct step by step.',
  fig: fig(260, 180, 'Three overlapping circles', O(100, 70, 55), O(160, 70, 55), O(130, 118, 55), X(66, 58, 'A'), X(182, 58, 'B'), X(125, 158, 'C')),
  ideas: [
    ['Two groups', R`$|A\text{ or }B|=|A|+|B|-|A\text{ and }B|$. The overlap was counted twice, so remove it once.`],
    ['Three groups', R`Add the singles, subtract the pairs, add back the triple: someone in all three was added $3$ times and subtracted $3$ times, and must be counted once.`],
    ['Venn diagrams: fill from the middle', 'When given counts, start with the region in all three circles and work outward.'],
    ['Derangements', R`Orders where <b>nobody</b> is in their own place: $n!\left(1-\dfrac1{1!}+\dfrac1{2!}-\cdots\pm\dfrac1{n!}\right)$. The values for $n=3,4,5$ are $2,9,44$.`]],
  key: [R`$|A\cup B|=|A|+|B|-|A\cap B|$`, R`Three sets: singles $-$ pairs $+$ triple`, R`Derangements: $D_3=2,\ D_4=9,\ D_5=44$`],
  ex: { q: R`How many integers from $1$ to $300$ are divisible by none of $2$, $3$ and $5$?`, steps: [
    [R`Singles: $150+100+60=310$.`, R`Multiples of $2$, of $3$, of $5$.`],
    [R`Pairs: multiples of $6,10,15$: $50+30+20=100$. Triple: multiples of $30$: $10$.`, 'Overlaps are multiples of the LCM.'],
    [R`Divisible by at least one: $310-100+10=220$. None: $300-220=80$.`, 'Subtract from the total at the end.']] },
  watch: ['"Like tea and coffee" usually includes those who like all three. "Only tea and coffee" does not.'],
  pr: [
    [R`In a class of $30$, $18$ play a sport, $15$ play an instrument, and $4$ do neither. How many do both?`, '7', R`How many do at least one?`, R`$26$ do at least one, so $18+15-26=7$.`, () => 18 + 15 - 26],
    [R`How many integers from $1$ to $1000$ are perfect squares or perfect cubes?`, '38', R`Sixth powers are both.`, R`$31+10-3=38$.`, () => cnt(1, 1000, n => Math.round(Math.sqrt(n)) ** 2 == n || Math.round(Math.cbrt(n)) ** 3 == n)],
    [R`Four letters are put in four addressed envelopes at random. In how many ways is every letter in a wrong envelope?`, '9', R`Derangements.`, R`$24-24+12-4+1=9$.`, () => perms([0, 1, 2, 3]).filter(p => p.every((x, i) => x != i)).length],
    [R`How many $5$-letter strings of A, B, C use all three letters?`, '150', R`Subtract strings missing a letter, then correct.`, R`$243-3\cdot32+3\cdot1=150$.`, () => tuples(5, [0, 1, 2]).filter(t => new Set(t).size == 3).length]] },

{ id: 'counting-recursion', n: 'Counting with recursion', c, lv: 2, src: 'Volume 2, chapter 17', amc: ['recur', 'path'], need: ['recursive-sequences', 'counting-restrictions'],
  why: 'If a big case is built from smaller ones, find the link and let the numbers build themselves.',
  ideas: [
    ['Ask about the last step', R`Climbing $n$ stairs by $1$ or $2$ at a time: the last step was a $1$ (from stair $n-1$) or a $2$ (from stair $n-2$). So $S_n=S_{n-1}+S_{n-2}$ with $S_1=1$, $S_2=2$.`],
    ['Track the ending', R`For strings with "no two A's in a row", sort by last letter. A string ending in A must come after one not ending in A. Keep a small table with one column for each kind of ending.`],
    ['Doubling plus one', R`For the Tower of Hanoi, move the top $n-1$ disks, then the largest, then the $n-1$ again: $H_n=2H_{n-1}+1$, so $H_n=2^n-1$.`],
    ['Always check small cases', R`Work out $n=1,2,3$ by hand and compare them with your recursion before trusting it.`]],
  key: ['Split by the last (or first) step', 'A recursion needs starting values', R`Hanoi: $2^n-1$ moves`],
  ex: { q: R`How many strings of $8$ letters, each A or B, have no two A's next to each other?`, steps: [
    [R`Let $a_n$ be the number of good strings of length $n$. Ending in B: any good string of length $n-1$.`, 'Split by the last letter.'],
    [R`Ending in A: it must end in BA, after any good string of length $n-2$.`, R`The letter before an A must be B.`],
    [R`$a_n=a_{n-1}+a_{n-2}$ with $a_1=2$, $a_2=3$: $2,3,5,8,13,21,34,55$. So $55$.`, 'Fibonacci again.']] },
  watch: ['Your cases for the last step must cover everything and not overlap.'],
  pr: [
    [R`In how many ways can you climb $10$ stairs taking $1$ or $2$ stairs at a time?`, '89', R`Fibonacci, starting $1,2$.`, R`$1,2,3,5,8,13,21,34,55,89$.`, () => { const s = n => n < 0 ? 0 : n == 0 ? 1 : s(n - 1) + s(n - 2); return s(10) }],
    [R`In how many ways can you climb $7$ stairs taking $1$, $2$ or $3$ stairs at a time?`, '44', R`Each term is the sum of the previous three.`, R`$1,2,4,7,13,24,44$.`, () => { const s = n => n < 0 ? 0 : n == 0 ? 1 : s(n - 1) + s(n - 2) + s(n - 3); return s(7) }],
    [R`How many strings of $6$ letters from A, B, C have no two A's in a row?`, '448', R`$a_n=2a_{n-1}+2a_{n-2}$.`, R`$3,8,22,60,164,448$.`, () => tuples(6, 'ABC'.split('')).filter(t => !t.join('').includes('AA')).length]] },

{ id: 'generating-functions', n: 'Generating functions', c, lv: 3, src: 'Volume 2, chapter 17', amc: ['stars', 'comb', 'binom'], need: ['binomial-theorem', 'geometric-series', 'stars-and-bars'],
  why: 'Put the choices in the exponents. Multiplying polynomials then does the counting for you.',
  ideas: [
    ['Exponents add', R`A die is $x+x^2+x^3+x^4+x^5+x^6$. In the square of it, the coefficient of $x^7$ counts the ways two dice add to $7$: $6$.`],
    ['One factor per item', R`Choosing $0$, $1$ or $2$ apples and any even number of pears: $(1+x+x^2)(1+x^2+x^4+\cdots)$. The coefficient of $x^n$ is the number of ways to take $n$ fruits.`],
    ['Close up the series', R`$1+x+x^2+\cdots=\dfrac1{1-x}$ and $\dfrac1{(1-x)^k}=\sum\dbinom{n+k-1}{k-1}x^n$. That is stars and bars. Factors often cancel and leave something simple.`]],
  key: [R`$\dfrac1{1-x}=1+x+x^2+\cdots$`, R`Coefficient of $x^n$ in $\dfrac1{(1-x)^k}$: $\dbinom{n+k-1}{k-1}$`, R`$1+x+\cdots+x^m=\dfrac{1-x^{m+1}}{1-x}$`],
  ex: { q: R`In how many ways can you choose $10$ pieces of fruit with an even number of apples, at most $1$ banana, and any number of cherries?`, steps: [
    [R`Factors: $\dfrac1{1-x^2}$, $1+x$, $\dfrac1{1-x}$.`, 'One factor for each fruit.'],
    [R`$\dfrac{1+x}{(1-x)(1+x)(1-x)}=\dfrac1{(1-x)^2}$.`, R`$1-x^2=(1-x)(1+x)$ cancels.`],
    [R`The coefficient of $x^{10}$ is $\dbinom{11}1=11$.`, R`Use the formula with $k=2$.`]] },
  watch: ['Multiplying the factors is only valid when the choices do not affect each other.'],
  pr: [
    [R`What is the coefficient of $x^{12}$ in $\dfrac1{(1-x)^3}$?`, '91', R`$\dbinom{n+2}2$.`, R`$\dbinom{14}2=91$.`, () => sum(0, 12, a => 12 - a + 1)],
    [R`What is the coefficient of $x^5$ in $(1+x+x^2)^4$?`, '16', R`By symmetry it equals the coefficient of $x^3$.`, R`For $x^3$: $1+1+1$ in $4$ ways, or $2+1$ in $12$ ways: $16$.`, () => tuples(4, [0, 1, 2]).filter(t => t.reduce((a, b) => a + b) == 5).length],
    [R`Three dice are rolled. In how many ways do they add to $10$?`, '27', R`Stars and bars, then subtract dice above $6$.`, R`$\dbinom92-3\dbinom32=36-9=27$.`, () => tuples(3, range(1, 6)).filter(t => t[0] + t[1] + t[2] == 10).length]] },
];
