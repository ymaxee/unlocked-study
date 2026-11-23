KC.unit('apes', 6, {
notes: `
## Energy Basics

### Renewable vs. nonrenewable

- **Nonrenewable**: fossil fuels (coal, oil, natural gas), nuclear fuel (uranium). Formed over millions of years, finite on human timescales.
- **Renewable**: solar, wind, hydroelectric, geothermal, biomass, tidal. Replenished naturally.

Most of the world's energy still comes from fossil fuels. Energy use per person is highest in developed countries; use is rising fastest in developing countries as they industrialize.

**Units**: energy in joules, kilowatt-hours (kWh), BTU, or calories; **power** (rate) in watts.

$$Energy (kWh) = power (kW) × time (h)$$

**Energy efficiency** is energy output ÷ energy input. Conversion of heat to electricity is typically 30–40% efficient; the rest is lost as waste heat (**thermal pollution** when discharged to water). **Cogeneration (combined heat and power)** captures waste heat for heating and raises efficiency.

## Fossil Fuels

### Formation and use

Fossil fuels formed from ancient organic matter buried and compressed under heat and pressure.

| Fuel | Notes |
| --- | --- |
| **Coal** | Peat → lignite → bituminous → anthracite (highest carbon, most energy, cleanest burning). Most abundant fossil fuel; releases the most CO₂, SO₂, mercury, and particulates per unit of energy. Used for electricity. |
| **Crude oil (petroleum)** | Refined into gasoline, diesel, jet fuel, plastics. Extracted by drilling; **oil spills** and **fracking**-related issues. **Tar sands** (oil sands) require lots of energy and water and destroy boreal forest. |
| **Natural gas** | Mostly methane (CH₄). Cleanest burning fossil fuel (about half the CO₂ of coal per energy), but methane leaks are a potent greenhouse gas. Obtained from drilling and **hydraulic fracturing (fracking)**. |

**Fracking**: injecting high-pressure water, sand, and chemicals into shale to release gas. Concerns: groundwater contamination, huge water use, induced earthquakes, and methane leaks. Benefits: access to domestic gas and lower coal use.

**Peak oil** is the idea that oil production eventually reaches a maximum and declines. **Reserves** are known amounts that can be extracted economically; **resources** include undiscovered deposits.

Fossil fuel combustion releases CO₂ (climate change), SO₂ and NOₓ (acid rain), and particulates (health harm).

## Nuclear Energy

**Nuclear fission** splits uranium-235 atoms, releasing heat that makes steam to turn turbines. No CO₂ is emitted during operation.

- **Advantages**: low-carbon, high power output from small fuel amounts, reliable baseload.
- **Disadvantages**: **radioactive waste** (stored for thousands of years), high capital cost, risk of accidents (**Chernobyl**, **Fukushima**, **Three Mile Island**), mining impacts, and thermal pollution.
- **Half-life**: time for half a radioactive sample to decay. Used to judge how long waste stays hazardous.
- **Meltdown**: loss of coolant allows fuel to overheat and melt. **Control rods** absorb neutrons to regulate the reaction; **moderators** slow neutrons.
- Waste is stored in **spent fuel pools** and **dry casks**, with long-term geologic repositories (Yucca Mountain proposal).

## Renewable Energy

| Source | How it works | Advantages | Disadvantages |
| --- | --- | --- | --- |
| **Solar (photovoltaic)** | Converts sunlight to electricity | No emissions in use; scalable; low operating cost | Intermittent; manufacturing and mining of materials; land use; storage needed |
| **Solar thermal** | Mirrors concentrate sun to heat fluid | Heat storage possible | Land and water use; habitat impact |
| **Wind** | Turbines turn generators | No emissions; cheap per kWh | Intermittent; bird and bat deaths; visual and noise concerns; siting |
| **Hydroelectric** | Moving water turns turbines | Reliable, no direct emissions, flood control | Dams alter ecosystems, block fish, displace people; methane from reservoirs |
| **Geothermal** | Earth's heat produces steam or heats buildings | Reliable baseload | Limited locations; can release H₂S; possible earthquakes |
| **Biomass** | Burning wood, crops, or waste | Uses waste; potentially carbon-neutral if regrown | Air pollution, land use; deforestation if unsustainable |
| **Biofuels** | Ethanol (from corn, sugarcane), biodiesel | Lower net CO₂ than gasoline | Compete with food crops; land and fertilizer use |
| **Hydrogen fuel cells** | Hydrogen + oxygen → water and electricity | Only water emitted at use | Hydrogen must be produced (often from natural gas), stored, and transported |
| **Tidal/wave** | Moving ocean water | Predictable | High cost; limited sites; marine habitat effects |

**Intermittency** requires storage (batteries, pumped hydro) or backup (**baseload** power plants run continuously; **peak** plants run at times of highest demand). A **smart grid** and diversified sources improve reliability.

## Conservation and Efficiency

- **Conservation** means using less (turn off lights, drive less). **Efficiency** means getting the same service with less energy (LEDs, insulation, efficient appliances, hybrid and electric vehicles, **Energy Star**, **LEED** buildings).
- **Passive solar design**, **green buildings**, public transit, and **CAFE standards** (fuel economy) reduce demand.
- Rebound effect: efficiency savings may lead to more use.
- Policies: subsidies for renewables, tax credits, carbon pricing, building codes, removing fossil fuel subsidies.

:::exam
Typical question patterns:
- Compare fuels by CO₂ emissions, energy content, and other impacts.
- Evaluate a renewable source by advantages, disadvantages, and location needs.
- Calculate energy, power, cost savings from efficiency (kWh math).
- Explain how fission works, plus waste issues and half-life.
- Describe fracking benefits and risks.

Common mistakes:
- Calling nuclear a renewable source (uranium is finite).
- Saying renewables have no environmental impact.
- Mixing up kW (power) and kWh (energy).
- Forgetting that natural gas still emits CO₂ and methane leaks.
:::
`,
cards: [
['Nonrenewable energy', 'Resources formed over millions of years and finite on human timescales (fossil fuels, uranium).'],
['Renewable energy', 'Energy replenished naturally: solar, wind, hydro, geothermal, biomass, tidal.'],
['Fossil fuels', 'Coal, oil, and natural gas formed from ancient buried organic matter.'],
['Kilowatt-hour (kWh)', 'Unit of energy equal to 1 kilowatt of power used for 1 hour.'],
['Power vs. energy', 'Power is the rate of energy use (watts); energy is power × time (kWh, joules).'],
['Energy efficiency', 'Useful energy output divided by energy input.'],
['Thermal efficiency of power plants', 'Typically 30–40%; the rest is lost as waste heat.'],
['Cogeneration', 'Capturing waste heat from electricity generation for heating, raising overall efficiency.'],
['Coal ranks', 'Peat, lignite, bituminous, anthracite (increasing carbon content and energy).'],
['Anthracite', 'Highest-grade coal, most carbon and energy, cleanest burning.'],
['Environmental effects of coal', 'Highest CO₂, SO₂, mercury, and particulate emissions; mining damage and acid mine drainage.'],
['Crude oil', 'Liquid fossil fuel refined into gasoline, diesel, jet fuel, and plastics.'],
['Tar sands (oil sands)', 'Bitumen-containing sand extracted with large energy and water use; destroys boreal forest.'],
['Natural gas', 'Mostly methane; cleanest-burning fossil fuel but leaks add greenhouse gas.'],
['Hydraulic fracturing (fracking)', 'Injecting water, sand, and chemicals at high pressure into shale to release oil and gas.'],
['Fracking risks', 'Groundwater contamination, large water use, induced earthquakes, and methane leaks.'],
['Peak oil', 'Point at which oil production reaches its maximum and then declines.'],
['Proven reserves', 'Known amounts of a resource that can be economically extracted.'],
['Nuclear fission', 'Splitting uranium-235 atoms to release heat that makes steam and electricity.'],
['Nuclear energy advantages', 'No CO₂ during operation, high output, reliable baseload.'],
['Nuclear energy disadvantages', 'Radioactive waste, high cost, accident risk, uranium mining, thermal pollution.'],
['Half-life', 'Time required for half of a radioactive sample to decay.'],
['Control rods', 'Absorb neutrons to control the rate of a nuclear reaction.'],
['Nuclear meltdown', 'Overheating and melting of reactor fuel when coolant is lost.'],
['Chernobyl', '1986 Soviet nuclear accident; major radioactive release.'],
['Fukushima', '2011 Japanese nuclear accident after an earthquake and tsunami.'],
['Photovoltaic (PV) cell', 'Converts sunlight directly into electricity.'],
['Solar advantages', 'No emissions in operation, scalable, low operating cost.'],
['Solar disadvantages', 'Intermittent, requires storage, manufacturing impacts, land use.'],
['Wind energy', 'Turbines convert wind to electricity; no emissions but intermittent with bird and bat impacts.'],
['Hydroelectric power', 'Electricity from moving water; reliable but dams alter ecosystems and displace people.'],
['Geothermal energy', 'Uses Earth’s internal heat for electricity or heating; limited to geologically active areas.'],
['Biomass', 'Organic material burned for energy (wood, crop waste); carbon-neutral only if regrown sustainably.'],
['Biofuel', 'Liquid fuel from plants, such as ethanol and biodiesel.'],
['Ethanol concerns', 'Competes with food crops and uses land, water, and fertilizer.'],
['Hydrogen fuel cell', 'Combines hydrogen and oxygen to make electricity, emitting only water at use.'],
['Hydrogen drawback', 'Hydrogen must be produced, often from natural gas, and stored and transported.'],
['Intermittency', 'Variable output of sources like sun and wind that requires storage or backup.'],
['Baseload power', 'Minimum continuous electricity demand supplied by reliable plants (coal, nuclear, geothermal).'],
['Peak demand', 'Highest electricity demand period, met by additional peaking plants.'],
['Smart grid', 'Electric grid using digital technology to match supply and demand efficiently.'],
['Energy conservation', 'Using less energy by changing behavior (turning off lights, driving less).'],
['Energy efficiency (practices)', 'LED bulbs, insulation, efficient appliances, hybrid vehicles, Energy Star.'],
['Passive solar design', 'Building design that uses sunlight and shade to heat and cool without mechanical systems.'],
['LEED', 'Green building certification for energy- and resource-efficient buildings.'],
['CAFE standards', 'Corporate Average Fuel Economy standards that set vehicle fuel economy.'],
['Rebound effect', 'Efficiency savings partly offset because people use more of the cheaper service.'],
['Thermal pollution', 'Release of waste heat to water, lowering dissolved oxygen and harming aquatic life.'],
['EROEI (energy return on energy invested)', 'Ratio of usable energy produced to the energy used to obtain it; higher is better.'],
['Phantom load (vampire power)', 'Electricity used by devices that are plugged in but turned off or on standby.'],
['Depletable renewable resource', 'Renewable only if used sustainably (wood, biomass); can run out if overharvested.'],
['Nondepletable renewable resource', 'Cannot be used up by human use (solar, wind, geothermal, tidal).'],
['Per capita vs. total energy use', 'Developed nations use more energy per person; developing nations use more in total because of larger populations.'],
['Efficiency of generating electricity', 'Coal plants are about 30–35% efficient; combined-cycle natural gas plants can reach about 60%.'],
['Programmable thermostat', 'Lowers heating and cooling use by adjusting temperature automatically; can save on the order of 10–15%.'],
['Natural gas vs. coal', 'Natural gas emits roughly half the CO₂ of coal per unit of energy, but methane leaks offset some benefit.'],
['Pumped hydro storage', 'Water is pumped uphill when power is cheap and released through turbines when demand is high.']
],
quiz: [
['Which fossil fuel releases the LEAST CO₂ per unit of energy when burned?', ['Coal', 'Oil', 'Natural gas', 'Tar sands'], 2, 'Natural gas is mostly methane and releases about half of coal’s CO₂ per unit of energy.'],
['Which is a major environmental concern with hydraulic fracturing?', ['It produces large amounts of CO₂ underground only', 'Possible groundwater contamination and large water use', 'It uses no water', 'It cools the climate'], 1, 'Chemicals and methane can reach aquifers, and the process needs large volumes of water.'],
['A power plant takes in 100 units of energy and produces 35 units of electricity. Its efficiency is', ['3.5%', '35%', '65%', '135%'], 1, '35 ÷ 100 = 35%; the rest is waste heat.'],
['Which energy source is considered nonrenewable but low-carbon during operation?', ['Wind', 'Nuclear fission', 'Geothermal', 'Solar'], 1, 'Uranium is finite, but fission emits no CO₂ in operation.'],
['What is a major drawback of large hydroelectric dams?', ['High CO₂ emissions in operation', 'Ecosystem disruption and fish migration barriers', 'Dependence on sunlight', 'Requires fracking'], 1, 'Dams change flow, trap sediment, and block migration.'],
['A 100-watt bulb is on for 10 hours. How much energy is used?', ['1 kWh', '10 kWh', '100 kWh', '0.1 kWh'], 0, '0.1 kW × 10 h = 1 kWh.'],
['Which is an advantage of cogeneration?', ['It increases waste heat released to rivers', 'It uses waste heat productively, raising efficiency', 'It eliminates the need for fuel', 'It reduces power output'], 1, 'Capturing waste heat for heating gets more useful energy from the same fuel.'],
['Radioactive waste from nuclear plants is a concern mainly because', ['it decays within days', 'some isotopes remain hazardous for thousands of years', 'it contains CO₂', 'it is not radioactive'], 1, 'Long half-lives require secure long-term storage.'],
['A drawback of solar and wind power that requires energy storage is', ['air pollution', 'intermittency', 'fuel costs', 'mining of coal'], 1, 'Output varies with weather and time of day.'],
['Replacing incandescent bulbs with LEDs is an example of', ['energy conservation by behavior change', 'energy efficiency', 'renewable generation', 'fracking'], 1, 'The same light is produced using less electricity.'],
['Which biofuel concern is most closely tied to food prices?', ['Ethanol from corn competes with food crops', 'Wind turbines kill birds', 'Geothermal releases heat', 'Nuclear uses uranium'], 0, 'Using cropland for fuel can raise food prices and land use change.'],
['Anthracite differs from lignite in that anthracite', ['has lower carbon content', 'has the highest carbon content and energy', 'is not a coal', 'is a liquid'], 1, 'Coal rank increases with heat and pressure, giving more carbon and energy.']
],
frq: [
['A city wants to replace a coal-fired power plant.\n\n(a) **Identify** two pollutants released by burning coal and one environmental effect of each.\n(b) **Compare** one advantage and one disadvantage of replacing it with wind power.\n(c) **Describe** one way the city could reduce electricity demand through efficiency.\n(d) **Explain** why storage or backup power is needed with wind.',
'(a) CO₂ (greenhouse effect/climate change), SO₂ (acid rain, respiratory harm), particulates (respiratory illness, haze), mercury (bioaccumulation), NOₓ (smog/acid rain).\n(b) Wind: no CO₂ in operation and low operating cost; disadvantages include intermittency, bird/bat deaths, and visual impacts.\n(c) LED lighting, insulation, efficient appliances/motors, building codes, smart thermostats.\n(d) Wind output varies with weather, so storage (batteries, pumped hydro) or backup plants are needed to match demand.']
]
});
