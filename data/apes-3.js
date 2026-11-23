KC.unit('apes', 3, {
notes: `
## Population Ecology

### Generalists, specialists, r- and K-selected species

- **Generalist** species tolerate many conditions and eat many foods (raccoons, rats). **Specialist** species need narrow conditions (pandas, koalas) and are more vulnerable to change.
- **r-selected species** reproduce quickly: many small offspring, little parental care, short lifespan, early maturity (insects, weeds, mice). Populations are limited mainly by density-independent factors and boom and bust.
- **K-selected species** reproduce slowly: few large offspring, lots of parental care, long lifespan, late maturity (elephants, whales, humans). Populations stay near **carrying capacity (K)**.

### Survivorship curves

| Type | Pattern | Examples |
| --- | --- | --- |
| Type I | Low death rate early, high late | Humans, elephants (K-selected) |
| Type II | Constant death rate at all ages | Songbirds, squirrels |
| Type III | High death rate early, low for survivors | Oysters, insects, sea turtles (r-selected) |

### Carrying capacity and growth

**Carrying capacity (K)** is the maximum population size an environment can sustain indefinitely, set by **limiting resources** (food, water, space).

- **Exponential growth** (J-curve): unlimited resources, growth rate proportional to population size.
- **Logistic growth** (S-curve): growth slows as the population approaches K.
- **Overshoot and dieback**: a population exceeds K and then crashes because resources are depleted.

**Limiting factors**: **density-dependent** (competition, predation, disease, food: effect grows with density) and **density-independent** (fires, floods, drought, weather: effect unrelated to density).

### Population growth calculations

$$Growth rate (%) = [(births + immigration) − (deaths + emigration)] ÷ population × 100$$

The **rule of 70**: doubling time (years) = 70 ÷ percent growth rate.

:::example Rule of 70
A population growing at 2% per year doubles in 70 ÷ 2 = 35 years.
:::

## Human Population

### Age structure diagrams

Population pyramids show the share of the population in each age group by sex.

- **Wide base, narrowing quickly** (pyramid): rapid growth (Nigeria, Niger). Many young people.
- **Straight sides** (column): slow or stable growth.
- **Narrow base** (inverted/bell): shrinking population (Japan, Italy). Aging population.

Large pre-reproductive groups mean population momentum: the population keeps growing for decades even if fertility drops.

### Fertility and mortality terms

- **Total fertility rate (TFR)**: average number of children per woman over her lifetime. **Replacement-level fertility** is about **2.1** in developed countries (slightly higher in developing countries because of higher child mortality).
- **Crude birth rate** and **crude death rate**: births and deaths per 1,000 people per year.
- **Infant mortality rate**: deaths of infants under 1 year per 1,000 live births.
- **Life expectancy**: average years a person is expected to live.

**Factors that lower TFR**: education and employment for women, access to contraception and family planning, urbanization, lower infant mortality, higher cost of raising children, government policies. **Factors that raise TFR**: need for farm labor, security in old age, high infant mortality, cultural/religious values.

### Demographic transition model

| Stage | Birth rate | Death rate | Growth | Description |
| --- | --- | --- | --- | --- |
| 1 | High | High | Low | Pre-industrial; disease, famine |
| 2 | High | Falling | Rapid | Better food, sanitation, medicine |
| 3 | Falling | Low | Slowing | Urbanization, women's education, contraception |
| 4 | Low | Low | Near zero | Industrialized countries |
| 5 (some models) | Very low | Low | Negative | Aging, shrinking population |

### Impacts of population growth

- More resource demand (food, water, energy, land) and waste.
- Higher **ecological footprint**: land and water needed to supply a person's resources and absorb waste. Wealthy nations have larger per-capita footprints.
- **Malthusian** view: population outgrows resources; the counterview emphasizes technology and innovation. **IPAT**: impact = population × affluence × technology.

:::exam
Typical question patterns:
- Identify a survivorship curve or r/K strategy from a description.
- Read a logistic growth graph: find carrying capacity and where growth is fastest.
- Use the rule of 70 or a growth-rate formula.
- Predict future growth from an age-structure diagram.
- Place a country on the demographic transition model and explain why.

Common mistakes:
- Saying carrying capacity never changes (it can change with resources and technology).
- Confusing density-dependent and density-independent factors.
- Believing replacement fertility is exactly 2.0 in every country.
- Forgetting that a young age structure means momentum even after fertility falls.
:::
`,
cards: [
['Generalist species', 'Tolerates many conditions and eats varied foods (raccoons, rats, cockroaches).'],
['Specialist species', 'Needs narrow conditions or a specific diet (pandas, koalas); vulnerable to change.'],
['r-selected species', 'Many small offspring, little parental care, short lifespan, fast maturity; boom-and-bust populations.'],
['K-selected species', 'Few large offspring, much parental care, long lifespan; populations near carrying capacity.'],
['Examples of r-selected species', 'Insects, weeds, mice, bacteria, oysters.'],
['Examples of K-selected species', 'Elephants, whales, humans, bears, oak trees.'],
['Type I survivorship curve', 'Low death rates early, high late in life (humans, elephants). K-selected.'],
['Type II survivorship curve', 'Constant death rate through life (songbirds, squirrels).'],
['Type III survivorship curve', 'High death rate early, low for survivors (oysters, insects). r-selected.'],
['Carrying capacity (K)', 'Maximum population an environment can sustain indefinitely.'],
['Limiting resource', 'A resource in short supply that restricts population size (food, water, space).'],
['Exponential growth', 'J-shaped curve; growth rate proportional to population size with unlimited resources.'],
['Logistic growth', 'S-shaped curve; growth slows and levels off at carrying capacity.'],
['Overshoot', 'A population exceeds carrying capacity, then crashes (dieback).'],
['Dieback (population crash)', 'Sudden population decline after overshoot of resources.'],
['Density-dependent factor', 'Limiting factor whose effect grows with population density (competition, disease, predation).'],
['Density-independent factor', 'Limiting factor unrelated to density (fires, floods, storms, droughts).'],
['Biotic potential', 'Maximum reproductive rate of a population under ideal conditions.'],
['Environmental resistance', 'All factors that limit population growth.'],
['Population growth rate formula', '[(births + immigration) − (deaths + emigration)] ÷ population × 100.'],
['Immigration', 'Individuals moving into a population; increases population size.'],
['Emigration', 'Individuals leaving a population; decreases population size.'],
['Rule of 70', 'Doubling time in years = 70 ÷ percent annual growth rate.'],
['Doubling time at 2% growth', '35 years (70 ÷ 2).'],
['Age structure diagram', 'Graph of the population in each age group, by sex; used to predict future growth.'],
['Rapidly growing age structure', 'Pyramid with a very wide base (many young people), as in Nigeria.'],
['Stable age structure', 'Roughly straight sides; similar numbers across age groups.'],
['Declining age structure', 'Narrow base with more older people (Japan, Italy).'],
['Population momentum', 'Continued growth caused by many young people entering reproductive age even after fertility falls.'],
['Total fertility rate (TFR)', 'Average number of children a woman has in her lifetime.'],
['Replacement-level fertility', 'TFR needed to maintain population size; about 2.1 in developed countries.'],
['Crude birth rate', 'Number of births per 1,000 people per year.'],
['Crude death rate', 'Number of deaths per 1,000 people per year.'],
['Infant mortality rate', 'Deaths of infants under age 1 per 1,000 live births.'],
['Life expectancy', 'Average number of years a person is expected to live.'],
['Factors that lower fertility', 'Women’s education and employment, contraception access, urbanization, lower infant mortality, higher child-rearing cost.'],
['Factors that raise fertility', 'Need for child labor, old-age security, high infant mortality, cultural or religious values.'],
['Demographic transition model', 'Describes how birth and death rates change as a country industrializes (stages 1–4/5).'],
['DTM Stage 1', 'High birth and high death rates; slow growth.'],
['DTM Stage 2', 'Death rate falls (better food, sanitation, medicine) while birth rate stays high; rapid growth.'],
['DTM Stage 3', 'Birth rate falls (urbanization, education, contraception); growth slows.'],
['DTM Stage 4', 'Low birth and death rates; near-zero growth.'],
['Ecological footprint', 'Land and water area needed to supply a person’s resources and absorb their wastes.'],
['IPAT', 'Environmental impact = Population × Affluence × Technology.'],
['Malthusian view', 'Population grows faster than resources, leading to famine, disease, and war.'],
['Cornucopian view', 'Innovation and technology can keep resources ahead of population growth.'],
['One-child policy (China)', 'Government policy that lowered fertility but led to an aging population and gender imbalance.'],
['Aging population consequences', 'Fewer workers per retiree, higher health-care and pension costs.']
],
quiz: [
['A species produces thousands of offspring, gives no parental care, and most young die early. Which describes it?', ['K-selected with Type I survivorship', 'r-selected with Type III survivorship', 'K-selected with Type II survivorship', 'r-selected with Type I survivorship'], 1, 'r-selected species have many offspring with high early mortality (Type III).'],
['On a logistic growth curve, carrying capacity is represented by', ['the steepest part of the curve', 'the upper horizontal asymptote', 'the starting point', 'the lag phase'], 1, 'The population levels off near K.'],
['A hurricane destroys a large part of a coastal bird population regardless of its density. This is', ['a density-dependent factor', 'a density-independent factor', 'competition', 'predation'], 1, 'Storms affect populations whether dense or sparse.'],
['A population of 4,000 grows by 2% per year. About how many years until it doubles?', ['14', '35', '70', '140'], 1, 'Rule of 70: 70 ÷ 2 = 35 years.'],
['Which age structure predicts the fastest future population growth?', ['Narrow base with a wide top', 'Equal width across ages', 'Very wide base', 'Hourglass shape'], 2, 'A large young population means many future parents.'],
['A country has a high birth rate and a falling death rate. It is most likely in which demographic transition stage?', ['Stage 1', 'Stage 2', 'Stage 3', 'Stage 4'], 1, 'Stage 2 has falling death rates while births remain high, giving rapid growth.'],
['Which factor is MOST likely to lower a country’s total fertility rate?', ['Reduced access to schooling for girls', 'Increased education and employment opportunities for women', 'Higher infant mortality', 'Greater need for farm labor'], 1, 'Education and employment for women reliably reduce family size.'],
['Population momentum means that', ['growth stops immediately when TFR reaches 2.1', 'a young population keeps growing for decades even after fertility drops', 'population is unaffected by age', 'death rates rise'], 1, 'Many people entering reproductive years keep births high for a while.'],
['Type I survivorship curves are typical for', ['oysters', 'humans and elephants', 'insects', 'sea turtles'], 1, 'These K-selected species have high survival until old age.'],
['A population exceeds its carrying capacity and then declines sharply. This is called', ['logistic growth', 'overshoot and dieback', 'exponential growth', 'migration'], 1, 'Resources run out, causing a crash.'],
['Which is a density-DEPENDENT limiting factor?', ['Forest fire', 'Disease spread in a crowded herd', 'Volcanic eruption', 'Flood'], 1, 'Disease spreads faster in dense populations.'],
['The ecological footprint of a person in a wealthy nation is typically', ['smaller than in a poor nation', 'larger than in a poor nation', 'identical', 'unrelated to consumption'], 1, 'Higher consumption means more land and resources per person.']
],
frq: [
['A country has a population of 20 million, a crude birth rate of 30 per 1,000, and a crude death rate of 10 per 1,000. Immigration and emigration are negligible.\n\n(a) **Calculate** the annual percent growth rate.\n(b) **Calculate** the doubling time using the rule of 70.\n(c) **Identify** the demographic transition stage and **explain** why.\n(d) **Describe** two policies that could lower the fertility rate.',
'(a) (30 − 10) per 1,000 = 20 per 1,000 = 2.0%.\n(b) 70 ÷ 2 = 35 years.\n(c) Stage 2: high birth rate with a lowered death rate causes rapid growth.\n(d) Educate girls and women; provide access to contraception and family planning; improve infant health care; promote women’s employment.']
]
});
