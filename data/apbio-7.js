KC.unit('apbio', 7, {
notes: `
## Natural Selection and Evolution

### Evidence for evolution

- **Fossil record**: transitional fossils, ancient life forms.
- **Comparative anatomy**: **homologous structures** (same origin, different function: human arm, whale flipper) show common ancestry; **analogous structures** (similar function, different origin: bird and insect wings) show convergent evolution; **vestigial structures**.
- **Comparative embryology**, **biogeography**.
- **Molecular evidence**: DNA and protein sequence similarity; universal genetic code; conserved genes.
- **Direct observation**: antibiotic resistance, pesticide resistance, beak changes in Galápagos finches (Grants).

### Natural selection

Charles Darwin and Alfred Wallace proposed that populations evolve by **natural selection** when:

1. There is **heritable variation** among individuals.
2. More offspring are produced than can survive (**competition**).
3. Individuals with advantageous traits survive and reproduce more (**differential reproductive success**).

Over generations, **allele frequencies** change. **Fitness** is reproductive success. **Evolution** is change in allele frequencies in a population over time. **Natural selection acts on phenotypes, not genotypes**; populations (not individuals) evolve. **Adaptations** are traits that increase fitness.

### Types of selection

- **Directional selection**: favors one extreme phenotype (antibiotic resistance).
- **Stabilizing selection**: favors intermediate phenotypes (human birth weight).
- **Disruptive selection**: favors both extremes (beak size in finches in a seed environment with big and small seeds); can lead to speciation.
- **Sexual selection**: traits that increase mating success (peacock tails, male competition).
- **Artificial selection**: humans choose traits (dog breeds, crops).

### Other mechanisms of evolutionary change

- **Mutation**: the original source of new alleles.
- **Genetic drift**: random changes in allele frequency, strongest in **small populations**. **Bottleneck effect** (population sharply reduced) and **founder effect** (small group starts a new population).
- **Gene flow**: movement of alleles between populations; reduces differences.
- **Non-random mating** shifts genotype frequencies (but not allele frequencies by itself).

### Hardy–Weinberg equilibrium

Describes allele and genotype frequencies in a population that is **not evolving**.

$$p + q = 1 \\qquad p² + 2pq + q² = 1$$

- p = frequency of the dominant allele; q = recessive allele. **p²** = homozygous dominant; **2pq** = heterozygous; **q²** = homozygous recessive.
- **Conditions**: very large population (no drift), **random mating**, **no mutation**, **no gene flow** (no migration), **no natural selection**.
- To use it: take the square root of the recessive phenotype frequency to get q, then p = 1 − q.

:::example
If 16% of a population shows a recessive trait, q² = 0.16, q = 0.4, p = 0.6. Heterozygotes (2pq) = 2 × 0.6 × 0.4 = 0.48 (48%).
:::

Deviations from H-W indicate evolution is occurring.

## Speciation and Phylogeny

### Species and reproductive isolation

The **biological species concept**: a species is a group of populations that can interbreed and produce fertile offspring. **Reproductive isolation** keeps species separate.

- **Prezygotic barriers** (before the zygote): **habitat isolation**, **temporal isolation**, **behavioral isolation**, **mechanical isolation**, **gametic isolation**.
- **Postzygotic barriers** (after): **reduced hybrid viability**, **reduced hybrid fertility** (mule), **hybrid breakdown**.

### Modes of speciation

- **Allopatric speciation**: geographic separation (a river, mountain range) leads to divergence. Most common.
- **Sympatric speciation**: new species arise in the same area, such as through **polyploidy** (common in plants) or **disruptive selection**.
- **Adaptive radiation**: rapid diversification of a lineage into many species filling new niches (Darwin's finches, Hawaiian honeycreepers).
- **Punctuated equilibrium**: long stable periods with rapid change; **gradualism**: slow, steady change.
- **Divergent evolution** (homologous), **convergent evolution** (analogous), **coevolution**.

### Phylogenetic trees and cladograms

**Phylogeny** is evolutionary history. A **phylogenetic tree** or **cladogram** shows relationships through **common ancestors** at **nodes**. Branches represent lineages. A **clade** (monophyletic group) includes an ancestor and all descendants. **Shared derived characters** (synapomorphies) define clades. Recent common ancestry means more closely related. **Molecular clocks** use mutation rates to estimate divergence times. **Parsimony**: the simplest tree (fewest changes) is preferred.

### Extinction and origins of life

**Mass extinctions** followed by adaptive radiations have reshaped biodiversity. **Origin of life**: the **RNA world** hypothesis (RNA as the first genetic material; ribozymes), **Miller–Urey** experiments (organic molecules from simple gases and energy), protocells, and **endosymbiosis** for eukaryotes.

:::exam
Typical question patterns:
- Calculate allele and genotype frequencies with Hardy-Weinberg and interpret deviations.
- Identify the type of selection from a graph.
- Explain how a bottleneck or founder effect changes genetic diversity.
- Read a cladogram and identify relationships or shared derived traits.
- Design or interpret an experiment showing selection (antibiotic resistance).

Common mistakes:
- Saying individuals evolve (populations do).
- Using "need" or "try" language for adaptations.
- Confusing genetic drift with natural selection.
- Treating homologous and analogous structures the same.
:::
`,
cards: [
['Evolution', 'Change in allele frequencies in a population over generations.'],
['Natural selection', 'Process in which individuals with heritable traits that improve survival and reproduction leave more offspring.'],
['Conditions for natural selection', 'Heritable variation, more offspring than can survive, and differential reproductive success.'],
['Fitness', 'An organism’s relative reproductive success.'],
['Adaptation', 'Heritable trait that increases fitness in a particular environment.'],
['Homologous structures', 'Similar structures in different species due to common ancestry (human arm and whale flipper).'],
['Analogous structures', 'Similar function but different evolutionary origin (bird and insect wings).'],
['Vestigial structure', 'Reduced structure with little or no function in the present organism.'],
['Convergent evolution', 'Unrelated species evolve similar traits in similar environments.'],
['Divergent evolution', 'Related populations evolve different traits as they adapt to different environments.'],
['Coevolution', 'Reciprocal evolution between interacting species (flowers and pollinators).'],
['Molecular evidence for evolution', 'DNA and protein similarities, universal genetic code, conserved genes.'],
['Fossil record', 'Preserved remains showing past life and transitional forms.'],
['Biogeography', 'Study of how species are distributed geographically.'],
['Directional selection', 'Favors one extreme phenotype, shifting the population mean.'],
['Stabilizing selection', 'Favors intermediate phenotypes and reduces variation.'],
['Disruptive selection', 'Favors both extreme phenotypes over intermediates.'],
['Sexual selection', 'Selection for traits that improve mating success.'],
['Artificial selection', 'Humans choose which organisms reproduce (breeding).'],
['Mutation (evolution)', 'Original source of new alleles in a population.'],
['Genetic drift', 'Random changes in allele frequencies, strongest in small populations.'],
['Bottleneck effect', 'Population is sharply reduced, losing genetic diversity by chance.'],
['Founder effect', 'A small group colonizes a new area, so allele frequencies differ from the source population.'],
['Gene flow', 'Movement of alleles between populations through migration.'],
['Non-random mating', 'Mates are chosen by traits or proximity, changing genotype frequencies.'],
['Hardy-Weinberg equation', 'p² + 2pq + q² = 1 (genotype frequencies); p + q = 1 (allele frequencies).'],
['Hardy-Weinberg conditions', 'Large population, random mating, no mutation, no gene flow, no natural selection.'],
['p in Hardy-Weinberg', 'Frequency of the dominant allele.'],
['q in Hardy-Weinberg', 'Frequency of the recessive allele.'],
['2pq', 'Frequency of heterozygotes.'],
['q²', 'Frequency of homozygous recessive individuals.'],
['Finding q from phenotype', 'Take the square root of the frequency of the recessive phenotype.'],
['Species (biological concept)', 'Group of populations that interbreed and produce fertile offspring.'],
['Reproductive isolation', 'Barriers that prevent different species from interbreeding.'],
['Prezygotic barriers', 'Prevent mating or fertilization: habitat, temporal, behavioral, mechanical, gametic isolation.'],
['Postzygotic barriers', 'Reduce hybrid viability or fertility (mule sterility).'],
['Temporal isolation', 'Species breed at different times.'],
['Behavioral isolation', 'Different courtship rituals prevent mating between species.'],
['Gametic isolation', 'Sperm and egg of different species cannot fuse.'],
['Allopatric speciation', 'New species form after populations are geographically separated.'],
['Sympatric speciation', 'New species form in the same area, often by polyploidy or disruptive selection.'],
['Polyploidy', 'Extra sets of chromosomes; can instantly create new plant species.'],
['Adaptive radiation', 'Rapid diversification of a lineage into many species filling new niches.'],
['Punctuated equilibrium', 'Long periods of stability interrupted by rapid change.'],
['Gradualism', 'Slow, steady accumulation of changes over time.'],
['Phylogenetic tree', 'Diagram showing evolutionary relationships among organisms.'],
['Cladogram', 'Branching diagram based on shared derived characters.'],
['Node (phylogeny)', 'Branch point representing a common ancestor.'],
['Clade', 'Group consisting of an ancestor and all its descendants (monophyletic).'],
['Shared derived character', 'Trait shared by a clade and not found in the ancestors outside it.'],
['Molecular clock', 'Uses mutation rates to estimate when lineages diverged.'],
['Parsimony', 'The simplest explanation or tree requiring the fewest evolutionary changes.'],
['RNA world hypothesis', 'RNA may have been the first genetic material and catalyst.'],
['Miller–Urey experiment', 'Showed organic molecules can form from simple gases and energy.'],
['Mass extinction', 'Large, rapid loss of many species, often followed by adaptive radiation.'],
['Endosymbiosis', 'Mitochondria and chloroplasts originated from engulfed prokaryotes.'],
['Antibiotic resistance', 'Bacteria with resistance alleles survive treatment and reproduce, increasing in the population.'],
['Founder vs. bottleneck', 'Both reduce diversity by chance; founder effect involves a new colony, bottleneck a reduced population.']
],
quiz: [
['Which statement about natural selection is correct?', ['Individuals evolve during their lifetime', 'Populations evolve as favorable heritable traits become more common', 'Organisms change to meet their needs', 'It acts on genotypes only'], 1, 'Selection acts on individuals’ phenotypes but populations change.'],
['In a population in Hardy–Weinberg equilibrium, 9% have the recessive phenotype. What is the frequency of the recessive allele?', ['0.09', '0.3', '0.7', '0.91'], 1, 'q² = 0.09, so q = 0.3.'],
['Using the same population (q = 0.3), what is the frequency of heterozygotes?', ['0.21', '0.42', '0.49', '0.09'], 1, '2pq = 2 × 0.7 × 0.3 = 0.42.'],
['A small group of birds colonizes an island and has unusual allele frequencies. This is', ['gene flow', 'the founder effect', 'directional selection', 'adaptive radiation'], 1, 'A small colonizing group carries only part of the source population’s genetic variation.'],
['Which type of selection favors both extremes of a trait?', ['Directional', 'Stabilizing', 'Disruptive', 'Artificial'], 2, 'Intermediate phenotypes are selected against.'],
['A bird wing and a bat wing are examples of', ['analogous structures', 'homologous structures', 'vestigial structures', 'convergent only'], 1, 'Both are modified forelimbs from a common ancestor.'],
['Which is a prezygotic barrier?', ['Hybrid sterility', 'Different mating seasons', 'Hybrid breakdown', 'Low hybrid viability'], 1, 'Temporal isolation prevents mating before a zygote forms.'],
['Allopatric speciation requires', ['polyploidy', 'geographic isolation', 'a new mutation only', 'high gene flow'], 1, 'Physical separation lets populations diverge.'],
['A clade includes', ['only the most recent species', 'an ancestor and all its descendants', 'two unrelated species', 'only extinct species'], 1, 'Clades are monophyletic.'],
['Which would violate Hardy–Weinberg assumptions?', ['Large population size', 'Random mating', 'Immigration of individuals with different alleles', 'No selection'], 2, 'Gene flow changes allele frequencies.'],
['After antibiotic treatment, resistant bacteria dominate a culture. This is best explained by', ['bacteria deciding to resist', 'directional selection acting on existing variation', 'acclimatization', 'genetic drift only'], 1, 'Resistant individuals survive and reproduce.'],
['Which provides the strongest molecular evidence for common ancestry?', ['Similar body size', 'Shared DNA sequences', 'Similar diet', 'Similar habitat'], 1, 'Similar sequences reflect shared ancestry.']
],
frq: [
['In a population of 1,000 beetles, 160 have the recessive green phenotype (gg) and the rest are brown (G_). Assume Hardy–Weinberg equilibrium.\n\n(a) **Calculate** q and p.\n(b) **Calculate** the expected number of heterozygous beetles.\n(c) **Predict** and **justify** how allele frequencies would change if birds preferentially ate green beetles.',
'(a) q² = 160/1000 = 0.16, so q = 0.4 and p = 0.6.\n(b) 2pq = 2(0.6)(0.4) = 0.48, so about 480 heterozygotes.\n(c) The frequency of g would decrease and G would increase, because green beetles are removed more often and fail to pass on their alleles (directional selection against green).']
]
});
