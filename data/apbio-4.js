KC.unit('apbio', 4, {
notes: `
## Cell Communication

### Types of signaling

- **Direct contact**: gap junctions (animals) and plasmodesmata (plants) let small molecules pass between neighboring cells; cell-surface molecules interact.
- **Autocrine**: a cell signals itself. **Paracrine**: signals to nearby cells (growth factors). **Synaptic**: neurotransmitters across a synapse. **Endocrine**: hormones travel through the bloodstream to distant target cells.

### Signal transduction pathway

A **ligand** (signal molecule) binds a **receptor** on a target cell. Three stages:

1. **Reception**: the ligand binds a receptor. **Cell-surface receptors** for hydrophilic or large ligands: **G protein-coupled receptors (GPCRs)**, **receptor tyrosine kinases (RTKs)**, and **ligand-gated ion channels**. **Intracellular receptors** bind small or hydrophobic ligands (steroid hormones) that cross the membrane and often act as **transcription factors**.
2. **Transduction**: a **signal cascade** relays and **amplifies** the signal, often by **phosphorylation**: **protein kinases** add phosphate groups; **phosphatases** remove them. **Second messengers** (**cAMP**, **Ca²⁺**, **IP₃**) spread the signal quickly.
3. **Response**: a cellular change such as altered **gene expression**, enzyme activity, or cytoskeleton rearrangement, or **apoptosis**.

Different cells respond differently to the same signal because they have different receptors and proteins. Signals can **change the cell's behavior without entering the cell**.

### Regulation: feedback and mutations

- **Negative feedback** reduces the response (blood glucose regulation); **positive feedback** amplifies (childbirth/oxytocin, blood clotting).
- Mutations in receptors or pathway proteins can cause continuous signaling (cancer) or loss of signaling.
- **Signal termination** (ligand removal, phosphatases) resets the pathway. **Homeostasis** is maintained by feedback.

## The Cell Cycle

### Phases

- **Interphase** (most of the cycle): **G₁** (growth), **S** (DNA replication), **G₂** (preparation). Cells that do not divide are in **G₀**.
- **M phase**: **mitosis** (division of the nucleus) plus **cytokinesis** (division of the cytoplasm).

### Mitosis

| Phase | Events |
| --- | --- |
| **Prophase** | Chromosomes condense (each has two **sister chromatids** joined at a **centromere**); spindle forms; nuclear envelope breaks down |
| **Metaphase** | Chromosomes line up at the **metaphase plate** |
| **Anaphase** | Sister chromatids separate and move to opposite poles |
| **Telophase** | Nuclear envelopes re-form; chromosomes decondense |
| **Cytokinesis** | **Cleavage furrow** (animals) or **cell plate** (plants) |

Mitosis makes two **genetically identical** diploid daughter cells. It is used for growth, repair, and asexual reproduction.

### Regulation of the cell cycle

- **Checkpoints**: **G₁ checkpoint** (restriction point; decides whether to divide), **G₂ checkpoint** (checks DNA replication and damage), and **M (spindle) checkpoint** (ensures chromosomes are attached to the spindle before anaphase).
- **Cyclins** (levels rise and fall) bind **cyclin-dependent kinases (CDKs)** to activate them, driving phase transitions. **MPF** (cyclin-CDK) triggers entry into mitosis.
- **Growth factors** stimulate division.
- **Tumor suppressors** (**p53**, Rb) halt the cycle or trigger apoptosis when DNA is damaged. **Proto-oncogenes** become **oncogenes** when mutated, causing excessive division.
- **Cancer** results from loss of cell cycle control (multiple mutations; cells ignore checkpoints, invade and metastasize).
- **Apoptosis** is programmed cell death (with caspases), essential for development (webbed fingers) and eliminating damaged cells.

:::exam
Typical question patterns:
- Describe how a signal transduction pathway amplifies a signal and what happens when a component is mutated.
- Interpret a graph of DNA content during the cell cycle.
- Predict the effect of a checkpoint failure or CDK inhibitor.
- Identify mitosis phases in micrographs.
- Distinguish paracrine, endocrine, and direct signaling.

Common mistakes:
- Saying the ligand always enters the cell (most bind surface receptors).
- Confusing sister chromatids with homologous chromosomes.
- Stating that DNA replicates during mitosis (it does in S phase).
- Mixing up cyclin and CDK roles (CDK activity depends on cyclin binding).
:::
`,
cards: [
['Signal transduction', 'Process in which a cell converts an extracellular signal into a cellular response.'],
['Ligand', 'Signal molecule that binds a specific receptor.'],
['Reception', 'Binding of a ligand to a receptor.'],
['Transduction', 'Relaying and amplifying a signal inside the cell through a cascade of molecules.'],
['Response (signaling)', 'Cellular change caused by a signal, such as altered gene expression or enzyme activity.'],
['Receptor', 'Protein that specifically binds a signal molecule to trigger a response.'],
['G protein-coupled receptor (GPCR)', 'Membrane receptor that activates a G protein inside the cell.'],
['Receptor tyrosine kinase (RTK)', 'Membrane receptor that phosphorylates tyrosines on itself and other proteins.'],
['Ligand-gated ion channel', 'Channel that opens when a ligand binds, letting ions pass.'],
['Intracellular receptor', 'Receptor inside the cell that binds small or hydrophobic ligands (steroid hormones).'],
['Protein kinase', 'Enzyme that adds phosphate groups to proteins.'],
['Protein phosphatase', 'Enzyme that removes phosphate groups to turn off a signal.'],
['Phosphorylation cascade', 'Series of kinases that sequentially activate each other, amplifying a signal.'],
['Second messenger', 'Small molecule that relays a signal inside the cell (cAMP, Ca²⁺, IP₃).'],
['cAMP', 'Cyclic AMP; common second messenger made by adenylyl cyclase.'],
['Signal amplification', 'A small signal activates many molecules, producing a large response.'],
['Autocrine signaling', 'A cell signals itself.'],
['Paracrine signaling', 'Signal affects nearby cells.'],
['Endocrine signaling', 'Hormones travel in the blood to distant target cells.'],
['Synaptic signaling', 'Neurotransmitters cross a synapse between neurons.'],
['Gap junction', 'Channel connecting animal cells so small molecules can pass.'],
['Plasmodesmata', 'Channels connecting plant cell cytoplasm.'],
['Negative feedback', 'Response reduces the original stimulus, maintaining homeostasis.'],
['Positive feedback', 'Response amplifies the original stimulus (childbirth, blood clotting).'],
['Cell cycle', 'Sequence of events from one cell division to the next.'],
['Interphase', 'Phase of growth and DNA replication (G₁, S, G₂).'],
['G₁ phase', 'Cell grows and carries out normal functions.'],
['S phase', 'DNA is replicated.'],
['G₂ phase', 'Cell prepares for mitosis and checks replicated DNA.'],
['G₀ phase', 'Resting phase for cells not actively dividing.'],
['Mitosis', 'Nuclear division producing two genetically identical nuclei.'],
['Cytokinesis', 'Division of the cytoplasm; cleavage furrow in animals, cell plate in plants.'],
['Prophase', 'Chromosomes condense, spindle forms, nuclear envelope breaks down.'],
['Metaphase', 'Chromosomes line up at the metaphase plate.'],
['Anaphase', 'Sister chromatids separate and move to opposite poles.'],
['Telophase', 'Nuclear envelopes re-form and chromosomes decondense.'],
['Sister chromatids', 'Identical copies of a replicated chromosome joined at the centromere.'],
['Centromere', 'Region where sister chromatids are held together; attachment site for spindle fibers.'],
['Kinetochore', 'Protein structure at the centromere where spindle microtubules attach.'],
['Spindle fibers', 'Microtubules that separate chromosomes during mitosis.'],
['Checkpoint', 'Control point that stops the cell cycle until conditions are met.'],
['G₁ checkpoint', 'Main restriction point deciding whether the cell commits to dividing.'],
['G₂ checkpoint', 'Verifies DNA replication is complete and DNA is undamaged.'],
['Spindle (M) checkpoint', 'Ensures all chromosomes are attached to the spindle before anaphase.'],
['Cyclin', 'Regulatory protein whose levels rise and fall and activate CDKs.'],
['Cyclin-dependent kinase (CDK)', 'Kinase active only when bound to a cyclin; drives cell cycle transitions.'],
['MPF', 'Maturation-promoting factor (cyclin-CDK complex) that triggers entry to mitosis.'],
['Growth factor', 'Signal protein that stimulates cell division.'],
['Tumor suppressor (p53)', 'Protein that stops the cell cycle or triggers apoptosis when DNA is damaged.'],
['Proto-oncogene', 'Normal gene that promotes cell division; mutation can create an oncogene.'],
['Oncogene', 'Mutated gene that causes excessive cell division.'],
['Cancer', 'Uncontrolled cell division caused by accumulated mutations affecting cell cycle control.'],
['Apoptosis', 'Programmed cell death that eliminates damaged or unneeded cells.']
],
quiz: [
['A steroid hormone is most likely to bind to', ['a G protein-coupled receptor', 'an intracellular receptor', 'a gap junction', 'a ligand-gated channel'], 1, 'Hydrophobic hormones cross the membrane and bind receptors inside the cell.'],
['A mutation makes a kinase constantly active. The most likely result is', ['no signal', 'signal always on, possibly causing uncontrolled division', 'apoptosis', 'less phosphorylation'], 1, 'Constant signaling can drive unregulated growth.'],
['During which phase does DNA replicate?', ['G₁', 'S', 'M', 'Prophase'], 1, 'S phase is the synthesis phase.'],
['Sister chromatids separate during', ['prophase', 'metaphase', 'anaphase', 'telophase'], 2, 'Spindle fibers pull them to opposite poles.'],
['A cell treated with a drug that blocks spindle formation will most likely arrest at', ['G₁', 'the spindle checkpoint (metaphase)', 'S phase', 'cytokinesis'], 1, 'The cell cannot attach chromosomes properly and stalls before anaphase.'],
['Which molecule acts as a second messenger?', ['Ligand', 'cAMP', 'Receptor', 'Phosphatase'], 1, 'cAMP relays and amplifies signals inside the cell.'],
['A protein that stops the cell cycle when DNA is damaged is a', ['proto-oncogene', 'tumor suppressor', 'cyclin', 'ligand'], 1, 'p53 halts division or triggers apoptosis.'],
['A cell in G₀ is', ['preparing for mitosis', 'not actively dividing', 'replicating DNA', 'in anaphase'], 1, 'G₀ is a resting state outside the active cycle.'],
['Cyclin levels vary during the cell cycle to', ['change DNA sequence', 'activate CDKs at specific points', 'form spindles', 'digest chromosomes'], 1, 'CDKs are active only with their cyclin partners.'],
['The same hormone produces different effects in different cell types because', ['hormones change shape', 'cells differ in receptors and downstream proteins', 'hormones are random', 'the receptors are identical'], 1, 'Responses depend on the cell’s signaling machinery.'],
['Which is an example of positive feedback?', ['Insulin lowering blood glucose', 'Oxytocin strengthening contractions during childbirth', 'Body temperature regulation', 'Feedback inhibition of an enzyme'], 1, 'Contractions stimulate more oxytocin release.'],
['Mitosis results in', ['four haploid cells', 'two genetically identical diploid cells', 'two haploid cells', 'one cell'], 1, 'Mitosis produces clones used in growth and repair.']
],
frq: [
['A researcher studies a cell line in which the receptor for a growth factor is mutated so that it is always active.\n\n(a) **Describe** the normal steps of a signal transduction pathway.\n(b) **Predict** the effect of the mutation on the cell cycle.\n(c) **Explain** how a functioning tumor suppressor could limit the consequences.',
'(a) Reception (ligand binds receptor), transduction (kinase cascade/second messengers amplify signal), and response (e.g., gene expression activating the cell cycle).\n(b) Constant signaling drives the cell through the cell cycle repeatedly and promotes uncontrolled division.\n(c) p53 detects DNA damage or abnormal signals, halts the cycle at a checkpoint to allow repair, or triggers apoptosis, preventing tumor formation.']
]
});
