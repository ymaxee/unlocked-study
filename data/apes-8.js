KC.unit('apes', 8, {
notes: `
## Water Pollution

### Sources

- **Point source**: a single identifiable source (factory pipe, sewage outfall).
- **Nonpoint source**: diffuse runoff from many places (agricultural fields, lawns, parking lots, mines). Harder to regulate.

**Major pollutants**: nutrients (nitrogen and phosphorus), sediment, pathogens, heavy metals (lead, mercury, arsenic), oil, pesticides, thermal pollution, trash and plastics.

### Eutrophication and oxygen

**Cultural eutrophication** is human-caused nutrient enrichment (fertilizer, sewage, detergents). Steps: nutrients cause **algal blooms**; algae block light and die; decomposers use up dissolved oxygen; **hypoxia** kills fish and creates **dead zones** (Gulf of Mexico).

- **Dissolved oxygen (DO)**: higher in cold, fast-moving water. Fish need DO above about 5 mg/L.
- **Biochemical oxygen demand (BOD)**: amount of oxygen needed by microbes to decompose organic matter; high BOD means polluted water.
- **Thermal pollution** (hot water from power plants) lowers DO and stresses aquatic life.

Prevention: reduce fertilizer use, buffer strips, wetland restoration, better wastewater treatment, phosphate-free detergents.

### Bioaccumulation and biomagnification

- **Bioaccumulation**: toxins (mercury, PCBs, DDT) build up in an individual's tissues over its lifetime because they are fat-soluble and not easily excreted.
- **Biomagnification**: toxin concentrations increase at higher trophic levels in a food chain. Top predators (eagles, tuna, humans) carry the highest levels. **DDT** thinned eggshells of raptors; **mercury** in large fish harms the nervous system.
- **Persistent organic pollutants (POPs)** resist breakdown and travel long distances.

### Wastewater and drinking water treatment

**Sewage treatment** stages:

1. **Primary**: screening and settling removes solids.
2. **Secondary**: microbes break down organic matter (aeration); sludge forms.
3. **Tertiary**: removes nutrients and pathogens by filtration and chlorination or UV.

**Septic systems** treat household waste on site. Waterborne pathogens (cholera, typhoid, dysentery, **Cryptosporidium**) are tracked with **indicator organisms** such as **fecal coliform** bacteria. Drinking water is treated by filtration, **chlorination**, and fluoridation. The **Clean Water Act** regulates discharges into surface waters; the **Safe Drinking Water Act** sets drinking water standards.

### Oil spills and plastics

Oil spills (**Exxon Valdez**, **Deepwater Horizon**) harm marine life; cleanup uses booms, skimmers, dispersants, and burning. **Microplastics** and ocean gyres of trash (**Great Pacific Garbage Patch**) harm wildlife through ingestion and entanglement.

## Solid Waste and Land Pollution

### Waste streams

**Municipal solid waste (MSW)**: household trash (paper, food scraps, plastics, yard waste, metals). **Industrial, hazardous (RCRA)**, **e-waste**, and **construction waste** are other streams.

### Disposal methods

| Method | Description | Pros | Cons |
| --- | --- | --- | --- |
| **Sanitary landfill** | Waste compacted and covered daily; clay or plastic liner; leachate collection; methane capture | Cheap; can recover CH₄ for energy | Methane and CO₂ emissions; **leachate** can contaminate groundwater; land use |
| **Incineration (waste-to-energy)** | Burning waste reduces volume 90% and generates electricity | Less land; energy | Air pollution (dioxins, particulates); toxic ash; CO₂ |
| **Recycling** | Reprocessing materials | Saves energy and resources; reduces landfill | Contamination; cost; downcycling |
| **Composting** | Aerobic decomposition of organic waste into soil | Reduces landfill methane; enriches soil | Needs space and management |

The **waste hierarchy**: **reduce** first, then **reuse**, **recycle**, recover energy, and finally dispose. **E-waste** contains toxic metals (lead, mercury). **Brownfields** are abandoned contaminated sites. **Superfund (CERCLA)** pays to clean up hazardous sites and holds polluters liable. **RCRA** regulates hazardous waste from cradle to grave.

## Human Health and Toxicity

- **Dose-response**: effect depends on the dose. **LD₅₀** is the dose lethal to 50% of test organisms; a lower LD₅₀ means a more toxic substance. **Threshold** doses and **acute vs chronic** exposure matter.
- **Pathogens** cause infectious disease (bacteria, viruses, protozoa). Developing countries bear the burden of waterborne disease (diarrheal illnesses), often due to lack of sanitation.
- Chemical hazards: **carcinogens** (cancer), **mutagens** (DNA damage), **teratogens** (birth defects), **neurotoxins** (nervous system), **endocrine disruptors**.
- **Risk assessment** estimates likelihood and severity of harm.
- **Pesticides**: DDT was effective against malaria vectors but biomagnified; **Rachel Carson's *Silent Spring*** sparked the modern environmental movement.

:::exam
Typical question patterns:
- Explain eutrophication step by step and propose reductions in nutrient runoff.
- Distinguish bioaccumulation from biomagnification using a food chain.
- Compare landfills, incineration, and recycling.
- Identify a point vs nonpoint source and propose a control.
- Interpret a dose-response graph or LD₅₀ values.

Common mistakes:
- Treating DO as increasing with temperature (it decreases).
- Confusing bioaccumulation (individual) with biomagnification (across trophic levels).
- Saying incineration eliminates waste and pollution (ash and air pollutants remain).
- Mixing up primary, secondary, and tertiary treatment.
:::
`,
cards: [
['Point source pollution', 'Pollution from a single identifiable location (factory pipe, sewage outfall).'],
['Nonpoint source pollution', 'Diffuse pollution from many places, such as agricultural and urban runoff.'],
['Cultural eutrophication', 'Human-caused nutrient enrichment of water that leads to algal blooms and oxygen depletion.'],
['Steps of eutrophication', 'Nutrient runoff, algal bloom, algae die, decomposers use oxygen, hypoxia and fish kills.'],
['Algal bloom', 'Rapid algae growth caused by excess nutrients (nitrogen and phosphorus).'],
['Hypoxia', 'Very low dissolved oxygen in water.'],
['Dead zone', 'Area of water with too little oxygen to support most aquatic life (Gulf of Mexico).'],
['Dissolved oxygen (DO)', 'Oxygen in water; higher in cold, fast-moving water; fish need about 5 mg/L or more.'],
['Biochemical oxygen demand (BOD)', 'Oxygen used by microbes to decompose organic matter; high BOD signals pollution.'],
['Thermal pollution', 'Release of heated water that lowers dissolved oxygen and stresses aquatic life.'],
['Ways to reduce nutrient runoff', 'Less fertilizer, buffer strips, wetland restoration, better wastewater treatment, phosphate-free detergents.'],
['Bioaccumulation', 'Toxins build up in an individual organism’s tissues over time.'],
['Biomagnification', 'Toxin concentration increases at each higher trophic level.'],
['Persistent organic pollutant (POP)', 'Chemical that resists breakdown and persists in the environment (DDT, PCBs).'],
['DDT effects', 'Biomagnified in food chains, thinning eggshells of birds like eagles and pelicans.'],
['Mercury pollution', 'Neurotoxin from coal burning that accumulates in fish; harms the nervous system.'],
['Primary wastewater treatment', 'Physical removal of solids by screening and settling.'],
['Secondary wastewater treatment', 'Microbes break down organic matter (aeration), forming sludge.'],
['Tertiary wastewater treatment', 'Advanced removal of nutrients and pathogens by filtration, chlorination, or UV.'],
['Septic system', 'On-site household wastewater treatment using a tank and drain field.'],
['Fecal coliform', 'Bacteria used as an indicator of sewage contamination in water.'],
['Cryptosporidium', 'Protozoan waterborne pathogen causing diarrheal disease.'],
['Clean Water Act', 'U.S. law regulating discharges into surface waters and setting water quality goals.'],
['Safe Drinking Water Act', 'U.S. law setting drinking water standards.'],
['Exxon Valdez', '1989 oil tanker spill in Alaska.'],
['Deepwater Horizon', '2010 offshore oil rig explosion and spill in the Gulf of Mexico.'],
['Oil spill cleanup methods', 'Booms, skimmers, dispersants, controlled burning, and bioremediation.'],
['Microplastics', 'Tiny plastic fragments that enter food webs and are ingested by wildlife.'],
['Great Pacific Garbage Patch', 'Large accumulation of floating plastic debris in the North Pacific gyre.'],
['Municipal solid waste (MSW)', 'Household and commercial trash.'],
['Sanitary landfill', 'Engineered waste site with liners, daily cover, leachate collection, and methane capture.'],
['Leachate', 'Liquid that drains from a landfill and can contaminate groundwater.'],
['Landfill methane', 'Greenhouse gas produced by anaerobic decomposition; can be captured for energy.'],
['Incineration (waste-to-energy)', 'Burning waste to reduce volume and generate electricity; produces ash and air pollutants.'],
['Recycling benefits', 'Saves energy and raw materials and reduces landfill use.'],
['Composting', 'Aerobic decomposition of organic waste into soil-enriching humus.'],
['Waste hierarchy', 'Reduce, reuse, recycle, recover energy, then dispose.'],
['E-waste', 'Discarded electronics containing toxic metals like lead and mercury.'],
['Superfund (CERCLA)', 'Law funding cleanup of hazardous waste sites and holding polluters liable.'],
['RCRA', 'Resource Conservation and Recovery Act; regulates hazardous waste from generation to disposal.'],
['Brownfield', 'Abandoned, possibly contaminated industrial or commercial site.'],
['LD₅₀', 'Dose that kills 50% of test organisms; lower LD₅₀ means more toxic.'],
['Dose-response curve', 'Graph showing the effect of different doses of a substance.'],
['Acute vs. chronic exposure', 'Acute is short-term, high dose; chronic is long-term, repeated exposure.'],
['Carcinogen', 'Substance that causes cancer.'],
['Mutagen', 'Substance that causes DNA mutations.'],
['Teratogen', 'Substance that causes birth defects.'],
['Neurotoxin', 'Substance that harms the nervous system (lead, mercury).'],
['Endocrine disruptor', 'Chemical that interferes with hormone systems.'],
['Silent Spring', 'Rachel Carson’s book exposing DDT harm that helped start the environmental movement.'],
['Oxygen sag curve', 'Graph of dissolved oxygen downstream of a sewage or organic waste input: oxygen drops as microbes decompose waste, then recovers farther downstream.'],
['Why oil harms birds and mammals', 'Oil mats feathers and fur, destroying insulation, and animals ingest it while grooming.'],
['Plastic photodegradation', 'Sunlight breaks plastics into smaller fragments (microplastics) that release chemicals and persist in water.'],
['Bioremediation', 'Using microbes or plants to break down or remove pollutants.'],
['Cleanup of heavy metals', 'Metals do not break down; they must be removed, contained, or kept out of the environment.'],
['Wetlands as water filters', 'Plants and microbes in wetlands trap sediment and absorb nutrients and pollutants.']
],
quiz: [
['Which sequence correctly describes cultural eutrophication?', ['Algal bloom → nutrient runoff → oxygen increases', 'Nutrient runoff → algal bloom → algae die → oxygen depleted', 'Oxygen depleted → algal bloom → nutrient runoff', 'Dead zone → nutrient runoff → algal bloom'], 1, 'Nutrients stimulate algae; decomposition of dead algae consumes oxygen.'],
['A pesticide is found at the highest concentration in hawks. This is an example of', ['bioaccumulation only', 'biomagnification', 'eutrophication', 'denitrification'], 1, 'Concentrations increase at higher trophic levels.'],
['Which is an example of a nonpoint source of pollution?', ['A factory discharge pipe', 'Fertilizer runoff from many farm fields', 'A sewage treatment outfall', 'A leaking underground storage tank'], 1, 'Runoff from a wide area is diffuse.'],
['Which stage of wastewater treatment uses microorganisms to break down organic matter?', ['Primary', 'Secondary', 'Tertiary', 'Screening'], 1, 'Aeration encourages microbes to decompose organic waste.'],
['Thermal pollution harms fish primarily because warmer water', ['holds more dissolved oxygen', 'holds less dissolved oxygen', 'is more acidic', 'has more nutrients'], 1, 'Gas solubility decreases as temperature rises.'],
['A toxin has an LD₅₀ of 5 mg/kg and another has an LD₅₀ of 500 mg/kg. Which is more toxic?', ['The 500 mg/kg toxin', 'The 5 mg/kg toxin', 'They are equal', 'Cannot be determined'], 1, 'A smaller dose kills half of organisms, so it is more toxic.'],
['A drawback of sanitary landfills is', ['they produce no gases', 'leachate and methane production', 'they require no land', 'they destroy all waste'], 1, 'Decomposing waste creates leachate and methane.'],
['Which waste management step is highest priority on the waste hierarchy?', ['Disposal in landfills', 'Recycling', 'Reducing waste generation', 'Incineration'], 2, 'Preventing waste is better than managing it later.'],
['The Superfund law (CERCLA) is used to', ['regulate drinking water', 'clean up hazardous waste sites and hold polluters liable', 'set air quality standards', 'ban plastic bags'], 1, 'It funds cleanup and recovers costs from responsible parties.'],
['High biochemical oxygen demand (BOD) in a river most likely indicates', ['clean water', 'a large amount of decomposable organic matter', 'low temperature', 'high salinity'], 1, 'Microbes break down the organic matter, using up oxygen.'],
['Which chemical is a neurotoxin that biomagnifies in large predatory fish?', ['Nitrate', 'Mercury', 'Phosphate', 'Chlorine'], 1, 'Methylmercury accumulates in tuna and swordfish.'],
['Which practice would best reduce nutrient pollution to a lake?', ['Paving the shoreline', 'Planting a vegetated buffer strip along streams', 'Increasing fertilizer use', 'Draining wetlands'], 1, 'Buffers filter runoff and absorb nutrients.']
],
frq: [
['A lake near farmland experiences summer algal blooms and fish kills.\n\n(a) **Explain** how fertilizer use leads to fish kills.\n(b) **Describe** two actions farmers or the community could take to reduce the problem.\n(c) **Explain** how a persistent pesticide used on the farms could affect fish-eating birds at the lake.',
'(a) Nitrogen and phosphorus runoff causes algal blooms; algae die and decomposers consume dissolved oxygen, causing hypoxia and fish kills.\n(b) Buffer strips, cover crops, reduced or better-timed fertilizer, restoring wetlands, upgrading sewage treatment, phosphate-free detergents.\n(c) The pesticide bioaccumulates in fish and biomagnifies up the food chain, reaching high concentrations in birds, which can harm reproduction (e.g., eggshell thinning).']
]
});
