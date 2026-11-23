KC.unit('apbio', 5, {
notes: `
## Meiosis and Genetic Variation

### Chromosomes and ploidy

**Somatic cells** are **diploid (2n)**: two sets of chromosomes, one from each parent (**homologous chromosomes** carry the same genes, possibly different alleles). **Gametes** are **haploid (n)**. Humans: 2n = 46, n = 23. **Fertilization** restores diploid number.

### Meiosis

**Meiosis** produces four genetically different haploid cells from one diploid cell through one DNA replication and **two divisions**.

- **Meiosis I** (reductional): homologous chromosomes separate. **Prophase I**: homologs pair (**synapsis**) and **crossing over** occurs at **chiasmata**. **Metaphase I**: homologous pairs (tetrads) line up randomly (**independent assortment**). **Anaphase I**: homologs separate (sister chromatids stay together). Result: two haploid cells.
- **Meiosis II** (like mitosis): sister chromatids separate. Result: four haploid cells.

### Sources of genetic variation

1. **Crossing over** (prophase I) creates **recombinant chromosomes**.
2. **Independent assortment** (metaphase I): 2ⁿ possible combinations (2²³ in humans).
3. **Random fertilization**.
4. Mutations (also add variation).

### Mitosis vs. meiosis

| Feature | Mitosis | Meiosis |
| --- | --- | --- |
| Divisions | 1 | 2 |
| Daughter cells | 2, identical | 4, genetically different |
| Ploidy | 2n → 2n | 2n → n |
| Purpose | Growth, repair, asexual reproduction | Gametes (sexual reproduction) |
| Synapsis and crossing over | No | Yes |

**Nondisjunction** (chromosomes fail to separate) produces **aneuploidy**: monosomy or trisomy (Down syndrome, trisomy 21; Turner syndrome XO; Klinefelter XXY). In humans, **oogenesis** yields one egg and **polar bodies**; **spermatogenesis** yields four sperm.

## Mendelian Genetics

### Terms

**Gene**: unit of heredity. **Allele**: alternate form of a gene. **Genotype**: alleles present (**homozygous** or **heterozygous**). **Phenotype**: observable trait. **Dominant** allele masks the **recessive**. **P generation** → **F₁** → **F₂**.

### Mendel's laws

- **Law of segregation**: the two alleles for a gene separate during gamete formation (homologs separate in anaphase I).
- **Law of independent assortment**: alleles of different genes assort independently (true for genes on different chromosomes or far apart).

### Probability

- **Rule of multiplication** (AND): P(A and B) = P(A) × P(B), for independent events.
- **Rule of addition** (OR): P(A or B) = P(A) + P(B) for mutually exclusive events.
- **Monohybrid cross** Aa × Aa: 3:1 phenotypic ratio (1 AA : 2 Aa : 1 aa).
- **Dihybrid cross** AaBb × AaBb: 9:3:3:1.
- **Test cross**: cross an individual of unknown genotype with a homozygous recessive to reveal it.

### Pedigrees

Squares = males, circles = females; shaded = affected. Autosomal recessive: affected children from unaffected parents; **carriers**. Autosomal dominant: every affected person has an affected parent. **X-linked recessive**: affects males more; passed from carrier mothers.

## Non-Mendelian Inheritance

- **Incomplete dominance**: heterozygote is intermediate (red × white = pink).
- **Codominance**: both alleles expressed (AB blood type).
- **Multiple alleles**: more than two alleles in a population (ABO: Iᴬ, Iᴮ, i).
- **Sex-linked traits**: genes on the X chromosome (color blindness, hemophilia). Males (XY) have one X, so recessive X-linked traits appear more often in males.
- **Linked genes**: located close together on the same chromosome and inherited together unless crossing over separates them. **Recombination frequency** reflects distance (1% = 1 map unit); **recombinants** appear less often than parentals.
- **Epistasis**: one gene affects the expression of another (coat color in Labradors).
- **Polygenic traits**: many genes influence a trait (height, skin color), producing continuous variation.
- **Pleiotropy**: one gene affects multiple traits.
- **Environmental effects**: phenotype depends on genotype and environment (hydrangea color, human height and nutrition).
- **Non-nuclear inheritance**: mitochondria and chloroplasts are inherited maternally in most species.

### Chi-square test

Used to test whether observed counts differ from expected counts.

$$χ² = Σ (O − E)² ÷ E$$

**Degrees of freedom** = number of categories − 1. Compare χ² to the **critical value** at p = 0.05. If χ² is **greater** than the critical value (p < 0.05), reject the null hypothesis (the data do not fit the expected ratio). If it is less, fail to reject; differences are due to chance.

:::exam
Typical question patterns:
- Predict offspring ratios for monohybrid, dihybrid, sex-linked, or linked genes.
- Interpret a pedigree and determine inheritance mode.
- Calculate chi-square and state a conclusion.
- Explain how meiosis produces variation and how nondisjunction leads to aneuploidy.
- Compare mitosis and meiosis.

Common mistakes:
- Saying homologous chromosomes separate in meiosis II (that is meiosis I).
- Confusing sister chromatids and homologous chromosomes.
- Using the wrong degrees of freedom for chi-square.
- Assuming genes on the same chromosome always assort independently.
:::
`,
cards: [
['Diploid (2n)', 'Cell with two sets of chromosomes (one from each parent).'],
['Haploid (n)', 'Cell with one set of chromosomes (gametes).'],
['Homologous chromosomes', 'Chromosome pair, one from each parent, carrying the same genes (maybe different alleles).'],
['Gamete', 'Haploid reproductive cell (sperm or egg).'],
['Somatic cell', 'Any body cell that is not a gamete; diploid.'],
['Meiosis', 'Cell division producing four genetically different haploid cells from one diploid cell.'],
['Synapsis', 'Pairing of homologous chromosomes in prophase I.'],
['Crossing over', 'Exchange of DNA between non-sister chromatids of homologs in prophase I.'],
['Chiasma', 'Point where crossing over occurs between homologous chromosomes.'],
['Tetrad', 'Pair of homologous chromosomes (four chromatids) during prophase I and metaphase I.'],
['Independent assortment (meiosis)', 'Random orientation of homologous pairs at metaphase I.'],
['Meiosis I', 'Homologous chromosomes separate; produces two haploid cells.'],
['Meiosis II', 'Sister chromatids separate; produces four haploid cells.'],
['Sources of variation in meiosis', 'Crossing over, independent assortment, and random fertilization.'],
['Number of chromosome combinations from independent assortment', '2ⁿ, where n is the haploid number (2²³ in humans).'],
['Recombinant chromosome', 'Chromosome with a new combination of alleles produced by crossing over.'],
['Nondisjunction', 'Failure of chromosomes or chromatids to separate properly, causing aneuploidy.'],
['Aneuploidy', 'Abnormal number of chromosomes (trisomy or monosomy).'],
['Trisomy 21', 'Three copies of chromosome 21; Down syndrome.'],
['Turner syndrome', 'XO; a female with one X chromosome.'],
['Klinefelter syndrome', 'XXY; a male with an extra X chromosome.'],
['Polar body', 'Small cell produced during oogenesis that discards extra chromosomes.'],
['Gene', 'Unit of heredity; DNA sequence coding for a trait.'],
['Allele', 'Alternate form of a gene.'],
['Genotype', 'Allele combination an organism carries.'],
['Phenotype', 'Observable trait of an organism.'],
['Homozygous', 'Two identical alleles for a gene.'],
['Heterozygous', 'Two different alleles for a gene.'],
['Dominant allele', 'Allele expressed in the phenotype when present.'],
['Recessive allele', 'Allele expressed only when homozygous.'],
['Law of segregation', 'Two alleles for a gene separate into different gametes.'],
['Law of independent assortment', 'Alleles of different genes assort independently into gametes (if unlinked).'],
['Rule of multiplication', 'Probability of two independent events both happening is the product of their probabilities.'],
['Rule of addition', 'Probability of either of two mutually exclusive events is the sum of their probabilities.'],
['Monohybrid cross ratio (Aa × Aa)', '3:1 phenotype ratio; 1:2:1 genotype ratio.'],
['Dihybrid cross ratio (AaBb × AaBb)', '9:3:3:1 phenotypic ratio.'],
['Test cross', 'Cross with a homozygous recessive to determine an unknown genotype.'],
['Carrier', 'Heterozygous individual who does not show a recessive trait but can pass the allele on.'],
['Pedigree', 'Family tree used to track the inheritance of a trait.'],
['Incomplete dominance', 'Heterozygote has an intermediate phenotype.'],
['Codominance', 'Both alleles are fully expressed in the heterozygote (AB blood).'],
['Multiple alleles', 'More than two alleles exist for a gene in a population (ABO blood).'],
['Sex-linked gene', 'Gene located on a sex chromosome, usually the X.'],
['Why X-linked recessive traits are more common in males', 'Males have only one X, so one recessive allele causes the trait.'],
['Linked genes', 'Genes close together on the same chromosome that tend to be inherited together.'],
['Recombination frequency', 'Percentage of offspring with recombinant genotypes; used to map gene distance.'],
['Epistasis', 'One gene’s alleles affect the expression of another gene.'],
['Polygenic trait', 'Trait influenced by many genes, giving continuous variation.'],
['Pleiotropy', 'One gene affects multiple phenotypic traits.'],
['Environmental effect on phenotype', 'Phenotype results from genotype plus environment (e.g., nutrition, temperature).'],
['Maternal inheritance', 'Mitochondrial DNA is passed from mother to offspring.'],
['Chi-square formula', 'χ² = Σ(O − E)² ÷ E.'],
['Chi-square degrees of freedom', 'Number of categories minus one.'],
['Chi-square decision rule', 'If χ² exceeds the critical value (p < 0.05), reject the null hypothesis.'],
['Null hypothesis (genetics)', 'Observed data match the expected ratio; differences are due to chance.']
],
quiz: [
['Which event in meiosis increases genetic variation by exchanging DNA between homologs?', ['Independent assortment', 'Crossing over', 'Cytokinesis', 'DNA replication'], 1, 'Crossing over in prophase I creates recombinant chromosomes.'],
['Meiosis I differs from meiosis II because in meiosis I', ['sister chromatids separate', 'homologous chromosomes separate', 'DNA replicates', 'cells become diploid'], 1, 'Homologs separate in anaphase I.'],
['Two heterozygous parents (Aa × Aa) have offspring. What fraction are expected to be homozygous recessive?', ['1/4', '1/2', '3/4', '1'], 0, 'Aa × Aa gives 1 AA : 2 Aa : 1 aa.'],
['Chi-square: χ² = 5.2, df = 2, critical value (p = 0.05) = 5.99. What is the conclusion?', ['Reject the null hypothesis', 'Fail to reject the null hypothesis', 'The data are invalid', 'Increase df'], 1, '5.2 < 5.99, so differences are within chance variation.'],
['A man with a recessive X-linked disorder has a daughter. She will', ['definitely have the disorder', 'be a carrier if her mother is not a carrier', 'never be a carrier', 'have the disorder only if her mother carries the allele'], 1, 'She gets the father’s X with the recessive allele and a normal X from her non-carrier mother.'],
['Which is an example of codominance?', ['Pink flowers from red × white', 'AB blood type', 'Height', 'Mitochondrial inheritance'], 1, 'Both A and B alleles are fully expressed.'],
['Nondisjunction in meiosis I would result in', ['four normal gametes', 'gametes with extra or missing chromosomes', 'identical cells', 'diploid gametes only'], 1, 'Homologs fail to separate and produce aneuploid gametes.'],
['A cell with 2n = 8 undergoes meiosis. Each gamete contains', ['2 chromosomes', '4 chromosomes', '8 chromosomes', '16 chromosomes'], 1, 'Gametes are haploid (n = 4).'],
['Genes located close together on the same chromosome', ['always assort independently', 'are usually inherited together', 'are on different chromosomes', 'cannot recombine'], 1, 'Linkage reduces recombination.'],
['A testcross is used to', ['determine the genotype of a dominant-phenotype individual', 'increase mutation rate', 'create hybrids', 'test chi-square'], 0, 'Offspring ratios reveal whether the unknown parent is homozygous or heterozygous.'],
['What is the probability of two heterozygous parents (Aa × Aa) having a child with the dominant phenotype?', ['1/4', '1/2', '3/4', '1'], 2, 'AA + Aa = 3/4.'],
['Which process ensures each gamete receives one allele per gene?', ['Law of segregation', 'Mutation', 'Epistasis', 'Pleiotropy'], 0, 'Homologous chromosomes separate during meiosis.']
],
frq: [
['In fruit flies, a gene for body color (B = gray, b = black) and a gene for wing shape (V = normal, v = vestigial) are studied. A testcross of a heterozygous gray, normal-winged fly (BbVv) with a black, vestigial fly (bbvv) produces: 965 gray-normal, 944 black-vestigial, 206 gray-vestigial, 185 black-normal.\n\n(a) **Identify** the parental and recombinant phenotypes.\n(b) **Explain** why the results differ from a 1:1:1:1 ratio.\n(c) **Calculate** the recombination frequency.',
'(a) Parental: gray-normal and black-vestigial. Recombinant: gray-vestigial and black-normal.\n(b) The genes are linked on the same chromosome, so they tend to be inherited together; only crossing over produces the recombinant types.\n(c) (206 + 185) ÷ 2,300 = 391 ÷ 2,300 ≈ 0.17 = 17%.']
]
});
