# Monte Carlo and Stochastic Simulation in Naval and Maritime Strategy: Methodological Lessons for a Naval Combat Model

Scope note: researched in December 2026. At the user's request the scope is limited to the **maritime/naval theatre**:
- naval force planning and campaign analysis
- naval missile defence and magazine depth
- naval acquisition (shipbuilding) risk
- naval logistics and sea lines of communication (SLOCs)
- maritime commercial risk (war-risk insurance, routing)

General business uses (finance VaR, oil reserves, generic project risk, catastrophe models) are dropped. The exceptions are brief methodological borrowings, flagged as such.

Every factual claim has an inline source. Unsourced items are under "Gaps". My own reasoning is under "Inferences".

---

## Q1. Documented naval use cases of Monte Carlo / stochastic simulation, with outcomes

### Takeaway
Naval analysis uses stochastic simulation for four things:
- salvo exchanges (stochastic Hughes/Armstrong models)
- layered air and missile defence and interceptor inventory sizing
- campaign wargames repeated over many iterations (CSIS Taiwan)
- combat logistics

The most consistent documented lesson is that planning to the mean undersizes magazines and forces. In RAND's layered-defence simulation, an inventory sized to the expected value ran out in 43% of campaigns. Armstrong showed that average salvo outcomes "can be highly misleading". Real Red Sea operations (2023–25) confirmed both the magazine-depth problem and a roughly 2-interceptors-per-threat expenditure rate.

### Cited Findings

