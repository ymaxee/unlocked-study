KC.unit('apstats', 5, {
notes: `
## Sampling Distributions

### Key ideas

A **parameter** describes a population; a **statistic** estimates it from a sample. Statistics vary from sample to sample. The **sampling distribution** of a statistic shows its possible values and their probabilities for all samples of a given size n from the same population.

- A statistic is an **unbiased estimator** if the mean of its sampling distribution equals the parameter. Sample proportion p̂, sample mean x̄, and sample slope are unbiased.
- **Variability** of a statistic depends on sample size: larger samples give less variability (a narrower sampling distribution). Variability does **not** depend on population size (as long as the population is much larger than the sample).
- **Bias** and **variability** are different: a good estimator has both low bias and low variability (a bullseye analogy).

## Sampling Distribution of a Sample Proportion

For a random sample of size n from a population with proportion p:

- **Mean**: μ_p̂ = p.
- **Standard deviation**: \`σ_p̂ = √[p(1 − p) ÷ n]\` (valid when n ≤ 10% of the population: **10% condition**).
- **Shape**: approximately **normal** if **np ≥ 10 and n(1 − p) ≥ 10** (**Large Counts condition**).

### Conditions to check

1. **Random** sample (or random assignment).
2. **10% condition**: n ≤ 0.10 N (independence).
3. **Large counts**: np ≥ 10 and n(1 − p) ≥ 10.

:::example
In a population where 40% prefer brand A, a random sample of 100 is taken. μ_p̂ = 0.40; σ_p̂ = √(0.4·0.6/100) ≈ 0.049. P(p̂ > 0.5) = normalcdf(0.5, 1E99, 0.4, 0.049) ≈ 0.021.
:::

## Sampling Distribution of a Sample Mean

For a random sample of size n from a population with mean μ and standard deviation σ:

- **Mean**: μ_x̄ = μ.
- **Standard deviation**: \`σ_x̄ = σ ÷ √n\` (when n ≤ 10% of the population).
- **Shape**:
  - If the **population is normal**, the sampling distribution of x̄ is normal for any n.
  - **Central Limit Theorem (CLT)**: for any population shape with finite mean and SD, if **n is large (generally n ≥ 30)**, the sampling distribution of x̄ is approximately normal. For strongly skewed data or outliers, larger n may be needed. The CLT is about the **distribution of the sample mean**, not the data.

Increasing n decreases σ_x̄ by a factor of √n (to cut SD in half, need four times the sample size).

### Differences of sample statistics

For independent random samples:

- **Difference in sample proportions**: mean p₁ − p₂; \`SD = √[p₁(1 − p₁)/n₁ + p₂(1 − p₂)/n₂]\`.
- **Difference in sample means**: mean μ₁ − μ₂; \`SD = √[σ₁²/n₁ + σ₂²/n₂]\`.

(Variances add.) Shape is approximately normal if each sample meets the large counts condition (proportions) or each population is normal or both n are large (means).

### Using sampling distributions

Use the normal model for p̂ or x̄ to find probabilities of getting a certain sample result, which underlies **confidence intervals** and **significance tests**: if an observed statistic is very unlikely when a claimed parameter is true, there is evidence against the claim.

:::exam
Typical question patterns:
- Compute the mean and SD of the sampling distribution of p̂ or x̄ and check conditions.
- Find the probability of obtaining a sample proportion or mean in a range.
- Explain the effect of sample size on variability.
- Explain the CLT (and what it does not say).
- Distinguish a sampling distribution from a population distribution or a distribution of one sample.

Common mistakes:
- Using σ instead of σ/√n for sample means.
- Saying the CLT makes the data normal.
- Checking np ≥ 10 with p̂ for a significance test (use p₀ for tests).
- Forgetting the 10% condition.
:::
`,
cards: [
['Sampling distribution', 'Distribution of values of a statistic over all possible samples of the same size from a population.'],
['Parameter vs. statistic', 'A parameter describes a population; a statistic describes a sample.'],
['Unbiased estimator', 'Statistic whose sampling distribution has a mean equal to the parameter.'],
['Unbiased statistics', 'Sample proportion, sample mean, and sample slope.'],
['Effect of sample size on variability', 'Larger samples produce less variability in the statistic.'],
['Population size and variability', 'Variability does not depend on population size when the population is much larger than the sample.'],
['Bias vs. variability', 'Bias is systematic error (accuracy); variability is spread (precision).'],
['Sampling distribution of p̂: mean', 'μ_p̂ = p.'],
['Sampling distribution of p̂: SD', 'σ_p̂ = √[p(1 − p)/n].'],
['Shape of p̂ distribution', 'Approximately normal if np ≥ 10 and n(1 − p) ≥ 10.'],
['Large Counts condition', 'np ≥ 10 and n(1 − p) ≥ 10 (use p₀ in tests, p̂ in intervals).'],
['10% condition', 'Sample size n ≤ 10% of population when sampling without replacement; supports independence.'],
['Random condition', 'Data come from a random sample or randomized experiment.'],
['Sampling distribution of x̄: mean', 'μ_x̄ = μ.'],
['Sampling distribution of x̄: SD', 'σ_x̄ = σ/√n.'],
['Normal population', 'If the population is normal, x̄ is normal for any sample size.'],
['Central Limit Theorem', 'For large n, the sampling distribution of x̄ is approximately normal regardless of the population shape.'],
['Common CLT cutoff', 'n ≥ 30, but more may be needed for strongly skewed data or outliers.'],
['CLT misconception', 'The CLT does not make the data or a single sample normal; it describes the distribution of sample means.'],
['Standard error', 'Estimated standard deviation of a statistic computed from sample data.'],
['Quadrupling the sample size', 'Cuts the standard deviation of x̄ in half.'],
['Difference in two proportions: mean', 'p₁ − p₂.'],
['Difference in two proportions: SD', '√[p₁(1 − p₁)/n₁ + p₂(1 − p₂)/n₂].'],
['Difference in two means: mean', 'μ₁ − μ₂.'],
['Difference in two means: SD', '√(σ₁²/n₁ + σ₂²/n₂).'],
['Variances add', 'For independent samples, add variances (not SDs) when finding the SD of a difference or sum.'],
['Using the normal model for p̂', 'Compute z = (p̂ − p)/σ_p̂ or use normalcdf with the sampling mean and SD.'],
['Why sampling distributions matter', 'They allow us to judge how unusual a sample result is, forming the basis of inference.'],
['Sampling distribution vs. sample distribution', 'Sampling distribution: statistic across many samples; sample distribution: data in one sample.'],
['Simulation of a sampling distribution', 'Repeatedly draw random samples, record the statistic, and graph its distribution.'],
['Population distribution', 'Distribution of the individual values in the population.'],
['Skewed population and small n', 'The sampling distribution of x̄ may remain skewed.'],
['Skewed population and large n', 'The sampling distribution of x̄ becomes approximately normal (CLT).'],
['Center of sampling distribution for biased statistic', 'Does not equal the parameter.'],
['p̂ notation', 'Sample proportion (“p-hat”).'],
['x̄ notation', 'Sample mean (“x-bar”).'],
['μ_x̄ notation', 'Mean of the sampling distribution of x̄.'],
['σ_x̄ notation', 'Standard deviation of the sampling distribution of x̄.'],
['Probability of p̂ in a range', 'Use normalcdf(lower, upper, p, σ_p̂).'],
['Sample size and margin of error link', 'Smaller σ_x̄ or σ_p̂ leads to narrower confidence intervals.'],
['Independence for sampling distribution', 'Needs random sampling and the 10% condition.'],
['Does population size matter?', 'Not for variability, as long as the sample is no more than 10% of the population.'],
['Observed statistic far from parameter', 'Unlikely under the claim; evidence against the claim (basis of tests).'],
['Population proportion p', 'The true fraction of the population with a trait.'],
['Sample proportion p̂ formula', 'p̂ = (number of successes) ÷ n.'],
['Shape of difference of sample means', 'Approximately normal if both populations are normal or both n are large.'],
['Number of samples in a sampling distribution', 'All possible samples of size n (very large), approximated by simulation.'],
['Precision', 'How close repeated statistics are to each other; improved by larger n.'],
['Accuracy', 'How close statistics are to the parameter on average; improved by unbiased methods.']
],
quiz: [
['A random sample of n = 100 is taken from a population with p = 0.3. What is the standard deviation of p̂?', ['0.021', '0.046', '0.21', '0.3'], 1, '√(0.3·0.7/100) ≈ 0.0458.'],
['If the sample size is quadrupled, the standard deviation of x̄', ['doubles', 'is halved', 'quarters', 'stays the same'], 1, 'σ/√n decreases by √4 = 2.'],
['The Central Limit Theorem says that for large n', ['the data are normal', 'the sampling distribution of x̄ is approximately normal', 'x̄ equals μ', 'σ is zero'], 1, 'It concerns the distribution of sample means.'],
['Which statement about a statistic that is an unbiased estimator is true?', ['It always equals the parameter', 'The mean of its sampling distribution equals the parameter', 'It has zero variability', 'It requires large n'], 1, 'Unbiased refers to the center of the sampling distribution.'],
['A population has mean 50 and SD 12. For samples of size 36, the SD of x̄ is', ['12', '6', '2', '0.33'], 2, '12/√36 = 2.'],
['To use a normal approximation for p̂ with p = 0.05, the minimum sample size is', ['20', '100', '200', '10'], 2, 'n(0.05) ≥ 10 requires n ≥ 200.'],
['The 10% condition is checked to', ['ensure normality', 'support independence of observations', 'ensure large counts', 'avoid bias'], 1, 'When sampling without replacement, n should be less than 10% of the population.'],
['As sample size increases, the sampling distribution of x̄', ['becomes more skewed', 'has less variability', 'has a larger mean', 'is always uniform'], 1, 'Larger n narrows the distribution.'],
['Which is TRUE about a skewed population with n = 5?', ['x̄ is approximately normal', 'x̄ may still be skewed', 'x̄ has no variability', 'the CLT guarantees normality'], 1, 'n is too small for CLT in a skewed population.'],
['A poll of n = 400 with p = 0.5. P(p̂ < 0.45) is approximately', ['0.02', '0.16', '0.48', '0.95'], 0, 'σ = √(0.25/400) = 0.025; z = −2; area ≈ 0.023.'],
['The SD of the difference of two independent sample proportions is found by', ['adding the SDs', 'adding the variances and taking the square root', 'subtracting the variances', 'multiplying'], 1, 'Variances add for independent samples.'],
['Which would reduce the variability of a sample proportion?', ['Decreasing sample size', 'Increasing sample size', 'Using a biased sampling method', 'Using a larger population'], 1, 'Larger samples reduce σ_p̂.']
],
frq: [
['A candy company claims that 20% of its candies are red. A random sample of 150 candies from a large shipment is taken.\n\n(a) **Verify** that the sampling distribution of p̂ is approximately normal.\n(b) **Calculate** the mean and standard deviation of the sampling distribution.\n(c) **Find** the probability that the sample proportion of red candies is less than 0.15, and **interpret** the result.',
'(a) Random sample; shipment is large (150 < 10% of it); np = 30 ≥ 10 and n(1−p) = 120 ≥ 10, so approximately normal.\n(b) μ = 0.20; σ = √(0.2·0.8/150) ≈ 0.0327.\n(c) z = (0.15 − 0.20)/0.0327 ≈ −1.53; P ≈ 0.063. If the true proportion is 0.20, about 6.3% of random samples of 150 would have p̂ below 0.15, so this would be somewhat unusual but not strong evidence against the claim.']
]
});
