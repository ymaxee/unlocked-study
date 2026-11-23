KC.unit('apes', 5, {
notes: `
## Land Use

### Tragedy of the commons

The **tragedy of the commons** occurs when individuals acting in their own self-interest overuse a shared resource (pasture, fishery, atmosphere), degrading it for everyone. Solutions: regulation, quotas, privatization, community management, and education.

### Forestry and clear-cutting

- **Clear-cutting** removes all trees in an area. It is cheap and efficient but causes erosion, loss of habitat, nutrient loss, flooding, and stream sedimentation, and it can release stored carbon.
- **Selective cutting** removes only some trees, leaving the rest. It is less damaging but more expensive.
- Other practices: **shelterwood cutting**, **strip cutting**, **seed-tree cutting**, **sustainable forestry** (certification such as FSC), **reforestation**, **prescribed burns**, and thinning to reduce fire fuel.
- **Deforestation** reduces carbon sinks, biodiversity, and transpiration, and increases runoff and erosion.

### Urbanization and urban land use

**Urbanization** is the growth of cities. **Urban sprawl** is low-density development spreading outward, causing farmland and habitat loss, more driving, and more impervious surfaces. **Urban heat island**: cities are warmer than the surroundings because dark surfaces absorb heat and there is less vegetation.

Strategies: **smart growth**, mixed-use zoning, public transit, **green space**, **green roofs**, permeable pavement, urban growth boundaries, and **brownfield** redevelopment.

### Mining and extractive land use

- **Surface mining**: strip mining, open-pit, mountaintop removal. Cheap, but causes habitat destruction, erosion, and acid mine drainage.
- **Subsurface mining**: shaft mining; more dangerous and costly, with less surface disturbance, but risks of subsidence and miner health.
- **Acid mine drainage**: water reacts with exposed sulfide minerals to form sulfuric acid, polluting streams.
- **Reclamation**: restoring mined land.

## Agriculture and Food

### Types and practices

- **Industrial agriculture**: monocultures, heavy machinery, fertilizers, pesticides, high yields per labor input, but high energy and environmental costs.
- **Subsistence agriculture**: small farms feeding the family.
- **Green Revolution**: high-yield crop varieties, irrigation, fertilizer, and pesticides raised yields but increased water use, pollution, and loss of genetic diversity.
- **Monoculture** is vulnerable to pests and disease; **polyculture** and **crop rotation** reduce pests and restore nutrients.
- **Tilling**: **no-till** and conservation tillage reduce erosion.

### Irrigation

| Method | Efficiency | Notes |
| --- | --- | --- |
| Flood/furrow | Low (~40–60%) | Cheap; high evaporation and runoff; can cause **salinization** |
| Spray/center-pivot | Medium | Some evaporation |
| Drip | High (~90%) | Water delivered to roots; expensive to install |

**Salinization**: evaporation leaves salts in soil, harming crops. **Waterlogging**: overirrigation raises the water table. **Aquifer depletion**: pumping faster than recharge (**Ogallala Aquifer**), causing land subsidence and, near coasts, **saltwater intrusion**.

### Pest control

- **Chemical pesticides**: effective but can cause **pesticide resistance** (the **pesticide treadmill**), harm non-target species, and bioaccumulate.
- **Integrated pest management (IPM)**: combines biological controls (predators), crop rotation, resistant crops, traps, and minimal, targeted pesticides.
- **Biological control**: natural predators or parasites (ladybugs for aphids).

### Meat production and fishing

- Feeding livestock grain is inefficient (10% rule): meat requires more land, water, and energy per calorie than plants.
- **Feedlots (CAFOs)** concentrate animals; produce large waste (methane, nutrient runoff, antibiotics). **Free-range** and **rotational grazing** are less intensive; **overgrazing** causes desertification.
- **Overfishing** depletes stocks. Methods: **trawling** (destroys seafloor), **drift nets** and longlines (**bycatch**). **Aquaculture** (fish farming) reduces pressure on wild stocks but can cause pollution, disease, escape of non-native fish, and mangrove loss.
- Management: quotas, size limits, marine protected areas, sustainable seafood certification.

### Sustainable agriculture

Crop rotation, intercropping, cover crops, no-till, **agroforestry**, organic farming, reducing food waste, eating lower on the food chain, and efficient irrigation.

## Water Use

Freshwater is only ~3% of Earth's water, and most of that is frozen or in groundwater. Largest global use: **agriculture** (about 70%).

- **Surface water**: rivers and lakes; **groundwater**: stored in aquifers. **Dams** provide flood control, hydroelectricity, and water storage but disrupt ecosystems, trap sediment, displace people, and reduce downstream flows (the Colorado River often does not reach the sea).
- **Water scarcity** solutions: conservation, efficient irrigation, desalination (energy-intensive; brine disposal), water recycling, **xeriscaping**, fixing leaks, and pricing.
- **Desalination**: reverse osmosis or distillation removes salt; expensive and energy-intensive.

:::exam
Typical question patterns:
- Compare clear-cutting vs selective cutting, or flood vs drip irrigation.
- Describe how IPM reduces the need for pesticides.
- Explain the tragedy of the commons with a fishery or pasture and propose solutions.
- Evaluate tradeoffs of aquaculture, dams, or desalination.

Common mistakes:
- Treating irrigation as harmless (salinization, depletion, waterlogging).
- Thinking organic farming has no environmental effects.
- Forgetting that mining types differ: surface mining disturbs more land; subsurface mining risks subsidence.
- Confusing biological control (natural enemies) with chemical control.
:::
`,
cards: [
['Tragedy of the commons', 'Individuals overuse a shared resource for their own benefit, depleting it for everyone.'],
['Solutions to the tragedy of the commons', 'Regulation, quotas, privatization, community management, and education.'],
['Clear-cutting', 'Removing all trees from an area; cheap but causes erosion, habitat loss, and flooding.'],
['Selective cutting', 'Removing only certain trees, leaving the rest standing; less damaging, more costly.'],
['Strip cutting', 'Harvesting a strip of trees at a time so the remaining forest can reseed.'],
['Shelterwood cutting', 'Removing trees in stages over years, leaving some for seed and shade.'],
['Reforestation', 'Replanting trees in cleared or degraded areas.'],
['Sustainable forestry', 'Harvesting timber in ways that maintain forest health, such as FSC-certified forests.'],
['Prescribed burn', 'Controlled fire used to remove fuel and reduce the risk of wildfire.'],
['Effects of deforestation', 'Less carbon storage, soil erosion, more runoff and flooding, habitat and biodiversity loss.'],
['Urbanization', 'Growth of cities as people move from rural to urban areas.'],
['Urban sprawl', 'Low-density development spreading outward from cities, consuming farmland and habitat.'],
['Urban heat island', 'City warmer than its surroundings because of dark surfaces and little vegetation.'],
['Impervious surface', 'Surface that water cannot soak through, increasing runoff (roads, roofs).'],
['Smart growth', 'Compact, mixed-use, transit-friendly development that limits sprawl.'],
['Green roof', 'Roof covered with vegetation that cools buildings and absorbs rain.'],
['Brownfield', 'Previously used, often contaminated, land that can be redeveloped.'],
['Surface mining', 'Mining by removing soil and rock (strip, open-pit, mountaintop removal); cheaper but more land disturbance.'],
['Subsurface mining', 'Mining underground through shafts; less surface damage but more dangerous and costly.'],
['Acid mine drainage', 'Sulfuric acid from exposed sulfide minerals that pollutes streams.'],
['Mining reclamation', 'Restoring mined land to a stable, productive condition.'],
['Industrial agriculture', 'Large-scale monoculture farming using machinery, fertilizers, and pesticides.'],
['Green Revolution', 'High-yield crops plus irrigation, fertilizer, and pesticides that boosted yields but increased inputs and pollution.'],
['Monoculture', 'Growing a single crop over a large area; efficient but vulnerable to pests and disease.'],
['Polyculture', 'Growing multiple crops together, increasing resilience and reducing pests.'],
['Crop rotation', 'Changing crops each season to restore nutrients and break pest cycles.'],
['No-till farming', 'Planting without plowing to reduce erosion and preserve soil structure.'],
['Flood irrigation', 'Flooding fields; low efficiency, high evaporation, causes salinization.'],
['Drip irrigation', 'Delivers water directly to roots; about 90% efficient.'],
['Salinization', 'Salt buildup in soil from evaporation of irrigation water, reducing crop growth.'],
['Waterlogging', 'Overirrigation raises the water table and saturates root zones.'],
['Ogallala Aquifer', 'Large U.S. Great Plains aquifer being depleted by irrigation faster than it recharges.'],
['Saltwater intrusion', 'Seawater moving into coastal aquifers when groundwater is overpumped.'],
['Pesticide resistance', 'Pests evolve tolerance to pesticides, requiring more or new chemicals (pesticide treadmill).'],
['Integrated pest management (IPM)', 'Combining biological controls, crop rotation, resistant crops, and limited pesticide use.'],
['Biological control', 'Using natural predators, parasites, or pathogens to control pests.'],
['CAFO / feedlot', 'Concentrated animal feeding operation: many animals confined in a small area producing large waste.'],
['Overgrazing', 'Livestock eat vegetation faster than it regrows, leading to erosion and desertification.'],
['Rotational grazing', 'Moving livestock among pastures so vegetation can recover.'],
['Desertification', 'Degradation of land into desert from overgrazing, deforestation, or drought.'],
['Overfishing', 'Harvesting fish faster than populations can replenish.'],
['Bycatch', 'Unintended capture of non-target species in fishing gear.'],
['Trawling', 'Dragging a net along the seafloor; destroys habitat and catches bycatch.'],
['Aquaculture', 'Farming fish or shellfish; reduces wild catch but can pollute and spread disease.'],
['Marine protected area', 'Ocean zone where fishing is restricted so fish stocks can recover.'],
['Agroforestry', 'Combining trees with crops or livestock to hold soil and diversify production.'],
['Largest global water use', 'Agriculture (about 70% of freshwater withdrawals).'],
['Environmental effects of dams', 'Flood control and hydropower, but alter flow, trap sediment, block fish migration, and displace people.'],
['Desalination', 'Removing salt from seawater; energy-intensive and produces brine.'],
['Xeriscaping', 'Landscaping with drought-tolerant plants to reduce water use.'],
['Water conservation methods', 'Efficient irrigation, fixing leaks, recycling water, low-flow fixtures, native plants.'],
['Global freshwater use by sector', 'Agriculture about 70%, industry about 20%, municipal (household) about 10%.'],
['Slash-and-burn agriculture', 'Clearing forest by cutting and burning to plant crops; soil nutrients decline quickly and the land is abandoned.'],
['Strip cropping', 'Alternating strips of different crops along contours so plants slow runoff and hold soil.'],
['Windbreak (shelterbelt)', 'Row of trees or shrubs planted to reduce wind erosion and protect crops.'],
['Manure lagoon', 'Pond storing livestock waste; heavy rain can overflow and contaminate surface water and groundwater.'],
['Relative irrigation losses', 'Drip loses the least water (about 5–10%); flood and furrow lose much more through evaporation and runoff.'],
['Watershed pollution sources', 'Agriculture, clearcutting, urbanization, dams, and mining all affect water quality in a watershed.'],
['Mining (resource extraction)', 'Removing minerals and fuels from the Earth; surface and subsurface methods differ in land disturbance and risk.']
],
quiz: [
['Overuse of a shared fishery by many independent boats is an example of', ['Green Revolution', 'tragedy of the commons', 'bioaccumulation', 'eutrophication'], 1, 'Each fisher benefits from taking more, but total harvests deplete the shared resource.'],
['Which irrigation method is MOST water-efficient?', ['Flood', 'Furrow', 'Drip', 'Spray from overhead'], 2, 'Drip irrigation delivers water at the roots with little evaporation.'],
['Long-term irrigation in an arid region commonly leads to', ['salinization', 'increased rainfall', 'soil acidification only', 'higher humus'], 0, 'Evaporation leaves dissolved salts in the soil.'],
['An IPM program would be MOST likely to include', ['routine spraying of broad-spectrum pesticides', 'releasing predatory insects and rotating crops', 'monoculture planting', 'removing all natural vegetation'], 1, 'IPM combines biological, cultural, and limited chemical methods.'],
['Compared with selective cutting, clear-cutting generally results in', ['less erosion', 'greater erosion and habitat loss', 'more biodiversity', 'higher transpiration'], 1, 'Removing all trees leaves soil exposed and habitat destroyed.'],
['Pumping groundwater faster than it recharges can lead to', ['land subsidence and saltwater intrusion', 'higher water tables', 'more recharge', 'greater rainfall'], 0, 'Depleted aquifers compact, and coastal aquifers draw in seawater.'],
['The urban heat island effect is mainly caused by', ['more trees in cities', 'dark impervious surfaces absorbing heat and less vegetation', 'high albedo roofs', 'more wetlands'], 1, 'Pavement and roofs absorb and re-radiate heat; vegetation cools through shade and transpiration.'],
['Which is a major environmental drawback of aquaculture?', ['It increases wild fish catch', 'Waste and disease from crowded pens can pollute nearby waters', 'It uses no feed', 'It prevents all escapes'], 1, 'Farmed fish produce concentrated waste, spread parasites, and may escape.'],
['Why does producing beef require more resources than producing grain for direct human consumption?', ['Cattle photosynthesize', 'Energy is lost at each trophic level', 'Grain needs more water', 'Cattle produce more energy'], 1, 'Only ~10% of energy passes up trophic levels.'],
['Acid mine drainage is caused by', ['sulfide minerals reacting with air and water', 'nitrogen fertilizer', 'excess CO₂', 'reclamation'], 0, 'The reaction forms sulfuric acid that lowers stream pH and mobilizes metals.'],
['Which practice is an example of sustainable agriculture?', ['Continuous monoculture with heavy tillage', 'Crop rotation and cover cropping', 'Flood irrigation with no drainage', 'Using only one pesticide repeatedly'], 1, 'Rotation and cover crops restore nutrients and reduce erosion and pests.'],
['A dam is built on a river. Which is a likely downstream effect?', ['More sediment arrives at the delta', 'Reduced sediment and altered flow', 'Higher salinity upstream only', 'No change'], 1, 'Reservoirs trap sediment, starving deltas and changing flow regimes.']
],
frq: [
['A region depends on irrigated agriculture drawing from an aquifer, and farmland is becoming saline.\n\n(a) **Explain** how irrigation can cause soil salinization.\n(b) **Describe** two methods to reduce water use or salinization.\n(c) **Discuss** one environmental tradeoff of replacing irrigation with another water source such as desalination.',
'(a) Irrigation water contains dissolved salts; evaporation removes water but leaves the salts, which accumulate in the soil.\n(b) Switch to drip irrigation, grow salt-tolerant or drought-tolerant crops, improve drainage and flush soils, use mulch, or schedule irrigation to reduce evaporation.\n(c) Desalination is energy-intensive (greenhouse gases if fossil-fuel powered) and produces concentrated brine that can harm marine ecosystems.']
]
});
