KC.unit('apstats', 6, {
notes: `
## Confidence Intervals for Proportions

A **confidence interval** gives a range of plausible values for a parameter. General form: **statistic ± (critical value) × (standard error)**, where the second part is the **margin of error**.

### One-proportion z-interval

\`p̂ ± z*·√[p̂(1 − p̂) ÷ n]\`

**Conditions**: **Random** sample; **10%**: n ≤ 10% of the population; **Large Counts**: n·p̂ ≥ 10 and n(1 − p̂) ≥ 10.

Common critical values **z***: 90% → 1.645; 95% → 1.96; 99% → 2.576.

**Calculator**: STAT → TESTS → **1-PropZInt**.

### Interpretation

- **Interval**: "We are 95% confident that the interval from __ to __ captures the true proportion of [population] who [characteristic]."
- **Confidence level**: "If we took many random samples of this size and constructed an interval from each, about 95% of those intervals would capture the true proportion." It is **not** the probability that this particular interval contains p, and **not** the percent of data in the interval.

### Margin of error and sample size

- Margin of error **decreases** with larger n and **increases** with higher confidence levels.
- To find the sample size for a desired margin of error m: \`n ≥ (z*/m)²·p̂(1 − p̂)\`; use p̂ = 0.5 if no estimate (conservative). **Round up**.
- Only **sampling variability** is included in the margin of error; bias is not addressed.

## Significance Tests for Proportions

### Logic of a test

A **significance test** assesses evidence against a **null hypothesis** (H₀: parameter = a claimed value, p₀) in favor of an **alternative hypothesis** (Hₐ: p < p₀, p > p₀, or p ≠ p₀). Use a **two-sided** alternative unless there is a reason for direction.

The **p-value** is the probability, assuming H₀ is true, of getting a sample statistic as extreme as or more extreme than the one observed. A small p-value is evidence against H₀.

- **Significance level α** (often 0.05). If **p-value ≤ α**, **reject H₀** (convincing evidence for Hₐ). If p-value > α, **fail to reject H₀** (not convincing evidence for Hₐ). Never "accept H₀."

### One-proportion z-test

\`z = (p̂ − p₀) ÷ √[p₀(1 − p₀) ÷ n]\`

**Conditions**: Random; 10%; **Large Counts using p₀**: np₀ ≥ 10 and n(1 − p₀) ≥ 10. **Calculator**: **1-PropZTest**.

### Steps for a complete test (PHANTOMS or State–Plan–Do–Conclude)

1. **State** H₀ and Hₐ (in context, defining p).
2. **Plan**: name the test and check conditions.
3. **Do**: compute the test statistic and p-value.
4. **Conclude**: compare the p-value to α and state a conclusion in context linked to the p-value.

### Errors and power

- **Type I error**: rejecting a true H₀ (a false positive). **P(Type I) = α.**
- **Type II error**: failing to reject a false H₀ (a false negative). P(Type II) = β.
- **Power** = 1 − β: the probability of correctly rejecting a false H₀. Power increases with larger **sample size**, larger **α**, larger **effect size** (parameter farther from p₀), and lower variability.
- Consequences: Type I could mean an ineffective treatment is approved; Type II could mean an effective one is missed.

## Two-Proportion Procedures

### Two-proportion z-interval

\`(p̂₁ − p̂₂) ± z*·√[p̂₁(1 − p̂₁)/n₁ + p̂₂(1 − p̂₂)/n₂]\`

Interpret: "We are 95% confident that the true difference in proportions p₁ − p₂ is between __ and __." If the interval **contains 0**, a difference of 0 is plausible. **Calculator**: **2-PropZInt**.

### Two-proportion z-test

H₀: p₁ = p₂ (or p₁ − p₂ = 0). Use the **pooled (combined) proportion** p̂_c = (X₁ + X₂) ÷ (n₁ + n₂):

\`z = (p̂₁ − p̂₂) ÷ √[p̂_c(1 − p̂_c)(1/n₁ + 1/n₂)]\`

**Conditions**: two independent random samples (or randomized experiment); 10% for each; large counts for each (with pooled value). **Calculator**: **2-PropZTest** (pools automatically). Pool for **tests** (since H₀ assumes equal proportions), **not for intervals**.

### Confidence intervals and tests

A two-sided test at level α agrees with a 1 − α confidence interval: if the interval for p excludes p₀, reject H₀.

:::exam
Typical question patterns:
- Construct and interpret a one- or two-proportion z-interval with conditions.
- Perform and conclude a one- or two-proportion z-test.
- Interpret a p-value, confidence level, Type I or Type II error, and power.
- Determine the sample size needed for a specified margin of error.
- Use an interval to judge a claim.

Common mistakes:
- Interpreting the confidence level as the probability the parameter is in the interval.
- Using p̂ instead of p₀ for large counts or the standard error in a test.
- Saying "accept the null" or "prove."
- Not stating conclusions in context with a link to the p-value.
- Pooling for a confidence interval.
:::
`,
cards: [
['Confidence interval', 'Range of plausible values for a parameter, computed from sample data.'],
['General form of a confidence interval', 'statistic ± (critical value) × (standard error).'],
['Margin of error', 'The critical value times the standard error; half the interval width.'],
['One-proportion z-interval formula', 'p̂ ± z*·√[p̂(1 − p̂)/n].'],
['z* for 90%, 95%, 99%', '1.645, 1.96, 2.576.'],
['Conditions for a 1-proportion z-interval', 'Random sample; 10% condition; np̂ ≥ 10 and n(1 − p̂) ≥ 10.'],
['1-PropZInt', 'Calculator function for a one-proportion z-interval.'],
['Interpreting a confidence interval', '“We are C% confident that the interval from __ to __ captures the true proportion/mean of …”'],
['Interpreting the confidence level', 'If we repeated the sampling many times, about C% of the intervals would capture the true parameter.'],
['Effect of larger n on margin of error', 'Margin of error decreases.'],
['Effect of higher confidence level on margin of error', 'Margin of error increases (wider interval).'],
['Sample size for a proportion', 'n ≥ (z*/m)² p̂(1 − p̂); use p̂ = 0.5 if unknown; round up.'],
['What a margin of error does not include', 'Bias or other non-sampling errors.'],
['Null hypothesis (H₀)', 'The claim of no effect or no difference (parameter = specific value).'],
['Alternative hypothesis (Hₐ)', 'The claim we seek evidence for (<, >, or ≠ the null value).'],
['Two-sided alternative', 'Hₐ: p ≠ p₀.'],
['P-value', 'Probability of a result as extreme as observed, assuming H₀ is true.'],
['Small p-value', 'Evidence against H₀.'],
['Significance level (α)', 'Cutoff for the p-value (often 0.05) for deciding to reject H₀.'],
['Decision rule', 'If p-value ≤ α, reject H₀; otherwise, fail to reject.'],
['Fail to reject H₀', 'Not enough evidence to support Hₐ; does not prove H₀ is true.'],
['One-proportion z-test statistic', 'z = (p̂ − p₀) ÷ √[p₀(1 − p₀)/n].'],
['Conditions for a 1-proportion z-test', 'Random; 10%; np₀ ≥ 10 and n(1 − p₀) ≥ 10.'],
['1-PropZTest', 'Calculator function for a one-proportion z-test.'],
['Steps of a significance test', 'State hypotheses, check conditions, compute statistic and p-value, conclude in context.'],
['Concluding a test in context', 'Compare p-value to α and state whether there is or is not convincing evidence for Hₐ.'],
['Type I error', 'Rejecting a true null hypothesis (false positive); probability = α.'],
['Type II error', 'Failing to reject a false null hypothesis (false negative).'],
['Power', 'Probability of correctly rejecting a false null hypothesis (1 − β).'],
['Ways to increase power', 'Larger sample size, larger α, larger effect size, less variability.'],
['Relationship between α and Type II error', 'Raising α reduces the chance of a Type II error.'],
['Two-proportion z-interval formula', '(p̂₁ − p̂₂) ± z*·√[p̂₁(1 − p̂₁)/n₁ + p̂₂(1 − p̂₂)/n₂].'],
['2-PropZInt', 'Calculator function for a two-proportion interval.'],
['Interpreting a two-proportion interval with 0', 'If 0 is in the interval, no difference is plausible.'],
['Two-proportion z-test null hypothesis', 'H₀: p₁ = p₂ (or p₁ − p₂ = 0).'],
['Pooled proportion', 'p̂_c = (X₁ + X₂) ÷ (n₁ + n₂); used in two-proportion tests only.'],
['Why pool in a test', 'H₀ assumes the proportions are equal, so combine the data to estimate the common proportion.'],
['Why not pool in an interval', 'There is no assumption of equal proportions in an interval.'],
['2-PropZTest', 'Calculator function for a two-proportion z-test.'],
['Conditions for two-proportion procedures', 'Independent random samples or randomized experiment; 10%; large counts for each group.'],
['Link between interval and test', 'A two-sided test at α agrees with a (1 − α) confidence interval.'],
['Practical vs. statistical significance', 'A small effect can be statistically significant with a large sample but not practically important.'],
['Standard error for a proportion interval', '√[p̂(1 − p̂)/n].'],
['Conservative estimate p̂ = 0.5', 'Gives the largest standard error and the largest required sample size.'],
['Causation in experiments', 'A significant difference in a randomized experiment supports a cause-and-effect conclusion.'],
['Test statistic', 'Measures how many standard errors the sample statistic is from the null value.'],
['Why we never “accept H₀”', 'Lack of evidence against H₀ does not prove it is true.'],
['What a low p-value does not mean', 'It is not the probability that H₀ is true.'],
['One-sided test', 'Alternative in one direction only (< or >).'],
['Rejection region idea', 'Test statistic values extreme enough to give a p-value below α.']
],
quiz: [
['A 95% confidence interval for a proportion is (0.42, 0.52). Which is a correct interpretation?', ['There is a 95% chance p is in this interval', 'We are 95% confident the true proportion is between 0.42 and 0.52', '95% of the sample is between 0.42 and 0.52', 'The sample proportion is 0.95'], 1, 'The confidence level refers to the method’s success rate.'],
['Which would make a confidence interval narrower?', ['Higher confidence level', 'Larger sample size', 'Smaller sample size', 'Using p̂ = 0.5'], 1, 'The margin of error decreases with larger n.'],
['H₀: p = 0.4, p̂ = 0.45, p-value = 0.03, α = 0.05. The conclusion is', ['fail to reject H₀', 'reject H₀; convincing evidence that p ≠ 0.4', 'accept H₀', 'cannot tell'], 1, 'The p-value is below α, so there is convincing evidence against H₀.'],
['A Type I error in a test of H₀: a medicine is no better than a placebo means', ['concluding it works when it does not', 'concluding it doesn’t work when it does', 'rejecting a false H₀', 'failing to reject a true H₀'], 0, 'Rejecting a true null is a Type I error.'],
['Which change will increase the power of a test?', ['Decrease sample size', 'Decrease α', 'Increase sample size', 'Increase variability'], 2, 'Larger samples make tests more sensitive.'],
['For a one-proportion z-test, the large-counts condition should use', ['p̂', 'p₀', 'x̄', 'σ'], 1, 'Tests assume H₀ is true, so use p₀.'],
['In a two-proportion z-test, the pooled proportion is used because', ['samples are dependent', 'H₀ assumes the two proportions are equal', 'n is small', 'proportions are unknown'], 1, 'Under H₀ the common proportion is estimated by combining the data.'],
['A 95% CI for p₁ − p₂ is (−0.02, 0.10). What can you conclude?', ['p₁ is greater than p₂', 'Zero is plausible, so no convincing evidence of a difference', 'p₂ is greater than p₁', 'The test is invalid'], 1, '0 is in the interval.'],
['What sample size gives a margin of error of 0.03 at 95% confidence using p̂ = 0.5?', ['≈ 384', '≈ 1,068', '≈ 100', '≈ 2,000'], 1, 'n = (1.96/0.03)²(0.25) ≈ 1,067.1, round up to 1,068.'],
['A p-value of 0.20 means', ['H₀ is true with probability 0.20', 'if H₀ is true, a result this extreme happens 20% of the time', 'the effect size is 0.20', 'the Type I error rate is 0.20'], 1, 'The p-value is a conditional probability assuming H₀.'],
['Failing to reject a false null hypothesis is a', ['Type I error', 'Type II error', 'correct decision', 'power'], 1, 'This is a false negative.'],
['Which is NOT required for a one-proportion z-interval?', ['Random sample', 'n ≤ 10% of the population', 'np̂ ≥ 10 and n(1 − p̂) ≥ 10', 'Normal population'], 3, 'The population need not be normal for proportions.']
],
frq: [
['A company claims that 70% of its customers are satisfied. In a random sample of 200 customers (far fewer than 10% of all customers), 126 report being satisfied.\n\n(a) **State** hypotheses and **verify** the conditions for a one-proportion z-test.\n(b) The test statistic is z ≈ −1.23 with p-value ≈ 0.22. **State** a conclusion at α = 0.05.\n(c) **Describe** a Type II error in this context.',
'(a) H₀: p = 0.70, Hₐ: p ≠ 0.70 (p = true proportion of satisfied customers). Random sample; 200 is less than 10% of customers; np₀ = 140 ≥ 10 and n(1−p₀) = 60 ≥ 10.\n(b) Since 0.22 > 0.05, fail to reject H₀. There is not convincing evidence that the true proportion of satisfied customers differs from 0.70.\n(c) Concluding there is not convincing evidence against the 70% claim when the true proportion is actually different from 70%.']
]
});
