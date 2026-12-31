const c = 'Probability & Statistics', S = 'Sets, Logic & Proof';
module.exports = [
{ id: 'averages', n: 'Mean, median, mode and range', c, lv: 1, src: 'Volume 1, section 26.1', amc: ['avg', 'stat'], need: ['linear-equations'],
  why: 'An average is a total in disguise. Turn averages into totals and most problems solve themselves.',
  ideas: [
    ['Mean means total', R`If $8$ numbers average $15$, their sum is $120$. When a number joins or leaves, change the sum and the count, then divide.`],
    ['Never average averages', R`$10$ students averaging $80$ and $30$ averaging $90$ give $\dfrac{800+2700}{40}=87.5$, not $85$. The bigger group pulls harder.`],
    ['Median and mode', R`The median is the middle value <b>after sorting</b>, or the mean of the two middle values. The mode is the most common value. The range is largest minus smallest.`],
    ['Distances from the mean', R`The differences from the mean always add to $0$. A score of $+6$ must be balanced by others that add to $-6$.`]],
  key: [R`Sum $=$ mean $\times$ count`, 'Sort before finding the median', 'Differences from the mean add to 0'],
  ex: { q: R`After five tests Maya's average is $84$. What must she average on the next three tests to raise it to $87$?`, steps: [
    [R`Now: $5\cdot84=420$ points. Goal: $8\cdot87=696$ points.`, 'Turn averages into totals.'],
    [R`She needs $276$ more points in $3$ tests.`, 'Subtract.'],
    [R`$276\div3=92$.`, R`Check: $5$ tests that are $3$ below are balanced by $3$ tests that are $5$ above.`]] },
  watch: ['A new number equal to the mean does not change the mean, but it can change the median.'],
  pr: [
    [R`The average of $6$ numbers is $14$. When one number is removed, the average of the rest is $12$. What number was removed?`, '24', R`Compare totals.`, R`$84-60=24$.`, () => 6 * 14 - 5 * 12],
    [R`The numbers $4,7,x,12,19$ are in increasing order, and their mean equals their median. What is $x$?`, '21/2', R`The median is $x$.`, R`$42+x=5x$, so $x=\dfrac{21}2$, which is between $7$ and $12$.`, () => solve(x => (42 + x) / 5 - x, 7, 12)],
    [R`A class of $20$ has average $75$ and another class averages $85$. Together they average $81$. How many students are in the second class?`, '30', R`Balance the distances from $81$, or use totals.`, R`$1500+85n=81(20+n)$ gives $4n=120$, so $n=30$.`, () => solve(n => (1500 + 85 * n) / (20 + n) - 81, 1, 1000)],
    [R`Five different positive integers have mean $10$ and median $8$. What is the largest possible value of the greatest one?`, '30', R`Make the others as small as possible.`, R`$1,2,8,9$ add to $20$, leaving $30$.`, () => { let m = 0; for (const [a, b] of subsets(range(1, 7), 2)) for (const d of range(9, 40)) { const e = 50 - a - b - 8 - d; if (e > d) m = Math.max(m, e) } return m }]] },

{ id: 'basic-probability', n: 'Basic probability', c, lv: 1, src: 'Volume 1, section 26.2', amc: ['prob', 'dice'], need: ['combinations'],
  why: 'Probability is counting twice: once for what you want, once for everything. Then divide.',
  ideas: [
    ['Good over total', R`If all outcomes are <b>equally likely</b>, the probability is $\dfrac{\text{good outcomes}}{\text{all outcomes}}$. It is always between $0$ and $1$.`],
    ['Equally likely matters', R`Two dice have $36$ equally likely outcomes, treating the dice as different. The sums $2$ to $12$ are not equally likely: $7$ has $6$ ways and $2$ has only $1$.`],
    ['Count both in the same way', R`For cards or committees, use combinations on top and bottom, or ordered counts on both. Never mix them.`],
    ['The opposite', R`$P(\text{not }A)=1-P(A)$. For "at least one", find the probability of none.`]],
  key: [R`$P=\dfrac{\text{good}}{\text{total}}$ for equally likely outcomes`, R`$P(\text{not }A)=1-P(A)$`],
  ex: { q: R`Three cards are drawn at random from ten cards numbered $1$ to $10$. What is the probability that the largest is $7$?`, steps: [
    [R`Total: $\dbinom{10}3=120$.`, 'Order does not matter.'],
    [R`Good: the $7$ must be drawn, plus two from $1$ to $6$: $\dbinom62=15$.`, 'The other two must be smaller.'],
    [R`$\dfrac{15}{120}=\dfrac18$.`, 'Both counts were unordered.']] },
  watch: ['When rolling two dice, (2,5) and (5,2) are different outcomes.'],
  pr: [
    [R`Two dice are rolled. What is the probability that the sum is at least $9$, as a fraction?`, '5/18', R`Count sums $9,10,11,12$.`, R`$4+3+2+1=10$ out of $36$.`, () => tuples(2, range(1, 6)).filter(([a, b]) => a + b >= 9).length / 36],
    [R`A bag has $4$ red and $6$ blue marbles. Two are drawn without replacement. What is the probability that they have different colors, as a fraction?`, '8/15', R`One of each.`, R`$\dfrac{4\cdot6}{\binom{10}2}=\dfrac{24}{45}=\dfrac8{15}$.`, () => 24 / choose(10, 2)],
    [R`A number is chosen at random from the positive divisors of $144$. What is the probability that it is a perfect square, as a fraction?`, '2/5', R`$144=2^4\cdot3^2$.`, R`$15$ divisors, of which $3\cdot2=6$ are squares: $\dfrac6{15}$.`, () => divs(144).filter(d => Number.isInteger(Math.sqrt(d))).length / divs(144).length],
    [R`Three different integers are chosen at random from $1$ to $6$. What is the probability that their sum is even, as a fraction?`, '1/2', R`Even sum: no odd numbers, or two.`, R`$1+3\cdot3=10$ of $20$.`, () => subsets(range(1, 6), 3).filter(t => (t[0] + t[1] + t[2]) % 2 == 0).length / 20]] },

{ id: 'compound-probability', n: 'Combining probabilities', c, lv: 2, src: 'Volume 1, sections 26.3 and 26.4', amc: ['indep', 'prob'], need: ['basic-probability'],
  why: 'For events that happen one after another, follow the branches: multiply along a branch, add across branches.',
  ideas: [
    ['Multiply for "and"', R`If one event does not affect the other (<b>independent</b>), $P(A\text{ and }B)=P(A)P(B)$. If it does, use the updated probability for the second step.`],
    ['Add for "or"', R`If they cannot both happen, add. If they can, subtract the overlap: $P(A)+P(B)-P(A\text{ and }B)$.`],
    ['Exactly k successes', R`Each order has the same probability, so multiply by the number of orders. Exactly $2$ heads in $5$ flips: $\dbinom52\left(\dfrac12\right)^5=\dfrac5{16}$.`],
    ['Games that may go on forever', R`Let $p$ be the probability that you win. After a full round with no winner the situation is the same as at the start. So $p=(\text{win now})+(\text{no one wins this round})\cdot p$.`]],
  key: ['AND: multiply. OR (no overlap): add', R`Exactly $k$ of $n$: $\dbinom nkp^k(1-p)^{n-k}$`],
  ex: { q: R`Ana and Ben take turns rolling a die, with Ana first. The first to roll a $6$ wins. What is the probability that Ana wins?`, steps: [
    [R`Ana wins right away with probability $\dfrac16$.`, 'First branch.'],
    [R`Both miss with probability $\dfrac56\cdot\dfrac56=\dfrac{25}{36}$, and then the game starts over.`, 'The same situation again.'],
    [R`$p=\dfrac16+\dfrac{25}{36}p$, so $\dfrac{11}{36}p=\dfrac16$ and $p=\dfrac6{11}$.`, 'Slightly over half, because going first helps.']] },
  watch: ['Drawing without replacement changes the second probability.'],
  pr: [
    [R`Three free throws are taken, each made with probability $\dfrac23$. What is the probability that exactly two are made, as a fraction?`, '4/9', R`Three orders.`, R`$3\cdot\dfrac49\cdot\dfrac13=\dfrac49$.`, () => 3 * 4 / 27],
    [R`A drawer has $5$ black and $3$ white socks. Two are taken at random. What is the probability that they match, as a fraction?`, '13/28', R`Both black or both white.`, R`$\dfrac58\cdot\dfrac47+\dfrac38\cdot\dfrac27=\dfrac{26}{56}$.`, () => (choose(5, 2) + choose(3, 2)) / choose(8, 2)],
    [R`Two players take turns flipping a fair coin, and the first to flip heads wins. What is the probability that the first player wins, as a fraction?`, '2/3', R`Set up $p=\dfrac12+\dfrac14p$.`, R`$\dfrac34p=\dfrac12$ gives $p=\dfrac23$.`, () => sum(0, 40, k => .5 * .25 ** k)],
    [R`A die is rolled $4$ times. What is the probability of getting at least one $6$, as a fraction?`, '671/1296', R`$1-P(\text{none})$.`, R`$1-\dfrac{625}{1296}=\dfrac{671}{1296}$.`, () => 1 - (5 / 6) ** 4]] },

{ id: 'expected-value', n: 'Odds and expected value', c, lv: 2, src: 'Volume 1, sections 26.5 and 26.6', amc: ['ev'], need: ['compound-probability'],
  why: 'Expected value is the long-run average result. It tells you whether a game is fair and what a fair price would be.',
  ideas: [
    ['Weighted average', R`Multiply each value by its probability and add. One die: $\dfrac{1+2+\cdots+6}6=3.5$, even though you never roll $3.5$.`],
    ['Expectations add', R`The expected value of a sum is the sum of the expected values, <b>even if</b> the parts affect each other. The expected number of heads in $20$ flips is $20\cdot\dfrac12$.`],
    ['Waiting times', R`If success has probability $p$ on each try, the expected number of tries until the first success is $\dfrac1p$. For a $6$ on a die, that is $6$ rolls.`],
    ['Odds', R`Odds of $3$ to $2$ in favor mean $3$ good outcomes for each $2$ bad ones, so the probability is $\dfrac35$.`]],
  key: [R`$E=\sum(\text{value})(\text{probability})$`, R`$E(X+Y)=E(X)+E(Y)$ always`, R`First success: $\dfrac1p$ tries on average`],
  ex: { q: R`Five people each put their name in a hat, and each draws one name at random. What is the expected number of people who draw their own name?`, steps: [
    [R`For each person, let the score be $1$ for a match and $0$ otherwise.`, 'Break the total into small pieces.'],
    [R`Each has probability $\dfrac15$ of a match, so an expected score of $\dfrac15$.`, 'By symmetry.'],
    [R`Add: $5\cdot\dfrac15=1$.`, 'The draws affect each other, but expectations still add.']] },
  watch: ['The expected value does not have to be a possible outcome.'],
  pr: [
    [R`A spinner gives $\$2$ with probability $\dfrac12$, $\$5$ with probability $\dfrac13$ and $\$14$ with probability $\dfrac16$. What is the expected amount in dollars?`, '5', R`Weighted average.`, R`$1+\dfrac53+\dfrac73=5$.`, () => 1 + 5 / 3 + 14 / 6],
    [R`Two dice are rolled. What is the expected value of the larger number (or the common value if they are equal), as a fraction?`, '161/36', R`$P(\text{max}=k)=\dfrac{2k-1}{36}$.`, R`$\dfrac{1+6+15+28+45+66}{36}=\dfrac{161}{36}$.`, () => tuples(2, range(1, 6)).reduce((s, t) => s + Math.max(...t), 0) / 36],
    [R`Eight fair coins are placed in a row at random, heads or tails. What is the expected number of neighboring pairs that show different sides, as a fraction?`, '7/2', R`There are $7$ neighboring pairs.`, R`Each differs with probability $\dfrac12$: $\dfrac72$.`, () => tuples(8, [0, 1]).reduce((s, t) => s + range(0, 6).filter(i => t[i] != t[i + 1]).length, 0) / 256]] },

{ id: 'conditional-probability', n: 'Conditional probability', c, lv: 2, src: 'Volume 2, chapter 19', amc: ['cond'], need: ['basic-probability'],
  why: 'New information shrinks the set of possibilities. Recount inside the smaller world.',
  ideas: [
    ['Shrink the total', R`$P(A\text{ given }B)=\dfrac{P(A\text{ and }B)}{P(B)}$. Outcomes outside $B$ are thrown away, so $B$ becomes the new total.`],
    ['Use a table of imaginary people', R`Suppose $1\%$ of people have an illness, and a test is right $90\%$ of the time. Out of $1000$ people: $10$ ill ($9$ test positive) and $990$ healthy ($99$ test positive). So a positive test means illness with probability only $\dfrac9{108}=\dfrac1{12}$.`],
    ['Exact wording matters', R`"The older child is a girl" and "at least one child is a girl" give different answers for two girls: $\dfrac12$ and $\dfrac13$. List the outcomes that are still possible.`]],
  key: [R`$P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$`, R`Independent: $P(A\mid B)=P(A)$`],
  ex: { q: R`Box one has $3$ gold coins and $1$ silver, and box two has $1$ gold and $2$ silver. A box is picked at random and a coin is drawn: it is gold. What is the probability that it came from box one?`, steps: [
    [R`Gold from box one: $\dfrac12\cdot\dfrac34=\dfrac38$. Gold from box two: $\dfrac12\cdot\dfrac13=\dfrac16$.`, 'Follow both branches that end in gold.'],
    [R`Total gold: $\dfrac38+\dfrac16=\dfrac{13}{24}$.`, 'This is the new, smaller world.'],
    [R`$\dfrac{3/8}{13/24}=\dfrac9{13}$.`, 'The part of it that came from box one.']] },
  watch: [R`$P(A\mid B)$ and $P(B\mid A)$ are usually very different.`],
  pr: [
    [R`Two dice are rolled and the sum is $8$. What is the probability that one of them shows a $3$, as a fraction?`, '2/5', R`List the ways to get $8$.`, R`$(2,6),(3,5),(4,4),(5,3),(6,2)$: two of five.`, () => { const w = tuples(2, range(1, 6)).filter(([a, b]) => a + b == 8); return w.filter(t => t.includes(3)).length / w.length }],
    [R`Three fair coins are flipped, and at least one shows heads. What is the probability that all three show heads, as a fraction?`, '1/7', R`Remove one outcome.`, R`$7$ outcomes remain, and one is good.`, () => 1 / 7],
    [R`Machine A makes $60\%$ of the parts and $2\%$ of its parts are bad. Machine B makes the rest, with $5\%$ bad. A part is bad. What is the probability that it came from B, as a fraction?`, '5/8', R`Imagine $1000$ parts.`, R`A: $12$ bad, B: $20$ bad. $\dfrac{20}{32}=\dfrac58$.`, () => .4 * .05 / (.4 * .05 + .6 * .02)]] },

{ id: 'geometric-probability', n: 'Geometric probability', c, lv: 2, src: 'Volume 2, chapter 19', amc: ['gprob'], need: ['basic-probability', 'composite-areas'],
  why: 'When outcomes are points on a line or in a region, compare lengths or areas instead of counting.',
  fig: fig(190, 190, 'A square with the band near its diagonal shaded, for the meeting problem', P([[20, 170], [66.7, 170], [170, 66.7], [170, 20], [123.3, 20], [20, 123.3]], 'f'), P([[20, 20], [170, 20], [170, 170], [20, 170]]), L(20, 123.3, 123.3, 20, 'h'), L(66.7, 170, 170, 66.7, 'h')),
  ideas: [
    ['Good length over total length', R`A point is chosen on a segment of length $10$. The probability that it is within $2$ of the middle is $\dfrac4{10}$.`],
    ['Two random numbers make a square', R`Let $x$ and $y$ be chosen between $0$ and $1$. Each pair is a point in a unit square. Shade the points that satisfy the condition and find the area.`],
    ['The meeting problem', R`Two friends arrive at random times in an hour and each waits $20$ minutes. They meet when $|x-y|\le20$. The two corner triangles where they miss have area $2\cdot\dfrac{40^2}2=1600$ out of $3600$, so the probability is $\dfrac59$.`]],
  key: [R`$P=\dfrac{\text{good length or area}}{\text{total}}$`, R`Two variables: draw the square`, R`$|x-y|\le d$ is a band around the diagonal`],
  ex: { q: R`Two numbers are chosen at random between $0$ and $1$. What is the probability that their sum is less than $\dfrac12$ or more than $\dfrac32$?`, steps: [
    [R`$x+y<\dfrac12$ is a corner triangle with legs $\dfrac12$: area $\dfrac18$.`, 'Draw the boundary line and see which side works.'],
    [R`$x+y>\dfrac32$ is the opposite corner, also $\dfrac18$.`, 'By symmetry.'],
    [R`Total: $\dfrac14$.`, R`The whole square has area $1$.`]] },
  watch: ['Boundary points do not matter: a line has zero area.'],
  pr: [
    [R`A point is chosen at random inside a circle with radius $6$. What is the probability that it is within $2$ of the center, as a fraction?`, '1/9', R`Compare areas.`, R`$\dfrac{4\pi}{36\pi}=\dfrac19$.`, () => 4 / 36],
    [R`Two buses each arrive at a random time in the same hour and wait $15$ minutes. What is the probability that they are at the stop at the same time at some moment, as a fraction?`, '7/16', R`$|x-y|\le15$.`, R`$1-\left(\dfrac{45}{60}\right)^2=\dfrac7{16}$.`, () => 1 - (45 / 60) ** 2],
    [R`A stick is broken at a random point. What is the probability that the longer piece is at least $3$ times as long as the shorter, as a fraction?`, '1/2', R`Where can the break be?`, R`The shorter piece is at most $\dfrac14$: within $\dfrac14$ of either end, so $\dfrac12$.`, () => cnt(0, 99999, i => { const x = (i + .5) / 1e5, s = Math.min(x, 1 - x); return 1 - s >= 3 * s }) / 1e5],
    [R`Numbers $x$ and $y$ are chosen at random between $0$ and $4$. What is the probability that $y>2x$, as a fraction?`, '1/4', R`Draw $y=2x$ in the square.`, R`The triangle has legs $4$ and $2$ and area $4$, out of $16$.`, () => poly([[0, 0], [2, 4], [0, 4]]) / 16]] },

{ id: 'sets-venn', n: 'Sets, subsets and Venn diagrams', c: S, lv: 1, src: 'Volume 1, chapter 27', amc: ['venn'], need: [],
  why: 'A set is just a collection. Its simple language makes counting and logic problems precise.',
  fig: fig(240, 140, 'Two overlapping circles labeled A and B', W('M120 28.9 A55 55 0 0 1 120 111.1 A55 55 0 0 1 120 28.9 Z', 'f'), O(83, 70, 55), O(157, 70, 55), X(52, 74, 'A'), X(178, 74, 'B'), X(93, 135, 'A and B')),
  ideas: [
    ['Words and symbols', R`$x\in A$: $x$ is in $A$. <b>Union</b> $A\cup B$: in at least one. <b>Intersection</b> $A\cap B$: in both. $A\subseteq B$: everything in $A$ is also in $B$. $\varnothing$ is the empty set. Order and repetition do not matter in a set.`],
    ['Counting subsets', R`Each element is either in or out: $2$ choices each. So a set with $n$ elements has $2^n$ subsets, including $\varnothing$ and the whole set. Leaving out the whole set gives $2^n-1$ <b>proper</b> subsets.`],
    ['Conditions on subsets', R`An element that must be included or must be left out has only one choice. Subsets of $\{1,\ldots,8\}$ containing $1$ but not $2$: $2^6=64$.`],
    ['Venn diagrams', 'Draw overlapping circles and fill in the overlap first. Each region gets exactly one number.']],
  key: [R`$n$ elements: $2^n$ subsets`, R`$|A\cup B|=|A|+|B|-|A\cap B|$`],
  ex: { q: R`How many subsets of $\{1,2,\ldots,9\}$ contain at least one even number?`, steps: [
    [R`All subsets: $2^9=512$.`, 'Each element is in or out.'],
    [R`Subsets with no even number use only $1,3,5,7,9$: $2^5=32$.`, 'Count the opposite.'],
    [R`$512-32=480$.`, 'Subtract.']] },
  watch: [R`$\varnothing$ is a subset of every set, but it is not an element of every set.`],
  pr: [
    [R`How many subsets of $\{a,b,c,d,e,f\}$ contain both $a$ and $b$?`, '16', R`Four free choices.`, R`$2^4=16$.`, () => subsets(range(1, 6)).filter(s => s.includes(1) && s.includes(2)).length],
    [R`A set has $63$ nonempty subsets. How many elements does it have?`, '6', R`Add the empty set.`, R`$2^n=64$, so $n=6$.`, () => first(1, n => 2 ** n - 1 == 63)],
    [R`$|A|=14$, $|B|=11$ and $|A\cup B|=19$. How many elements are in exactly one of the two sets?`, '13', R`Find the overlap.`, R`$|A\cap B|=6$, so $19-6=13$.`, () => 19 - (14 + 11 - 19)],
    [R`How many sets $X$ satisfy $\{1,2\}\subseteq X\subseteq\{1,2,3,4,5,6,7\}$?`, '32', R`Which elements are free?`, R`$5$ free elements: $2^5=32$.`, () => subsets(range(1, 7)).filter(s => s.includes(1) && s.includes(2)).length]] },

{ id: 'logic-statements', n: 'If-then statements and converses', c: S, lv: 1, src: 'Volume 1, sections 28.1 and 28.3', amc: ['logic'], need: ['sets-venn'],
  why: 'Careful reasoning depends on knowing what an "if" really says, and what it does not say.',
  ideas: [
    ['Four related statements', R`Start: if $P$, then $Q$. <b>Converse</b>: if $Q$, then $P$. <b>Inverse</b>: if not $P$, then not $Q$. <b>Contrapositive</b>: if not $Q$, then not $P$.`],
    ['Which are the same', R`A statement and its contrapositive are always both true or both false. "If it is a square, it is a rectangle" matches "if it is not a rectangle, it is not a square". The converse is a separate claim: not every rectangle is a square.`],
    ['If and only if', R`"$P$ if and only if $Q$" makes both claims. To prove it, prove both directions.`],
    ['Saying "not"', R`The opposite of "all birds fly" is "some bird does not fly", not "no birds fly". The opposite of "$P$ and $Q$" is "not $P$, or not $Q$".`]],
  key: ['A statement is equivalent to its contrapositive', 'A statement is not equivalent to its converse', 'Not (all) = at least one is not'],
  ex: { q: R`Every card has a letter on one side and a number on the other. You see A, K, $4$, $7$. Which must you turn over to test "if a card has a vowel, it has an even number"?`, steps: [
    [R`Turn A: a vowel must have an even number behind it.`, 'Tests the statement directly.'],
    [R`Turn $7$: an odd number must not have a vowel behind it.`, 'This is the contrapositive.'],
    [R`K and $4$ tell us nothing. Turn over A and $7$ only.`, R`An even number with a consonant does not break the rule.`]] },
  watch: ['"If you study, you pass" says nothing about people who do not study.'],
  pr: [
    [R`On an island, knights always tell the truth and liars always lie. $A$ says "$B$ is a liar." $B$ says "We are of the same type." How many of the two are knights?`, '1', R`Suppose $B$ is a knight and look for a contradiction.`, R`If $B$ is a knight, they are the same type, so $A$ is a knight, but then $B$ is a liar: contradiction. So $B$ is a liar and $A$ is a knight: $1$.`, () => { for (const [a, b] of tuples(2, [true, false])) if (a == !b && b == (a == b)) return +a + +b }],
    [R`For how many integers $n$ from $1$ to $100$ is this statement false: "if $n$ is divisible by $4$, then $n$ is divisible by $8$"?`, '13', R`It is false only when the "if" part holds and the "then" part fails.`, R`Multiples of $4$ but not $8$: $25-12=13$.`, () => cnt(1, 100, n => n % 4 == 0 && n % 8)],
    [R`Exactly one of these is true about a positive integer $n$: (i) $n$ is even, (ii) $n>10$, (iii) $n$ is a multiple of $5$. How many such $n$ are less than $20$?`, '9', R`Go through the three cases.`, R`Only even, at most $10$, not a multiple of $5$: $2,4,6,8$. Only greater than $10$: $11,13,17,19$. Only a multiple of $5$: $5$. That is $9$.`, () => cnt(1, 19, n => (n % 2 == 0) + (n > 10) + (n % 5 == 0) == 1)]] },

{ id: 'proof-contradiction', n: 'Proof by contradiction', c: S, lv: 2, src: 'Volume 1, section 28.2', amc: ['logic', 'parity'], need: ['logic-statements', 'prime-factorization'],
  why: 'To show something is true, pretend that it is false and follow the consequences until something impossible happens.',
  ideas: [
    ['The plan', 'Assume the opposite of what you want. Reason correctly. Reach a contradiction. Since your reasoning was sound, the assumption must be wrong.'],
    ['A classic: infinitely many primes', R`Suppose there were only finitely many. Multiply them all and add $1$. The result leaves remainder $1$ when divided by every prime on the list, so it has a prime factor that is not on the list. Contradiction.`],
    [R`Another: $\sqrt2$ is irrational`, R`Suppose $\sqrt2=\dfrac ab$ in lowest terms. Then $a^2=2b^2$, so $a$ is even, say $a=2k$. Then $b^2=2k^2$, so $b$ is even as well. But the fraction was in lowest terms.`],
    ['In contests', R`"Suppose it is possible, then..." quickly shows which options cannot happen. Parity is a favorite: an odd number of odd numbers never adds to an even number.`]],
  key: ['Assume the opposite, reach something impossible', 'State clearly what you assumed'],
  ex: { q: R`Show that no two integers $x,y$ satisfy $15x+21y=100$.`, steps: [
    [R`Suppose such integers exist.`, 'Assume the opposite.'],
    [R`The left side is $3(5x+7y)$, a multiple of $3$.`, 'Factor out what the terms share.'],
    [R`But $100$ is not a multiple of $3$. Contradiction, so no such integers exist.`, 'Both sides are the same number, so they cannot differ in divisibility.']] },
  watch: ['Negate the whole statement correctly. The opposite of "at most one" is "at least two".'],
  pr: [
    [R`The numbers $1$ to $10$ are written on a board. A move erases two numbers and writes their (positive or zero) difference. After $9$ moves one number remains. What is the remainder when it is divided by $2$?`, '1', R`How does a move change the parity of the sum?`, R`$a+b$ and $|a-b|$ have the same parity, so the parity of the sum never changes. $55$ is odd, so the remainder is $1$.`, () => { let a = range(1, 10); while (a.length > 1) a = [...a.slice(2), Math.abs(a[0] - a[1])]; return a[0] % 2 }],
    [R`Seven cups are upside down. A move turns over exactly $4$ cups. What is the largest number of cups that can be right side up at some moment?`, '6', R`Can the number be odd?`, R`Each move changes the count by an even number, so $7$ is impossible. $6$ can be reached: turn $4$, then turn $3$ new ones and $1$ old one.`, () => { let seen = new Set([0]), q = [0]; while (q.length) { const u = q.pop(); for (const k of range(0, 4)) if (k <= u && 4 - k <= 7 - u) { const v = u - k + 4 - k; if (!seen.has(v)) { seen.add(v); q.push(v) } } } return Math.max(...seen) }],
    [R`What is the smallest positive integer that can be written as $42x+70y$ with integers $x$ and $y$?`, '14', R`What divides both $42$ and $70$?`, R`Every value is a multiple of $14$, and $42\cdot2+70\cdot(-1)=14$.`, () => Math.min(...tuples(2, range(-20, 20)).map(([x, y]) => 42 * x + 70 * y).filter(v => v > 0))]] },

{ id: 'induction', n: 'Mathematical induction', c: S, lv: 2, src: 'Volume 1, section 28.4', amc: ['pat', 'logic'], need: ['logic-statements', 'arithmetic-series'],
  why: 'Knock over the first domino, and show that each one knocks over the next. Then all of them fall.',
  ideas: [
    ['Two steps', R`<b>Base case</b>: check the statement for the first value. <b>Inductive step</b>: assume it is true for $n=k$ and use that to prove it for $n=k+1$.`],
    ['Using the assumption', R`For sums, the sum to $k+1$ is the sum to $k$ plus one more term. Replace the first part with the formula you assumed, then simplify.`],
    ['Guess first, prove second', R`Work out small cases, spot a pattern, and then prove it by induction. Patterns can mislead: $n^2+n+41$ is prime for $n=0$ to $39$, but not for $n=40$.`]],
  key: ['Base case and inductive step: both are needed', R`Assume for $k$, prove for $k+1$`],
  ex: { q: R`Prove that $1+3+5+\cdots+(2n-1)=n^2$.`, steps: [
    [R`Base case $n=1$: $1=1^2$. True.`, 'The first domino.'],
    [R`Assume $1+3+\cdots+(2k-1)=k^2$.`, 'Suppose domino $k$ has fallen.'],
    [R`Add the next odd number: $k^2+(2k+1)=(k+1)^2$.`, R`This is exactly the statement for $k+1$.`],
    [R`So it holds for all $n\ge1$.`, 'Every domino falls.']] },
  watch: ['Without the base case the argument proves nothing.', 'A pattern that holds for many cases is still not a proof.'],
  pr: [
    [R`Let $S_n=1\cdot1!+2\cdot2!+\cdots+n\cdot n!$. Find a pattern. What is $S_6$?`, '5039', R`Compare $S_1,S_2,S_3$ with factorials.`, R`$1,5,23,\ldots$ is $(n+1)!-1$, so $S_6=7!-1=5039$.`, () => sum(1, 6, k => k * fact(k))],
    [R`What is the largest integer that divides $n^3-n$ for every positive integer $n$?`, '6', R`Factor it.`, R`$(n-1)n(n+1)$ has a multiple of $2$ and one of $3$. At $n=2$ it equals $6$.`, () => range(2, 60).reduce((g, n) => gcd(g, n ** 3 - n), 0)],
    [R`$n$ lines are drawn in the plane, no two parallel and no three through one point. Into how many regions do $10$ lines cut the plane?`, '56', R`How many new regions does line number $n$ add?`, R`Line $n$ adds $n$ regions: $1+(1+2+\cdots+10)=56$.`, () => 1 + sum(1, 10, k => k)]] },

{ id: 'pigeonhole', n: 'The pigeonhole principle', c: S, lv: 2, src: 'Volume 1, section 28.5', amc: ['pigeon'], need: ['logic-statements'],
  why: 'Put 13 people into 12 birth months and two must share. This obvious idea proves surprising things.',
  ideas: [
    ['The principle', R`If more than $n$ objects go into $n$ boxes, some box has at least $2$. More generally, with more than $kn$ objects some box has at least $k+1$.`],
    ['Think of the worst case', R`To be <b>certain</b> of a matching pair, imagine the unluckiest draws first, then add one. With socks in $4$ colors: $4$ different ones, then a $5$th must match.`],
    ['Choosing the boxes', R`This is the real skill. Boxes can be remainders, pairs that add to a number, or regions of a figure. Among any $6$ of the numbers $1$ to $10$, two add to $11$: the boxes are $\{1,10\},\{2,9\},\ldots,\{5,6\}$.`]],
  key: [R`$kn+1$ objects in $n$ boxes: some box has at least $k+1$`, 'To guarantee: worst case plus one'],
  ex: { q: R`Show that among any $5$ points in a square with side $2$, two are at most $\sqrt2$ apart.`, steps: [
    [R`Cut the square into four $1\times1$ squares.`, R`Four boxes for five points.`],
    [R`Some small square contains two of the points.`, 'Pigeonhole.'],
    [R`Two points in a unit square are at most its diagonal, $\sqrt2$, apart.`, 'That is the bound we wanted.']] },
  watch: ['Pigeonhole tells you that a box exists, but not which one.'],
  pr: [
    [R`A bag has $10$ red, $8$ blue, $5$ green and $3$ yellow marbles. How many must be drawn, without looking, to be sure of $4$ of the same color?`, '13', R`What is the worst case with no color reaching $4$?`, R`$3+3+3+3=12$, and one more makes $13$.`, () => 1 + [10, 8, 5, 3].reduce((s, x) => s + Math.min(3, x), 0)],
    [R`What is the smallest number of people that guarantees at least $5$ were born in the same month?`, '49', R`Four in each month at worst.`, R`$4\cdot12+1=49$.`, () => 4 * 12 + 1],
    [R`What is the smallest $n$ such that any $n$ integers include two whose difference is a multiple of $9$?`, '10', R`The boxes are remainders.`, R`There are $9$ remainders, so $10$ integers are needed.`, () => 9 + 1],
    [R`What is the largest number of integers you can choose from $1$ to $20$ so that no two of them add to $21$?`, '10', R`Make pairs.`, R`The pairs $\{1,20\},\ldots,\{10,11\}$ allow one from each: $10$.`, () => range(1, 20).filter(x => x > 10).length]] },

{ id: 'graph-theory', n: 'Graphs: dots and connections', c: S, lv: 2, src: 'Volume 2, chapter 25', amc: ['logic', 'comb'], need: ['combinations', 'polyhedra'],
  why: 'Friendships, handshakes, roads and maps are all dots joined by lines. A few simple facts apply to all of them.',
  fig: fig(200, 160, 'A graph with five dots and six connections', L(30, 80, 90, 20), L(30, 80, 90, 140), L(90, 20, 90, 140), L(90, 20, 165, 45), L(90, 140, 165, 115), L(165, 45, 165, 115, 'h'), D(30, 80), D(90, 20), D(90, 140), D(165, 45), D(165, 115)),
  ideas: [
    ['Degrees', R`The <b>degree</b> of a dot is the number of lines at it. Each line has two ends, so all degrees add to <b>twice</b> the number of lines. So the number of dots with odd degree is always even.`],
    ['Complete graphs and trees', R`If each pair of $n$ dots is joined, there are $\dbinom n2$ lines. A connected graph with no loops (a <b>tree</b>) has $n-1$ lines.`],
    ['Drawing without lifting your pencil', R`You can trace every line exactly once if the graph is connected and has $0$ odd dots (start and end at the same dot) or $2$ odd dots (start at one, end at the other).`],
    ['Maps', R`If a connected graph is drawn with no crossings, then $V-E+F=2$, counting the outside as a face. It is the same rule as for polyhedra.`]],
  key: [R`Sum of degrees $=2E$`, R`Tree with $n$ dots: $n-1$ lines`, 'Traceable: connected with 0 or 2 odd dots', R`Drawn flat: $V-E+F=2$`],
  ex: { q: R`Can $7$ people each shake hands with exactly $3$ of the others?`, steps: [
    [R`People are dots and handshakes are lines. Each degree would be $3$.`, 'Translate into a graph.'],
    [R`The sum of the degrees would be $21$.`, R`$7\cdot3$.`],
    [R`It must equal $2E$, an even number. So it is impossible.`, 'Every handshake is counted by two people.']] },
  watch: ['A place where two lines cross in the drawing is not a dot unless it is marked as one.'],
  pr: [
    [R`In a group of $12$ people, each is friends with exactly $5$ others. How many friendships are there?`, '30', R`Each friendship has two ends.`, R`$\dfrac{12\cdot5}2=30$.`, () => 12 * 5 / 2],
    [R`A tree has $20$ dots. How many lines does it have?`, '19', R`One fewer.`, R`$20-1=19$.`, () => 20 - 1],
    [R`A connected graph drawn without crossings has $10$ dots and $17$ lines. Into how many regions, counting the outside, does it divide the plane?`, '9', R`$V-E+F=2$.`, R`$F=2-10+17=9$.`, () => 2 - 10 + 17],
    [R`Eight teams play a tournament. Every team plays every other team once, and $19$ games have been played so far. How many games are left?`, '9', R`How many games in all?`, R`$\dbinom82=28$, so $28-19=9$.`, () => choose(8, 2) - 19]] },
];
