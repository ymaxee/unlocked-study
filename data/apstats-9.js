KC.unit('apstats', 9, {
notes: `
## Inference for the Slope of a Regression Line

Unit 2 described a sample regression line ŷ = a + bx. Unit 9 uses the sample slope **b** to make inferences about the true population slope **β** (the true mean change in y for each one-unit increase in x).

- The sampling distribution of b is centered at β and follows a **t distribution with df = n − 2** (two parameters, slope and intercept, are estimated).
- **Standard error of the slope**: SE_b measures the typical variation of b from sample to sample. It is given in computer output.

### Conditions: LINER

- **L**inear: the true relationship between x and y is linear (check the scatterplot and **residual plot** for no pattern).
- **I**ndependent: observations are independent (random sample/randomized experiment; **10% condition** when sampling without replacement).
- **N**ormal: for each x, the response varies **normally** around the line (check residuals with a histogram, dotplot, or normal probability plot: roughly symmetric, no strong skew or outliers).
- **E**qual SD: the standard deviation of y is the same for all x (**constant spread**: residual plot has a similar vertical spread, not a fan).
- **R**andom: data come from a random sample or randomized experiment.

(Linear, Independent, Normal, Equal variance, Random.)

## Confidence Interval for the Slope

\`b ± t*·SE_b\`, with **df = n − 2**. **Calculator**: **LinRegTInt**.

Interpret: "We are 95% confident that the interval from __ to __ captures the true slope of the population regression line relating [y] to [x]," or "for each one-unit increase in x, the true mean of y changes by an amount between __ and __."

- If the interval **excludes 0**, there is evidence of a linear relationship between x and y.

## Significance Test for the Slope

- H₀: β = 0 (no linear relationship between x and y). Hₐ: β ≠ 0 (or < 0 or > 0).
- **Test statistic**: \`t = (b − 0) ÷ SE_b\`, df = n − 2. **Calculator**: **LinRegTTest** (gives t, p-value, b, s, r², r).
- A small p-value gives convincing evidence of a **linear relationship** (nonzero slope) between x and y in the population.

### Reading computer output

Typical regression output lists:

| Predictor | Coef | SE Coef | T | P |
| --- | --- | --- | --- | --- |
| Constant | a | SE of a | | |
| x variable | **b** | **SE_b** | **t** | **P** |

Also: **S** (standard deviation of residuals), **R-Sq** (r²). The p-value in the row of the explanatory variable is for a **two-sided** test of H₀: β = 0. For a one-sided Hₐ, halve it (if the sign of b matches Hₐ).

- Use **b** and **SE_b** to build intervals: b ± t*·SE_b.
- r = ±√r² with the sign of b.

:::example
Computer output: Coef for hours = 2.4, SE Coef = 0.6, n = 20. t = 2.4/0.6 = 4.0, df = 18, p ≈ 0.001. There is convincing evidence of a linear relationship between hours and score. A 95% interval: 2.4 ± 2.101(0.6) = (1.14, 3.66).
:::

### Interpreting results

- Statistical significance does not imply a **strong** relationship; check r² and the scatterplot.
- Inference about the slope relates to **mean y** for each x; it does not predict individuals exactly.
- Extrapolation remains risky.
- Causation requires a randomized experiment.

:::exam
Typical question patterns:
- Verify LINER conditions using scatterplots, residual plots, and normal probability plots of residuals.
- State hypotheses, find t and p-value from output, and conclude in context.
- Construct and interpret a confidence interval for the slope from output.
- Explain the meaning of the slope, SE_b, r², and s.
- Explain what a confidence interval containing 0 implies.

Common mistakes:
- Using df = n − 1 instead of n − 2.
- Interpreting the slope as a change for an individual rather than the mean response.
- Reading the p-value from the constant row instead of the explanatory variable.
- Saying "significant" means "strong."
- Forgetting to check residual plots for pattern or fan shapes.
:::
`,
cards: [
['Population slope (β)', 'True change in the mean of y for each one-unit increase in x in the population.'],
['Sample slope (b)', 'Slope of the sample least-squares line; estimates β.'],
['df for slope inference', 'n − 2.'],
['Standard error of the slope (SE_b)', 'Typical variation of the sample slope from sample to sample; given in computer output.'],
['LINER conditions', 'Linear, Independent, Normal residuals, Equal SD (constant spread), Random.'],
['Linear condition', 'The true relationship is linear; check scatterplot and residual plot (no curved pattern).'],
['Independent condition', 'Observations are independent; random sample and 10% condition.'],
['Normal condition (regression)', 'Residuals (for each x) are approximately normal; check a histogram, dotplot, or NPP of residuals.'],
['Equal SD condition', 'Spread of residuals is constant across x; no fan-shaped pattern.'],
['Random condition (regression)', 'Data come from a random sample or randomized experiment.'],
['Confidence interval for slope', 'b ± t*·SE_b, with df = n − 2.'],
['LinRegTInt', 'Calculator function for a confidence interval for a regression slope.'],
['Interpreting a slope interval', '“We are C% confident that the true slope for predicting y from x is between __ and __.”'],
['Interval for slope excludes 0', 'Convincing evidence of a linear relationship between x and y.'],
['Interval for slope includes 0', 'A slope of 0 is plausible; no convincing evidence of a linear relationship.'],
['H₀ for slope test', 'β = 0: no linear relationship between x and y.'],
['Hₐ for slope test', 'β ≠ 0 (or < 0, > 0): there is a linear relationship.'],
['Test statistic for slope', 't = (b − 0) ÷ SE_b.'],
['LinRegTTest', 'Calculator function for a t-test for the slope; outputs t, p-value, b, s, r², r.'],
['Conclusion for a slope test', 'Small p-value: convincing evidence of a linear relationship between x and y in the population.'],
['Computer output: Coef column', 'Gives the intercept (constant) and slope estimates.'],
['Computer output: SE Coef', 'Standard errors for the intercept and slope.'],
['Computer output: T', 'Test statistic for H₀: coefficient = 0.'],
['Computer output: P', 'Two-sided p-value for H₀: coefficient = 0.'],
['Computer output: S', 'Standard deviation of the residuals; typical prediction error.'],
['Computer output: R-Sq', 'r²; the proportion of variation in y explained by the linear model.'],
['Getting r from output', 'Take the square root of R-Sq and use the sign of the slope.'],
['One-sided p-value from output', 'Divide the two-sided p-value by 2 if the sign of b matches Hₐ.'],
['Residual plot with fan shape', 'Violates the equal SD condition.'],
['Residual plot with curve', 'Violates the linearity condition.'],
['Normal probability plot of residuals', 'Roughly straight line suggests the normal condition is satisfied.'],
['Significance vs. strength', 'A significant slope does not necessarily mean a strong relationship; check r².'],
['What slope inference is about', 'The mean response for each x, not an exact value for individuals.'],
['Extrapolation in inference', 'Conclusions apply only within the range of the observed x-values.'],
['Association vs. causation', 'Only randomized experiments support cause-and-effect conclusions.'],
['Why df = n − 2', 'Two parameters (intercept and slope) are estimated from the data.'],
['Margin of error for slope', 't* × SE_b.'],
['Effect of larger n on SE_b', 'SE_b decreases, giving narrower intervals.'],
['Slope b from r', 'b = r(s_y ÷ s_x).'],
['Meaning of s in regression', 'Typical distance of the observed y-values from the predicted values.'],
['Constant (intercept) row in output', 'Not used for the slope test; check the explanatory variable row.'],
['Hypothesis in terms of correlation', 'Testing β = 0 is equivalent to testing that the population correlation is 0.'],
['10% condition for regression', 'Sample size is less than 10% of the population when sampling without replacement.'],
['Lurking variable and regression', 'May explain an association; causation cannot be inferred from observational data.'],
['Describing the relationship from output', 'Report b, SE_b, t, p-value, and r² in context.'],
['Using the interval for prediction of the mean', 'Slope interval estimates change per unit x; intervals for individual predictions are wider.'],
['Linear relationship test conclusion template', '“Because p < α, there is convincing evidence of a linear relationship between [x] and [y] for [population].”'],
['Outliers in slope inference', 'Influential points can change b and SE_b; examine them before concluding.'],
['Residual', 'Observed y − predicted y; used to check conditions.'],
['Pattern in residual plot', 'Indicates model inadequacy or violated conditions.'],
['Slope units', 'Units of y per unit of x.']
],
quiz: [
['A regression slope has b = 3.2 and SE_b = 0.8 with n = 25. The test statistic for H₀: β = 0 is', ['2.56', '4.0', '0.25', '3.2'], 1, 't = 3.2/0.8 = 4.0.'],
['The degrees of freedom for inference about the slope with n = 25 are', ['25', '24', '23', '22'], 2, 'df = n − 2.'],
['Which is NOT one of the conditions for inference about the slope?', ['Linear relationship', 'Equal standard deviation of residuals', 'Normal distribution of x', 'Independent observations'], 2, 'The condition concerns normal residuals, not x.'],
['A 95% confidence interval for the slope is (−0.4, 1.8). What can you conclude?', ['Convincing evidence of a positive slope', 'A slope of 0 is plausible; no convincing evidence of a linear relationship', 'The relationship is strong', 'The slope is negative'], 1, '0 is in the interval.'],
['A residual plot has a clear fan shape. Which condition is violated?', ['Linearity', 'Equal standard deviation', 'Normality', 'Independence'], 1, 'The spread of residuals changes with x.'],
['In regression output, the p-value for the explanatory variable tests', ['H₀: α = 0', 'H₀: β = 0', 'H₀: r² = 0', 'H₀: μ = 0'], 1, 'It tests the slope against 0.'],
['Which interpretation of the interval (1.2, 3.8) for the slope of hours studied vs. score is correct?', ['Each student gains between 1.2 and 3.8 points per hour', 'We are confident the true mean increase in score per extra hour studied is between 1.2 and 3.8 points', 'Studying causes a gain of 1.2 to 3.8', 'The sample slope is between 1.2 and 3.8'], 1, 'It estimates the population slope (mean change).'],
['A significant slope test with a very small r² indicates', ['a strong linear relationship', 'evidence of a relationship that explains little of the variation', 'no relationship', 'invalid data'], 1, 'Large samples can detect weak but real relationships.'],
['If r² = 0.49 and the slope is negative, r equals', ['0.7', '−0.7', '0.49', '−0.49'], 1, 'r = −√0.49 = −0.7.'],
['The standard error of the slope would decrease if', ['n decreased', 'n increased', 'the scatter around the line increased', 'x had no variation'], 1, 'Larger samples give more precise slope estimates.'],
['A normal probability plot of residuals is roughly linear. This supports the', ['linearity condition', 'normal condition', 'independence condition', 'random condition'], 1, 'Roughly linear NPP indicates approximately normal residuals.'],
['t* for a 95% CI for the slope with n = 12 is found using', ['df = 12', 'df = 11', 'df = 10', 'df = 2'], 2, 'df = n − 2 = 10.']
],
frq: [
['A random sample of 20 used cars records age (years) and price (thousands of dollars). Regression output gives: Constant 24.1; Age coefficient −1.9 with SE Coef 0.5; R-Sq = 62%.\n\n(a) **Verify** which conditions can be checked using a residual plot.\n(b) **Calculate** the test statistic and describe the conclusion for H₀: β = 0 vs. Hₐ: β ≠ 0 (assume p ≈ 0.001).\n(c) **Construct** and **interpret** a 95% confidence interval for the slope (t* = 2.101).',
'(a) The residual plot checks the linear condition (no curved pattern) and equal standard deviation (no fan shape); the NPP or histogram of residuals checks normality.\n(b) t = −1.9/0.5 = −3.8, df = 18. The p-value ≈ 0.001 is below α = 0.05, so there is convincing evidence of a linear relationship between age and price.\n(c) −1.9 ± 2.101(0.5) = (−2.95, −0.85). We are 95% confident that for each additional year of age, the true mean price decreases by between $850 and $2,950.']
]
});
