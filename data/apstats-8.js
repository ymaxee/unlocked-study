KC.unit('apstats', 8, {
notes: `
## Chi-Square Tests

The **chi-square (χ²) statistic** compares **observed counts** with the counts **expected** if the null hypothesis is true.

$$χ² = Σ (Observed − Expected)² ÷ Expected$$

- The χ² distribution is **skewed right**, takes only nonnegative values, and its shape depends on **df**. Tests are **always right-tailed** (large χ² = strong evidence against H₀).
- **Conditions** for all chi-square tests: **Random** sample(s) or randomized experiment; **10%** (when sampling without replacement); **Large counts**: all **expected counts ≥ 5**.
- Chi-square tests use **counts** (not percentages) of categorical data.
- **Calculator**: **χ²cdf(lower, upper, df)** for p-values; **χ²-Test** for independence/homogeneity (matrix input); **χ²GOF-Test** for goodness of fit.

## Goodness-of-Fit Test

Tests whether a **population's distribution of one categorical variable** matches a **specified distribution**.

- H₀: the distribution of [variable] is as claimed (give the proportions). Hₐ: the distribution is different from the claimed one (at least one proportion differs).
- **Expected count** = n × (claimed proportion).
- **df = (number of categories) − 1**.

:::example
A candy maker claims colors are 30% red, 30% blue, 40% green. In a sample of 200, observed counts are 70, 50, 80. Expected: 60, 60, 80. χ² = 100/60 + 100/60 + 0 ≈ 3.33, df = 2. Critical value (α = 0.05) is 5.99, so we fail to reject H₀.
:::

## Tests for Two Categorical Variables

### Test for homogeneity

Compares the **distribution of a categorical variable across several populations or treatments** (one **variable**, multiple **independent samples**, or treatments in an experiment).

- H₀: The distribution of [variable] is the same for all [populations/treatments]. Hₐ: The distribution of [variable] is not the same for all.
- Setup: **a separate random sample from each group** (rows per sample).

### Test for independence

Tests whether two categorical variables are **associated** in **one population** (a **single sample** classified on two variables).

- H₀: [Variable 1] and [Variable 2] are **independent** (no association) in the population. Hₐ: they are associated (dependent).
- Setup: **one random sample** of individuals categorized by both variables.

### Computations for both

- **Expected count** for each cell = (row total × column total) ÷ table total.
- **df = (rows − 1)(columns − 1)**.
- Compute χ², find the p-value from the χ² distribution (right tail), and conclude in context.

### Differences between the tests

| | Goodness of fit | Homogeneity | Independence |
| --- | --- | --- | --- |
| Number of samples | 1 | 2 or more | 1 |
| Variables | 1 categorical | 1 categorical (compared across groups) | 2 categorical |
| df | categories − 1 | (r − 1)(c − 1) | (r − 1)(c − 1) |
| Expected counts | n × proportion | row total × column total / n | row total × column total / n |

### Follow-up and interpretation

- Examine the **contributions** (O − E)²/E for each cell to see which cells contribute most to a significant result.
- A significant result shows **evidence of association/difference**, not causation (unless it comes from a randomized experiment).
- Chi-square tests on **tables** can be done by hand or using the calculator matrix.

:::exam
Typical question patterns:
- Choose the correct chi-square test (GOF, homogeneity, or independence) from the study design.
- State hypotheses, check conditions (expected counts ≥ 5), compute expected counts, χ², df, and conclude in context.
- Interpret computer output and identify which cell contributes most.
- Explain why a table of observed counts supports or fails to support association.

Common mistakes:
- Using percentages instead of counts to compute χ².
- Checking the "≥ 5" condition with observed counts rather than expected counts.
- Stating hypotheses about means or proportions of one category rather than distributions.
- Using the wrong df.
- Saying the test proves a cause-and-effect relationship.
:::
`,
cards: [
['Chi-square (χ²) statistic', 'Σ (Observed − Expected)² ÷ Expected; measures how far observed counts are from expected counts.'],
['Shape of the χ² distribution', 'Skewed right; nonnegative values; shape depends on df.'],
['Direction of a chi-square test', 'Always right-tailed; large χ² gives a small p-value.'],
['Conditions for chi-square tests', 'Random, 10% condition, and all expected counts at least 5.'],
['Expected count condition', 'All expected counts must be ≥ 5 (not observed counts).'],
['χ²cdf', 'Calculator function for finding the p-value from a χ² statistic and df.'],
['χ²GOF-Test', 'Calculator function for a chi-square goodness-of-fit test.'],
['χ²-Test', 'Calculator function for chi-square tests of independence or homogeneity using a matrix.'],
['Goodness-of-fit test', 'Tests whether a categorical variable’s distribution matches a claimed distribution.'],
['H₀ for goodness of fit', 'The distribution of the variable is as claimed (specified proportions).'],
['Hₐ for goodness of fit', 'The distribution differs from the claimed one (at least one proportion differs).'],
['Expected count (GOF)', 'Sample size × hypothesized proportion.'],
['df for goodness of fit', 'Number of categories − 1.'],
['Test for homogeneity', 'Compares the distribution of a categorical variable across several populations or treatments.'],
['H₀ for homogeneity', 'The distribution of the variable is the same in all populations/treatments.'],
['Setting for homogeneity', 'Separate random samples from each population, or random assignment to treatments.'],
['Test for independence', 'Tests whether two categorical variables are associated in a single population.'],
['H₀ for independence', 'The two variables are independent (not associated).'],
['Hₐ for independence', 'The two variables are associated (not independent).'],
['Setting for independence', 'One random sample classified by both variables.'],
['Expected count (two-way table)', '(row total × column total) ÷ table total.'],
['df for two-way table', '(rows − 1)(columns − 1).'],
['Large χ² value', 'Observed counts are far from expected; evidence against H₀.'],
['Small p-value in chi-square', 'Convincing evidence that the distribution differs or variables are associated.'],
['Chi-square contribution', '(O − E)²/E for each cell; shows which cells most influence the result.'],
['Conclusion wording: independence', '“There is convincing evidence of an association between [variable 1] and [variable 2] in the population.”'],
['Conclusion wording: homogeneity', '“There is convincing evidence that the distribution of [variable] is not the same for [groups].”'],
['Conclusion wording: GOF', '“There is convincing evidence that the distribution of [variable] differs from the claimed distribution.”'],
['Chi-square uses counts', 'Do not use percentages or proportions for the observed values.'],
['Chi-square and causation', 'Only randomized experiments can support causal conclusions.'],
['Number of samples: GOF', 'One sample.'],
['Number of samples: homogeneity', 'Two or more independent samples.'],
['Number of samples: independence', 'One sample.'],
['Number of categorical variables: GOF', 'One.'],
['Number of categorical variables: independence', 'Two.'],
['Critical value for χ² at α = 0.05, df = 2', 'About 5.99.'],
['Critical value for χ² at α = 0.05, df = 1', 'About 3.84.'],
['Critical value for χ² at α = 0.05, df = 3', 'About 7.81.'],
['Why chi-square for categorical data', 'It compares counts across categories instead of means.'],
['Computing expected counts from totals', 'Assumes no association (or the same distribution) among the groups.'],
['If an expected count is below 5', 'Chi-square condition fails; consider combining categories or collecting more data.'],
['Two-way table dimensions', 'r rows by c columns, excluding totals.'],
['Segmented bar graph and chi-square', 'Visual comparison of conditional distributions that precedes a formal test.'],
['10% condition for chi-square', 'Sample size should be less than 10% of the population when sampling without replacement.'],
['Interpreting a large contribution', 'A cell where observed counts differ greatly from expected; points to the source of association.'],
['Chi-square vs. z-test', 'Chi-square handles more than two categories or groups; z-tests compare one or two proportions.'],
['Reading computer output', 'Look for the χ² statistic, df, p-value, and expected counts.'],
['Chi-square test is not for', 'Quantitative variables’ means or relationships (use t tests or regression).'],
['Rounding expected counts', 'Keep decimals; do not round before calculating χ².'],
['Null hypothesis meaning in independence test', 'Knowing a person’s category in one variable gives no information about their category in the other.'],
['Statistical significance and chi-square', 'Small p-value suggests the pattern is unlikely due to chance alone.']
],
quiz: [
['A die is rolled 120 times to test whether it is fair. What is the correct test?', ['Chi-square goodness of fit', 'Chi-square test for independence', 'Two-sample t-test', 'Paired t-test'], 0, 'One categorical variable compared with a claimed distribution.'],
['A random sample of 300 adults is classified by education level and by political party. Which test checks for an association?', ['Goodness of fit', 'Homogeneity', 'Independence', 'One-proportion z-test'], 2, 'A single sample classified on two variables suggests independence.'],
['A 3 × 4 table (not counting totals) has df =', ['6', '12', '11', '7'], 0, '(3 − 1)(4 − 1) = 6.'],
['The expected count for a cell with row total 40, column total 50, and table total 200 is', ['5', '10', '20', '25'], 1, '40 × 50 ÷ 200 = 10.'],
['In a goodness-of-fit test with 5 categories, df =', ['5', '4', '3', '25'], 1, 'Categories − 1.'],
['χ² = 8.2 with df = 3 (critical value 7.81 at α = 0.05). The decision is', ['fail to reject H₀', 'reject H₀', 'cannot tell', 'accept H₀'], 1, '8.2 exceeds 7.81, so p < 0.05.'],
['Which condition must be checked for a chi-square test?', ['All observed counts ≥ 5', 'All expected counts ≥ 5', 'n ≥ 30', 'The data are normal'], 1, 'Expected counts must be at least 5.'],
['Students are randomly assigned to three teaching methods and later classified by pass/fail. A test of whether pass rates differ among methods is a test of', ['independence', 'homogeneity', 'goodness of fit', 'paired t'], 1, 'Distribution of one variable compared across groups.'],
['A chi-square statistic is always', ['negative', 'nonnegative', 'less than 1', 'normally distributed'], 1, 'Squared terms divided by positive expected counts are nonnegative.'],
['A significant chi-square test for independence between smoking and a disease (observational study) shows', ['smoking causes the disease', 'an association between smoking and the disease', 'no association', 'the sample was biased'], 1, 'Observational data show association, not causation.'],
['Which would be the best null hypothesis for a test of homogeneity comparing colors in three bags?', ['The mean color is equal', 'The distribution of colors is the same in all three bags', 'The bags are independent', 'The bags have equal mass'], 1, 'Homogeneity compares distributions across groups.'],
['Which statement about the χ² distribution is true?', ['It is symmetric', 'It is right-skewed and nonnegative', 'It is centered at 0', 'It has no df'], 1, 'Larger df makes it less skewed but still nonnegative.']
],
frq: [
['A genetics experiment predicts offspring phenotypes in the ratio 9:3:3:1. In a sample of 160 offspring, the observed counts are 80, 31, 30, 19.\n\n(a) **Identify** the appropriate test and **state** hypotheses.\n(b) **Calculate** the expected counts and verify conditions.\n(c) Given χ² ≈ 4.5 with df = 3 and p ≈ 0.21, **state** a conclusion at α = 0.05.',
'(a) Chi-square goodness-of-fit. H₀: the phenotypes occur in the proportions 9/16, 3/16, 3/16, 1/16; Hₐ: at least one proportion differs.\n(b) Expected: 90, 30, 30, 10. All expected counts ≥ 5; the sample is random and less than 10% of all offspring.\n(c) p ≈ 0.21 > 0.05, so fail to reject H₀. There is not convincing evidence that the offspring ratios differ from 9:3:3:1.']
]
});
