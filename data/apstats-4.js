KC.unit('apstats', 4, {
notes: `
## Probability

### Basics

**Probability** is the long-run relative frequency of an outcome (0 to 1). The **law of large numbers**: as the number of trials grows, the relative frequency approaches the true probability. A **sample space** lists all outcomes. **Simulation** estimates probability using random devices.

### Rules

- **Complement rule**: P(Aᶜ) = 1 − P(A).
- **Addition rule**: P(A or B) = P(A) + P(B) − P(A and B). If A and B are **mutually exclusive** (disjoint), P(A and B) = 0.
- **Conditional probability**: P(A | B) = P(A and B) ÷ P(B).
- **General multiplication rule**: P(A and B) = P(A) · P(B | A).
- **Independence**: A and B are independent if P(A | B) = P(A) (equivalently P(A and B) = P(A)·P(B)). **Mutually exclusive events with positive probability are NOT independent.**
- Tools: **Venn diagrams**, **two-way tables**, **tree diagrams**.

## Random Variables

A **random variable** takes numerical values determined by chance. **Discrete** variables have countable outcomes; **continuous** variables take values over an interval.

### Discrete random variables

A **probability distribution** lists values x and their probabilities p(x) (sum to 1).

- **Expected value (mean)**: \`μ_X = Σ x·p(x)\`.
- **Standard deviation**: \`σ_X = √[Σ (x − μ_X)²·p(x)]\`.

### Transformations and combinations

- If Y = a + bX: μ_Y = a + b·μ_X; σ_Y = |b|·σ_X.
- For random variables X and Y: μ_(X±Y) = μ_X ± μ_Y.
- If **independent**: σ²_(X±Y) = σ²_X + σ²_Y (variances add, **not** standard deviations), so σ_(X±Y) = √(σ²_X + σ²_Y). The SD of a difference is also found by adding variances.

## Binomial and Geometric Distributions

### Binomial (BINS)

A **binomial setting**: **B**inary outcomes (success/failure), **I**ndependent trials, fixed **N** (number of trials), same probability of **S**uccess p each trial.

X = number of successes in n trials: X ~ B(n, p).

- \`P(X = k) = C(n,k)·pᵏ·(1 − p)ⁿ⁻ᵏ\` (**binompdf(n, p, k)**; **binomcdf(n, p, k)** gives P(X ≤ k)).
- **Mean** μ = np; **standard deviation** σ = √[np(1 − p)].
- If sampling without replacement, check the **10% condition**: n ≤ 10% of the population.
- Normal approximation when **np ≥ 10 and n(1 − p) ≥ 10**.

### Geometric

A **geometric setting**: independent trials with success probability p, counting trials **until the first success** (number of trials not fixed; look for "until").

- \`P(X = n) = (1 − p)ⁿ⁻¹·p\`; **mean** 1/p; **geometpdf(p, n)** and **geometcdf(p, n)** (P(X ≤ n)).
- P(X > n) = (1 − p)ⁿ.

:::example Binomial
A basketball player makes 70% of free throws. In 10 shots, P(exactly 8) = binompdf(10, 0.7, 8) ≈ 0.233. The mean is 10(0.7) = 7 and SD = √(10·0.7·0.3) ≈ 1.45.
:::

:::exam
Typical question patterns:
- Use two-way tables or trees to compute conditional probabilities and decide on independence.
- Compute expected value and SD from a probability distribution.
- Combine random variables (sum and difference) and find mean and SD.
- Identify and calculate binomial or geometric probabilities with calculator functions.
- Simulate probabilities with random digits.

Common mistakes:
- Adding standard deviations instead of variances.
- Saying disjoint events are independent.
- Using binomial when the number of trials is not fixed (geometric).
- Using P(X = k) when the question asks for "at least" (use complement or cdf).
:::
`,
cards: [
['Probability', 'The long-run relative frequency of an event, between 0 and 1.'],
['Law of large numbers', 'As trials increase, relative frequency approaches the true probability.'],
['Sample space', 'The set of all possible outcomes.'],
['Simulation', 'Using random devices (digits, calculators) to imitate a random process and estimate probabilities.'],
['Complement rule', 'P(not A) = 1 − P(A).'],
['Addition rule (general)', 'P(A or B) = P(A) + P(B) − P(A and B).'],
['Mutually exclusive events', 'Events that cannot occur together; P(A and B) = 0.'],
['Conditional probability', 'P(A | B) = P(A and B) ÷ P(B).'],
['General multiplication rule', 'P(A and B) = P(A) × P(B | A).'],
['Independent events', 'Knowing one occurs does not change the probability of the other: P(A | B) = P(A).'],
['Multiplication rule for independent events', 'P(A and B) = P(A) × P(B).'],
['Mutually exclusive vs. independent', 'Mutually exclusive events with nonzero probabilities are never independent.'],
['Tree diagram', 'Branching diagram showing sequential outcomes and probabilities.'],
['Venn diagram', 'Diagram showing relationships among events with overlapping circles.'],
['Random variable', 'Variable whose numerical value is determined by a random process.'],
['Discrete random variable', 'Takes countable values.'],
['Continuous random variable', 'Takes any value in an interval.'],
['Probability distribution', 'List of values of a random variable and their probabilities (sum to 1).'],
['Expected value (mean) of X', 'μ_X = Σ x·p(x).'],
['Standard deviation of X', 'σ_X = √[Σ (x − μ_X)²·p(x)].'],
['Mean of a + bX', 'a + b·μ_X.'],
['SD of a + bX', '|b|·σ_X.'],
['Mean of X + Y', 'μ_X + μ_Y (always).'],
['Mean of X − Y', 'μ_X − μ_Y.'],
['Variance of independent X ± Y', 'σ²_X + σ²_Y (variances add).'],
['SD of independent X ± Y', '√(σ²_X + σ²_Y).'],
['Binomial setting (BINS)', 'Binary, Independent, fixed Number of trials, same probability of Success.'],
['Binomial probability formula', 'P(X = k) = C(n,k) pᵏ (1 − p)ⁿ⁻ᵏ.'],
['binompdf(n, p, k)', 'Calculator: probability of exactly k successes.'],
['binomcdf(n, p, k)', 'Calculator: probability of k or fewer successes.'],
['Mean of a binomial', 'μ = np.'],
['SD of a binomial', 'σ = √[np(1 − p)].'],
['10% condition (binomial)', 'When sampling without replacement, n should be at most 10% of the population.'],
['Normal approximation to binomial', 'Valid when np ≥ 10 and n(1 − p) ≥ 10.'],
['Geometric setting', 'Independent trials with constant probability p; count trials until the first success.'],
['Geometric probability', 'P(X = n) = (1 − p)ⁿ⁻¹ · p.'],
['Mean of a geometric', '1/p.'],
['geometpdf(p, n)', 'Calculator: probability that the first success occurs on trial n.'],
['geometcdf(p, n)', 'Calculator: probability the first success occurs on or before trial n.'],
['P(X > n) for geometric', '(1 − p)ⁿ: first n trials are failures.'],
['“At least one” probability', 'Use the complement: 1 − P(none).'],
['Fixed trials vs. until first success', 'Binomial has fixed n; geometric counts trials until the first success.'],
['Independence check in a two-way table', 'Compare P(A | B) with P(A); equality means independence.'],
['Simulation steps', 'State the model, assign random digits, run trials, record results, and compute the proportion.'],
['Rule: “and” in probability', 'Multiply (with conditional probability if dependent).'],
['Rule: “or” in probability', 'Add (subtract the overlap if not mutually exclusive).'],
['Standard deviation vs. variance in sums', 'Variances add for independent variables; standard deviations do not.'],
['Interpreting expected value', 'Long-run average value over many repetitions.'],
['Large Counts (np ≥ 10)', 'Condition for approximating a binomial with a normal distribution.'],
['Probability of success on each trial (binomial)', 'Constant value p for every trial.'],
['Fair game', 'A game with expected net gain of 0.'],
['P(A and B) from a Venn diagram', 'The overlapping region of the circles.'],
['Union', 'Event that A or B (or both) occur.'],
['Intersection', 'Event that both A and B occur.']
],
quiz: [
['P(A) = 0.4, P(B) = 0.5, and A and B are independent. P(A and B) is', ['0.9', '0.2', '0.1', '0.45'], 1, 'For independent events multiply: 0.4 × 0.5 = 0.2.'],
['P(A) = 0.5, P(B) = 0.3, P(A and B) = 0.15. Are A and B independent?', ['Yes, because 0.5 × 0.3 = 0.15', 'No', 'Cannot tell', 'Only if mutually exclusive'], 0, 'P(A)P(B) = 0.15 equals P(A and B).'],
['Each of 20 independent trials has probability 0.1 of success. The mean number of successes is', ['0.1', '2', '10', '18'], 1, 'np = 20(0.1) = 2.'],
['Which setting is geometric?', ['Counting heads in 10 coin flips', 'Counting rolls of a die until a 6 appears', 'Counting defects in 50 items', 'Measuring height'], 1, 'Trials continue until the first success.'],
['X has mean 10 and SD 3; Y is independent with mean 8 and SD 4. The SD of X − Y is', ['1', '5', '7', '√7'], 1, 'Variances add: 9 + 16 = 25; SD = 5.'],
['A random variable has values 0, 1, 2 with probabilities 0.2, 0.5, 0.3. The expected value is', ['1', '1.1', '1.5', '0.5'], 1, '0(0.2) + 1(0.5) + 2(0.3) = 1.1.'],
['The probability the first success occurs on trial 3 when p = 0.2 is', ['0.128', '0.512', '0.2', '0.008'], 0, '(0.8)²(0.2) = 0.128.'],
['Which is NOT a requirement of a binomial setting?', ['Fixed number of trials', 'Independent trials', 'Counting trials until the first success', 'Two outcomes per trial'], 2, 'Counting until the first success is geometric.'],
['If P(A) = 0.6 and P(B) = 0.3 and A, B are mutually exclusive, P(A or B) is', ['0.18', '0.9', '0.3', '0.6'], 1, 'Add the probabilities: 0.9.'],
['The probability of at least one success in 5 trials with p = 0.1 is', ['0.5', '1 − 0.9⁵', '0.1⁵', '5(0.1)'], 1, 'Use the complement: 1 − P(no successes).'],
['If X has SD 4, the SD of 3X + 2 is', ['4', '12', '14', '16'], 1, 'Multiply by |3|; adding 2 does not change spread.'],
['Which statement about mutually exclusive events A and B with positive probabilities is true?', ['They are independent', 'They are not independent', 'P(A and B) > 0', 'P(A or B) = P(A)P(B)'], 1, 'If A occurs, B cannot, so knowing A changes P(B).']
],
frq: [
['A basketball player makes 80% of her free throws, independently.\n\n(a) **Identify** the distribution for the number of makes in 6 shots and **calculate** the probability she makes exactly 5.\n(b) **Calculate** the mean and standard deviation of the number of makes in 6 shots.\n(c) **Calculate** the probability that her first miss occurs on the 4th shot.',
'(a) Binomial n = 6, p = 0.8: P(X = 5) = C(6,5)(0.8)⁵(0.2) = 6(0.32768)(0.2) ≈ 0.393.\n(b) Mean = 6(0.8) = 4.8; SD = √(6·0.8·0.2) ≈ 0.98.\n(c) Geometric with p = 0.2 (a miss): (0.8)³(0.2) = 0.1024.']
]
});
