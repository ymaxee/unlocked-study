KC.unit('apbio', 1, {
notes: `
## Water and Its Properties

### Structure and polarity

A water molecule (H₂O) is **polar**: oxygen is more electronegative than hydrogen, so oxygen has a partial negative charge and hydrogens have partial positive charges. The bent shape keeps the charges from canceling. Atoms within a molecule are held by **covalent bonds**; between molecules, water forms **hydrogen bonds** (weak attractions between a partially positive H and a partially negative O of another molecule).

### Emergent properties from hydrogen bonding

- **Cohesion**: water molecules stick to each other (surface tension; water columns in plants).
- **Adhesion**: water sticks to other polar surfaces (xylem walls). Cohesion plus adhesion drive **capillary action** and the movement of water upward in plants.
- **High specific heat**: water absorbs lots of heat with small temperature change, moderating climates and body temperatures.
- **High heat of vaporization**: evaporation cools surfaces (sweating, transpiration).
- **Ice is less dense than liquid water**: hydrogen bonds hold molecules in a lattice with space between them, so ice floats and insulates aquatic life.
- **Universal solvent for polar and ionic substances**: **hydrophilic** substances dissolve; **hydrophobic** (nonpolar) substances do not.

### Acids, bases, and pH

**pH** measures H⁺ concentration. Lower pH (below 7) is acidic, higher is basic. Each pH unit is a **tenfold** change. **Buffers** (such as bicarbonate in blood) resist pH change.

## Elements and Macromolecules

### Elements of life

About 96% of living matter is **C, H, O, N** (with **P** and **S** also essential, giving **CHONPS**). Carbon forms four covalent bonds, making large, diverse molecules. **Functional groups** (hydroxyl, carboxyl, amino, phosphate, sulfhydryl, carbonyl, methyl) give molecules specific properties.

### Building and breaking polymers

**Monomers** join to form **polymers** by **dehydration synthesis** (condensation), which removes a water molecule for each bond formed. **Hydrolysis** adds water to break bonds. Both are catalyzed by enzymes.

### Four classes of macromolecules

| Macromolecule | Monomer | Bond | Functions | Examples |
| --- | --- | --- | --- | --- |
| **Carbohydrates** | Monosaccharide (glucose) | Glycosidic | Energy, structure | Starch, glycogen, cellulose, chitin |
| **Lipids** | Glycerol and fatty acids (not true polymers) | Ester | Long-term energy, membranes, hormones | Fats, phospholipids, steroids |
| **Proteins** | Amino acid | Peptide | Enzymes, transport, structure, signaling | Hemoglobin, enzymes, collagen |
| **Nucleic acids** | Nucleotide | Phosphodiester | Store and transmit genetic information | DNA, RNA |

**Carbohydrates**: starch (plant storage), **glycogen** (animal storage), **cellulose** (plant cell walls, indigestible by most animals because of β-glycosidic linkages), chitin (fungal walls, arthropod shells).

**Lipids**: **Saturated** fats have no double bonds (solid at room temperature); **unsaturated** fats have double bonds that create kinks (liquid). **Phospholipids** have a hydrophilic head and two hydrophobic tails, forming **bilayers** in water. Steroids (cholesterol) have four fused rings.

**Proteins** have four levels of structure:

1. **Primary**: sequence of amino acids (peptide bonds).
2. **Secondary**: **α-helices** and **β-pleated sheets** from hydrogen bonds in the backbone.
3. **Tertiary**: 3D folding from R-group interactions (hydrogen bonds, ionic bonds, hydrophobic interactions, disulfide bridges).
4. **Quaternary**: multiple polypeptide subunits (hemoglobin).

**Denaturation**: heat, pH, or chemicals disrupt the 3D shape and function. The **amino acid sequence** (determined by the gene) determines the protein's structure and function. **R groups** differ: polar, nonpolar, charged.

**Nucleic acids**: nucleotides have a phosphate, a five-carbon sugar, and a nitrogenous base.

- **DNA**: deoxyribose, bases A, T, G, C, double-stranded, **antiparallel** strands (one runs 5′→3′, the other 3′→5′), held by hydrogen bonds between bases (A–T two bonds; G–C three bonds).
- **RNA**: ribose, bases A, U, G, C, usually single-stranded.
- **Purines** (A, G) have two rings; **pyrimidines** (C, T, U) have one ring.

:::tip
Quick tests: carbohydrates = C:H:O about 1:2:1; lipids have more C–H bonds and few oxygens; proteins have nitrogen (and sulfur in some); nucleic acids have nitrogen and phosphorus.
:::

:::exam
Typical question patterns:
- Explain how a property of water follows from hydrogen bonding.
- Identify a macromolecule from a diagram or elements and explain its function.
- Predict how changing an amino acid affects protein structure and function.
- Explain why cellulose and starch differ in digestibility.
- Compare DNA and RNA structure.

Common mistakes:
- Saying hydrogen bonds are inside the water molecule (they are between molecules).
- Mixing up dehydration synthesis (releases water, builds) and hydrolysis (uses water, breaks).
- Saying all proteins are enzymes.
- Forgetting that DNA strands are antiparallel.
:::
`,
cards: [
['Polar molecule', 'Molecule with an uneven charge distribution (partially positive and negative regions), like water.'],
['Covalent bond', 'Strong bond formed when atoms share electrons.'],
['Hydrogen bond', 'Weak attraction between a partially positive hydrogen and a partially negative atom (O or N) of another molecule or region.'],
['Cohesion', 'Attraction between molecules of the same substance (water to water).'],
['Adhesion', 'Attraction between different substances (water to a plant cell wall).'],
['Capillary action', 'Movement of water in narrow spaces against gravity due to cohesion and adhesion.'],
['Surface tension', 'Elastic-like surface of water caused by cohesion.'],
['High specific heat of water', 'Water absorbs or releases lots of heat with little temperature change, stabilizing environments.'],
['High heat of vaporization', 'Lots of energy needed to evaporate water, so evaporation cools surfaces.'],
['Why ice floats', 'Hydrogen bonds hold molecules in a lattice with more space, making ice less dense than liquid water.'],
['Hydrophilic', 'Water-loving; polar or charged substances that dissolve in water.'],
['Hydrophobic', 'Water-fearing; nonpolar substances that do not dissolve in water.'],
['pH scale', 'Measure of hydrogen ion concentration; each unit is a tenfold change.'],
['Buffer', 'Substance that resists changes in pH by absorbing or releasing H⁺.'],
['Elements of life (CHONPS)', 'Carbon, hydrogen, oxygen, nitrogen, phosphorus, sulfur.'],
['Why carbon is versatile', 'It forms four covalent bonds, creating chains, rings, and diverse molecules.'],
['Functional group', 'Group of atoms that gives a molecule specific chemical properties (hydroxyl, carboxyl, amino, phosphate).'],
['Monomer', 'Small building-block molecule that joins to form polymers.'],
['Polymer', 'Large molecule made of repeating monomers.'],
['Dehydration synthesis', 'Reaction that joins monomers by removing a water molecule.'],
['Hydrolysis', 'Reaction that breaks polymers by adding water.'],
['Carbohydrate monomer', 'Monosaccharide (e.g., glucose).'],
['Glycosidic linkage', 'Covalent bond between two sugar monomers.'],
['Starch', 'Plant energy-storage polysaccharide made of glucose.'],
['Glycogen', 'Animal energy-storage polysaccharide made of glucose; stored in liver and muscle.'],
['Cellulose', 'Structural polysaccharide of plant cell walls; most animals cannot digest it.'],
['Chitin', 'Structural polysaccharide in fungal cell walls and arthropod exoskeletons.'],
['Lipids', 'Hydrophobic molecules for long-term energy storage, membranes, and hormones.'],
['Saturated fat', 'Fat with no double bonds; straight chains, solid at room temperature.'],
['Unsaturated fat', 'Fat with one or more double bonds that kink the chain; liquid at room temperature.'],
['Phospholipid', 'Molecule with a hydrophilic phosphate head and two hydrophobic fatty acid tails; forms bilayers.'],
['Steroid', 'Lipid with four fused rings (cholesterol, sex hormones).'],
['Protein monomer', 'Amino acid.'],
['Peptide bond', 'Covalent bond between the carboxyl group of one amino acid and the amino group of the next.'],
['Primary protein structure', 'Sequence of amino acids in a polypeptide.'],
['Secondary protein structure', 'Alpha helices and beta pleated sheets formed by hydrogen bonds in the backbone.'],
['Tertiary protein structure', 'Overall 3D shape from R-group interactions (hydrophobic, ionic, hydrogen, disulfide bonds).'],
['Quaternary protein structure', 'Association of multiple polypeptide subunits.'],
['Disulfide bridge', 'Covalent bond between sulfur atoms of two cysteine R groups that stabilizes tertiary structure.'],
['Denaturation', 'Loss of a protein’s 3D shape (and function) due to heat, pH, or chemicals.'],
['R group', 'Variable side chain of an amino acid that determines its chemical properties.'],
['Nucleotide', 'Monomer of nucleic acids: phosphate, five-carbon sugar, and nitrogenous base.'],
['DNA sugar and bases', 'Deoxyribose; adenine, thymine, guanine, cytosine.'],
['RNA sugar and bases', 'Ribose; adenine, uracil, guanine, cytosine.'],
['Purines', 'Adenine and guanine; two-ring bases.'],
['Pyrimidines', 'Cytosine, thymine, and uracil; one-ring bases.'],
['Base pairing in DNA', 'A pairs with T (two hydrogen bonds); G pairs with C (three hydrogen bonds).'],
['Antiparallel strands', 'The two DNA strands run in opposite directions (5′→3′ and 3′→5′).'],
['Phosphodiester bond', 'Covalent bond linking nucleotides in a nucleic acid backbone.'],
['5′ and 3′ ends', 'Phosphate end (5′) and hydroxyl end (3′) of a nucleic acid strand; new nucleotides are added to the 3′ end.']
],
quiz: [
['Which property of water explains how water travels up the xylem of tall trees?', ['High specific heat', 'Cohesion and adhesion', 'Low density of ice', 'Solvent properties'], 1, 'Cohesion keeps water columns together while adhesion attaches them to the xylem walls.'],
['Ice floats on liquid water because', ['ice is more dense', 'hydrogen bonds form a lattice that spaces molecules farther apart', 'ice has more molecules', 'ice is nonpolar'], 1, 'The ordered lattice makes ice less dense.'],
['Which reaction forms a peptide bond?', ['Hydrolysis', 'Dehydration synthesis', 'Fermentation', 'Oxidation only'], 1, 'Joining amino acids releases a molecule of water.'],
['Which level of protein structure is determined by the sequence of amino acids?', ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], 0, 'Primary structure is the amino acid sequence.'],
['A bond that stabilizes tertiary structure by linking two cysteine R groups is a', ['peptide bond', 'disulfide bridge', 'glycosidic linkage', 'phosphodiester bond'], 1, 'Covalent S–S bonds hold folded polypeptides together.'],
['Which molecule is a polysaccharide used for energy storage in animals?', ['Cellulose', 'Glycogen', 'Chitin', 'Cholesterol'], 1, 'Animals store glucose as glycogen.'],
['Why do unsaturated fats tend to be liquid at room temperature?', ['They have no hydrogen', 'Double bonds create kinks that prevent tight packing', 'They have more oxygen', 'They are proteins'], 1, 'Kinks reduce packing and lower the melting point.'],
['A phospholipid in water will form a bilayer because', ['both ends are hydrophilic', 'heads face water and tails face away from water', 'it is a polysaccharide', 'tails attract water'], 1, 'Hydrophilic heads face the aqueous environment; hydrophobic tails cluster inside.'],
['DNA strands are described as antiparallel because', ['they have identical sequences', 'they run in opposite 5′→3′ directions', 'they contain uracil', 'they are single-stranded'], 1, 'One strand runs 5′→3′ while its partner runs 3′→5′.'],
['A nucleotide contains', ['an amino group and a carboxyl group only', 'a phosphate, a five-carbon sugar, and a nitrogenous base', 'a fatty acid and glycerol', 'a glucose monomer'], 1, 'These are the three parts of a nucleotide.'],
['Heating an enzyme to a high temperature most likely', ['makes it more active permanently', 'denatures it and destroys its function', 'changes its amino acid sequence', 'adds phosphates'], 1, 'Heat disrupts weak bonds and the protein’s shape.'],
['Which pair is correctly matched?', ['Purine — thymine', 'Pyrimidine — adenine', 'Purine — guanine', 'Pyrimidine — guanine'], 2, 'Adenine and guanine are purines; cytosine, thymine, and uracil are pyrimidines.']
],
frq: [
['Water’s properties are essential to life.\n\n(a) **Describe** how hydrogen bonding gives water cohesion.\n(b) **Explain** how cohesion and adhesion contribute to the transport of water in a plant.\n(c) **Predict** what would happen to aquatic organisms in a pond if ice were denser than liquid water, and **justify** your prediction.',
'(a) Water is polar; the partially positive hydrogen of one molecule is attracted to the partially negative oxygen of another, forming hydrogen bonds that hold molecules together.\n(b) Adhesion to the xylem walls and cohesion between water molecules allow continuous columns of water to be pulled upward during transpiration.\n(c) Ice would sink and ponds would freeze from the bottom up, eliminating insulated liquid water and killing organisms; since ice floats, it insulates liquid water beneath.']
]
});