**Salvo combat models**
- Hughes' 1995 salvo model is deterministic and "provides no information about the distribution of outcomes". Armstrong made it stochastic by turning fixed inputs into random variables. NPS data-farmed a simulation of Armstrong's model across thousands of designed input combinations:
  - Factors and ranges: A, B = 9–18 ships; ASMs per ship 2–4; p_hit 0.5–1.0; SAMs per ship 1–2; p_intercept 0.5–1.0; losses per hit 0.25–0.5 with SD 0.1–0.2.
  - Strong interactions were found, for example ForceRatio×SAMs and SAMs×p_intercept.
  - The authors concluded that "analysts should directly use the simulation rather than resorting to approximate closed-form solutions".

  [Kesler, Lucas & Sanchez, WSC 2019](https://www.informs-sim.org/wsc19papers/238.pdf)
- Armstrong (2005) derived the means, variances and outcome probabilities of a stochastic salvo model. Deterministic and stochastic models give similar *average* survivors, "but this average by itself can be highly misleading with respect to the likely outcomes of the battle". A navy's preference for variability, and for offensive versus defensive armament, depends on whether it fights from strength or weakness — [Armstrong, Operations Research 2005](https://pubsonline.informs.org/doi/10.1287/opre.1040.0195)
- Lucas and McGunnigle (NPS) disaggregated Hughes' model into individual ships with random targeting and ran 120 symmetric scenarios. The main drivers of the average outcome were firepower minus defensive power, and staying power. A one-ship advantage gave Blue "a substantial and consistent advantage". They argue for simple models when information is limited — [Lucas & McGunnigle, "When Is Model Complexity Too Much?"](https://calhoun.nps.edu/server/api/core/bitstreams/dec28b25-befb-41f8-96dc-ea6c86ecb610/content)
- CSBA's *Taking Back the Seas* sizes anti-surface salvos deterministically. It notes that collaborative munitions such as LRASM let a salvo "only need[] to be large enough to accommodate losses overall", not per aimpoint — [CSBA, Taking Back the Seas](https://csbaonline.org/wp-content/uploads/2026/03/Taking_Back_the_Seas_WEB.pdf)

**Layered missile defence and magazine depth**
- RAND MR-390 is a layered missile defence study, not naval-specific but directly analogous to a ship's layered air defence.
  - It simulated 100 campaigns × 64 objects under a 1/2/7 shoot-look-shoot doctrine with SSPk = 0.5.
  - The expected-value optimum of 254 interceptors **ran short in 43 of 100 campaigns**, "a 43 percent chance of catastrophic failure".
  - 90% confidence needed about 286 interceptors (P90/mean = 1.1 overall and 1.2 for the last layer). Most of the extra was needed in the final layer.
  - It also gives the closed form P0(W) = [1 − Π(1−SSPk_i)^S_i]^W.

  [RAND MR-390](https://www.rand.org/content/dam/rand/pubs/monograph_reports/2005/RAND_MR390.pdf)
- NPS hypervelocity-projectile (HVP) ship-defence study: 144 scenario configurations (salvo sizes 25/50/75/100 missiles; HVP p_hit 10/20/30%; bursts of 3 or 5), **each replicated 500 times** "to account for the stochastic nature of the simulation". Outputs were munitions expended, kills per weapon and ship survivability — [NPS thesis](https://calhoun.nps.edu/server/api/core/bitstreams/98f4ddd3-8956-4297-95ac-6fd0b2444a77/content)
- DRDC Canada uses a decision-tree firing-strategy method that finds the Pareto boundary of hit probability against missile expenditure for naval task-group air defence. It is used "to complement physics-based Monte Carlo models" — [Young, DRDC 2023](https://www2.cms.math.ca/Reunions/ete23/res/pdf/amt-dpjy.pdf)
- Two NPS-funded models of hard-kill and soft-kill defence against sequential threats evaluate efficient frontiers of expected leakers against expected interceptor expenditure — [Operations Research 2025](https://pubsonline.informs.org/doi/10.1287/opre.2024.1025). A 2026 AIAA study ran a full-factorial Monte Carlo comparing single-salvo, shoot-look-shoot and multi-salvo doctrines — [AIAA 2026](https://arc.aiaa.org/doi/10.2514/6.2026-4383)

**Real-world calibration data (Red Sea 2023–25)**
- Between October 2023 and January 2025, US Navy ships fired **120 SM-2, 80 SM-6, and 20 ESSM plus SM-3**, and 160 5-inch rounds, in about 380 engagements against Houthi drones and missiles. VADM McLane said "we're at about two rounds per incoming missile", consistent with WWII rates — [Stars and Stripes](https://www.stripes.com/branches/navy/2025-01-16/houthis-navy-red-sea-missiles-drones-16500246.html); [TWZ](https://www.twz.com/news-features/navy-just-disclosed-how-many-of-each-of-its-surface-to-air-missiles-it-fired-during-red-sea-fight); [Military.com](https://www.military.com/daily-news/2025/01/15/navys-fight-red-sea-used-220-missiles-officials-say-thats-changing.html)
- The Eisenhower CSG (November 2023 to June 2024) launched **155 Standard Missiles** and 135 TLAMs from VLS. Its aircraft used about 60 air-to-air missiles and 420 air-to-surface weapons — [US Navy, July 2024](https://www.navy.mil/Press-Office/News-Stories/display-news/Article/3838261/unprecedented-dwight-d-eisenhower-carrier-strike-group-returns-from-combat-depl). An earlier figure of "more than 100 Standard and Tomahawk" is in [USNI Proceedings, July 2024](https://www.usni.org/magazines/proceedings/2024/july/ike-carrier-strike-group-and-red-sea-crisis)
- INDOPACOM commander Adm. Paparo said Red Sea expenditure "did directly affect the magazine depth here in IndoPaCom" — [USNI Proceedings, March 2025](http://www.usni.org/magazines/proceedings/2025/march/us-naval-aviation-and-weapons-year-review). Bryan Clark (Hudson) estimated more than $1B in interceptors expended — [Task & Purpose](https://taskandpurpose.com/news/navy-missiles-red-sea)
- An RSDI analysis names "missile magazine capacity" as the main vulnerability, because VLS cells cannot be reloaded at sea and standard doctrine fires more than one interceptor per threat. It lists VLS capacities: Arleigh Burke 90–96 cells, Daring/Horizon 48, Bergamini FREMM 16. It also gives unit costs: SM-2 Block IIIC about $2.5M, SM-6 $4.2–8.5M, ESSM about $1.5M, Aster 30 about $2M. The US Navy tested TRAM at-sea VLS reloading in October 2024 — [RSDI 2025](https://rsdi.ae/en/publications/the-red-sea-shipping-crisis-a-window-into-the-strengths-and-vulnerabilities-of-todays-naval-defense)

**Fleet and campaign analysis (Pacific / Taiwan)**
- CSIS *The First Battle of the Next War* (2023) ran a Taiwan invasion wargame **24 times**. In base iterations:
  - The US "typically los[t] two carriers and 10 to 20 large surface combatants".
  - Average losses across the three base iterations were US 17 ships, Japan 26, and China 138 major ships (86 amphibious).
  - In pessimistic scenarios, US aircraft losses rose to 484 (base 270).
  - In 21 of 24 iterations China landed in the south.

  [CSIS 2023 report](https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/230109_Cancian_FirstBattle_NextWar.pdf?VersionId=XlDrfCUHet8OZSOYW_9PWx3xtc0ScGHn); [CSIS summary](https://www.csis.org/analysis/first-battle-next-war)
- CSIS *Lights Out?* (2025) on a Taiwan blockade ran **26 iterations**: 19 fixed-escalation iterations plus 5 free-play, with sensitivity variants along the diagonals of the escalation matrix. It reported losses, cargo throughput and economic impact instead of winners. In one convoy-escort iteration, the US and Taiwan lost "over a hundred merchant ships" — [CSIS Lights Out? report](https://csis-website-prod.s3.amazonaws.com/s3fs-public/2025-07/250730_Cancian_Taiwan_Blockade.pdf); [CSIS launch transcript](https://www.csis.org/analysis/lights-out-wargaming-blockade-taiwan); [Small Wars Journal](https://smallwarsjournal.com/2025/08/02/lights-out-wargaming-a-chinese-blockade-of-taiwan-csis)
- A critique of the early CSIS reporting: headline figures such as "twenty American warships" convey "a false level of precision". The games "are illustrative, not predictive", and results depend on assumptions such as no nuclear use and access to Japanese bases — [US-China Perception Monitor](https://uscnpm.org/analysis/wargaming-taiwan-how-to-understand-recent-findings)
- The USMC "Agile" wargames ran 4 iterations of an *Assassin's Mace* Taiwan module with light, medium and heavy MLR packages — [USNI Proceedings, November 2022](http://www.usni.org/magazines/proceedings/2022/november/agile-wargames-can-test-force-design-part-1)
- DoD-wide: the joint campaign-modelling enterprise (the 2002 "Analytic Agenda", later SSA) was disbanded by CAPE in 2011 as "expensive, opaque… inflexible, and weak in dealing with uncertainty". Its scenarios included mission-level naval problems "how to defend aircraft carriers" — [RAND RR-1469](http://www.rand.org/content/dam/rand/pubs/research_reports/RR1400/RR1469/RAND_RR1469.pdf). GAO-19-385 found that SSA analysis does "not significantly deviate from services' programmed force structures or test key assumptions" — [GAO-19-385](https://www.gao.gov/products/gao-19-385)
- RAND (Davis 2014) recommends testing against "a spanning set of test-case scenarios, rather than any single scenario" — [RAND RR-482](https://www.rand.org/pubs/research_reports/RR482.html). RAND's work for the Royal Australian Navy says force levels for new naval systems are usually generated by "operational- and campaign-level models, typically stochastic" — [RAND RR-A1849-1](https://www.rand.org/content/dam/rand/pubs/research_reports/RRA1800/RRA1849-1/RAND_RRA1849-1.pdf)

### Inferences
- MR-390, Armstrong and the Red Sea data together support four design choices for the naval anti-ship missile model:
  - **(a)** Report P(magazine exhaustion) and P90 interceptor demand, not just mean leakers.
  - **(b)** Calibrate a baseline shots-per-threat of about 2. This is an empirical anchor from the Red Sea against relatively unsophisticated threats.
  - **(c)** Treat finite VLS capacity with no at-sea reload as a hard constraint.
  - **(d)** Report full distributions of ships lost.
- CSIS-style iteration counts (24–26) are wargame replications, not Monte Carlo. They cannot support percentile claims. A computer Monte Carlo should be run in the thousands per design point, and the two kinds of evidence should be presented as complementary.

### Gaps
- I found no public CNA naval Monte Carlo study with documented outcomes, and no public validation of a salvo Monte Carlo against historical engagements (Falklands 1982, *Moskva* 2022, Red Sea).
- Per-engagement Pk and leaker statistics for the Red Sea are not public. Only aggregate expenditure is known.

---

## Q2. Naval acquisition (shipbuilding) cost and schedule risk analysis

### Takeaway
Navy shipbuilding cost estimates use Monte Carlo risk analysis to produce S-curves and confidence levels. GAO repeatedly found Navy ships budgeted **below 50% confidence**: Columbia at 45% for the class, CVN 79 below 50%. GAO's best practice is to budget at the mean, which is about the 55–65% level. Navy cost guidance recommends the "risk-adjusted mean" at about 50–60%. Correlation between cost elements is the key methodological issue in this literature. The Navy and joint handbooks set a default of 0.3.

### Cited Findings
- **Columbia class SSBN.** The Navy's Milestone B estimate for the whole class had a **45% confidence level**, so it is "more likely than not that actual costs… will exceed the Navy's $128 billion estimate". The lead-boat design and build estimate was at 43%. Navy guidance recommends the "risk adjusted mean", usually at 50–60%. Experts say programmes should be budgeted to at least 50%, and often to 70–80% — [GAO-18-158](https://www.gao.gov/assets/gao-18-158.pdf)
- **Ford-class CVN 79.** NAVSEA 05C's risk analysis put the $11.5B point estimate below 50% confidence. GAO: "budgeting to the mean of the distribution or higher, which is between the 55 percent to 65 percent confidence level, is considered a best practice". The lead ship CVN 78 cost more than $2B over estimate. CVN 79's estimate assumed a labour-hour reduction "unprecedented in the past 50 years of aircraft carrier construction" — [GAO-17-575](https://www.gao.gov/assets/gao-17-575.pdf); [GAO-17-575 summary](https://www.gao.gov/products/gao-17-575). CVN 79's delivery later slipped 54 months, from September 2022 to March 2027 — [CRS RS20643](https://www.congress.gov/crs-product/RS20643)
- **Constellation-class frigate.** The 2020 component independent cost estimate (C-ICE) "reflects risk-adjusted estimates for End Cost" — [FFG-62 SAR 2021](https://www.esd.whs.mil/Portals/54/Documents/FOID/Reading%20Room/Selected_Acquisition_Reports/FY_2021_SARS/22-F-0762_FFG62_SAR_2021.pdf). By 2024, construction had started before the design was complete. The lead ship was forecast **36 months late**, and the shipbuilder's estimate exceeded the contract ceiling — [GAO-24-106546](https://www.gao.gov/products/gao-24-106546); [full report](https://www.gao.gov/assets/gao-24-106546.pdf)
- GAO's credibility criterion for cost estimates: "Risk and uncertainty analysis performed. Limitations are discussed" — [GAO-17-575](https://www.gao.gov/assets/gao-17-575.pdf). GAO also says correlation "should never be ignored", because doing so understates the spread and gives "a false sense of confidence". Contingency is the estimate at the chosen percentile minus the point estimate — [GAO-20-195G](https://www.gao.gov/assets/gao-20-195g.pdf)
- The **Naval Center for Cost Analysis (NCCA) Cost/Schedule Risk and Uncertainty Handbook**: "If correlation is ignored, the variance at the total levels in the estimate will be understated, in most cases dramatically". It recommends 0.3 as the default correlation, and warns against perfect ±1.0 — [NCCA CSRUH draft 2013](https://www.anvari.net/Risk%20Analysis/NCCA%20CSRUH%20Draft%2006Jan2013.pdf). In the joint DoD/NASA handbook's five-element example, ignoring a 0.3 correlation understated the total σ by **46%** — [JA CSRUH](https://mosaicprojects.com.au/PDF-Gen/CSRUH.pdf)
- MDA's Christian Smart argues that linear correlation alone is not enough. Dependence in the tails (copulas) matters, and he explicitly cites the "formula that killed Wall Street" (the Gaussian copula) as a warning. He ties under-modelled dependence to average cost growth of about 50% in DoD and NASA development programmes — [Smart, "Beyond Correlation"](https://www.iceaaonline.com/wp-content/uploads/2015/06/RI11-Paper-Smart-Beyond-Correlation.pdf). His robust default correlation is higher, around 0.6 — [Smart 2013](https://www.iceaaonline.com/wp-content/uploads/2017/09/R2-9_Paper_RobustDefaultCorrelationForCostRiskAnalysis_Smart.pdf)

### Inferences
- Navy practice of budgeting at or below P50 for lead ships, followed by large overruns, is a naval instance of "planning to the median". It parallels the interceptor-inventory finding in Q1.
- The NCCA guidance to measure the correlation the model already produces before adding more transfers directly to the combat model. Shared environmental drivers (sea state, EW) already induce correlation between shots, so adding correlation on top would double-count it.

### Gaps
- I did not retrieve S-curve figures or the confidence levels of more recent Navy programmes, such as DDG(X) or the 2024–25 Columbia rebaseline.

---

## Q3. Naval logistics, SLOCs and maritime commercial risk (war-risk insurance, routing)

### Takeaway
Naval logistics models in the public record are mostly optimisation or deterministic models (turnaround and revisit-rate models, network flow), with stochastic campaign models wrapped around them. Contested-SLOC studies use per-arc survival probabilities. Commercial maritime risk is priced through war-risk premiums, quoted as % of hull value per transit. These premiums are a fast, market-implied threat signal that moved between 0.2% and 10% in 2024–26.

### Cited Findings
**Naval logistics**
- Brown and Carlyle (NPS) optimise the roughly 30-ship US Navy Combat Logistics Force over 90–180-day employment schedules. The model minimises commodity shortfalls and "highlights unavoidable low-inventory events". It has been used to size new CLF ship classes — [Brown & Carlyle, Naval Research Logistics 2008](https://faculty.nps.edu/mcarlyle/docs/BrownCarlyle2008NRL.pdf)
- SPA (NATO OR conference 2023) built a deterministic turnaround and revisit-rate model of afloat logistics. It fed the stochastic **General Campaign Analysis Model (GCAM)** to show how campaign combat output changes with "the degree of interruption of the logistics flow relative to enemy attacks on logistics units" in a Pacific scenario — [NATO STO MP-SAS-OCS-ORA-2023-27](https://publications.sto.nato.int/publications/STO%20Meeting%20Proceedings/STO-MP-SAS-OCS-ORA-2023/MP-SAS-OCS-ORA-2023-27.pdf)
- An NPS contested maritime logistics study used network max-flow with a per-arc minimum acceptable **probability of survival P_v**, against threats from submarines, ASCMs and ASBMs. Undefended T-AKRs incurred high losses. A submerged unmanned vessel (ORCA) was the cheapest per ton, and adding risk caused re-routing to more distant nodes — [NPS thesis](https://calhoun.nps.edu/server/api/core/bitstreams/b566577e-a3c4-4053-b082-221d41963778/content)
- An older NPS wargame logistics tool (LogWarS) used expected values for lack of distribution data. Its author noted that "more detail does not imply more accuracy or fidelity but does require much more data" — [NPS LogWarS](https://files.core.ac.uk/download/pdf/36727679.pdf)
- RAND (2024) found the Navy supply enterprise "not adequately postured to meet the sustainment demands expected under an operational scenario against a near-peer competitor" — [RAND RR-A1921-1](https://www.rand.org/content/dam/rand/pubs/research_reports/RRA1900/RRA1921-1/RAND_RRA1921-1.pdf)
- The CSIS blockade wargame tracked Taiwan's cargo throughput and electricity level week by week. In one convoy iteration, electricity fell to 35% of peacetime before recovering — [CSIS launch transcript](https://www.csis.org/analysis/lights-out-wargaming-blockade-taiwan)

**Commercial routing / chokepoint modelling**
- A 2026 *Frontiers in Marine Science* network simulation of the Red Sea–Suez disruption (32 ports, 134 links, 20 runs) found that the service level fell to 0.827 at 100% corridor loss, even though the network stayed structurally connected. "Connectivity alone would materially overestimate functional resilience", and fleet turnover, not port capacity, was the bottleneck — [Frontiers 2026](https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2026.1961389/full)
- An empirical difference-in-differences and ARIMAX study (December 2023 to March 2025) found a sustained drop in Bab el-Mandeb transits (mean 32.8/day, SD 7.6) and a rise in traffic via the Cape (mean 84.9/day) — [GEO-SHIP, TOMS 2025](https://www.toms.com.hr/index.php/toms/article/download/924/659/7221)
- A 2026 Bayesian-network thesis comparing Suez and Cape routing concluded that "no risk-free route currently exists". Expert elicitation is its main input-data method — [Aalborg University thesis 2026](https://projekter.aau.dk/projekter/files/837420469/Thesis_Report_Eleni_Papa.pdf)

**Marine war-risk insurance**
Additional war-risk premiums, as % of hull value per transit:

| Area | Rate | Source |
|---|---|---|
| Red Sea, 2024 Houthi peak | about 2% | [Reuters, Dec 2025](https://www.reuters.com/legal/litigation/war-insurance-costs-spike-ship-owners-black-sea-threats-grow-sources-say-2025-12-04) |
| Red Sea, after Oct 2025 ceasefire | about 0.2% (from 0.5%) | [S&P Global, Dec 2025](https://www.spglobal.com/energy/en/news-research/latest-news/shipping/120425-maritime-war-risk-premiums-fall-in-red-sea-rise-in-black-sea-amid-changing-security-dynamics) |
| Russian Black Sea ports, Dec 2025 | 0.6–1% | [Reuters, Dec 2025](https://www.reuters.com/legal/litigation/war-insurance-costs-spike-ship-owners-black-sea-threats-grow-sources-say-2025-12-04) |
| Strait of Hormuz, Jul 2026 | 7.5–10%, from 1–3% weeks earlier | [S&P Global, Jul 2026](https://www.spglobal.com/energy/en/news-research/latest-news/shipping/072226-middle-east-shipping-insurance-costs-rise-on-hormuz-risks-marsh) |
| Bab el-Mandeb, Jul 2026 | 0.5% | [S&P Global, Jul 2026](https://www.spglobal.com/energy/en/news-research/latest-news/shipping/072226-middle-east-shipping-insurance-costs-rise-on-hormuz-risks-marsh) |

- Marsh says vessel tracking and news now drive re-pricing "with unprecedented speed and frequency". Under heavy attack, underwriters may withdraw cover entirely — [S&P Global, Jul 2026](https://www.spglobal.com/energy/en/news-research/latest-news/shipping/072226-middle-east-shipping-insurance-costs-rise-on-hormuz-risks-marsh)
- The premium differential feeds into routing economics. In December 2025, Platts assessed an LR1 Arabian Gulf–UK/Continent voyage at $52.31/mt via the Red Sea against $50.77/mt via the Cape — [S&P Global, Dec 2025](https://www.spglobal.com/energy/en/news-research/latest-news/shipping/120425-maritime-war-risk-premiums-fall-in-red-sea-rise-in-black-sea-amid-changing-security-dynamics)

### Inferences
- A per-transit premium of p% of hull value is roughly an upper bound on the market-perceived probability of total loss plus a severity-weighted damage term, with margin added. A modelled per-transit merchant loss probability far above or below the prevailing premium deserves scrutiny. This is a plausibility check, not a validated mapping.
- Naval logistics models should use per-arc survival probabilities sampled stochastically, not fixed. The Frontiers result shows that network connectivity is a misleading measure of resilience.

### Gaps
- Underwriters' actual war-risk loss models are proprietary. No public method was found.
- No public stochastic (Monte Carlo) convoy or SLOC-attrition model with documented outcomes was retrieved. The CSIS convoy iterations are wargame-based.

---

## Q4. Standards for credibility of simulation results (DoD VV&A / MIL-STD-3022, NASA-STD-7009, ASME V&V 40, UK guidance)

### Takeaway
All the standards judge credibility **for a specific intended use**, scale rigour with decision consequence, and require uncertainty, sensitivity, limitations and data pedigree to be reported. The September 2024 DoDI 5000.61 now names uncertainty quantification, for both inherent variability and lack of knowledge, as input to accreditation.

### Cited Findings
- **DoDI 5000.61** (17 September 2024): accreditation is "the official certification that a model, simulation… is acceptable for use for a specific purpose". Required records include model version, intended use, acceptability criteria, V&V activities, "sources of data, the date stamp of data… metadata", and a summary of "capabilities, limitations, risks… and assumptions". It also calls for maturity and confidence assessments, and for **uncertainty quantification** "whether due to inherent variability or lack of knowledge" — [DoDI 5000.61](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/500061p.PDF)
- **MIL-STD-3022** provides templates for the V&V Plan, V&V Report, Accreditation Plan and Accreditation Report. The 2025 DoD M&S for T&E guidebook defines validation as determining "differences between the model and real-world data for acceptability criteria of each response variable using appropriate statistical methods" — [DoD M&S for T&E Guidebook 2025](https://www.cto.mil/wp-content/uploads/2025/08/MS-TE-Guidebook-May-2025-1.pdf). Army DA PAM 5-11 (2025): class-accredited models "must be accredited for each intended use" — [DA PAM 5-11](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN42194-PAM_5-11-000-WEB-1.pdf)
- **NAVAIR** risk-based accreditation assesses 10 M&S characteristics under capability, accuracy and usability. Its worked example is a 6-DOF flight simulation rated "moderate" risk. The accreditor may accept residual risk, require workarounds, or refuse — [DSIAC 2024](https://dsiac.dtic.mil/articles/what-makes-a-simulation-credible-cost-effective-vva-in-the-systems-engineering-process)
- **NASA-STD-7009B** (2024) aims "to reduce the risks associated with M&S-influenced decisions" — [NASA-STD-7009B](https://standards.nasa.gov/sites/default/files/standards/NASA/B/1/NASA-STD-7009B-Final-3-5-2024.pdf). Its eight credibility factors are Data Pedigree, Verification, Validation, Input Pedigree, Uncertainty Characterization, Results Robustness, M&S History, and Process/Product Management. Results must carry a criticality assessment, caveats, uncertainty, credibility and risk assessments — [NASA KSC M&S FAQ](https://public.ksc.nasa.gov/MnS/FAQ). It also requires documenting sensitivity analyses and the scenarios and effects **not** considered — [NASA-HDBK-7009A](https://standards.nasa.gov/sites/default/files/standards/NASA/A/0/nasa-hdbk-7009a.pdf)
- **ASME V&V 40-2018** sets model risk = model influence × decision consequence, which then drives credibility goals over 13 factors. ASME says it is applicable beyond medical devices — [ASME](https://www.asme.org/codes-standards/find-codes-standards/assessing-credibility-of-computational-modeling-through-verification-and-validation-application-to-medical-devices); [Springer overview](https://link.springer.com/chapter/10.1007/978-3-032-09180-2_5)
- **Oberkampf / Trucano.** Verification assesses the accuracy of the solution to the computational model. Validation compares the simulation with experimental data. The weakest practice is "the 'view-graph norm'" — [SAND 2003](https://www.osti.gov/servlets/purl/918370)
- **UK.** The AQuA Book requires both verification and validation, and a culture of proportionate uncertainty handling in which decision-makers challenge analysts — [AQuA Book](https://www.gov.uk/guidance/the-aqua-book). The NAO adds: if uncertainty is not analysed explicitly "it will be done implicitly when decisions are made" — [NAO 2023](https://www.nao.org.uk/wp-content/uploads/2023/08/Good-practice-guide-Managing-uncertainty.pdf). The Dstl Evidence Framework scores whether wargame or model evidence is fit for purpose, from "further evidence is likely to change the findings" up to "beyond reasonable doubt" — [Dstl Evidence Framework](http://www.professionalwargaming.co.uk/EFAApproach.pdf). The MOD Wargaming Handbook distinguishes free, rigid, semi-rigid and consensual adjudication, and warns against adjudicators becoming "a 'dominant player'" — [MOD Wargaming Handbook](https://assets.publishing.service.gov.uk/media/5a82e90d40f0b6230269d575/doctrine_uk_wargaming_handbook.pdf)

### Inferences
- A lightweight MIL-STD-3022-style package for the naval model would contain: an intended-use statement; acceptability criteria; an input pedigree table (source, date, classification of each Pk and salvo parameter); verification against closed forms (Armstrong, RAND MR-390); a validation attempt against Red Sea aggregates; and a NASA-7009-style table assessing each of the eight factors.

### Gaps
- I did not retrieve the NASA-STD-7009 Credibility Assessment Scale level definitions, or any Navy-specific VV&A instruction (e.g. a SECNAVINST on M&S VV&A).

---

## Q5. Failures where models or games misled naval decisions, and the lessons

### Takeaway
The defining naval case is **Millennium Challenge 2002**. A $250M experiment saw a Red force sink 19 US ships in about 10 minutes. The ships were then "refloated" and Red was constrained, so the end state was, in JFCOM's own words, "scripted". A model-federation gap had also prevented Blue from shooting down air-launched missiles. Earlier, the McNamara-era Systems Analysis disputes with the Navy (pilots per seat, aircraft per carrier) show the risk of metrics divorced from operational context. Over-reliance on linear correlation, the lesson of the 2008 Gaussian copula, has been explicitly imported into naval and defence cost analysis.

### Cited Findings
**Millennium Challenge 2002**
- The $250M exercise: a carrier group entering the Gulf was hit by missiles from commercial ships and radio-silent aircraft. **19 US ships**, including the carrier, were sunk within 10 minutes. JFCOM paused the game, "refloated" the ships, restarted, and "imposed limits on enemy tactics" — [Washington Post 2024](https://www.washingtonpost.com/investigations/2024/10/30/usa-war-military-money-report); [Spokesman-Review](https://www.spokesman.com/stories/2024/oct/30/how-the-us-military-lost-a-250-million-war-game-in)
- Van Riper's declassified report (released 2024):
  - Joint Exercise Control Group (JECG) adjudication ruled that "only 4 Blue ships were destroyed", against a higher SME judgement.
  - A "previously unrecognized modeling and simulation federation limitation[]" meant Blue missiles could not shoot down air-launched enemy missiles.
  - His conclusion: "the MC-02 scenario was 'scripted'… The result was preordained from at least 31 July."

  [Van Riper report, NSArchive](https://nsarchive.gwu.edu/sites/default/files/2024-11/2002-08-12-Opposition-Force-Senior-Mentor's-Observations-of-Millennium-Challenge.pdf); [NSArchive summary](https://nsarchive.gwu.edu/news/2024-11-01/rigged-war-game-exposed-us-vulnerability-low-tech-warfare)
- JFCOM's own 752-page report admitted "OPFOR free-play was eventually constrained to the point where the end state was scripted" — [War on the Rocks](https://warontherocks.com/millennium-challenge-the-real-story-of-a-corrupted-military-exercise-and-its-legacy). Yet the official report said the concepts "greatly enhanced" joint warfighting — [MC02 Experiment Report](https://www.esd.whs.mil/Portals/54/Documents/FOID/Reading%20Room/Joint_Staff/12-F-0344-Millennium-Challenge-2002-Experiment-Report.pdf)
- JFCOM commander Gen. Kernan framed the dispute as "experiment versus exercise". He acknowledged that live ships were confined to prescribed sea lanes, "a blinding flash of the obvious after the fact" — [DoD transcript](https://www.globalsecurity.org/military/library/news/2002/09/mil-020917-dod01b.htm)

**McNamara-era Systems Analysis and the Navy**
- Navy officers recalled the Systems Analysis fights over "1.1 or 1.2 pilots per seat" and "too many aircraft for the number of aircraft carriers". The Navy set up OP-96 to "deal with the Whiz Kids in their own language" — [USNI Proceedings 2022](https://www.usni.org/magazines/proceedings/2022/june/whiz-kids-and-chiefs)
- USNI Proceedings (1985): quantitative analysis "tends to stifle innovation and reinforce an 'attrition' style of warfare". Body counts were harmful, while WWII convoy and ASW analysis was helpful. The key is "intelligent application" — [USNI Proceedings 1985](https://www.usni.org/magazines/proceedings/1985/november/how-much-enough)

**Wargame over-precision (Taiwan)**
- Media emphasis on CSIS loss counts "suggests a false level of precision". The games are "illustrative, not predictive" — [US-China Perception Monitor](https://uscnpm.org/analysis/wargaming-taiwan-how-to-understand-recent-findings)

**Correlation and tail dependence (lesson imported into naval/defence cost analysis)**
- MDA's Smart warns defence cost analysts against using linear correlation alone ("Don't Use the Formula That Killed Wall Street"). His point is that dependence in the tails drives extreme outcomes — [Smart, "Beyond Correlation"](https://www.iceaaonline.com/wp-content/uploads/2015/06/RI11-Paper-Smart-Beyond-Correlation.pdf). The underlying finance lesson is that the Gaussian copula has no tail dependence, so defaults become independent in the extremes — [Donnelly & Embrechts 2010](https://people.math.ethz.ch/~embrecht/ftp/CD_PE_devil_Jan10.pdf)

**Shipbuilding optimism** — see Q2: CVN 79 assumed labour-hour learning "unprecedented in the past 50 years". Columbia was budgeted at 45% confidence — [GAO-17-575](https://www.gao.gov/products/gao-17-575); [GAO-18-158](https://www.gao.gov/assets/gao-18-158.pdf)

### Inferences
Lessons for the naval model:
- **(a)** Never override stochastic outcomes ad hoc. Encode any adjudication rule as explicit, versioned logic, and report runs with and without it.
- **(b)** Audit interaction coverage. Every threat-to-defence pairing in the scenario must be represented: air-, surface-, sub- and merchant-launched ASMs; decoys and soft-kill. This is the MC02 federation-gap lesson.
- **(c)** Do not treat interceptor shots as independent Bernoulli trials. Shared degraders (sea state, EW, sensor saturation, crew fatigue) cluster leakers, which is the naval analogue of default clustering.
- **(d)** Run "Red free play" or adversary-adaptive variants. Never fix the adversary to a single doctrine.
- **(e)** Round loss figures and present them as ranges, avoiding the CSIS headline-precision trap.

### Gaps
- Sources differ on the MC02 ship count: 19 (Post, War on the Rocks) against the "16" sometimes cited. Parts of Van Riper's OCR text are illegible.
- No naval case was found with a quantitative post-mortem of a Monte Carlo forecast against actual combat.

---

## Q6. Transferable methodology for a naval combat Monte Carlo model (epistemic vs aleatory, sensitivity analysis, P10/P50/P90, communication)

### Takeaway
Use nested two-loop Monte Carlo:
- **Outer loop, epistemic:** unknown Pk, ECM effectiveness, enemy salvo doctrine, sampled as intervals with a Latin hypercube or NOLH design.
- **Inner loop, aleatory:** per-shot randomness.

Report p-boxes or families of S-curves, and rank the drivers with global (not one-at-a-time) sensitivity analysis. Model dependence explicitly. State the percentile convention (P10/P50/P90 as exceedance or non-exceedance). Communicate decision-relevant probabilities with front-loaded caveats and a fixed verbal-probability lexicon.

### Cited Findings
**Nested two-loop Monte Carlo and p-boxes**
- Roy and Oberkampf (2011): epistemic uncertainty is represented as intervals, aleatory as PDFs. For each outer epistemic sample, aleatory uncertainty is propagated to give one CDF. The envelope of the M CDFs is a **p-box**, which "expresses both epistemic and aleatory uncertainty in a way that does not confound the two" — [Roy & Oberkampf, CMAME 2011](http://ftp.demec.ufpr.br/disciplinas/TM798/Artigos_seminarios/roy_oberkampf_2011-verification.pdf)
- NASA's 2025 UQ course gives the algorithm: outer loop i = 1..M over the epistemic interval, inner loop j = 1..N over aleatory inputs, an empirical CDF per i, then the min/max envelope. The Bayesian alternative instead puts distributions on epistemic inputs and runs a single loop — [NASA NESC Intro to UQ 2025](https://ntrs.nasa.gov/api/citations/20250006412/downloads/NESC_Academy_Intro_to_UQ_2025-06-25.pdf). Classification rule: aleatory if the quantity "has a measurable frequency of occurrence", epistemic if it is a single occurrence — [NASA UQ 2024](https://ntrs.nasa.gov/api/citations/20240007433/downloads/boeing_uq.pdf)
- Parametric p-boxes give "a clear separation": the distribution family is aleatory and the parameter intervals are epistemic — [Zhang 2020](https://onlinelibrary.wiley.com/doi/10.1155/2020/6068203)

**Sensitivity analysis and experimental design**
- Saltelli et al. (2019): 34% of highly cited models used one-at-a-time (OAT) sensitivity analysis, and "up to 65%" used inadequate methods. The result is that "uncertainty is generally underestimated and sensitivity is wrongly estimated" — [Saltelli et al. 2019](https://www.sciencedirect.com/science/article/pii/S1364815218302822). Variance-based measures are "model free". OAT is justified only for linear models. PRCC is cited as an appropriate global method — [Saltelli et al., practices](https://www.andreasaltelli.eu/file/repository/Sensitivity_analysis_practices.pdf)
- Sobol indices capture interactions but need independent inputs and many runs, or an emulator — [arXiv 2506.11471](https://arxiv.org/html/2506.11471). Tarantola et al. (2026): never vary all factors by a fixed percentage; sample structures and framings too; explain results in plain English — [Risk Analysis 2026](https://onlinelibrary.wiley.com/doi/10.1111/risa.70242?af=R)
- NPS data-farming practice for naval and defence simulations:
  - NOLH designs handle up to 29 factors in 257 design points, with max |ρ| < 0.05. A 2^29 factorial would take "over 17 years" at one second per run.
  - NOAB designs handle mixed discrete and categorical factors, such as doctrine choices.
  - Decision-factor designs can be crossed with noise-factor designs.

  [Sanchez et al., WSC 2018](https://www.informs-sim.org/wsc18papers/includes/files/022.pdf); [Data Farming, NPS 2022](https://calhoun.nps.edu/server/api/core/bitstreams/746200ab-3291-4554-b4f2-dc14c5890349/content); [Sanchez, WSC 2014](https://informs-sim.org/wsc14papers/includes/files/072.pdf)
- The salvo data-farming study above found that interactions dominate, for example ForceRatio×SAMs. This is exactly where tornado and OAT charts fail — [Kesler et al. 2019](https://www.informs-sim.org/wsc19papers/238.pdf); [UK Uncertainty Toolkit on tornado limits](https://analystsuncertaintytoolkit.github.io/UncertaintyWeb/chapter_6.html)

**Correlation** — see Q2: 0.3 default (NCCA); 46% σ understatement when ignored; risk-driver modelling induces correlation without pairwise matrices — [NCCA CSRUH](https://www.anvari.net/Risk%20Analysis/NCCA%20CSRUH%20Draft%2006Jan2013.pdf); [GAO-20-195G](https://www.gao.gov/assets/gao-20-195g.pdf)

**P10/P50/P90 conventions (borrowed for clarity)**
- The SPE-PRMS convention is *exceedance*: P90 means "at least a 90% probability" that the actual value equals or exceeds the estimate. PRMS also says "the mean of statistical distributions can be added arithmetically in aggregation", which percentiles cannot — [SPE PRMS Guidelines](https://www.spe.org/industry/docs/PRMS_Guidelines_Nov2011.pdf). Cost S-curves use the opposite, *non-exceedance* convention: confidence = P(cost ≤ value) — [GAO-18-158](https://www.gao.gov/assets/gao-18-158.pdf)

**Communicating results**
- GAO: decision-makers choose the confidence level; contingency is the difference from the point estimate — [GAO-20-195G](https://www.gao.gov/assets/gao-20-195g.pdf)
- UK Uncertainty Toolkit:
  - Do not present a range "with incomplete coverage as final analysis" if major uncertainties are excluded.
  - Front-load two or three caveats.
  - Round ("40% rather than 38.7%").
  - Give ranges, not points.

  [Uncertainty Toolkit ch.6](https://analystsuncertaintytoolkit.github.io/UncertaintyWeb/chapter_6.html); [ch.4](https://rosiea1.github.io/UncertaintyWeb/chapter_4.html)
- Verbal probability lexicon. ICD 203: almost no chance 1–5%, very unlikely 5–20%, unlikely 20–45%, roughly even 45–55%, likely 55–80%, very likely 80–95%, almost certain 95–99%. NATO AJP-2.1 uses different bands: <10, 10–40, 40–60, 60–90, >90%. Kent found that "serious possibility" was read as anywhere from 20% to 80% — [NATO STO 2019](https://publications.sto.nato.int/publications/STO%20Meeting%20Proceedings/STO-MP-SAS-OCS-ORA-2019/MP-SAS-OCS-ORA-2019-M-02-1.pdf)
- Duke et al. (2024), using military-operation vignettes: adding numeric ranges improved understanding of probability but not of confidence. Explaining the *source* of the analyst's uncertainty improved how confidence was linked to operation-approval decisions — [J. Behav. Decis. Making 2024](https://onlinelibrary.wiley.com/doi/10.1002/bdm.2364)

### Inferences
These are my synthesis for the naval model.
- **Outer-loop epistemic factors:** ASM Pk against each ship class; SAM and ESSM Pk; soft-kill and decoy effectiveness; enemy salvo size, timing and launch-platform mix; detection range in clutter.
- **Inner-loop aleatory factors:** per-shot outcomes, target assignment, leaker damage, with a shared per-iteration environment factor that induces correlation.
- **Report:**
  - P(≥1 major combatant mission-killed)
  - P(magazine exhausted before the threat is exhausted)
  - ships lost at P10/P50/P90, with the convention stated
  - mean losses in the worst 5% of runs (a tail metric)
  - p-box bands
  - Sobol or PRCC ranking of the epistemic drivers
- **Verify** against Armstrong's closed-form mean and variance and the RAND layered formula before any calibration.
- **Plausibility-check** aggregate expenditure against the Red Sea figure of about 2 interceptors per threat.

### Gaps
- No naval or defence standard was retrieved that specifies the Monte Carlo iteration count or convergence criteria. The only examples are 500 replications per design point (NPS) and 100 × 64 campaigns (RAND).
- I did not retrieve Marino et al. (2008) PRCC/eFAST guidance, or Good Judgment calibration studies.
