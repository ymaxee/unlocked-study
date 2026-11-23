KC.unit('apbio', 2, {
notes: `
## Cell Structure

### Prokaryotes and eukaryotes

| Feature | Prokaryote | Eukaryote |
| --- | --- | --- |
| Nucleus | No (nucleoid region) | Yes (membrane-bound) |
| Membrane-bound organelles | No | Yes |
| DNA | Usually one circular chromosome, plus **plasmids** | Multiple linear chromosomes |
| Ribosomes | 70S (smaller) | 80S (larger) in cytoplasm |
| Examples | Bacteria, archaea | Plants, animals, fungi, protists |

All cells have a **plasma membrane**, **cytoplasm**, **ribosomes**, and DNA.

### Eukaryotic organelles

- **Nucleus**: houses DNA; **nuclear envelope** with pores; **nucleolus** makes rRNA and ribosome subunits.
- **Ribosomes**: make proteins (free in the cytosol or attached to rough ER).
- **Rough ER**: ribosomes make proteins for secretion or membranes. **Smooth ER**: lipid synthesis, detoxification, calcium storage.
- **Golgi apparatus**: modifies, sorts, and packages proteins into vesicles (cis → trans).
- **Lysosomes**: digest macromolecules and old organelles (hydrolytic enzymes, acidic). **Peroxisomes** break down fatty acids and toxins.
- **Mitochondria**: site of cellular respiration; double membrane with folded **cristae**; have their own DNA and ribosomes.
- **Chloroplasts** (plants and algae): photosynthesis; **thylakoids** stacked in **grana**, fluid **stroma**; own DNA.
- **Vacuoles**: storage; large **central vacuole** in plants maintains turgor.
- **Cytoskeleton**: **microfilaments** (actin), **intermediate filaments**, **microtubules**; support, movement, and transport. **Centrosomes**, **cilia**, **flagella** are built from microtubules.
- **Cell wall** (plants, fungi, bacteria): support and protection.
- **Endomembrane system**: nuclear envelope, ER, Golgi, lysosomes, vesicles, and plasma membrane.

**Endosymbiotic theory**: mitochondria and chloroplasts evolved from engulfed prokaryotes. Evidence: double membranes, own circular DNA, 70S ribosomes, binary-fission-like division.

### Compartmentalization and surface area-to-volume ratio

Membranes compartmentalize reactions so incompatible processes occur separately and increase surface area for reactions (cristae, thylakoids).

Cells are small because a high **surface area-to-volume ratio** is needed for efficient exchange. As a cell grows, volume increases faster than surface area, limiting exchange. Adaptations: **microvilli**, folded membranes, flattening, elongated shapes.

## Membrane Structure and Transport

### Fluid mosaic model

The membrane is a **phospholipid bilayer** (hydrophilic heads out, hydrophobic tails in) with embedded and surface **proteins**, **cholesterol** (regulates fluidity), and **glycoproteins/glycolipids** (cell recognition). It is selectively permeable.

- **Integral proteins** span the membrane; **peripheral proteins** attach to the surface.
- Fluidity depends on temperature, cholesterol, and the saturation of fatty acids (more unsaturated tails = more fluid).

### Passive transport (no energy)

- **Simple diffusion**: small nonpolar molecules (O₂, CO₂) move down their concentration gradient.
- **Facilitated diffusion**: polar or charged molecules move down their gradient through **channel** or **carrier proteins** (glucose transporters, **aquaporins** for water).
- **Osmosis**: diffusion of water across a selectively permeable membrane from lower solute concentration (higher water potential) to higher solute concentration.

### Active transport (requires energy)

Moves substances **against** their gradient using ATP. **Sodium-potassium pump**: 3 Na⁺ out, 2 K⁺ in per ATP; maintains gradients. **Cotransport** uses a gradient of one substance (such as H⁺ or Na⁺) to move another.

### Bulk transport

**Endocytosis** (**phagocytosis**, **pinocytosis**, receptor-mediated) brings materials in via vesicles; **exocytosis** exports materials.

### Tonicity

| Solution | Solute concentration outside vs inside | Animal cell | Plant cell |
| --- | --- | --- | --- |
| **Hypotonic** | Lower outside | Swells, may lyse | Turgid (normal) |
| **Isotonic** | Equal | No net change | Flaccid |
| **Hypertonic** | Higher outside | Shrivels (crenation) | **Plasmolysis** |

### Water potential

**Water potential (Ψ)** predicts water movement: water moves from **higher** to **lower** water potential.

$$Ψ = Ψ_S + Ψ_P$$

- **Solute potential** \`Ψs = −iCRT\` (i = ionization constant, C = molar concentration, R = 0.0831 L·bar/mol·K, T = temperature in Kelvin). Adding solute makes Ψs more negative. Pure water has Ψ = 0 at atmospheric pressure.
- **Pressure potential (Ψp)**: physical pressure (positive in turgid cells; zero in open containers; negative in xylem tension).

:::example Worked example
A cell has Ψs = −0.7 MPa and Ψp = +0.3 MPa, so Ψ = −0.4 MPa. It sits in a solution with Ψ = −0.2 MPa. Water has higher potential outside (−0.2 > −0.4), so water moves **into** the cell.
:::

:::exam
Typical question patterns:
- Connect organelle structure to function and explain compartmentalization.
- Calculate surface area-to-volume ratio and explain its effect on cell size.
- Predict water movement given solute concentrations or water potential.
- Explain how a membrane protein or transport type moves a specific molecule.
- Cite evidence for endosymbiosis.

Common mistakes:
- Saying water moves toward lower solute concentration (it moves toward higher solute concentration).
- Forgetting that facilitated diffusion is passive.
- Thinking the nucleoid is a nucleus.
- Using pressure potential incorrectly (open beakers have Ψp = 0).
:::
`,
cards: [
['Prokaryotic cell', 'Cell without a nucleus or membrane-bound organelles (bacteria, archaea).'],
['Eukaryotic cell', 'Cell with a nucleus and membrane-bound organelles.'],
['Nucleoid', 'Region of a prokaryotic cell containing its DNA; not membrane-bound.'],
['Plasmid', 'Small, circular extra DNA molecule in bacteria.'],
['Nucleus', 'Houses DNA and controls gene expression; surrounded by a double membrane with pores.'],
['Nucleolus', 'Region of the nucleus that assembles ribosomal RNA and ribosome subunits.'],
['Ribosome', 'Site of protein synthesis; made of rRNA and protein.'],
['Rough ER', 'ER studded with ribosomes; makes proteins for secretion and membranes.'],
['Smooth ER', 'ER without ribosomes; makes lipids, detoxifies, stores calcium.'],
['Golgi apparatus', 'Modifies, sorts, and packages proteins into vesicles.'],
['Lysosome', 'Organelle with hydrolytic enzymes that digest macromolecules and old organelles.'],
['Peroxisome', 'Organelle that breaks down fatty acids and detoxifies hydrogen peroxide.'],
['Mitochondrion', 'Organelle where cellular respiration produces most ATP; has cristae and its own DNA.'],
['Cristae', 'Folds of the inner mitochondrial membrane that increase surface area.'],
['Chloroplast', 'Organelle of photosynthesis in plants and algae; has thylakoids and stroma.'],
['Thylakoid', 'Membrane sac in chloroplasts containing chlorophyll; site of light reactions.'],
['Stroma', 'Fluid of the chloroplast where the Calvin cycle occurs.'],
['Granum', 'Stack of thylakoids.'],
['Central vacuole', 'Large plant vacuole that stores water and maintains turgor pressure.'],
['Cytoskeleton', 'Network of microfilaments, intermediate filaments, and microtubules supporting cell shape and movement.'],
['Microtubules', 'Hollow tubulin fibers that form spindle fibers, cilia, and flagella.'],
['Microfilaments', 'Thin actin fibers involved in muscle contraction and cell movement.'],
['Cell wall', 'Rigid outer layer in plants (cellulose), fungi (chitin), and bacteria (peptidoglycan).'],
['Endomembrane system', 'Network of membranes: nuclear envelope, ER, Golgi, lysosomes, vesicles, plasma membrane.'],
['Endosymbiotic theory', 'Mitochondria and chloroplasts evolved from engulfed prokaryotes.'],
['Evidence for endosymbiosis', 'Double membranes, own circular DNA, 70S ribosomes, binary fission-like division.'],
['Compartmentalization', 'Separation of cell processes by membranes, allowing specialized and efficient reactions.'],
['Surface area-to-volume ratio', 'Surface area divided by volume; small cells have a higher ratio and exchange materials more efficiently.'],
['Microvilli', 'Membrane projections that increase surface area for absorption.'],
['Fluid mosaic model', 'Membrane as a flexible phospholipid bilayer with embedded proteins that move laterally.'],
['Phospholipid bilayer', 'Two layers of phospholipids with hydrophilic heads out and hydrophobic tails in.'],
['Integral protein', 'Membrane protein embedded within or spanning the bilayer.'],
['Peripheral protein', 'Protein attached to the membrane surface.'],
['Cholesterol in membranes', 'Moderates fluidity: prevents tight packing in cold and restrains movement in heat.'],
['Glycoprotein', 'Protein with carbohydrate chains on the cell surface used in cell recognition.'],
['Selective permeability', 'Membrane allows some substances to cross more easily than others.'],
['Simple diffusion', 'Movement of small nonpolar molecules down their gradient without a protein.'],
['Facilitated diffusion', 'Passive movement of polar or charged substances through channel or carrier proteins.'],
['Aquaporin', 'Channel protein that speeds water movement across a membrane.'],
['Osmosis', 'Diffusion of water across a selectively permeable membrane toward higher solute concentration.'],
['Active transport', 'Movement of molecules against their gradient using energy (ATP).'],
['Sodium-potassium pump', 'Moves 3 Na⁺ out and 2 K⁺ in per ATP, maintaining electrochemical gradients.'],
['Cotransport', 'Uses the gradient of one substance to drive movement of another.'],
['Endocytosis', 'Cell takes in materials by engulfing them in vesicles.'],
['Exocytosis', 'Cell exports materials by fusing vesicles with the plasma membrane.'],
['Phagocytosis', 'Endocytosis of large particles or cells (“cell eating”).'],
['Hypotonic solution', 'Lower solute concentration than the cell; cell gains water.'],
['Hypertonic solution', 'Higher solute concentration than the cell; cell loses water.'],
['Isotonic solution', 'Equal solute concentration; no net water movement.'],
['Plasmolysis', 'Plant cell membrane pulls away from the cell wall in a hypertonic solution.'],
['Turgor pressure', 'Pressure of water pushing against the cell wall in plant cells.'],
['Water potential (Ψ)', 'Potential energy of water; water moves from higher to lower Ψ.'],
['Water potential equation', 'Ψ = Ψs + Ψp (solute potential plus pressure potential).'],
['Solute potential formula', 'Ψs = −iCRT.'],
['Pure water Ψ', 'Zero at standard pressure; adding solute lowers Ψ.']
],
quiz: [
['Which organelle is the site of the electron transport chain in aerobic respiration?', ['Chloroplast', 'Mitochondrion', 'Golgi apparatus', 'Lysosome'], 1, 'The inner mitochondrial membrane contains the electron transport chain.'],
['A cell has Ψ = −0.5 MPa. It is placed in a solution with Ψ = −0.2 MPa. Water will', ['leave the cell', 'enter the cell', 'not move', 'become ATP'], 1, 'Water moves to lower (more negative) water potential, which is inside the cell.'],
['Which is evidence that mitochondria arose from endosymbiosis?', ['They have a single membrane', 'They contain circular DNA and 70S ribosomes', 'They lack ribosomes', 'They are found only in animals'], 1, 'These features resemble bacteria.'],
['Which transport requires ATP?', ['Osmosis', 'Facilitated diffusion', 'Sodium-potassium pump', 'Simple diffusion of O₂'], 2, 'The pump moves ions against their gradients.'],
['A red blood cell placed in a hypotonic solution will', ['shrivel', 'swell and may lyse', 'remain unchanged', 'become flaccid'], 1, 'Water flows in because the solution has less solute than the cell.'],
['Why are most cells microscopic?', ['They need more volume', 'A high surface area-to-volume ratio allows efficient exchange', 'Large cells cannot have nuclei', 'Small cells make more ATP'], 1, 'As cells grow, volume increases faster than surface area.'],
['Which structure modifies and packages proteins for secretion?', ['Rough ER', 'Golgi apparatus', 'Nucleolus', 'Peroxisome'], 1, 'The Golgi finishes and sorts proteins for transport.'],
['Cholesterol in animal cell membranes', ['makes the membrane rigid at all temperatures', 'helps buffer fluidity against temperature changes', 'is a protein channel', 'provides ATP'], 1, 'It reduces fluidity at high temperatures and prevents tight packing in the cold.'],
['The solute potential of a solution becomes more negative when', ['solute concentration decreases', 'solute concentration increases', 'temperature is 0 K', 'pressure potential is positive'], 1, 'Ψs = −iCRT, so more solute lowers Ψs.'],
['An integral membrane protein that moves glucose down its concentration gradient is carrying out', ['active transport', 'facilitated diffusion', 'endocytosis', 'exocytosis'], 1, 'Passive transport through a carrier protein is facilitated diffusion.'],
['A plant cell in a hypertonic solution will undergo', ['lysis', 'turgor', 'plasmolysis', 'cytokinesis'], 2, 'The membrane pulls away from the cell wall as the cell loses water.'],
['Which is found in prokaryotes?', ['Nucleus', 'Mitochondria', 'Ribosomes', 'Golgi apparatus'], 2, 'All cells contain ribosomes.']
],
frq: [
['A student places potato cores of equal mass in sucrose solutions of different concentrations and measures mass change after 24 hours. The core in 0.0 M sucrose gains mass and the core in 0.8 M sucrose loses mass.\n\n(a) **Explain** the mass changes in terms of water movement.\n(b) **Predict** the solute concentration at which there would be no net change and **justify** the prediction.\n(c) **Describe** the effect on a plant cell’s pressure potential in the 0.0 M solution.',
'(a) In 0.0 M, water potential outside is higher than inside, so water enters by osmosis and the core gains mass. In 0.8 M, water potential outside is lower, so water leaves and the core loses mass.\n(b) Between 0.0 M and 0.8 M, where the solution’s water potential equals the potato cells’ (isotonic); the mass-change graph crosses zero there.\n(c) Pressure potential increases (cells become turgid) as water enters and the cell wall pushes back.']
]
});
