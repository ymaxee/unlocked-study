KC.unit('apstats', 7, {
notes: `
## The t Distribution

When the population standard deviation σ is unknown, we estimate it with the sample standard deviation **s**, giving the **standard error** s/√n and the **t distribution**.

- Symmetric, bell-shaped, centered at 0, with **heavier tails** than the normal. Shape depends on **degrees of freedom (df)**; as df increases, t approaches the standard normal.
- For one sample: **df = n − 1**.
- Use **t\\***: from a table or **invT(area to the left, df)**; **tcdf(lower, upper, df)** finds p-values.

## One-Sample Inference for a Mean

### Conditions

1. **Random** sample (or randomized experiment).
2. **10%**: n ≤ 10% of the population.
3. **Normal/Large Sample**: the population is approximately normal, **or n ≥ 30** (CLT), **or** the sample data show no strong skewness or outliers (graph the data: dotplot, boxplot, or normal probability plot) when n is small.

### One-sample t-interval

\`x̄ ± t*·(s ÷ √n)\`, df = n − 1. **Calculator**: **TInterval**.

Interpret: "We are 95% confident that the interval from __ to __ captures the true mean [parameter in context]."

### One-sample t-test

H₀: μ = μ₀; Hₐ: μ <, >, or ≠ μ₀.

\`t = (x̄ − μ₀) ÷ (s/√n)\`, df = n − 1. **Calculator**: **T-Test**.

Conclusion: compare p-value to α, in context. If a two-sided test rejects H₀ at α, the (1 − α) interval will not contain μ₀.

### Sample size for a mean

Margin of error m = z*·σ/√n; solve n ≥ (z*σ/m)² (requires an estimate of σ).

## Two-Sample Inference for Means

### Two independent samples

Compare means μ₁ − μ₂ from two **independent** random samples (or randomized experiment with two treatments).

**Conditions**: random; 10% for each sample; Normal/large for **each** group (n ≥ 30 or no strong skew/outliers).

**Two-sample t-interval**: \`(x̄₁ − x̄₂) ± t*·√(s₁²/n₁ + s₂²/n₂)\`. **Two-sample t-test**: H₀: μ₁ − μ₂ = 0; \`t = (x̄₁ − x̄₂ − 0) ÷ √(s₁²/n₁ + s₂²/n₂)\`. **Calculator**: **2-SampTInt** and **2-SampTTest** (**do not pool** unless told). df is computed by the calculator (use the smaller of n₁ − 1 and n₂ − 1 if by hand, conservative).

### Paired data (matched pairs)

When the same subjects are measured twice or subjects are naturally paired, find the **differences** within each pair and perform a **one-sample t** procedure on the differences.

- Parameter: μ_d, the true mean difference.
- H₀: μ_d = 0. df = n_d − 1 (n = number of pairs).
- Conditions apply to the **differences** (random, 10%, normal/large sample of differences).
- Paired designs reduce variability by controlling for individual differences.

### Choosing the right procedure

| Data | Procedure |
| --- | --- |
| One group, mean | One-sample t |
| Two independent groups, means | Two-sample t |
| Same subjects measured twice or matched pairs | Paired t (one-sample t on differences) |
| One or two proportions | z procedures (Unit 6) |

Quantitative data → t procedures for means. Check whether the groups are independent or paired by looking at how the data were collected.

:::exam
Typical question patterns:
- Check conditions (with graphs) and construct or interpret a t-interval.
- Perform a one-sample, two-sample, or paired t-test with a conclusion in context.
- Decide between two-sample and paired procedures.
- Interpret computer output (t statistic, df, p-value, interval).
- Explain what happens to a t-interval as sample size or confidence level changes.

Common mistakes:
- Using z* instead of t* for means.
- Using two-sample t for paired data.
- Not checking the normal/large sample condition with a graph or a statement about n.
- Writing conclusions about the sample mean instead of the population mean.
:::
`,
cards: [
['Standard error of x̄', 's ÷ √n; estimates the standard deviation of x̄ when σ is unknown.'],
['t distribution', 'Bell-shaped, symmetric distribution with heavier tails than the normal; used when σ is unknown.'],
['Degrees of freedom (one-sample t)', 'df = n − 1.'],
['Effect of df on the t distribution', 'As df increases, the t distribution approaches the standard normal.'],
['t* (critical value)', 'Value from the t distribution for a given confidence level and df; found with invT.'],
['invT', 'Calculator function that returns t* for a given area to the left and df.'],
['tcdf', 'Calculator function that gives probabilities (p-values) from the t distribution.'],
['Conditions for t procedures', 'Random, 10%, and Normal/large sample (n ≥ 30 or no strong skew/outliers).'],
['Checking normality with small n', 'Use a graph (dotplot, boxplot, normal probability plot) to look for strong skew or outliers.'],
['One-sample t-interval', 'x̄ ± t*(s/√n), with df = n − 1.'],
['TInterval', 'Calculator function for a one-sample t-interval.'],
['Interpreting a t-interval', '“We are C% confident that the interval captures the true mean of [context].”'],
['One-sample t-test statistic', 't = (x̄ − μ₀) ÷ (s/√n).'],
['T-Test', 'Calculator function for a one-sample t-test.'],
['Null hypothesis for a mean', 'H₀: μ = μ₀.'],
['Concluding a t-test', 'Compare p-value to α and state whether there is convincing evidence for Hₐ in context.'],
['Interval and two-sided test link', 'If μ₀ is not in the (1 − α) interval, a two-sided test rejects H₀ at level α.'],
['Margin of error for a mean', 't*·s/√n.'],
['Increasing n for a mean', 'Reduces the margin of error and narrows the interval.'],
['Common mistake: z vs. t', 'Using z* instead of t* when σ is unknown.'],
['Independent samples', 'Data from two groups where one group’s values do not influence the other’s.'],
['Two-sample t-interval', '(x̄₁ − x̄₂) ± t*√(s₁²/n₁ + s₂²/n₂).'],
['Two-sample t-test statistic', 't = (x̄₁ − x̄₂) ÷ √(s₁²/n₁ + s₂²/n₂).'],
['2-SampTTest', 'Calculator function for a two-sample t-test (do not pool).'],
['2-SampTInt', 'Calculator function for a two-sample t-interval.'],
['H₀ for two-sample means', 'H₀: μ₁ − μ₂ = 0 (μ₁ = μ₂).'],
['Conditions for a two-sample t', 'Independent random samples or randomized experiment; 10% for each; Normal/large for each group.'],
['Conservative df by hand', 'Use the smaller of n₁ − 1 and n₂ − 1.'],
['Paired data', 'Two measurements on the same subject or on matched subjects.'],
['Paired t-procedure', 'One-sample t on the differences within each pair.'],
['Parameter for paired data', 'μ_d, the true mean difference.'],
['H₀ for paired data', 'H₀: μ_d = 0.'],
['Why use a paired design', 'Controls for individual differences and reduces variability.'],
['df for paired t', 'Number of pairs minus 1.'],
['Conditions for paired t', 'Random; 10%; differences approximately normal or n ≥ 30.'],
['Telling paired from two-sample', 'Paired: each value in one group is linked to a value in the other; two-sample: unrelated groups.'],
['Choosing a procedure: one group, mean', 'One-sample t.'],
['Choosing a procedure: two groups, proportions', 'Two-proportion z.'],
['Statistical conclusion about means', 'Always about the population mean (parameter), not the sample mean.'],
['Why t has heavier tails', 'Extra uncertainty from estimating σ with s.'],
['Effect of outliers on t procedures', 'Can distort x̄ and s; check data and consider whether the procedure is appropriate.'],
['Computer output: SE Coef', 'The standard error of the estimate.'],
['p-value from t', 'Probability, assuming H₀ is true, of a t-statistic as extreme as the observed one.'],
['Two-sided p-value', 'Double the one-tail area from the t distribution.'],
['Experiment comparison of two means', 'Random assignment to two groups allows a causal conclusion if the difference is significant.'],
['Randomized block and paired t', 'Matched pairs designs are analyzed with paired t procedures.'],
['Large n and t', 'With large n the CLT allows t procedures even for skewed populations.'],
['Meaning of “convincing evidence”', 'The p-value is below the significance level.'],
['Type I error in a t-test', 'Concluding a mean differs from μ₀ when it does not.'],
['Estimating σ for sample size', 'Use a prior estimate or pilot study to plan n for a desired margin of error.'],
['Effect size', 'The size of the difference between the sample statistic and the null value.'],
['Subtracting in the paired differences', 'Be consistent (after − before) and interpret the sign in context.']
],
quiz: [
['A sample of n = 16 has x̄ = 50 and s = 8. The standard error of the mean is', ['0.5', '2', '8', '12.5'], 1, '8/√16 = 2.'],
['Which is required to use a t procedure for a mean with n = 12?', ['n ≥ 30', 'Data with no strong skewness or outliers', 'Known σ', 'Two populations'], 1, 'For small n, check the sample data for approximate normality.'],
['A researcher measures blood pressure for the same 20 patients before and after a drug. The appropriate test is', ['two-sample t-test', 'paired t-test', 'two-proportion z-test', 'chi-square'], 1, 'Before and after measurements on the same subjects are paired.'],
['A 95% t-interval for μ is (12.1, 15.3). A test of H₀: μ = 16 vs. Hₐ: μ ≠ 16 at α = 0.05 would', ['reject H₀', 'fail to reject H₀', 'accept H₀', 'be impossible'], 0, '16 is outside the interval.'],
['Compared with a standard normal distribution, a t distribution with df = 5 has', ['thinner tails', 'heavier tails', 'a larger mean', 'no center'], 1, 'The t has more probability in the tails for small df.'],
['For a one-sample t-test with n = 25, df =', ['25', '24', '23', '26'], 1, 'df = n − 1.'],
['Two independent random samples of 40 each yield x̄₁ − x̄₂ = 5 with SE = 2. t =', ['0.4', '2.5', '5', '10'], 1, '5/2 = 2.5.'],
['Which condition is checked for the differences in a paired t-test?', ['Both groups are normal separately', 'Differences are approximately normal or n ≥ 30', 'Groups have equal variance', 'p̂ ≥ 10'], 1, 'The data analyzed are the differences.'],
['What happens to the width of a t-interval if n is increased and everything else stays the same?', ['It increases', 'It decreases', 'It stays the same', 'It becomes zero'], 1, 'SE decreases (and t* decreases slightly).'],
['Which of the following is a correct conclusion for H₀: μ = 100, p-value = 0.12, α = 0.05?', ['There is convincing evidence μ ≠ 100', 'There is not convincing evidence that μ differs from 100', 'μ = 100 is proven', 'The sample mean is 100'], 1, 'Fail to reject H₀.'],
['A random sample of 8 observations includes one extreme outlier. A t-interval for the mean is', ['appropriate without concern', 'questionable because of the outlier and small n', 'invalid for all n', 'always wider'], 1, 'Small samples need approximately symmetric data without outliers.'],
['The best design to compare two diets using 30 pairs of twins (one twin per diet, randomly assigned) is analyzed with', ['two-sample t', 'paired t', '1-prop z', 'chi-square test'], 1, 'Twin pairs are matched; analyze differences.']
],
frq: [
['A random sample of 15 tires from a manufacturer has a mean tread life of 52,400 miles with s = 3,100 miles. The data show no strong skewness or outliers. The company claims the mean tread life is at least 55,000 miles.\n\n(a) **State** hypotheses and **verify** conditions.\n(b) The test gives t = −3.25 with df = 14 and p-value ≈ 0.003. **State** a conclusion at α = 0.05.\n(c) **Explain** how a 95% confidence interval would support the conclusion.',
'(a) H₀: μ = 55,000; Hₐ: μ < 55,000 (μ = true mean tread life). Random sample; 15 tires < 10% of production; the sample shows no strong skewness or outliers, so approximately normal.\n(b) The p-value 0.003 < 0.05, so reject H₀. There is convincing evidence that the true mean tread life is less than 55,000 miles.\n(c) A 95% interval would lie below 55,000 (or not contain it), indicating 55,000 is not a plausible value for the mean.']
]
});
