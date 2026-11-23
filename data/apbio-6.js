KC.unit('apbio', 6, {
notes: `
## DNA Replication and the Central Dogma

### DNA replication

DNA replicates **semiconservatively**: each new double helix has one old strand and one new strand (Meselson–Stahl). Replication occurs in the **S phase** (eukaryotes) and begins at **origins of replication**.

Key players:

- **Helicase** unwinds the double helix; **topoisomerase** relieves strain; **single-strand binding proteins** keep strands apart.
- **Primase** makes an **RNA primer**.
- **DNA polymerase III** adds nucleotides to the **3′ end** (5′→3′ synthesis), needing a primer. **DNA polymerase I** replaces primers with DNA.
- **Leading strand**: synthesized continuously toward the replication fork. **Lagging strand**: synthesized in short **Okazaki fragments** away from the fork, joined by **DNA ligase**.
- DNA polymerases proofread; **mismatch repair** fixes errors.

### The central dogma

DNA → (transcription) → RNA → (translation) → protein. Some viruses do reverse transcription (RNA → DNA).

### Transcription

**RNA polymerase** binds the **promoter** and builds RNA complementary to the **template strand** in the 5′→3′ direction (no primer needed). In eukaryotes, **transcription factors** are needed. Termination follows a termination signal.

**mRNA processing** in eukaryotes: **5′ cap**, **poly-A tail**, and **splicing** to remove **introns** (noncoding) and join **exons** (coding). **Alternative splicing** allows one gene to make multiple proteins.

### Translation

Occurs on **ribosomes** (large and small subunits made of rRNA and proteins). **mRNA codons** (three bases) specify amino acids. **tRNA** carries amino acids and has an **anticodon**. **Aminoacyl-tRNA synthetases** attach the correct amino acid.

1. **Initiation**: small subunit binds mRNA at the **start codon (AUG, methionine)**; large subunit joins.
2. **Elongation**: tRNAs enter the **A site**, peptide bonds form at the **P site**, tRNAs exit at the **E site**.
3. **Termination**: a **stop codon** (UAA, UAG, UGA) triggers release.

The **genetic code** is **redundant** (several codons per amino acid), **unambiguous**, and nearly **universal**. In **prokaryotes**, transcription and translation occur together in the cytoplasm; in eukaryotes, transcription is in the nucleus and translation in the cytoplasm. Newly made proteins with signal sequences enter the ER.

### Mutations

- **Point mutations**: **silent** (same amino acid), **missense** (different amino acid), **nonsense** (premature stop).
- **Frameshift** mutations (insertions or deletions not in multiples of 3) alter all downstream codons.
- Mutations provide raw material for evolution; most are neutral or harmful.

## Regulation of Gene Expression

### Prokaryotes: operons

An **operon** is a cluster of genes controlled by one promoter and operator.

- **Lac operon (inducible)**: normally off. The **repressor** binds the **operator** and blocks transcription. **Lactose (allolactose)** binds the repressor, releasing it so genes are transcribed. **Catabolite activator protein (CAP)** with **cAMP** boosts transcription when glucose is low (positive control).
- **Trp operon (repressible)**: normally on. When **tryptophan** is plentiful, it binds the repressor, which then binds the operator and shuts the operon off.

### Eukaryotes

- **Transcription factors** (activators, repressors) bind **enhancers** and **promoters** to control which genes are on. Combinations of regulatory proteins give cell-specific expression.
- **Chromatin remodeling**: **DNA methylation** (generally silences genes) and **histone acetylation** (loosens chromatin, increasing expression). These are **epigenetic** changes that can be inherited through cell division.
- **Post-transcriptional control**: alternative splicing, mRNA stability, and **RNA interference (RNAi)** (miRNA and siRNA bind mRNA to block translation or cause degradation).
- Post-translational control: protein modification and degradation.
- **Cell differentiation** results from different genes being expressed; all cells share the same genome.

## Biotechnology and Viruses

### Genetic engineering tools

- **Gel electrophoresis** separates DNA fragments by size (smaller travel farther toward the positive electrode).
- **Restriction enzymes** cut DNA at specific sequences; **ligase** joins fragments. **Recombinant DNA** inserted into plasmids.
- **PCR (polymerase chain reaction)** amplifies DNA using primers, heat-stable polymerase (Taq), and cycles of heating and cooling.
- **Bacterial transformation**: bacteria take up plasmids (often with antibiotic resistance genes and reporter genes like GFP).
- **CRISPR-Cas9**: uses guide RNA to direct Cas9 to cut a specific DNA sequence for gene editing.
- **DNA sequencing** and **genomics** compare organisms.

### Viruses

Viruses are nonliving particles with genetic material (DNA or RNA) in a protein **capsid**, sometimes with an **envelope**. They require a host.

- **Lytic cycle**: virus replicates and lyses the host. **Lysogenic cycle**: viral DNA integrates into the host genome (**prophage**) and is copied with it until triggered.
- **Retroviruses** (HIV) use **reverse transcriptase** to make DNA from RNA.

### Genetic variation in prokaryotes

Binary fission produces clones. Variation arises through mutation and horizontal transfer: **transformation** (uptake of DNA), **transduction** (virus transfers DNA), **conjugation** (direct transfer through a pilus).

:::exam
Typical question patterns:
- Transcribe and translate a given DNA sequence and predict mutation effects.
- Explain how an operon is regulated under different conditions (lactose present/absent, mutations in repressor or operator).
- Interpret gel electrophoresis results.
- Describe PCR steps or CRISPR function.
- Explain how epigenetic marks affect expression.

Common mistakes:
- Mixing up inducible (lac, normally off) and repressible (trp, normally on) operons.
- Forgetting that DNA polymerase needs a primer but RNA polymerase does not.
- Reading codons from the template strand rather than the mRNA.
- Saying prokaryotes have introns and splicing (they generally do not).
:::
`,
cards: [
['Semiconservative replication', 'Each new DNA molecule has one original strand and one new strand.'],
['Origin of replication', 'Site where DNA replication begins.'],
['Helicase', 'Enzyme that unwinds and separates the DNA double helix.'],
['Topoisomerase', 'Enzyme that relieves strain ahead of the replication fork.'],
['Primase', 'Enzyme that synthesizes short RNA primers to start DNA synthesis.'],
['DNA polymerase III', 'Main replication enzyme; adds nucleotides to a 3′ end.'],
['DNA polymerase I', 'Replaces RNA primers with DNA.'],
['Leading strand', 'DNA strand synthesized continuously toward the replication fork.'],
['Lagging strand', 'DNA strand synthesized discontinuously as Okazaki fragments away from the fork.'],
['Okazaki fragments', 'Short DNA segments made on the lagging strand.'],
['DNA ligase', 'Enzyme that joins DNA fragments by forming phosphodiester bonds.'],
['Direction of DNA synthesis', 'Nucleotides are added to the 3′ end, so synthesis proceeds 5′→3′.'],
['Central dogma', 'DNA → RNA → protein.'],
['Transcription', 'Synthesis of RNA from a DNA template.'],
['RNA polymerase', 'Enzyme that builds RNA from a DNA template; does not need a primer.'],
['Promoter', 'DNA sequence where RNA polymerase binds to start transcription.'],
['Template strand', 'DNA strand read by RNA polymerase to make complementary RNA.'],
['mRNA processing', 'In eukaryotes: 5′ cap, poly-A tail, and intron removal (splicing).'],
['Intron', 'Noncoding sequence removed from pre-mRNA.'],
['Exon', 'Coding sequence retained in mature mRNA.'],
['Alternative splicing', 'Different exon combinations let one gene make multiple proteins.'],
['5′ cap and poly-A tail', 'Protect mRNA from degradation and aid export and translation.'],
['Translation', 'Synthesis of a polypeptide from mRNA at a ribosome.'],
['Codon', 'Three-nucleotide mRNA sequence specifying an amino acid or stop signal.'],
['Anticodon', 'Three-nucleotide sequence on tRNA complementary to an mRNA codon.'],
['tRNA', 'Transfer RNA that carries amino acids to the ribosome.'],
['Start codon', 'AUG, which codes for methionine and begins translation.'],
['Stop codons', 'UAA, UAG, and UGA; signal release of the polypeptide.'],
['Ribosome sites (A, P, E)', 'A site: new tRNA enters; P site: peptide bond forms; E site: tRNA exits.'],
['Redundancy of the genetic code', 'More than one codon can specify the same amino acid.'],
['Silent mutation', 'Base change that does not change the amino acid.'],
['Missense mutation', 'Base change that results in a different amino acid.'],
['Nonsense mutation', 'Base change that creates a premature stop codon.'],
['Frameshift mutation', 'Insertion or deletion (not multiple of 3) that shifts the reading frame.'],
['Operon', 'Group of prokaryotic genes controlled together by one promoter and operator.'],
['Repressor', 'Protein that binds the operator and blocks transcription.'],
['Operator', 'DNA segment where a repressor binds to control an operon.'],
['Lac operon', 'Inducible operon: off unless lactose is present; lactose inactivates the repressor.'],
['Inducible operon', 'Normally off; turned on by an inducer (lac operon).'],
['Trp operon', 'Repressible operon: on unless tryptophan is plentiful, which activates the repressor.'],
['Repressible operon', 'Normally on; turned off by a corepressor (trp operon).'],
['CAP–cAMP', 'Activator that boosts lac operon transcription when glucose is low.'],
['Transcription factor', 'Protein that binds DNA to regulate transcription.'],
['Enhancer', 'DNA sequence bound by activators that increases transcription of a gene.'],
['DNA methylation', 'Addition of methyl groups to DNA; generally silences genes.'],
['Histone acetylation', 'Adds acetyl groups to histones, loosening chromatin and increasing expression.'],
['Epigenetics', 'Heritable changes in gene expression without changes to the DNA sequence.'],
['RNA interference (RNAi)', 'Small RNAs bind mRNA to block translation or cause its degradation.'],
['Cell differentiation', 'Cells become specialized by expressing different genes.'],
['Gel electrophoresis', 'Separates DNA fragments by size; smaller fragments move farther.'],
['Restriction enzyme', 'Enzyme that cuts DNA at specific recognition sequences.'],
['Recombinant DNA', 'DNA combined from different sources, often in a plasmid.'],
['PCR', 'Technique that amplifies DNA using primers, Taq polymerase, and temperature cycles.'],
['Bacterial transformation', 'Bacteria take up foreign DNA, often a plasmid.'],
['CRISPR-Cas9', 'Gene-editing tool using guide RNA to direct Cas9 to cut a specific DNA sequence.'],
['Lytic cycle', 'Virus replicates inside the host and destroys it.'],
['Lysogenic cycle', 'Viral DNA integrates into the host genome and replicates with it.'],
['Retrovirus', 'RNA virus that uses reverse transcriptase to make DNA (HIV).'],
['Horizontal gene transfer in bacteria', 'Transformation, transduction, and conjugation.']
],
quiz: [
['Which enzyme joins Okazaki fragments?', ['Helicase', 'DNA ligase', 'RNA polymerase', 'Primase'], 1, 'Ligase seals the gaps between fragments.'],
['A DNA template strand reads 3′-TAC-5′. The mRNA codon is', ['5′-AUG-3′', '3′-AUG-5′', '5′-UAC-3′', '5′-TAC-3′'], 0, 'mRNA is complementary and antiparallel: AUG (start codon).'],
['A mutation changes a codon from UGG to UAG. This is a', ['silent mutation', 'missense mutation', 'nonsense mutation', 'frameshift mutation'], 2, 'UAG is a stop codon.'],
['In the lac operon, the presence of lactose', ['activates the repressor', 'inactivates the repressor so transcription can occur', 'removes the promoter', 'blocks RNA polymerase'], 1, 'Allolactose binds the repressor and releases it from the operator.'],
['The trp operon is considered repressible because', ['it is normally off', 'tryptophan binds the repressor and turns the operon off', 'lactose activates it', 'it has no operator'], 1, 'High tryptophan levels shut down its own synthesis.'],
['Which modification generally silences genes?', ['Histone acetylation', 'DNA methylation', 'Enhancer binding', 'Poly-A addition'], 1, 'Methylation condenses chromatin and reduces transcription.'],
['In gel electrophoresis, DNA fragments move toward the', ['negative electrode', 'positive electrode', 'center', 'top only'], 1, 'DNA is negatively charged; smaller fragments move farther.'],
['PCR requires all of the following EXCEPT', ['primers', 'Taq polymerase', 'a template DNA', 'RNA polymerase'], 3, 'PCR uses heat-stable DNA polymerase, not RNA polymerase.'],
['Which process occurs in the nucleus of eukaryotic cells?', ['Translation', 'Transcription', 'Glycolysis', 'ETC'], 1, 'RNA is made in the nucleus and processed before export.'],
['A deletion of one nucleotide in a gene is most likely to cause', ['a silent mutation', 'a frameshift mutation', 'no change', 'a missense mutation only'], 1, 'It shifts the reading frame for all downstream codons.'],
['A virus that integrates its DNA into the host genome is in the', ['lytic cycle', 'lysogenic cycle', 'conjugation', 'transformation'], 1, 'The prophage is replicated with the host DNA.'],
['The role of tRNA is to', ['carry genetic information to the ribosome', 'bring specific amino acids to the ribosome matching mRNA codons', 'unwind DNA', 'splice introns'], 1, 'tRNA anticodons pair with mRNA codons.']
],
frq: [
['A researcher studies a bacterial strain with a mutation in the lacI gene that makes the repressor unable to bind the operator.\n\n(a) **Predict** the pattern of lac operon expression when lactose is absent.\n(b) **Explain** your prediction.\n(c) **Describe** how expression would differ in a strain with a mutation that makes the repressor unable to bind lactose.',
'(a) The lac genes would be transcribed even without lactose (constitutive expression).\n(b) With no functional repressor binding the operator, RNA polymerase can always transcribe the operon.\n(c) The repressor would stay bound to the operator even when lactose is present, so the operon would never be induced and the genes would stay off.']
]
});
