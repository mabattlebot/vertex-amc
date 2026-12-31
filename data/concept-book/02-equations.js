const c = 'Equations & Word Problems';
module.exports = [
{ id: 'linear-equations', n: 'Linear equations', c, lv: 1, src: 'Volume 1, sections 3.1 and 3.2', amc: ['lin'], need: [],
  why: 'Most contest algebra ends in a linear equation. Solving one quickly and without slips is the skill everything else leans on.',
  ideas: [
    ['Keep the scale balanced', R`An equation is a balanced scale: do the same thing to both sides and it stays balanced. The plan is always the same. Gather the unknowns on one side, gather the numbers on the other, then divide by the coefficient.`],
    ['Clear fractions first', R`For $\dfrac x3+\dfrac x4=14$, multiply everything by $12$: $4x+3x=168$, so $x=24$. One multiplication removes all the fractions at once.`],
    ['Some equations only look nonlinear', R`$\dfrac{x+6}{x}=4$ becomes linear when both sides are multiplied by $x$: $x+6=4x$, so $x=2$. Letters used as constants behave like numbers too: $ax+b=c$ gives $x=\dfrac{c-b}a$ when $a\ne0$.`]],
  key: [R`$ax+b=c$ has the solution $x=\dfrac{c-b}{a}$ when $a\ne0$`, 'Multiply through by the common denominator to clear fractions'],
  ex: { q: R`Solve $\dfrac{2x-1}{3}=\dfrac{x+5}{4}+1$.`, steps: [
    [R`Multiply every term by $12$: $4(2x-1)=3(x+5)+12$.`, R`$12$ is the least common multiple of $3$ and $4$. The lone $1$ must be multiplied too.`],
    [R`Expand: $8x-4=3x+27$.`, 'Clear the parentheses before moving terms.'],
    [R`$5x=31$, so $x=\dfrac{31}5$.`, 'Unknowns left, numbers right, divide.']] },
  watch: ['When you multiply to clear fractions, multiply every term, including whole numbers.', R`If you multiplied by an expression with $x$ in it, check that your answer does not make a denominator $0$.`],
  pr: [
    [R`Solve $5(x-3)=2x+12$.`, '9', R`Expand, then gather the $x$ terms.`, R`$5x-15=2x+12$, so $3x=27$ and $x=9$.`, () => solve(x => 5 * (x - 3) - 2 * x - 12, -100, 100)],
    [R`Solve $\dfrac x2-\dfrac x5=9$.`, '30', R`Multiply by $10$.`, R`$5x-2x=90$, so $x=30$.`, () => solve(x => x / 2 - x / 5 - 9, -500, 500)],
    [R`If $\dfrac{3y+2}{y-1}=4$, what is $y$?`, '6', R`Multiply both sides by $y-1$.`, R`$3y+2=4y-4$, so $y=6$.`, () => solve(y => 3 * y + 2 - 4 * (y - 1), -100, 100)]] },

{ id: 'systems', n: 'Systems of equations', c, lv: 1, src: 'Volume 1, section 3.3; Volume 2, chapter 13', amc: ['sys'], need: ['linear-equations'],
  why: 'Two unknowns need two facts. Choosing the right way to combine the facts is often the whole problem.',
  ideas: [
    ['Substitution and elimination', R`<b>Substitution</b>: solve one equation for a variable and plug it into the other. Best when a coefficient is $1$. <b>Elimination</b>: scale the equations so one variable has opposite coefficients, then add. Best otherwise.`],
    ['Look at the whole system first', R`If the equations share a pattern, combine all of them before solving. From $x+y=7$, $y+z=9$, $z+x=12$, adding gives $2(x+y+z)=28$, so $x+y+z=14$. Subtract each equation from that to read off $z=7$, $x=5$, $y=2$.`],
    ['Zero, one, or infinitely many', R`Each equation $ax+by=c$ is a line. Lines crossing once give one solution. Parallel lines give none: elimination ends in nonsense such as $0=3$. The same line twice gives infinitely many: elimination ends in $0=0$.`],
    ['Products can be combined too', R`If you know $xy$, $yz$ and $zx$, multiply all three: the result is $(xyz)^2$. Divide its root by each product to get the variables.`]],
  key: [R`Pairwise sums: add them all to get $2(x+y+z)$`, R`Pairwise products: multiply them all to get $(xyz)^2$`, R`No solution when $\dfrac{a_1}{a_2}=\dfrac{b_1}{b_2}\ne\dfrac{c_1}{c_2}$`],
  ex: { q: R`Solve $3x+2y=16$ and $5x-3y=14$.`, steps: [
    [R`Multiply the first by $3$ and the second by $2$: $9x+6y=48$, $10x-6y=28$.`, R`This makes the $y$ coefficients $+6$ and $-6$.`],
    [R`Add: $19x=76$, so $x=4$.`, R`The $y$ terms cancel.`],
    [R`Then $12+2y=16$, so $y=2$.`, R`Check in the other equation: $20-6=14$.`]] },
  watch: ['If the question asks for a sum or difference, you may not need the individual values at all.', 'Check your solution in the equation you did not use last.'],
  pr: [
    [R`If $2x+3y=21$ and $x-y=3$, what is $x$?`, '6', R`Use $x=y+3$ in the first equation.`, R`$2(y+3)+3y=21$ gives $y=3$, so $x=6$.`, () => solve(x => 2 * x + 3 * (x - 3) - 21, -100, 100)],
    [R`If $4a+3b=25$ and $3a+4b=31$, what is $a+b$?`, '8', R`Add the equations instead of solving.`, R`$7a+7b=56$, so $a+b=8$.`, () => { const a = (25 * 4 - 3 * 31) / 7, b = (4 * 31 - 3 * 25) / 7; return a + b }],
    [R`Positive numbers satisfy $xy=12$, $yz=20$ and $zx=15$. What is $x+y+z$?`, '12', R`Multiply all three equations.`, R`$(xyz)^2=3600$, so $xyz=60$. Then $z=5$, $x=3$, $y=4$, and the sum is $12$.`, () => { const p = Math.sqrt(12 * 20 * 15); return p / 12 + p / 20 + p / 15 }],
    [R`For what value of $k$ does the system $2x-5y=1$, $6x+ky=8$ have no solution?`, '-15', R`The lines must be parallel.`, R`$6x$ is three times $2x$, so $k=3(-5)=-15$. The right sides $1$ and $8$ are not in that ratio, so the lines are different.`, () => -5 * 6 / 2]] },

{ id: 'word-problems', n: 'Translating word problems', c, lv: 1, src: 'Volume 1, section 3.4', amc: ['lin', 'digit', 'back'], need: ['systems'],
  why: 'The algebra in a word problem is usually easy. The points are earned in the translation.',
  ideas: [
    ['Three steps every time', R`<b>1.</b> Name the unknowns, and write down what each letter means. <b>2.</b> Turn each sentence into one equation. <b>3.</b> Solve, and answer the question that was asked. "Is" becomes $=$, "of" becomes $\times$, "more than" becomes $+$.`],
    ['Ages: everyone ages together', R`In $n$ years each person is $n$ years older. The <b>difference</b> between two ages never changes, and that often shortcuts the work.`],
    ['Digits: use place value', R`A two-digit number with tens digit $t$ and units digit $u$ is $10t+u$, not $tu$. Reversed, it is $10u+t$. The difference is $9(t-u)$, always a multiple of $9$, and the sum is $11(t+u)$.`],
    ['Coins: count and value are separate', R`Write one equation for how many coins and another for how much they are worth.`]],
  key: [R`Two-digit number: $10t+u$; reversed: $10u+t$`, R`Number minus its reversal: $9(t-u)$`],
  ex: { q: R`A mother is $28$ years older than her son. In $4$ years she will be three times as old as he will be. How old is the son now?`, steps: [
    [R`Let the son be $s$ now. The mother is $s+28$.`, 'One variable is enough because the first sentence relates the two ages.'],
    [R`In $4$ years: $s+32=3(s+4)$.`, 'Both people gain $4$ years.'],
    [R`$s+32=3s+12$, so $2s=20$ and $s=10$.`, R`Check: in $4$ years they are $14$ and $42$.`]] },
  watch: ['Reread the last sentence before answering. Solving for the wrong person is the most common mistake.', R`"$5$ less than $x$" is $x-5$, not $5-x$.`],
  pr: [
    [R`The digits of a two-digit number add to $12$. Reversing the digits makes the number $36$ smaller. What is the original number?`, '84', R`The drop is $9(t-u)$.`, R`$t-u=4$ and $t+u=12$, so $t=8$, $u=4$.`, () => first(10, n => dsum(n) == 12 && n - (n % 10 * 10 + Math.floor(n / 10)) == 36)],
    [R`A jar holds $30$ nickels and quarters worth $\$4.50$ in total. How many quarters are there?`, '15', R`Pretend every coin is a nickel, then fix the value.`, R`Thirty nickels are worth $\$1.50$. Each quarter adds $20$ cents, and $300\div20=15$.`, () => first(0, q => 25 * q + 5 * (30 - q) == 450)],
    [R`Six years ago Priya was half as old as Sam. In $9$ years the sum of their ages will be $60$. How old is Sam now?`, '26', R`Let $P$ and $S$ be the ages now.`, R`$P-6=\dfrac12(S-6)$ and $P+S+18=60$. So $P=42-S$, giving $36-S=\dfrac{S-6}2$ and $S=26$.`, () => first(6, S => 2 * (42 - S - 6) == S - 6)]] },

{ id: 'distance-rate-time', n: 'Distance, rate and time', c, lv: 1, src: 'Volume 1, section 3.4', amc: ['rate'], need: ['word-problems'],
  why: 'One formula covers cars, boats, trains and runners. The skill is choosing which quantity is the same for both travellers.',
  ideas: [
    [R`$d=rt$, and find what is shared`, R`Distance equals rate times time. Most problems compare two trips, so ask what they share. Same distance: set the two $rt$ products equal. Same time: distances are in the ratio of the speeds.`],
    ['Average speed is total over total', R`Going $60$ mph and returning at $30$ mph does not average $45$. For a $60$ mile trip each way: $120$ miles in $1+2=3$ hours is $40$ mph. The slower leg lasts longer, so it counts for more. For equal distances the average is $\dfrac{2ab}{a+b}$.`],
    ['Relative speed', R`Moving toward each other, the gap closes at the <b>sum</b> of the speeds. Chasing in the same direction, it closes at the <b>difference</b>.`],
    ['Currents', R`With still-water speed $b$ and current $w$, the speed is $b+w$ downstream and $b-w$ upstream. Half the sum of the two speeds is $b$; half the difference is $w$.`]],
  key: [R`$d=rt$`, R`Average speed $=\dfrac{\text{total distance}}{\text{total time}}$`, R`Equal distances at speeds $a$ and $b$: average $\dfrac{2ab}{a+b}$`],
  ex: { q: R`A boat goes $36$ miles downstream in $3$ hours and needs $4.5$ hours to return. How fast is the current?`, steps: [
    [R`Downstream speed: $36\div3=12$ mph.`, R`This is $b+w$.`],
    [R`Upstream speed: $36\div4.5=8$ mph.`, R`This is $b-w$.`],
    [R`Current: $\dfrac{12-8}2=2$ mph.`, R`Subtracting the two equations leaves $2w=4$.`]] },
  watch: ['Never average two speeds unless the times are equal.', 'A train crossing a tunnel travels the tunnel length plus its own length.'],
  pr: [
    [R`Ava bikes to school at $12$ mph and returns along the same route at $8$ mph. What is her average speed for the round trip, in mph?`, '48/5', R`Pick a convenient distance, like $24$ miles.`, R`$48$ miles in $2+3=5$ hours is $\dfrac{48}5=9.6$ mph.`, () => 48 / (24 / 12 + 24 / 8)],
    [R`Two trains $330$ miles apart leave at the same time and head toward each other at $50$ and $60$ mph. After how many hours do they meet?`, '3', R`The gap closes at the sum of the speeds.`, R`$330\div110=3$ hours.`, () => 330 / 110],
    [R`A $200$ meter train moving at $25$ meters per second passes completely through a $550$ meter tunnel. How many seconds pass from the front entering to the back leaving?`, '30', R`How far does the front travel?`, R`The front goes $550+200=750$ meters, taking $750\div25=30$ seconds.`, () => 750 / 25],
    [R`Leo runs at $9$ mph and Mia at $7$ mph around a $1$ mile track, starting together in the same direction. How many minutes until Leo first laps Mia?`, '30', R`Leo must gain a full mile.`, R`He gains $2$ miles each hour, so one mile takes $\dfrac12$ hour, or $30$ minutes.`, () => 60 / (9 - 7)]] },

{ id: 'work-rates', n: 'Working together', c, lv: 1, src: 'Volume 1, section 3.4', amc: ['rate'], need: ['word-problems'],
  why: 'Pipes, painters and printers are all the same problem. Think in "jobs per hour" and the rates simply add.',
  ideas: [
    ['Turn times into rates', R`If a job takes you $6$ hours, you do $\dfrac16$ of it each hour. Rates add: with a friend who needs $3$ hours, you do $\dfrac16+\dfrac13=\dfrac12$ per hour together, so the job takes $2$ hours. Times never add.`],
    ['Use a convenient job size', R`Fractions can be avoided. If the times are $6$ and $3$ hours, call the job $18$ widgets. You make $3$ per hour and your friend makes $6$, so $9$ per hour finishes in $2$ hours.`],
    ['Worker-days', R`When everyone works at the same rate, workers $\times$ days is the size of the job. If $8$ workers need $15$ days, the job is $120$ worker-days, so $20$ workers need $6$ days.`]],
  key: [R`$\dfrac1T=\dfrac1a+\dfrac1b$, so $T=\dfrac{ab}{a+b}$ for two workers`, R`(rate)(time) $=$ fraction of the job done`],
  ex: { q: R`A hose fills a pool in $10$ hours and a drain empties it in $15$ hours. With both open, how long does an empty pool take to fill?`, steps: [
    [R`Let the pool hold $30$ units.`, R`$30$ is a multiple of $10$ and $15$, so the rates are whole numbers.`],
    [R`The hose adds $3$ units per hour; the drain removes $2$.`, 'A drain is a worker with a negative rate.'],
    [R`Net $+1$ unit per hour, so it takes $30$ hours.`, 'Total divided by net rate.']] },
  watch: ['The combined time must be shorter than the fastest worker alone. Use that as a check.', 'If someone starts late or leaves early, add the pieces of work done in each stretch.'],
  pr: [
    [R`Ann can paint a room in $4$ hours and Ben in $12$ hours. How many hours do they need together?`, '3', R`Add the hourly rates.`, R`$\dfrac14+\dfrac1{12}=\dfrac13$ of the room per hour, so $3$ hours.`, () => 1 / (1 / 4 + 1 / 12)],
    [R`Twelve workers can finish a job in $10$ days. After $4$ days, $3$ workers leave. How many more days do the others need?`, '8', R`Count worker-days.`, R`The job is $120$ worker-days, and $48$ are done. The remaining $72$ worker-days take $9$ workers $8$ days.`, () => (120 - 48) / 9],
    [R`Pumps A and B together empty a tank in $6$ hours. After both run for $2$ hours, A stops, and B finishes alone in $10$ more hours. How many hours would A alone need for the whole tank?`, '10', R`What fraction is left after $2$ hours?`, R`$\dfrac23$ of the tank is left, so B does $\dfrac1{15}$ per hour. A does $\dfrac16-\dfrac1{15}=\dfrac1{10}$ per hour, so A needs $10$ hours.`, () => 1 / (1 / 6 - (1 - 2 / 6) / 10)]] },

{ id: 'proportions', n: 'Direct and inverse proportion', c, lv: 1, src: 'Volume 1, sections 4.1 and 4.2', amc: ['frac'], need: ['linear-equations'],
  why: 'Proportions let you scale one situation into another without ever finding the hidden constant.',
  ideas: [
    ['Direct: the ratio stays fixed', R`If $y$ is directly proportional to $x$, then $\dfrac yx$ is constant. Double one and the other doubles. If $7$ pens cost $\$4$, then $21$ pens cost $\$12$.`],
    ['Inverse: the product stays fixed', R`If $y$ is inversely proportional to $x$, then $xy$ is constant. Double one and the other halves. Speed and travel time for a fixed trip behave this way.`],
    ['Several variables at once', R`Put everything into one constant. If $x$ varies directly with $y$ and inversely with $z$, then $\dfrac{xz}{y}$ is constant. Compute it once from the given values, then reuse it.`],
    ['Manipulating ratios', R`If $\dfrac ab=\dfrac cd$, then both also equal $\dfrac{a+c}{b+d}$. And ratios multiply: $\dfrac xz=\dfrac xy\cdot\dfrac yz$. If parts are in the ratio $a:b:c$, call them $ak$, $bk$, $ck$.`]],
  key: [R`Direct: $\dfrac yx=k$. Inverse: $xy=k$`, R`$\dfrac ab=\dfrac cd=\dfrac{a+c}{b+d}$`, R`$\dfrac xz=\dfrac xy\cdot\dfrac yz$`],
  ex: { q: R`If $6$ machines make $80$ parts in $5$ hours, how many hours do $4$ machines need to make $128$ parts?`, steps: [
    [R`Parts are proportional to machines and to hours, so $\dfrac{\text{parts}}{\text{machines}\cdot\text{hours}}$ is constant.`, 'More machines or more hours both mean more parts.'],
    [R`The constant is $\dfrac{80}{6\cdot5}=\dfrac83$.`, 'Parts per machine-hour.'],
    [R`$\dfrac{128}{4h}=\dfrac83$ gives $h=12$.`, 'Solve for the one missing value.']] },
  watch: ['Ask "if this doubles, what happens to that?" before choosing direct or inverse.', R`A ratio of $3:2$ means $\dfrac35$ of the whole, not $\dfrac32$ of it.`],
  pr: [
    [R`The ratio of cats to dogs at a shelter is $4:7$. There are $55$ animals. How many are cats?`, '20', R`There are $11$ equal parts.`, R`Each part is $5$, so there are $4\cdot5=20$ cats.`, () => 55 * 4 / 11],
    [R`$y$ varies inversely as the square of $x$, and $y=18$ when $x=2$. What is $y$ when $x=6$?`, '2', R`$x^2y$ is constant.`, R`$4\cdot18=72$, so $36y=72$ and $y=2$.`, () => 18 * 4 / 36],
    [R`If $\dfrac ab=\dfrac23$ and $\dfrac bc=\dfrac58$, what is $\dfrac{a}{c}$?`, '5/12', R`Multiply the ratios.`, R`$\dfrac23\cdot\dfrac58=\dfrac{10}{24}=\dfrac5{12}$.`, () => 2 / 3 * 5 / 8],
    [R`If $\dfrac{x+3y}{2x-y}=2$, what is $\dfrac xy$?`, '5/3', R`Cross-multiply, then gather.`, R`$x+3y=4x-2y$, so $5y=3x$ and $\dfrac xy=\dfrac53$.`, () => solve(x => x + 3 - 2 * (2 * x - 1), .6, 50)]] },

{ id: 'unit-conversion', n: 'Unit conversion', c, lv: 1, src: 'Volume 1, section 4.3', amc: ['unit'], need: ['proportions'],
  why: 'Should you multiply or divide? Write the units and they will tell you.',
  ideas: [
    [R`Multiply by a fancy form of $1$`, R`Since $1$ hour $=60$ minutes, the fraction $\dfrac{60\text{ min}}{1\text{ hr}}$ equals $1$. Multiplying by it changes the units but not the amount. Put the unit you want to remove on the opposite level so that it cancels.`],
    ['Chain as many as you need', R`$45$ miles per hour in feet per second: $\dfrac{45\text{ mi}}{\text{hr}}\cdot\dfrac{5280\text{ ft}}{\text{mi}}\cdot\dfrac{\text{hr}}{3600\text{ s}}=66$ feet per second.`],
    ['Square and cubic units', R`One square yard is $3\times3=9$ square feet, and one cubic yard is $27$ cubic feet. Use the conversion factor once for each dimension.`]],
  key: ['Cancel units the way you cancel factors', R`$1\text{ yd}^2=9\text{ ft}^2$ and $1\text{ yd}^3=27\text{ ft}^3$`],
  ex: { q: R`In a game, $5$ gems trade for $8$ rings and $6$ rings trade for $9$ stars. How many stars are $15$ gems worth?`, steps: [
    [R`$15\text{ gems}\cdot\dfrac{8\text{ rings}}{5\text{ gems}}=24$ rings.`, 'Gems on the bottom cancel gems on top.'],
    [R`$24\text{ rings}\cdot\dfrac{9\text{ stars}}{6\text{ rings}}=36$ stars.`, 'Made-up units convert exactly like real ones.']] },
  watch: ['Convert area with the squared factor. Forgetting the second factor is the classic error.', 'If the units in your answer look odd, a fraction is upside down.'],
  pr: [
    [R`A snail crawls $18$ inches per minute. How many feet does it crawl in $2$ hours?`, '180', R`Convert minutes to hours and inches to feet.`, R`$18\cdot120=2160$ inches, and $2160\div12=180$ feet.`, () => 18 * 120 / 12],
    [R`Carpet costs $\$27$ per square yard. How many dollars does it cost to carpet a $12$ foot by $15$ foot room?`, '540', R`How many square feet are in a square yard?`, R`$180$ square feet is $20$ square yards, costing $20\cdot27=540$ dollars.`, () => 12 * 15 / 9 * 27],
    [R`A car travels at $90$ kilometers per hour. How many meters does it travel each second?`, '25', R`$1$ hour is $3600$ seconds.`, R`$\dfrac{90000}{3600}=25$ meters.`, () => 90000 / 3600]] },

{ id: 'percents', n: 'Percents, interest and mixtures', c, lv: 1, src: 'Volume 1, section 4.4', amc: ['pct'], need: ['proportions'],
  why: 'Percent problems become one-line multiplications when you think in multipliers instead of adding and subtracting.',
  ideas: [
    ['A change is a multiplier', R`Up $20\%$ means multiply by $1.2$. Down $35\%$ means multiply by $0.65$. Several changes in a row multiply: up $20\%$ then down $20\%$ is $1.2\cdot0.8=0.96$, a $4\%$ <b>loss</b>.`],
    ['Undo by dividing', R`If the price after a $25\%$ discount is $\$60$, then $0.75p=60$ and $p=80$. Adding $25\%$ of $60$ would give the wrong answer, because the percent was taken from the original price.`],
    ['Interest compounds', R`At $r\%$ per year for $n$ years, the amount is multiplied by $\left(1+\dfrac{r}{100}\right)^n$.`],
    ['Mixtures: follow the pure stuff', R`Track the amount of the ingredient. $4$ liters at $25\%$ holds $1$ liter of juice. Add up the juice, add up the total, then divide.`]],
  key: [R`Increase by $p\%$: multiply by $1+\dfrac p{100}$`, R`Concentration $=\dfrac{\text{ingredient}}{\text{total}}$`, R`Percent change $=\dfrac{\text{new}-\text{old}}{\text{old}}\cdot100$`],
  ex: { q: R`How many liters of pure water must be added to $12$ liters of a $30\%$ salt solution to make it $20\%$ salt?`, steps: [
    [R`Salt present: $0.3\cdot12=3.6$ liters.`, 'Adding water does not change the amount of salt.'],
    [R`$3.6$ is $20\%$ of the new total, so the total is $\dfrac{3.6}{0.2}=18$ liters.`, 'Work backward from the fixed amount.'],
    [R`Add $18-12=6$ liters.`, 'The question asks for the water added, not the total.']] },
  watch: ['A percent always belongs to some whole. Ask "percent of what?"', R`A $50\%$ rise is undone by a $33\frac13\%$ fall, not a $50\%$ fall.`],
  pr: [
    [R`After a $15\%$ increase, a ticket costs $\$92$. What was the price before, in dollars?`, '80', R`Divide by the multiplier.`, R`$92\div1.15=80$.`, () => 92 / 1.15],
    [R`A number is increased by $60\%$. By what percent must the result be decreased to return to the original?`, '37.5', R`What multiplier undoes $1.6$?`, R`$\dfrac1{1.6}=0.625$, which is a decrease of $37.5\%$.`, () => 100 * (1 - 1 / 1.6)],
    [R`How many ounces of a $70\%$ acid solution must be mixed with $10$ ounces of a $20\%$ solution to get a $50\%$ solution?`, '15', R`Balance the distances from $50\%$.`, R`$0.7x+2=0.5(x+10)$, so $0.2x=3$ and $x=15$.`, () => solve(x => .7 * x + 2 - .5 * (x + 10), 0, 500)],
    [R`$\$5000$ is invested at $20\%$ yearly interest, compounded once a year. How many dollars is it worth after $3$ years?`, '8640', R`Multiply by $1.2$ three times.`, R`$5000\cdot1.728=8640$.`, () => 5000 * 1.2 ** 3]] },
];
