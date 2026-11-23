KC.unit('apstats', 3, {
notes: `
## Sampling

### Population, sample, and census

The **population** is the entire group of interest; a **sample** is the subset examined. A **census** measures everyone. A **parameter** describes a population; a **statistic** describes a sample. **Sampling frame**: list of individuals from which the sample is drawn.

### Random sampling methods

- **Simple random sample (SRS)**: every group of n individuals has an equal chance of being selected (names from a hat, random number generator).
- **Stratified random sample**: divide the population into homogeneous groups (**strata**), then take an SRS from every stratum. Reduces variability when strata differ.
- **Cluster sample**: divide into **clusters** (heterogeneous, naturally occurring groups), randomly select clusters, and survey **all** individuals in chosen clusters. Convenient and cheap.
- **Systematic random sample**: choose a random start, then select every kth individual.

### Non-random (biased) methods

- **Convenience sample**: easily reached individuals.
- **Voluntary response sample**: people choose to respond (call-in polls); tends to over-represent strong opinions.

### Sources of bias

**Bias** is a systematic tendency of a sampling method to over- or underestimate the parameter. It is a property of the method, not a single sample.

- **Undercoverage**: some groups are left out of the sampling frame.
- **Nonresponse bias**: selected individuals cannot be reached or refuse.
- **Response bias**: people give inaccurate answers (lying, poor memory, question wording, interviewer influence).
- **Voluntary response bias** and **convenience bias**.

Random sampling removes selection biases such as voluntary response and convenience, but does **not** remove undercoverage, nonresponse, or response bias. Larger samples reduce **sampling variability** but do not fix bias.

## Experiments and Observational Studies

### Observational study vs. experiment

- **Observational study**: researchers observe and do not impose treatments. Cannot establish causation because of **confounding**. A **prospective** study follows subjects over time; **retrospective** looks back.
- **Experiment**: researchers **impose treatments** on **experimental units** (subjects if people). Properly randomized experiments can show **cause and effect**.
- **Confounding** occurs when the effects of two variables cannot be separated. A **lurking variable** may influence the response.

### Terms

- **Explanatory variable (factor)**; **levels** of a factor; **treatment** = combination of levels; **response variable**.
- **Control group**: receives no treatment, a **placebo**, or standard treatment for comparison. **Placebo effect**.
- **Blinding**: **single-blind** (subjects or evaluators don't know), **double-blind** (neither knows). Reduces bias.

### Principles of experimental design

1. **Control** of confounding variables.
2. **Random assignment** of experimental units to treatments (creates comparable groups, balances lurking variables).
3. **Replication**: enough units in each group to reduce chance variation.

### Designs

- **Completely randomized design**: all units are randomly assigned to treatments.
- **Randomized block design**: first group similar units into **blocks** (by a variable related to the response, such as gender or age), then randomly assign treatments **within each block**. Reduces variability.
- **Matched pairs design**: pair similar units and randomly assign one of each pair to each treatment, or each unit receives both treatments in random order (before/after). Special case of blocking.

**Statistically significant**: results too unlikely to occur by chance alone. **Generalizing**: results apply to the **population** if subjects were randomly **selected**; **cause and effect** is concluded if treatments were randomly **assigned**.

| | Random selection | No random selection |
| --- | --- | --- |
| **Random assignment** | Generalize to the population and conclude causation | Conclude causation only for those in the study |
| **No random assignment** | Generalize to population; no causation | Neither |

:::exam
Typical question patterns:
- Identify the sampling method and a possible source of bias.
- Describe how to select a random sample or carry out random assignment.
- Design an experiment with blocking or matched pairs and explain its advantage.
- Explain what conclusion is justified (causation vs. association; generalization).
- Identify confounding variables.

Common mistakes:
- Confusing random selection with random assignment.
- Saying a larger sample fixes bias.
- Calling a stratified sample a cluster sample (strata: sample from every group; clusters: select some groups).
- Forgetting to describe a random mechanism.
:::
`,
cards: [
['Population', 'The entire group about which we want information.'],
['Sample', 'The part of the population from which data are collected.'],
['Census', 'Data collected from every member of the population.'],
['Parameter', 'Number describing a population.'],
['Statistic', 'Number describing a sample.'],
['Sampling frame', 'List of individuals from which a sample is selected.'],
['Simple random sample (SRS)', 'Every group of n individuals has an equal chance of being selected.'],
['Stratified random sample', 'Divide population into strata (homogeneous groups) and take an SRS from each.'],
['Cluster sample', 'Randomly select clusters (heterogeneous groups) and survey all individuals in them.'],
['Systematic random sample', 'Pick a random start and select every kth individual.'],
['Convenience sample', 'Choosing individuals who are easy to reach; biased.'],
['Voluntary response sample', 'Individuals choose to respond; overrepresents strong opinions.'],
['Bias', 'Systematic tendency of a sampling method to over- or underestimate a parameter.'],
['Undercoverage', 'Some groups in the population are left out of the sampling frame.'],
['Nonresponse bias', 'Selected individuals can’t be contacted or refuse to respond.'],
['Response bias', 'Inaccurate answers due to lying, memory, question wording, or interviewer influence.'],
['Question wording bias', 'Leading or confusing wording that influences answers.'],
['Does a larger sample remove bias?', 'No; it reduces sampling variability but does not fix biased methods.'],
['Sampling variability', 'Natural variation in statistics from sample to sample.'],
['Observational study', 'Researchers observe subjects without imposing treatments.'],
['Experiment', 'Researchers impose treatments on experimental units and measure responses.'],
['Experimental unit', 'Individual (object or subject) to which a treatment is applied.'],
['Subject', 'Human experimental unit.'],
['Factor', 'Explanatory variable in an experiment.'],
['Level', 'Specific value or category of a factor.'],
['Treatment', 'Specific combination of factor levels applied to experimental units.'],
['Response variable (experiment)', 'Outcome measured after treatments.'],
['Confounding', 'Effects of two variables cannot be distinguished from one another.'],
['Lurking variable', 'Unmeasured variable that influences the relationship studied.'],
['Control group', 'Group receiving no treatment, a placebo, or a standard treatment, used for comparison.'],
['Placebo', 'Inactive treatment that looks like the real one.'],
['Placebo effect', 'Improvement caused by belief in treatment rather than the treatment itself.'],
['Single-blind', 'Either subjects or evaluators don’t know who received which treatment.'],
['Double-blind', 'Neither subjects nor evaluators know the treatments assigned.'],
['Random assignment', 'Using chance to assign experimental units to treatments.'],
['Purpose of random assignment', 'Creates roughly equivalent groups and balances lurking variables.'],
['Replication', 'Using enough experimental units in each group to reduce chance variation.'],
['Completely randomized design', 'All units are randomly assigned to treatments.'],
['Block', 'Group of experimental units similar in a way expected to affect the response.'],
['Randomized block design', 'Units are grouped into blocks, then randomly assigned to treatments within each block.'],
['Purpose of blocking', 'Reduces variability by controlling a known source of variation.'],
['Matched pairs design', 'Pairs of similar units receive different treatments, or each unit gets both treatments in random order.'],
['Statistically significant', 'Observed results are unlikely to occur by chance alone.'],
['Random selection allows', 'Generalizing results to the population.'],
['Random assignment allows', 'Concluding cause and effect.'],
['Selection vs. assignment', 'Selection: choosing who is in the study; assignment: deciding which treatment each unit gets.'],
['Prospective study', 'Observational study that follows subjects forward in time.'],
['Retrospective study', 'Observational study that examines past data.'],
['Why observational studies cannot show causation', 'Confounding variables may explain the association.'],
['How to randomly assign', 'Number units, use a random number generator or draw names to assign groups.'],
['Why use a control group', 'To provide a baseline for comparison with the treatment group.'],
['Cluster vs. strata', 'Strata are homogeneous and all are sampled; clusters are heterogeneous and only some are sampled.']
],
quiz: [
['To estimate students’ opinions, a school randomly selects 5 homerooms and surveys every student in them. This is a', ['simple random sample', 'stratified sample', 'cluster sample', 'systematic sample'], 2, 'Whole groups (homerooms) are randomly chosen and all members surveyed.'],
['A radio station asks listeners to call in to vote on a topic. This sample is most likely affected by', ['undercoverage', 'voluntary response bias', 'response bias', 'sampling error only'], 1, 'People with strong opinions are most likely to respond.'],
['Which design removes the effect of a known source of variability (like age) by grouping similar subjects?', ['Completely randomized design', 'Randomized block design', 'Observational study', 'Census'], 1, 'Blocks control variation tied to the blocking variable.'],
['Subjects are randomly selected from a city and randomly assigned to two treatments. Which conclusion is justified?', ['Neither generalization nor causation', 'Generalize to the city and conclude cause and effect', 'Only causation', 'Only generalization'], 1, 'Random selection allows generalization; random assignment supports causation.'],
['Which is the main purpose of random assignment in an experiment?', ['To select a representative sample', 'To create similar treatment groups and balance lurking variables', 'To increase sample size', 'To blind subjects'], 1, 'It makes groups comparable on average.'],
['A survey misses households without phone service. This is', ['nonresponse bias', 'undercoverage', 'response bias', 'convenience sampling'], 1, 'Some groups are left out of the sampling frame.'],
['In a double-blind experiment', ['only subjects know the treatment', 'neither subjects nor evaluators know the treatments', 'there is no placebo', 'only researchers know'], 1, 'This prevents bias from expectations.'],
['A matched-pairs experiment is best described as', ['randomly assigning all units to treatment A or B', 'pairing similar units and randomly giving one of each pair each treatment', 'sampling clusters', 'using no control'], 1, 'Pairs reduce variability.'],
['Increasing sample size from 100 to 1000 will', ['eliminate undercoverage bias', 'reduce sampling variability', 'guarantee accurate results with a biased method', 'make a study an experiment'], 1, 'Larger samples reduce sampling variability but not bias.'],
['An observational study finds that people who drink coffee have lower rates of a disease. A possible confounding variable is', ['sample size', 'lifestyle differences such as exercise', 'the response variable', 'the sampling frame'], 1, 'Confounding variables are related to both explanatory and response variables.'],
['Which sampling method divides the population into groups, then samples from every group?', ['Cluster', 'Stratified', 'Systematic', 'Convenience'], 1, 'Stratified sampling takes an SRS within each stratum.'],
['The purpose of a control group is to', ['reduce sample size', 'provide a comparison for the effect of the treatment', 'increase blinding', 'ensure randomization'], 1, 'Comparison shows what happens without the treatment.']
],
frq: [
['A school wants to know whether a new tutoring program improves math scores. 60 volunteers (30 freshmen and 30 seniors) are available.\n\n(a) **Describe** a randomized block design for this experiment, using grade as the blocking variable.\n(b) **Explain** one advantage of blocking in this study.\n(c) **Explain** why the conclusion can be extended only to students like the volunteers.',
'(a) Form two blocks (freshmen and seniors). Within each block, randomly assign half of the students to tutoring and half to no tutoring (using random numbers). Compare math score changes between treatments within blocks.\n(b) Blocking controls the variability due to grade level, making treatment comparisons more precise.\n(c) The participants were volunteers, not a random sample from all students, so results may not generalize beyond similar volunteers, though random assignment allows a causal conclusion for these students.']
]
});
