KC.unit('apstats', 2, {
notes: `
## Two Categorical Variables

A **two-way table** shows counts for combinations of two categorical variables. **Marginal distributions** are the row or column totals (as percents); **conditional distributions** show the distribution of one variable within each category of another. To check for an **association**, compare conditional percentages: if they differ, the variables are associated. Display with **segmented bar graphs** or **mosaic plots**. **Association is not causation.**

## Two Quantitative Variables

### Scatterplots

A **scatterplot** shows the relationship between an **explanatory (x)** and **response (y)** variable. Describe: **direction** (positive/negative), **form** (linear/curved), **strength** (strong/moderate/weak), and **unusual features** (outliers, clusters), in context.

### Correlation

The **correlation coefficient r** measures the **strength and direction of a linear relationship**.

- −1 ≤ r ≤ 1; r near ±1 = strong linear; r near 0 = weak or no linear relationship.
- r has **no units**, is **not resistant** to outliers, and does not change when units are changed or x and y are swapped.
- **Correlation does not imply causation**; **lurking variables** may explain relationships.
- A high r does not guarantee a linear form: always check the scatterplot.

### Least-squares regression line (LSRL)

\`ŷ = a + bx\`

- **Slope b** = r (s_y ÷ s_x): the predicted change in y for each one-unit increase in x. **Intercept a** = ȳ − b·x̄: the predicted y when x = 0 (may not make sense in context).
- The line passes through (x̄, ȳ) and **minimizes the sum of squared residuals**.
- Interpret in context: "For each additional [unit of x], the predicted [y] increases/decreases by [b] [units of y]."
- **Prediction** is reliable within the range of observed x (**interpolation**); **extrapolation** beyond it is risky.

### Residuals

A **residual** = observed y − predicted ŷ. Positive residual: the model **underpredicted**; negative: **overpredicted**. The sum of residuals is zero.

**Residual plot** (residuals vs x or ŷ): a **random scatter** with no pattern suggests a linear model is appropriate. A **curved pattern** means a linear model is not appropriate. A "fan" shape means unequal spread.

### Coefficient of determination r²

**r²** is the proportion of the variation in y that is explained by the linear relationship with x. Interpretation: "About [r²]% of the variation in [y] is accounted for by the linear regression model using [x]." The **standard deviation of the residuals (s)** measures the typical prediction error.

### Outliers, high-leverage, and influential points

- A **regression outlier** has a large residual.
- A **high-leverage point** has an extreme x-value.
- An **influential point** changes the slope, intercept, or correlation substantially when removed (often high-leverage and far from the line).

### Transformations

If the relationship is curved, **transform** x and/or y (log, square root, reciprocal) to get linear data. Fit an LSRL to transformed data and check the residual plot.

:::example Interpreting a regression
ŷ = 12.5 + 2.4x where x = hours studied and y = exam score, r² = 0.64. For each additional hour studied, the predicted score increases by 2.4 points. About 64% of the variation in scores is accounted for by the linear relationship with hours studied.
:::

:::exam
Typical question patterns:
- Describe a scatterplot's direction, form, strength, and unusual points.
- Interpret slope, y-intercept, r, r², and residuals in context.
- Use a residual plot to decide whether a linear model is appropriate.
- Use computer output to write the LSRL.
- Identify influential points and explain their effect.

Common mistakes:
- Interpreting the slope as the change in x for each unit of y.
- Interpreting r² as the percent of points on the line.
- Concluding causation from correlation or association.
- Extrapolating beyond the data.
- Using the y-intercept literally when x = 0 is meaningless.
:::
`,
cards: [
['Two-way table', 'Table of counts for two categorical variables.'],
['Marginal distribution', 'Distribution of one variable alone, from row or column totals.'],
['Conditional distribution', 'Distribution of one variable among individuals in a specific category of the other.'],
['Association (categorical)', 'Variables are associated if conditional distributions differ.'],
['Segmented bar graph', 'Shows conditional distributions as bars divided into segments.'],
['Explanatory variable', 'Variable that may help explain or predict changes in the response (x).'],
['Response variable', 'Outcome variable measured (y).'],
['Scatterplot', 'Graph of paired quantitative data (x, y).'],
['Describing a scatterplot', 'Direction, form, strength, and unusual features, in context.'],
['Positive association', 'As x increases, y tends to increase.'],
['Negative association', 'As x increases, y tends to decrease.'],
['Correlation coefficient (r)', 'Measures the direction and strength of a linear relationship (−1 to 1).'],
['r near ±1', 'Strong linear relationship.'],
['r near 0', 'Weak or no linear relationship.'],
['Properties of r', 'No units; not resistant to outliers; unchanged by swapping x and y or linear changes of units.'],
['Correlation vs. causation', 'Correlation alone does not show that one variable causes changes in the other.'],
['Lurking variable', 'An unmeasured variable that influences the relationship between variables.'],
['Least-squares regression line (LSRL)', 'The line that minimizes the sum of squared residuals.'],
['Regression equation form', 'ŷ = a + bx.'],
['Slope of LSRL', 'Predicted change in y for each one-unit increase in x; b = r(s_y/s_x).'],
['Interpreting slope', 'For each additional unit of x, the predicted y changes by b units.'],
['Y-intercept of LSRL', 'Predicted y when x = 0; a = ȳ − b·x̄.'],
['LSRL passes through', 'The point (x̄, ȳ).'],
['Interpolation', 'Predicting y for an x-value within the range of the data.'],
['Extrapolation', 'Predicting y for an x-value outside the data range; unreliable.'],
['Residual', 'Observed y minus predicted ŷ.'],
['Positive residual', 'Actual value is above the line; the model underestimates.'],
['Negative residual', 'Actual value is below the line; the model overestimates.'],
['Sum of residuals', 'Always zero for the LSRL.'],
['Residual plot', 'Plot of residuals versus x or ŷ used to check model fit.'],
['Good residual plot', 'Random scatter with no pattern around zero.'],
['Curved residual plot', 'Indicates a linear model is not appropriate.'],
['Fan-shaped residual plot', 'Indicates non-constant variance in the residuals.'],
['Coefficient of determination (r²)', 'Proportion of variation in y explained by the linear relationship with x.'],
['Interpreting r²', '“About r² percent of the variation in y is accounted for by the linear relationship with x.”'],
['Standard deviation of residuals (s)', 'Typical size of prediction errors from the regression line.'],
['Regression outlier', 'Point with a large residual.'],
['High-leverage point', 'Point with an extreme x-value.'],
['Influential point', 'Point that, if removed, markedly changes the regression line.'],
['Transformation', 'Applying a function (log, square root) to make a curved relationship linear.'],
['Effect of an outlier on r', 'Can raise or lower r substantially; r is not resistant.'],
['Relationship between r and slope sign', 'Slope and r always have the same sign.'],
['Slope from r', 'b = r × (s_y ÷ s_x).'],
['r² from r', 'Square the correlation coefficient.'],
['Computer output: coefficient column', 'Gives the intercept (constant) and the slope for the explanatory variable.'],
['Reading r from r²', 'r = ±√r²; the sign matches the slope.'],
['Describing strength', 'Strong, moderate, or weak, based on how closely points follow the form.'],
['Cluster in scatterplot', 'Separate group of points that may indicate a lurking subgroup.'],
['Non-linear form', 'Curved pattern; consider a transformation.'],
['Why check the scatterplot', 'r can be high for curved data; plots reveal form and outliers.'],
['Units of the slope', 'Units of y per unit of x.'],
['Percent of variation unexplained', '1 − r².'],
['Association vs. causation (experiments)', 'Only well-designed randomized experiments can support causal conclusions.']
],
quiz: [
['The LSRL for predicting weight (lb) from height (in) has slope 4.5. Which interpretation is correct?', ['Each additional inch corresponds to a predicted 4.5 lb increase in weight', 'Each additional pound corresponds to a 4.5 in increase in height', 'Weight is 4.5 times height', 'Height causes weight to rise by 4.5 lb'], 0, 'Slope is change in predicted y per one-unit increase in x.'],
['r² = 0.81. Which is a correct interpretation?', ['81% of points lie on the line', 'About 81% of the variation in y is accounted for by the linear model with x', 'The correlation is 0.81', 'The slope is 0.81'], 1, 'r² measures the proportion of variation explained.'],
['A residual plot shows a clear U-shaped pattern. This suggests', ['a linear model is appropriate', 'a linear model is not appropriate', 'no outliers', 'strong correlation'], 1, 'A pattern in residuals indicates a curved relationship.'],
['The correlation between two variables is −0.92. Which is true?', ['Strong positive linear relationship', 'Strong negative linear relationship', 'No relationship', 'Weak negative relationship'], 1, 'Magnitude near 1 indicates strong; negative sign means negative direction.'],
['An observed point is above the regression line. Its residual is', ['negative', 'zero', 'positive', 'undefined'], 2, 'Residual = observed − predicted; above the line means positive.'],
['Predicting y for an x-value far outside the data range is called', ['interpolation', 'extrapolation', 'regression', 'standardization'], 1, 'Extrapolation is unreliable.'],
['Which point is most likely to be influential?', ['A point near x̄ with a small residual', 'A point far from x̄ and far from the line', 'A point on the line at the mean', 'Any point with a positive residual'], 1, 'High-leverage points off the line change the regression substantially.'],
['If the correlation r is changed by switching the explanatory and response variables', ['r changes sign', 'r stays the same', 'r becomes 1/r', 'r is zero'], 1, 'Correlation is symmetric.'],
['Which statement describes a conditional distribution?', ['The percentage of all students who are seniors', 'Among seniors, the percent who drive to school', 'The total number of students', 'The row totals'], 1, 'Conditional distributions look within a category of one variable.'],
['A student reports that a strong correlation between ice cream sales and drowning shows ice cream causes drowning. The best response is', ['correlation implies causation', 'a lurking variable such as hot weather may explain both', 'no association exists', 'r must be wrong'], 1, 'Observational association does not show causation.'],
['The slope of an LSRL is 2 and r = 0.5. If s_x = 4, what is s_y?', ['2', '8', '16', '4'], 2, 'b = r(s_y/s_x), so 2 = 0.5(s_y/4), giving s_y = 16.'],
['Which is NOT a property of the correlation coefficient?', ['It is unitless', 'It is resistant to outliers', 'It is between −1 and 1', 'It measures linear association'], 1, 'Outliers can substantially change r.']
],
frq: [
['A study of 12 cities records the number of cars per household (x) and monthly gas spending in dollars (y). The LSRL is ŷ = 20 + 85x, with r² = 0.72 and s = 15.\n\n(a) **Interpret** the slope in context.\n(b) **Interpret** r² in context.\n(c) **Predict** gas spending for a city with 2 cars per household and **explain** why predicting for 6 cars would be risky.',
'(a) For each additional car per household, the predicted monthly gas spending increases by about $85.\n(b) About 72% of the variation in gas spending is accounted for by the linear relationship with cars per household.\n(c) ŷ = 20 + 85(2) = $190. Six cars is probably beyond the range of the data (extrapolation), so the linear pattern may not hold.']
]
});
