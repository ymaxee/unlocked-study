KC.unit('apbio', 3, {
notes: `
## Enzymes and Energy

### Free energy and metabolism

- **Metabolism**: all chemical reactions in a cell. **Catabolic** pathways break down molecules and release energy; **anabolic** pathways build molecules and use energy.
- **Exergonic** reactions release free energy (ΔG < 0, spontaneous); **endergonic** reactions require energy input (ΔG > 0). **Energy coupling** uses exergonic reactions (ATP hydrolysis) to drive endergonic ones.
- **ATP** (adenosine triphosphate) is the cell's energy currency. Hydrolysis of its terminal phosphate releases energy and phosphorylates other molecules, changing their shape and activity.

### Enzymes

**Enzymes** are biological catalysts (mostly proteins) that **lower activation energy (Eₐ)** without being consumed.

- The **active site** binds the **substrate(s)**; **induced fit** slightly changes the enzyme shape for catalysis. Enzymes are **specific**.
- Rate depends on **temperature** (optimum, then denaturation), **pH** (optimum for each enzyme), **substrate concentration** (rate rises then plateaus at saturation), and **enzyme concentration**.
- **Competitive inhibitors** bind the active site (can be overcome by more substrate). **Noncompetitive (allosteric) inhibitors** bind elsewhere, changing the active site shape. **Allosteric activators** stabilize the active form.
- **Cofactors** (metal ions) and **coenzymes** (vitamin-derived, NAD⁺, FAD) assist enzymes.
- **Feedback inhibition**: the end product of a pathway inhibits an early enzyme, preventing overproduction.

## Cellular Respiration

\`C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP (about 30–32 per glucose)\`

Redox: glucose is **oxidized** (loses electrons), oxygen is **reduced**. The electron carriers **NAD⁺** → **NADH** and **FAD** → **FADH₂** carry high-energy electrons.

### Stages

| Stage | Location | Inputs | Outputs (per glucose) |
| --- | --- | --- | --- |
| **Glycolysis** | Cytosol | Glucose, 2 ATP invested | 2 pyruvate, **net 2 ATP** (substrate-level phosphorylation), 2 NADH |
| **Pyruvate oxidation** | Mitochondrial matrix | 2 pyruvate | 2 acetyl-CoA, 2 CO₂, 2 NADH |
| **Krebs (citric acid) cycle** | Matrix | 2 acetyl-CoA | 4 CO₂, 2 ATP, 6 NADH, 2 FADH₂ |
| **Electron transport chain + chemiosmosis** | Inner mitochondrial membrane | NADH, FADH₂, O₂ | **Most ATP (~26–28)**, H₂O |

- **Electron transport chain (ETC)**: electrons pass through protein complexes, releasing energy used to pump H⁺ from the matrix into the intermembrane space, creating a **proton gradient**. **Oxygen is the final electron acceptor** (forms water).
- **Chemiosmosis / oxidative phosphorylation**: H⁺ flows back through **ATP synthase**, driving ATP synthesis. Most ATP comes from this process. Total yield is about 30–32 ATP per glucose (textbook figures vary).
- **Without oxygen** (anaerobic), the ETC stops. Cells use **fermentation** to regenerate NAD⁺ so glycolysis continues: **lactic acid fermentation** (animals, muscle cells; pyruvate → lactate) and **alcohol fermentation** (yeast; pyruvate → ethanol + CO₂). Fermentation yields only 2 ATP.
- Fats and proteins can also be catabolized, entering the pathway at different points.

## Photosynthesis

\`6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂\`

Occurs in **chloroplasts** (in **chlorophyll** pigments). Two linked stages:

### Light reactions (thylakoid membranes)

- **Photosystem II** absorbs light; **water is split** (photolysis) to release **O₂**, H⁺, and electrons.
- Electrons flow through the **ETC**, pumping H⁺ into the thylakoid space to build a **proton gradient**.
- **Photosystem I** re-energizes electrons, which reduce **NADP⁺ → NADPH**.
- **ATP synthase** makes ATP by **photophosphorylation** as H⁺ flows back into the stroma (chemiosmosis).
- Outputs: **ATP, NADPH, O₂**.

### Calvin cycle (stroma)

Uses ATP and NADPH to build sugar from CO₂.

1. **Carbon fixation**: **rubisco** attaches CO₂ to **RuBP** (5C).
2. **Reduction**: ATP and NADPH convert the product into **G3P**.
3. **Regeneration** of RuBP (uses ATP). G3P can be used to make glucose and other organic molecules.

Three turns fix 3 CO₂ per net G3P; six turns make one glucose.

### Photosynthetic adaptations

**Photorespiration**: rubisco binds O₂ instead of CO₂ in hot, dry conditions when stomata close, wasting energy. **C₄ plants** (corn, sugarcane) separate carbon fixation spatially; **CAM plants** (cacti) open stomata at night (temporal separation).

### Connections

Photosynthesis and respiration are complementary: photosynthesis stores energy in glucose and releases O₂; respiration releases the energy using O₂. Both use **chemiosmosis** with a proton gradient across a membrane and ATP synthase.

:::exam
Typical question patterns:
- Graph enzyme rate vs temperature/pH/substrate and explain the shape.
- Distinguish competitive and noncompetitive inhibition.
- Identify where ATP and NADH are produced in respiration or photosynthesis.
- Predict how a poison (blocking the ETC or ATP synthase) affects ATP production.
- Explain why fermentation occurs without oxygen.

Common mistakes:
- Saying the Krebs cycle makes most ATP (the ETC does).
- Saying oxygen is used in glycolysis (it is the final acceptor in the ETC).
- Confusing NADH (respiration) with NADPH (photosynthesis).
- Saying the Calvin cycle needs no light at all (it needs ATP and NADPH from light reactions).
:::
`,
cards: [
['Metabolism', 'All chemical reactions in an organism.'],
['Catabolic pathway', 'Breaks down molecules and releases energy.'],
['Anabolic pathway', 'Builds complex molecules and uses energy.'],
['Exergonic reaction', 'Releases free energy (ΔG < 0); spontaneous.'],
['Endergonic reaction', 'Requires energy input (ΔG > 0).'],
['Energy coupling', 'Using energy from an exergonic reaction (ATP hydrolysis) to drive an endergonic one.'],
['ATP', 'Adenosine triphosphate; the cell’s main energy currency.'],
['Phosphorylation', 'Transfer of a phosphate group to a molecule, changing its energy and activity.'],
['Enzyme', 'Biological catalyst (usually a protein) that speeds reactions by lowering activation energy.'],
['Activation energy', 'Energy needed to start a reaction.'],
['Active site', 'Region of an enzyme where the substrate binds.'],
['Substrate', 'Reactant on which an enzyme acts.'],
['Induced fit', 'Enzyme changes shape slightly when substrate binds, improving catalysis.'],
['Competitive inhibitor', 'Binds the active site and competes with the substrate; overcome by more substrate.'],
['Noncompetitive (allosteric) inhibitor', 'Binds elsewhere on the enzyme and changes its shape, reducing activity.'],
['Allosteric regulation', 'Regulatory molecule binds a site other than the active site to change enzyme activity.'],
['Cofactor', 'Nonprotein helper (e.g., metal ion) needed for enzyme activity.'],
['Coenzyme', 'Organic cofactor, such as NAD⁺ or a vitamin derivative.'],
['Feedback inhibition', 'End product of a pathway inhibits an enzyme early in that pathway.'],
['Enzyme rate vs. temperature', 'Rate rises to an optimum then drops sharply when the enzyme denatures.'],
['Enzyme saturation', 'Rate levels off when all active sites are occupied by substrate.'],
['Cellular respiration equation', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP.'],
['Oxidation', 'Loss of electrons.'],
['Reduction', 'Gain of electrons.'],
['NAD⁺ / NADH', 'Electron carrier in respiration; NADH carries high-energy electrons to the ETC.'],
['FAD / FADH₂', 'Electron carrier in the Krebs cycle.'],
['Glycolysis location', 'Cytosol.'],
['Glycolysis products (per glucose)', 'Net 2 ATP, 2 NADH, and 2 pyruvate.'],
['Substrate-level phosphorylation', 'ATP formed by direct transfer of a phosphate from a substrate to ADP.'],
['Pyruvate oxidation', 'Converts pyruvate to acetyl-CoA, releasing CO₂ and forming NADH.'],
['Krebs cycle location', 'Mitochondrial matrix.'],
['Krebs cycle yield (per glucose)', '2 ATP, 6 NADH, 2 FADH₂, and 4 CO₂.'],
['Electron transport chain location', 'Inner mitochondrial membrane (cristae).'],
['Role of the ETC', 'Passes electrons to pump H⁺ across the membrane, building a proton gradient.'],
['Final electron acceptor in aerobic respiration', 'Oxygen, which is reduced to water.'],
['Chemiosmosis', 'Use of a proton gradient to drive ATP synthesis through ATP synthase.'],
['ATP synthase', 'Enzyme that makes ATP as H⁺ flows down its gradient.'],
['Oxidative phosphorylation', 'ATP production using the ETC and chemiosmosis.'],
['ATP yield of aerobic respiration', 'About 30–32 ATP per glucose.'],
['Fermentation', 'Anaerobic pathway that regenerates NAD⁺ so glycolysis can continue; yields only 2 ATP.'],
['Lactic acid fermentation', 'Pyruvate becomes lactate; occurs in muscle cells and some bacteria.'],
['Alcohol fermentation', 'Pyruvate becomes ethanol and CO₂; occurs in yeast.'],
['Photosynthesis equation', '6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂.'],
['Chlorophyll', 'Green pigment that absorbs light, mainly red and blue wavelengths.'],
['Light reactions location', 'Thylakoid membranes.'],
['Photosystem II', 'Absorbs light, splits water, and releases O₂ and electrons.'],
['Photolysis', 'Splitting of water by light energy in photosystem II.'],
['Photosystem I', 'Re-energizes electrons used to reduce NADP⁺ to NADPH.'],
['NADPH', 'Electron carrier produced in the light reactions to power the Calvin cycle.'],
['Photophosphorylation', 'Making ATP using light energy and a proton gradient in thylakoids.'],
['Outputs of the light reactions', 'ATP, NADPH, and O₂.'],
['Calvin cycle location', 'Stroma of the chloroplast.'],
['Carbon fixation', 'Rubisco attaches CO₂ to RuBP.'],
['Rubisco', 'Enzyme that fixes CO₂ in the Calvin cycle; also binds O₂ in photorespiration.'],
['G3P', 'Three-carbon sugar produced by the Calvin cycle used to make glucose.'],
['Photorespiration', 'Rubisco binds O₂ instead of CO₂, wasting energy in hot, dry conditions.'],
['C₄ plants', 'Separate carbon fixation and the Calvin cycle spatially to reduce photorespiration.'],
['CAM plants', 'Open stomata at night to take in CO₂, conserving water (cacti).']
],
quiz: [
['Which statement describes a competitive inhibitor?', ['It binds an allosteric site', 'It binds the active site and competes with substrate', 'It denatures the enzyme permanently', 'It increases substrate binding'], 1, 'Increasing substrate concentration can overcome competitive inhibition.'],
['Where does the Calvin cycle occur?', ['Thylakoid membrane', 'Stroma', 'Mitochondrial matrix', 'Cytosol'], 1, 'The stroma contains enzymes such as rubisco.'],
['Which product of the light reactions is used in the Calvin cycle?', ['O₂ and glucose', 'ATP and NADPH', 'CO₂ and water', 'Pyruvate'], 1, 'ATP and NADPH power the reduction and regeneration steps.'],
['What is the final electron acceptor in aerobic respiration?', ['NADH', 'CO₂', 'Oxygen', 'Pyruvate'], 2, 'Oxygen is reduced to water at the end of the ETC.'],
['A poison blocks the flow of H⁺ through ATP synthase. Which result is most likely?', ['More ATP is produced', 'The proton gradient builds and ATP production stops', 'Glycolysis stops completely', 'O₂ is produced'], 1, 'ATP synthase is needed to convert the gradient into ATP.'],
['Most ATP in cellular respiration is made during', ['glycolysis', 'the Krebs cycle', 'oxidative phosphorylation', 'fermentation'], 2, 'Chemiosmosis in the ETC generates the majority of ATP.'],
['Without oxygen, muscle cells regenerate NAD⁺ by', ['the Calvin cycle', 'lactic acid fermentation', 'the Krebs cycle', 'photolysis'], 1, 'Pyruvate is reduced to lactate, regenerating NAD⁺ for glycolysis.'],
['Where does glycolysis occur?', ['Mitochondrial matrix', 'Inner mitochondrial membrane', 'Cytosol', 'Thylakoid'], 2, 'Glycolysis does not require organelles.'],
['In the light reactions, oxygen is released from', ['CO₂', 'water', 'glucose', 'NADPH'], 1, 'Water is split in photosystem II.'],
['At very high substrate concentration, enzyme rate plateaus because', ['the enzyme is denatured', 'all active sites are occupied', 'activation energy rises', 'temperature drops'], 1, 'Enzymes become saturated.'],
['Which process shows chemiosmosis in both chloroplasts and mitochondria?', ['Proton gradient drives ATP synthase', 'Carbon fixation', 'Fermentation', 'Glycolysis'], 0, 'Both use H⁺ gradients across membranes to make ATP.'],
['Which step directly requires rubisco?', ['Photolysis', 'Carbon fixation', 'Glycolysis', 'Pyruvate oxidation'], 1, 'Rubisco attaches CO₂ to RuBP.']
],
frq: [
['A researcher adds a chemical to isolated mitochondria that makes the inner membrane permeable to protons.\n\n(a) **Predict** the effect on the proton gradient.\n(b) **Predict** the effect on ATP production and **explain** why.\n(c) **Predict** whether oxygen consumption would increase or decrease at first, and **justify** the prediction.',
'(a) The gradient across the inner membrane collapses because H⁺ leaks back into the matrix.\n(b) ATP production by ATP synthase decreases because the proton motive force driving it is lost.\n(c) Oxygen consumption increases at first because the ETC keeps running without the gradient’s back pressure, trying to rebuild the gradient and still reducing O₂ to water.']
]
});
