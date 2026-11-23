KC.unit('apbio', 8, {
notes: `
## Responses to the Environment

### Animal behavior

- **Innate (fixed) behavior**: inherited, performed without learning (reflexes, fixed action patterns). **Learned behavior**: **habituation**, **imprinting**, **classical and operant conditioning**, **observational learning**, **insight**.
- **Taxis**: directional movement toward or away from a stimulus (phototaxis). **Kinesis**: change in the rate of movement or turning without direction.
- **Migration** and **circadian rhythms** are responses to environmental cues. **Pheromones** are chemical signals.
- **Communication** (visual, auditory, chemical, tactile), **cooperative behavior**, **foraging**, **mating behavior**, **altruism** (kin selection, inclusive fitness).
- **Organisms respond** to changes with behavior and physiology; **plant responses** include tropisms (phototropism, gravitropism) and photoperiodism.

## Energy Flow

- **Energy** enters ecosystems mostly as sunlight, is captured by **producers** (autotrophs; photosynthesis or chemosynthesis), flows through **consumers**, and leaves as heat. Matter is recycled; energy is not.
- **Trophic levels**: producers, primary consumers, secondary consumers, tertiary consumers; **decomposers** and **detritivores** recycle nutrients.
- **Energy transfer efficiency** is about **10%** between levels (energy lost as heat, undigested material, uneaten parts). **Pyramids** of energy, biomass, and numbers.
- **Primary productivity**: **GPP** (total photosynthesis) minus respiration = **NPP** (energy available to consumers).
- **Metabolic rate**: ectotherms vs endotherms; energy budgets depend on body size, temperature regulation, and activity. Endotherms use more energy but maintain stable temperature.
- **Biogeochemical cycles**: carbon, nitrogen, phosphorus, and water cycle through ecosystems; human activities disrupt them.

## Population Ecology

- **Population size, density, and dispersion** (clumped, uniform, random). Size changes via **births, deaths, immigration, emigration**.
- **Exponential growth** (J-curve) in unlimited resources: dN/dt = r_max N. **Logistic growth** (S-curve) as populations approach **carrying capacity (K)**: dN/dt = r_max N (K − N)/K. Carrying capacity can change with resources.
- **Density-dependent factors** (competition, predation, disease, waste) vs **density-independent** (fires, floods, storms).
- **Life history**: **r-selected** (many offspring, little care) and **K-selected** (few offspring, much care). **Survivorship curves** (Type I, II, III). **Life tables** summarize age-specific survival.
- **Overshoot and dieback** occur when a population exceeds K.
- **Human population** growth is influenced by technology, medicine, and resource use.

## Community Ecology

### Species interactions

| Interaction | Effect on species |
| --- | --- |
| **Competition** (intra- or interspecific) | −/− |
| **Predation** and **herbivory** | +/− |
| **Parasitism** | +/− (parasite benefits, host harmed) |
| **Mutualism** | +/+ |
| **Commensalism** | +/0 |
| **Amensalism** | −/0 |

- **Ecological niche**: the role and resources a species uses. **Competitive exclusion principle**: two species cannot occupy the same niche indefinitely. **Resource partitioning** allows coexistence. **Fundamental vs realized niche**.
- **Predator-prey cycles**, **camouflage**, **mimicry** (Batesian, Müllerian), **aposematic coloration**.
- **Keystone species** have a disproportionate effect (sea otters, sea stars). **Foundation species** shape the habitat (kelp, corals). **Trophic cascades**: effects ripple through food webs when top predators change.
- **Species diversity**: richness and relative abundance; **Simpson's diversity index**: D = 1 − Σ(n/N)² (higher = more diverse). **Species-area relationship**: larger areas hold more species.

### Succession and disturbance

**Primary succession** starts on bare substrate with no soil (lichens, mosses first); **secondary succession** starts where soil remains. **Disturbances** (fire, storms, human activity) reset or alter communities; **intermediate disturbance hypothesis**: diversity is highest at moderate disturbance.

## Biodiversity and Human Impacts

- **Biodiversity** at genetic, species, and ecosystem levels supports **resilience** and ecosystem function.
- Threats: **habitat loss**, **invasive species**, **overexploitation**, **pollution**, and **climate change**.
- **Invasive species** lack natural predators and outcompete natives (kudzu, zebra mussels).
- **Eutrophication** from nitrogen and phosphorus runoff; **biomagnification** of toxins.
- **Climate change** shifts ranges, timing (phenology), and ocean chemistry.
- Conservation: protected areas, corridors, restoration, sustainable use, and policy. Feedback loops and tipping points matter.

:::exam
Typical question patterns:
- Predict effects of removing a keystone species.
- Calculate productivity or energy transfer.
- Use logistic growth or population data to infer carrying capacity.
- Calculate Simpson's diversity index and compare communities.
- Describe how an invasive species or climate change alters a food web.

Common mistakes:
- Confusing taxis (directional) with kinesis (non-directional).
- Saying energy cycles (matter cycles; energy flows).
- Mixing up mutualism, commensalism, and parasitism.
- Assuming carrying capacity is fixed.
:::
`,
cards: [
['Innate behavior', 'Inherited behavior performed without learning.'],
['Learned behavior', 'Behavior changed by experience.'],
['Habituation', 'Decreased response to a repeated harmless stimulus.'],
['Imprinting', 'Learning during a critical period, such as ducklings following the first moving object.'],
['Classical conditioning', 'Learning to associate a neutral stimulus with a meaningful one.'],
['Operant conditioning', 'Learning from the consequences (rewards or punishments) of behavior.'],
['Taxis', 'Directional movement toward or away from a stimulus.'],
['Kinesis', 'Change in movement rate or turning in response to a stimulus, without direction.'],
['Pheromone', 'Chemical signal released by an organism that affects another of the same species.'],
['Altruism', 'Behavior that benefits others at a cost to the actor; explained by kin selection.'],
['Circadian rhythm', 'Biological cycle of about 24 hours.'],
['Energy flow in ecosystems', 'Energy enters as sunlight, passes through trophic levels, and leaves as heat.'],
['Producer (autotroph)', 'Organism that makes its own organic matter from light or chemical energy.'],
['Primary consumer', 'Herbivore.'],
['Decomposer', 'Organism that breaks down dead matter and recycles nutrients.'],
['10% rule', 'About 10% of energy transfers from one trophic level to the next.'],
['Why energy is lost between trophic levels', 'Heat from respiration, uneaten parts, and undigested waste.'],
['Gross primary productivity', 'Total energy captured through photosynthesis.'],
['Net primary productivity', 'Energy captured minus producer respiration; available to consumers.'],
['Ectotherm', 'Animal that relies on environmental heat for body temperature.'],
['Endotherm', 'Animal that produces its own body heat; higher energy needs.'],
['Population density', 'Number of individuals per unit area or volume.'],
['Dispersion', 'Spatial arrangement of individuals: clumped, uniform, or random.'],
['Clumped dispersion', 'Individuals grouped near resources or for social reasons; most common.'],
['Exponential growth', 'Growth rate proportional to population size; J-curve.'],
['Logistic growth', 'Growth slows near carrying capacity; S-curve.'],
['Carrying capacity (K)', 'Maximum sustainable population size for an environment.'],
['Density-dependent factor', 'Limiting factor whose effect increases with population density.'],
['Density-independent factor', 'Limiting factor unrelated to density (fire, storm).'],
['r-selected species', 'Many offspring, little parental care, fast reproduction.'],
['K-selected species', 'Few offspring, much parental care, stable populations near K.'],
['Life table', 'Table of age-specific survival and reproduction in a population.'],
['Overshoot', 'Population exceeds carrying capacity and then declines.'],
['Competition', 'Interaction in which organisms use the same limited resource (−/−).'],
['Predation', 'One organism kills and eats another (+/−).'],
['Herbivory', 'Animal consumes plants (+/−).'],
['Parasitism', 'One species benefits while harming its host (+/−).'],
['Mutualism', 'Both species benefit (+/+), such as pollinators and flowers.'],
['Commensalism', 'One species benefits while the other is unaffected (+/0).'],
['Ecological niche', 'The role of a species: its habitat, resource use, and interactions.'],
['Competitive exclusion principle', 'Two species cannot indefinitely occupy the same niche in the same place.'],
['Resource partitioning', 'Species divide resources to reduce competition and coexist.'],
['Fundamental vs. realized niche', 'Fundamental: potential range; realized: actual range after competition.'],
['Batesian mimicry', 'A harmless species imitates a harmful one.'],
['Müllerian mimicry', 'Two or more harmful species resemble each other.'],
['Aposematic coloration', 'Bright warning colors that advertise toxicity.'],
['Keystone species', 'Species with a disproportionately large effect on community structure.'],
['Foundation species', 'Species that create or define habitat (kelp, corals).'],
['Trophic cascade', 'Changes at one trophic level ripple through others (wolves, elk, and plants).'],
['Species richness', 'Number of species in a community.'],
['Simpson’s diversity index', 'D = 1 − Σ(n/N)²; higher values mean greater diversity.'],
['Species-area relationship', 'Larger areas typically support more species.'],
['Primary succession', 'Community development on bare substrate with no soil.'],
['Secondary succession', 'Community recovery where soil remains after disturbance.'],
['Intermediate disturbance hypothesis', 'Biodiversity peaks at moderate levels of disturbance.'],
['Invasive species', 'Nonnative species that spread and harm native ecosystems.'],
['Biomagnification', 'Toxin concentrations increase at higher trophic levels.'],
['Eutrophication', 'Nutrient enrichment causing algal blooms and oxygen depletion.'],
['Phenology', 'Seasonal timing of life events, shifted by climate change.']
],
quiz: [
['A moth turns toward a light source. This behavior is an example of', ['kinesis', 'positive phototaxis', 'imprinting', 'habituation'], 1, 'Directional movement toward light is phototaxis.'],
['Approximately how much energy is available to secondary consumers if producers have 100,000 kJ?', ['100,000 kJ', '10,000 kJ', '1,000 kJ', '100 kJ'], 2, 'Each trophic level receives about 10% of the previous level’s energy.'],
['A bird picks insects off a rhinoceros, receiving food while the rhino is unaffected. This is', ['mutualism', 'commensalism', 'parasitism', 'competition'], 1, 'One benefits; the other is unaffected.'],
['Removing a sea star causes mussels to dominate and species diversity to drop. The sea star is a', ['foundation species', 'keystone species', 'invasive species', 'pioneer species'], 1, 'Its removal causes a large effect on the community.'],
['In logistic growth, population growth rate is highest', ['at very low N', 'at about K/2', 'at K', 'when N = 0'], 1, 'Growth rate peaks at half of carrying capacity.'],
['Which would be a density-DEPENDENT limiting factor?', ['Hurricane', 'Disease spreading in a crowded herd', 'Wildfire', 'Volcanic eruption'], 1, 'Disease spread depends on contact rate.'],
['Two species of warblers feed on different parts of the same tree. This illustrates', ['mutualism', 'resource partitioning', 'competitive exclusion', 'predation'], 1, 'Partitioning reduces competition and allows coexistence.'],
['Which has the highest Simpson’s diversity index?', ['A community with 2 species and 99% of one', 'A community with 10 species of equal abundance', 'A community with 1 species', 'A community with 3 species, one dominant'], 1, 'Many species with even abundance yield high diversity.'],
['Which of the following best explains why most food chains have 4–5 levels?', ['Predators are too small', 'Energy decreases at each trophic level', 'Decomposers consume predators', 'Producers are scarce'], 1, 'Little energy remains after several transfers.'],
['Zebra mussels outcompete native mussels and have no predators in a new lake. They are', ['keystone species', 'invasive species', 'pioneer species', 'indicator species'], 1, 'Invasive species spread in new environments with few controls.'],
['Net primary productivity equals', ['GPP + respiration', 'GPP − respiration', 'respiration only', 'consumption'], 1, 'NPP = GPP − R.'],
['A female bird is more likely to mate with a male with long tail feathers. This is', ['natural selection for survival only', 'sexual selection', 'genetic drift', 'gene flow'], 1, 'Mate choice drives traits that improve mating success.']
],
frq: [
['Sea otters eat sea urchins, which graze on kelp. In a coastal ecosystem, otters were hunted to near extinction.\n\n(a) **Predict** the change in urchin and kelp populations and **explain**.\n(b) **Identify** the role of sea otters and **justify** your answer.\n(c) **Describe** how reintroducing otters would affect biodiversity and carbon storage in the kelp forest.',
'(a) Urchin numbers would increase and kelp would decrease because urchins overgraze it, forming urchin barrens.\n(b) Keystone species: otters have a disproportionate effect on community structure by controlling urchins (a trophic cascade).\n(c) Kelp would recover, restoring habitat for fish and invertebrates (higher biodiversity) and increasing carbon uptake and storage by kelp.']
]
});
