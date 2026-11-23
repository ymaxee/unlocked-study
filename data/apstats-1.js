KC.unit('apstats', 1, {
notes: `
## Variables and Distributions

### Types of variables

- **Categorical** variables place individuals into groups (eye color, brand). **Quantitative** variables take numerical values for which arithmetic makes sense (height, income). **Discrete** quantitative variables are countable; **continuous** can take any value in an interval.
- **Individuals** are the objects described; **variables** are characteristics measured.

### Displaying categorical data

**Frequency table** (counts), **relative frequency table** (proportions or percents), **bar graph** (heights show counts; categories can be reordered), **pie chart** (parts of a whole). Compare groups with **relative frequencies**, not raw counts, when group sizes differ.

### Displaying quantitative data

**Dotplot**, **stemplot**, **histogram** (bars touch; bin width affects appearance), **boxplot** (five-number summary). Always describe a distribution with **SOCS**: **S**hape, **O**utliers, **C**enter, **S**pread, in context.

- **Shape**: symmetric, **skewed right** (tail to the right), **skewed left**, **unimodal**, **bimodal**, **uniform**.
- **Outliers**: values that fall outside the pattern. Unusual features: clusters, gaps.

## Summary Statistics

### Center

- **Mean** x̄ = Σx ÷ n: the balance point; **not resistant** to outliers or skew.
- **Median**: the middle value (**resistant**). In a skewed-right distribution, mean > median; in skewed-left, mean < median; symmetric: mean ≈ median.

### Spread

- **Range** = max − min (not resistant).
- **Interquartile range (IQR)** = Q₃ − Q₁ (resistant); the middle 50% of data.
- **Standard deviation (s)**: typical distance of values from the mean; \`s = √[Σ(x − x̄)² ÷ (n − 1)]\`. Not resistant. **Variance** = s².

### Five-number summary and boxplots

Minimum, Q₁, median, Q₃, maximum. A **boxplot** shows these; **modified boxplots** display outliers as separate points.

**1.5 × IQR rule for outliers**: a value is an outlier if it is **below Q₁ − 1.5(IQR)** or **above Q₃ + 1.5(IQR)**.

### Effect of transformations

- Adding a constant c to every value: center (mean, median) increases by c; **spread does not change**.
- Multiplying every value by c: center and spread (SD, IQR) are multiplied by |c|.
- Removing an outlier affects the mean and SD much more than the median and IQR.

## Position and the Normal Distribution

### Measures of position

- **Percentile**: percent of values at or below a given value.
- **z-score**: \`z = (x − μ) ÷ σ\` (or using x̄ and s): the number of standard deviations from the mean. Standardizing allows comparing values from different distributions.
- A **density curve** is a smooth curve with area 1 under it; area represents proportion.

### Normal distribution

Symmetric, bell-shaped, fully described by **mean μ** and **standard deviation σ**: **N(μ, σ)**.

**Empirical (68–95–99.7) rule**: about **68%** of values fall within 1σ of the mean, **95%** within 2σ, **99.7%** within 3σ.

Calculator tools: **normalcdf(lower, upper, μ, σ)** finds the proportion between two values; **invNorm(area, μ, σ)** finds the value for a given area to the left.

:::example Normal calculation
Test scores are N(70, 8). Find the proportion scoring above 82: z = (82 − 70)/8 = 1.5; area above ≈ 0.0668. The 90th percentile is invNorm(0.90, 70, 8) ≈ 80.3.
:::

**Assessing normality**: use a histogram, boxplot, or **normal probability plot** (roughly linear = approximately normal).

:::exam
Typical question patterns:
- Describe a distribution (SOCS) in context from a graph.
- Compare two distributions using shape, center, and spread.
- Determine whether a value is an outlier using the 1.5 × IQR rule.
- Compute and interpret z-scores; use normalcdf and invNorm.
- Predict how a transformation or an outlier changes statistics.

Common mistakes:
- Describing a distribution without context.
- Saying the mean is resistant.
- Using "skewed toward" incorrectly (skew is named for the tail direction).
- Confusing standard deviation (units of data) with variance.
:::
`,
cards: [
['Categorical variable', 'Places individuals into groups or categories (eye color, brand).'],
['Quantitative variable', 'Takes numerical values for which arithmetic makes sense (height, income).'],
['Discrete variable', 'Quantitative variable with countable values.'],
['Continuous variable', 'Quantitative variable that can take any value in an interval.'],
['Individual', 'An object described by a data set (person, animal, thing).'],
['Relative frequency', 'The proportion or percent of observations in a category.'],
['Bar graph', 'Display of categorical data with bars whose heights show counts or percents.'],
['Histogram', 'Display of quantitative data using adjacent bars for intervals (bins).'],
['Dotplot', 'Plot with a dot for each observation above a number line.'],
['Stemplot', 'Display splitting each value into a stem and leaf.'],
['Boxplot', 'Display of the five-number summary (min, Q₁, median, Q₃, max).'],
['SOCS', 'Shape, Outliers, Center, Spread: describe a distribution in context.'],
['Skewed right', 'Long tail to the right; mean > median.'],
['Skewed left', 'Long tail to the left; mean < median.'],
['Symmetric distribution', 'Left and right sides are mirror images; mean ≈ median.'],
['Unimodal', 'One peak.'],
['Bimodal', 'Two distinct peaks.'],
['Outlier', 'An observation that falls outside the overall pattern of the data.'],
['Mean', 'Sum of values divided by n; the balance point; not resistant to outliers.'],
['Median', 'Middle value of ordered data; resistant to outliers.'],
['Resistant statistic', 'Not strongly affected by outliers or skewness (median, IQR).'],
['Range', 'Maximum minus minimum.'],
['Quartiles', 'Q₁ (25th percentile) and Q₃ (75th percentile).'],
['IQR', 'Q₃ − Q₁; spread of the middle 50% of data.'],
['Standard deviation', 'Typical distance of observations from the mean.'],
['Sample standard deviation formula', 's = √[Σ(x − x̄)² ÷ (n − 1)].'],
['Variance', 'The square of the standard deviation.'],
['Five-number summary', 'Minimum, Q₁, median, Q₃, maximum.'],
['1.5 × IQR rule', 'Outlier if below Q₁ − 1.5·IQR or above Q₃ + 1.5·IQR.'],
['Adding a constant to all data', 'Shifts center by the constant; spread unchanged.'],
['Multiplying all data by a constant c', 'Multiplies center and spread by |c|.'],
['Percentile', 'Percent of observations at or below a given value.'],
['z-score', 'z = (x − mean) ÷ SD; number of standard deviations from the mean.'],
['Interpreting z = 2', 'The value is 2 standard deviations above the mean.'],
['Density curve', 'Smooth curve with area 1 representing proportions of a distribution.'],
['Normal distribution', 'Symmetric bell-shaped distribution described by μ and σ.'],
['Empirical rule', 'About 68%, 95%, and 99.7% of data within 1, 2, and 3 SDs of the mean.'],
['Standard normal distribution', 'Normal distribution with mean 0 and SD 1.'],
['normalcdf', 'Calculator function giving the area (proportion) between two values of a normal curve.'],
['invNorm', 'Calculator function giving the value that has a given area to its left.'],
['Normal probability plot', 'Plot that is roughly linear when data are approximately normal.'],
['Effect of outliers on mean', 'Pull the mean toward the outlier; large effect.'],
['Effect of outliers on median', 'Little or no effect.'],
['Comparing distributions', 'Compare shape, center, and spread, using words like “greater than,” in context.'],
['Segmented bar graph', 'Bar graph showing the relative frequencies of categories within groups.'],
['Mean vs. median for skewed data', 'Median is a better measure of center for skewed distributions or with outliers.'],
['Describing spread', 'Use range, IQR, or standard deviation, and mention context and units.'],
['Gap', 'A stretch of values with no observations; an unusual feature.'],
['Cluster', 'Group of values that are close together.'],
['Stem-and-leaf key', 'Explains how to read a stemplot (e.g., 3|2 = 3.2).'],
['Cumulative relative frequency', 'Running total of relative frequencies; used for percentiles.'],
['Percentile rank from a normal distribution', 'Find z, then use normalcdf (area to the left of z).'],
['Standardizing', 'Converting values to z-scores so different scales can be compared.']
],
quiz: [
['A distribution is skewed to the right. Which is most likely true?', ['Mean < median', 'Mean > median', 'Mean = median', 'No relationship'], 1, 'The long right tail pulls the mean above the median.'],
['Which measure of spread is resistant to outliers?', ['Range', 'Standard deviation', 'IQR', 'Variance'], 2, 'The IQR depends only on the middle 50% of the data.'],
['Q₁ = 20 and Q₃ = 40. Which value is an outlier?', ['10', '75', '65', '55'], 1, 'IQR = 20; upper fence = 40 + 30 = 70, so 75 is an outlier.'],
['Every value in a data set increases by 5. What happens?', ['Mean increases by 5 and SD increases by 5', 'Mean increases by 5 and SD stays the same', 'Mean stays the same', 'SD increases by 5 only'], 1, 'Adding a constant shifts center but not spread.'],
['A test has mean 70 and SD 10. A student scores 85. What is the z-score?', ['0.15', '1.5', '15', '8.5'], 1, 'z = (85 − 70) ÷ 10 = 1.5.'],
['For a normal distribution, about what percent of values are within 2 SDs of the mean?', ['68%', '95%', '99.7%', '50%'], 1, 'The empirical rule gives about 95%.'],
['Which graph is best for displaying a quantitative variable with 200 values?', ['Pie chart', 'Bar graph', 'Histogram', 'Segmented bar graph'], 2, 'Histograms show shape, center, and spread of quantitative data.'],
['When describing a distribution, which should always be included?', ['Only the mean', 'Shape, outliers, center, and spread in context', 'Only the range', 'The sample size only'], 1, 'Use SOCS with context.'],
['Which statement about the median and mean for a symmetric distribution is correct?', ['They are far apart', 'They are approximately equal', 'The median is always larger', 'The mean is always larger'], 1, 'Symmetry implies the mean and median are close.'],
['Multiply all data by 3. The standard deviation', ['stays the same', 'is multiplied by 3', 'is multiplied by 9', 'increases by 3'], 1, 'Spread scales by the absolute value of the multiplier.'],
['Scores are N(100, 15). What proportion is below 115?', ['0.50', '0.68', '0.84', '0.95'], 2, 'z = 1; area below ≈ 0.84.'],
['A boxplot’s median line is closer to Q₁ with a long right whisker. What is the likely shape?', ['Skewed left', 'Skewed right', 'Symmetric', 'Bimodal'], 1, 'Longer upper tail and median near the lower quartile suggest right skew.']
],
frq: [
['A dataset of daily commute times (minutes) for 40 workers has mean 32, median 27, standard deviation 15, Q₁ = 20, Q₃ = 38, and a maximum of 95.\n\n(a) **Describe** the likely shape of the distribution and **justify** your answer.\n(b) **Determine** whether the maximum is an outlier.\n(c) **Explain** why the median may be better than the mean to describe the typical commute.',
'(a) Skewed right: the mean (32) is greater than the median (27), and the maximum is far above Q₃.\n(b) IQR = 38 − 20 = 18; upper fence = 38 + 1.5(18) = 65. Since 95 > 65, it is an outlier.\n(c) The mean is pulled up by the right skew and the outlier, while the median is resistant and better represents a typical commute.']
]
});
