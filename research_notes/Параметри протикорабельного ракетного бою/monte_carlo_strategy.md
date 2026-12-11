# Monte Carlo Simulation in Defence Strategy and Commercial Risk Management: Methodological Lessons for a Naval Combat Model

Scope note: research conducted December 2026 with web search and fetch. Every factual claim carries an inline source. Claims I could not source are listed under "Gaps". Inferences (my own reasoning) are kept separate from cited findings.

---

## Q1. Documented defence use cases of Monte Carlo / stochastic simulation, with outcomes

### Takeaway
In defence, stochastic simulation is used routinely for missile-defence inventory sizing, naval salvo analysis, force-level and cost analysis, and acquisition cost/schedule risk (NASA/DoD JCL). The best-documented lesson is that expected-value (deterministic) answers systematically under-size forces and budgets, because they ignore the spread. At the same time, DoD's large campaign-modelling enterprise (the "Analytic Agenda", later "Support for Strategic Analysis") was criticised by RAND and GAO as too detailed, opaque and weak on uncertainty, and was disbanded in 2011.

### Cited Findings

**Missile defence / naval salvo combat (most directly transferable)**
- RAND MR-390, a multilayer missile-defence methodology, ran 100 simulated campaigns of 64 objects each (6,400 object simulations) under a 1/2/7 shoot-look-shoot doctrine with SSPk = 1/2. The expected-value optimum was 254 interceptors. In the simulation, that inventory **ran short in 43 of 100 campaigns**, which RAND called "a 43 percent chance of catastrophic failure". Getting 90% confidence of not running out needed about 286 interceptors, with most of the extra going to the last layer. The 90th-percentile requirement for layer 3 was 1.2× the expected value — [RAND MR-390](https://www.rand.org/content/dam/rand/pubs/monograph_reports/2005/RAND_MR390.pdf)
- The same RAND report gives the closed-form probability of no survivors for n layers: P0(W) = [1 − Π(1−SSPk_i)^S_i]^W. Worked example: two layers with SSPk 0.75 and 0.5, shots 1 and 5, against 8 warheads gives 0.939 — [RAND MR-390](https://www.rand.org/content/dam/rand/pubs/monograph_reports/2005/RAND_MR390.pdf)
- Armstrong (2005) built a stochastic version of Hughes' salvo model, with means, variances and outcome probabilities simple enough for a spreadsheet. He found that deterministic and stochastic models give similar *average* survivors, but "this average by itself can be highly misleading with respect to the likely outcomes of the battle". He also found that a navy's preference for variability and for offensive versus defensive armament depends on whether it fights from strength or weakness — [Armstrong, Operations Research 2005](https://pubsonline.informs.org/doi/10.1287/opre.1040.0195)
- Kesler, Lucas and Sanchez (NPS, WSC 2019) data-farmed a simulation of Armstrong's stochastic salvo model. They used designed experiments over thousands of input combinations, with factors such as A, B ∈ [9, 18] ships, ASMs per ship 2–4, p_hit 0.5–1.0, SAMs per ship 1–2, p_intercept 0.5–1.0, and losses per hit 0.25–0.5. They fitted regression and partition-tree metamodels, and found strong interaction terms such as ForceRatio×SAMs and SAMs×p_intercept. They concluded that "analysts should directly use the simulation rather than resorting to approximate closed-form solutions" — [Kesler, Lucas & Sanchez, WSC 2019](https://www.informs-sim.org/wsc19papers/238.pdf)
- Lucas and McGunnigle (NPS) used a disaggregated stochastic Hughes model over 120 scenarios. They argued that simple models have benefits. For symmetric forces, the dominant variables were firepower minus defensive power, and staying power. Even a one-ship numerical advantage gave Blue "a substantial and consistent advantage" — [Lucas & McGunnigle, "When Is Model Complexity Too Much?"](https://calhoun.nps.edu/server/api/core/bitstreams/dec28b25-befb-41f8-96dc-ea6c86ecb610/content)
- An NPS thesis on hypervelocity-projectile salvo defence ran 144 scenario configurations (salvo sizes 25–100, HVP p_hit 10–30%, burst 3 or 5) with **500 replications each** "to account for the stochastic nature of the simulation". It reported munitions expended, kills per weapon and ship survivability — [NPS thesis (Calhoun)](https://calhoun.nps.edu/server/api/core/bitstreams/98f4ddd3-8956-4297-95ac-6fd0b2444a77/content)
- Recent work continues the line. Examples are an INFORMS Operations Research 2025 model of hard and soft defence against sequential aerial threats, with a frontier of expected leakers against interceptor expenditure ([Operations Research 2025](https://pubsonline.informs.org/doi/10.1287/opre.2024.1025)), and an AIAA 2026 full-factorial Monte Carlo of multi-salvo and shoot-look-shoot doctrines ([AIAA 2026](https://arc.aiaa.org/doi/10.2514/6.2026-4383)). DRDC (Canada) uses a fast decision-tree firing-strategy model "to complement physics-based Monte Carlo models for investigating task group air defence" — [Young, DRDC 2023](https://www2.cms.math.ca/Reunions/ete23/res/pdf/amt-dpjy.pdf)

**Force planning / campaign analysis**
- DoD Directive 8260.1 (2002) created the "analytic agenda" after the 2001 QDR. It later became Support for Strategic Analysis (SSA). In 2011 the CAPE director **disbanded campaign modelling** because it was "expensive, opaque, difficult to explain because of its dependence on complex models, inflexible, and weak in dealing with uncertainty" — [RAND RR-1469 (Davis 2016)](http://www.rand.org/content/dam/rand/pubs/research_reports/RR1400/RR1469/RAND_RR1469.pdf)
- RAND (Davis 2016) found that SSA was "too detailed, precluding more far-reaching analysis addressing uncertainty". It "uncritically accepts the services' programs of record". RAND recommended low-resolution analysis that stresses flexibility, adaptiveness and robustness ("FARness"). It also argued that complexity, opaqueness and failure to address uncertainty are not *inherent* in campaign models — [RAND RR-1469 summary](https://www.rand.org/pubs/research_reports/RR1469.html); [full report](http://www.rand.org/content/dam/rand/pubs/research_reports/RR1400/RR1469/RAND_RR1469.pdf)
- GAO-19-385 (2019) found that SSA products were "cumbersome and inflexible". Its analysis "does not significantly deviate from services' programmed force structures or test key assumptions", and DoD lacked joint capability to compare force-structure options — [GAO-19-385](https://www.gao.gov/products/gao-19-385)
- Davis, quoted by the US Army War College: defence leaders "have not been well served by analysis that suppresses uncertainty". The same source notes that SSA is absent from the memoirs of Rumsfeld, Gates and Panetta — [USAWC Strategic Insights](https://media.defense.gov/2023/Apr/25/2003208209/-1/-1/0/3523.PDF)
- RAND (Davis 2014) recommends evaluating capabilities against "a spanning set of test-case scenarios, rather than any single scenario". It also recommends mixing simple and complex models, human gaming and historical analysis — [RAND RR-482](https://www.rand.org/pubs/research_reports/RR482.html)
- RAND's report for the Royal Australian Navy notes that force levels for new systems are typically generated with "operational- and campaign-level models, typically stochastic", and that cost models can be stochastic or deterministic — [RAND RR-A1849-1](https://www.rand.org/content/dam/rand/pubs/research_reports/RRA1800/RRA1849-1/RAND_RRA1849-1.pdf)
- NATO SAS-093 guidance on risk-based strategic planning says analysis "should outline what the effect of the different uncertainties could be on the planning objectives" — [NATO STO-TR-SAS-093](https://publications.sto.nato.int/publications/STO%20Technical%20Reports/STO-TR-SAS-093-Part-I/$$TR-SAS-093-Part-I-ALL.pdf)

**Acquisition cost/schedule risk (JCL)**
- NASA NPR 7120.5E requires a Joint Cost and Schedule Confidence Level (JCL) for projects over $250M at KDP-C. Projects are budgeted at **70% JCL**, with a floor of 50% for the Management Agreement. A Decision Authority approving anything below 70% must document the justification — [NASA CEH Appendix J](https://www.nasa.gov/wp-content/uploads/2020/11/ceh_appj.pdf)
- The JCL is the probability that cost ≤ target AND schedule ≤ target. It is shown as a cost–schedule scatter plot of simulation iterations, and it is "valid only for plan the inputs are based on, and represents a snapshot in time" — [NASA 2018 JCL briefing](https://ntrs.nasa.gov/api/citations/20180003513/downloads/20180003513.pdf)
- Outcomes:
  - NASA's FY14 performance report claimed that JCL "has improved cost performance", with less variation from baseline than under earlier policies — [NASA FY14 MPAR](https://www.nasa.gov/wp-content/uploads/2018/02/754125main_12-NASA_FY14_MP508-pt3.pdf)
  - The NASA OIG (2015/2018) found the JCL "is not a one-stop solution". It was unevenly applied. It does not address "unknown/unknowns" or root causes such as funding instability and underestimated technical complexity. NASA "routinely leaves out risks 'external' to the project", such as launch vehicles and international partners — [NASA OIG CT-18-002](https://oig.nasa.gov/wp-content/uploads/2024/02/CT-18-002.pdf)
  - The OIG also found there was "little rationale for budgeting projects at the 70 percent confidence level other than prior practice". A 2012 study supported 70% for portfolios through the portfolio effect, but said it may be less appropriate for single-project programmes such as JWST, SLS and Orion — [NASA OIG IG-15-024](https://oig.nasa.gov/wp-content/uploads/2024/02/IG-15-024.pdf)
  - JWST was rebaselined in 2011 at a **66% JCL**. It later grew to $9.7B, 95% over its 2009 baseline, and in 2020 had an estimated 12% chance of meeting its March 2021 launch date — [NASA FY14 MPAR](https://www.nasa.gov/wp-content/uploads/2018/02/754125main_12-NASA_FY14_MP508-pt3.pdf); [GAO-20-405](https://www.gao.gov/assets/gao-20-405.pdf)
  - Earlier, GAO (2004) found that none of 10 NASA programmes reviewed had done uncertainty analysis. All expressed estimates as point values, "which implies certainty" — [GAO-04-642](https://www.gao.gov/assets/gao-04-642.pdf)
- The Air Force rule of thumb, quoted by NASA, gives typical early-programme coefficients of variation: 35–45% for space and software, 25–35% for aircraft, and 10–20% for large electronics procurements. The CV serves as a sanity check on how wide the S-curve is — [NASA 2018 JCL briefing](https://ntrs.nasa.gov/api/citations/20180003513/downloads/20180003513.pdf)

**Logistics**
- An NPS wargame logistics tool (LogWarS) deliberately used expected values because the input data for distributions was poor. The author admitted that "a truly analytical simulation would use distributions… and after multiple replications the answers would be fit with confidence intervals", and that "more detail does not imply more accuracy or fidelity but does require much more data" — [NPS LogWarS thesis](https://files.core.ac.uk/download/pdf/36727679.pdf)
- RAND (2024) notes that combat-support and logistics analysis is needed to explore force-structure trade-offs, but has been done only "on an ad hoc basis" in the Department of the Air Force — [RAND PE-A3238-1](https://www.rand.org/content/dam/rand/pubs/perspectives/PEA3200/PEA3238-1/RAND_PEA3238-1.pdf)

### Inferences
- The RAND MR-390 interceptor result is the closest published analogue to a naval air-defence magazine model. Sizing to the mean gave roughly a 43% failure rate. A naval anti-ship missile model should therefore report magazine-exhaustion probability and P90 interceptor demand, not just mean leakers.
- Armstrong's finding (same mean, very different outcome distributions) justifies reporting full outcome distributions, such as P(≥1 ship lost) and P(mission kill), rather than expected losses alone.
- The SSA history argues for a transparent, low-to-moderate-resolution naval model with explicit scenario spanning. A single detailed baseline scenario is the wrong design.

### Gaps
- I found no public CNA report with documented Monte Carlo outcomes in naval combat. CNA work exists but was not surfaced by search.
- I could not find a WSARA (2009) clause requiring disclosure of confidence levels for MDAP cost estimates. I recall such a requirement, but it is unverified here.
- I found no documented after-the-fact validation of a naval salvo Monte Carlo against real combat (e.g. Falklands, Moskva 2022, Red Sea 2023–25).
- Intelligence forecasting by Monte Carlo is sparsely documented publicly. Only verbal-probability standards were found (see Q4).

---

## Q2. Commercial use cases: project cost risk, finance, energy reserves, insurance, marine war risk

### Takeaway
Commercial practice has the most mature conventions for *reporting* Monte Carlo results: P10/P50/P90 (SPE-PRMS), S-curves with contingency at a chosen confidence (AACE, GAO), exceedance-probability curves and AAL (catastrophe models), and tail metrics (Basel moved from VaR to Expected Shortfall). Its failures (VaR in 2008, catastrophe models in Katrina) came from tail dependence and un-modelled perils, not from the Monte Carlo arithmetic itself.

### Cited Findings

**Project cost / schedule risk (AACE, GAO)**
- AACE RP 57R-09 integrates cost and schedule risk by Monte Carlo on a resource-loaded CPM schedule. It has three purposes: (1) the probability of finishing on or before the date and on or under the cost; (2) the contingency needed for a chosen confidence; (3) identifying which risks drive overruns. It models risks as **risk drivers** (multiplicative factors applied to all linked activities) rather than discrete additive days — [AACE 57R-09](https://web.aacei.org/docs/default-source/toc/toc_57r-09.pdf)
- AACE PGD-02 limits plain range estimating (3-point distributions on line items; RP 118R-21) to inherent uncertainty on well-defined projects. It says this method is "not to be used alone when there are significant (critical) project-specific risks" — [AACE PGD-02](https://library.aacei.org/pgd02/pgd02.shtml); [AACE 41R-08](https://web.aacei.org/docs/default-source/toc/toc_41r-08.pdf)
- GAO's Cost Guide sets out 7 steps for a credible S-curve:
  1. Define distributions per element.
  2. **Account for correlation.**
  3. Run Monte Carlo.
  4. Identify the probability of the point estimate.
  5. Recommend contingency for the desired confidence.
  6. Phase the results into then-year dollars.
  7. Run a risk management plan.

  [DOE summary of GAO-09-3SP](https://www.energy.gov/documents/gaobestpracticesmatrixtoemrequiredstandardpractices04122010pdf); [NASA 2018](https://ntrs.nasa.gov/api/citations/20180003513/downloads/20180003513.pdf)
- GAO: "Decision-makers choose the level of confidence at which to set the budget"; contingency = estimate at the chosen percentile minus the point estimate — [GAO-20-195G](https://www.gao.gov/assets/gao-20-195g.pdf)

**Energy reserves (SPE-PRMS)**
- PRMS definitions are exceedance probabilities: 1P (low estimate) = P90, "at least a 90% probability" that recovered quantities equal or exceed it; 2P = P50; 3P = P10 — [SPE PRMS Guidelines 2011](https://www.spe.org/industry/docs/PRMS_Guidelines_Nov2011.pdf)
- PRMS: "probabilities actually correspond to ranges of outcomes, rather than to a specific scenario". Also, "the mean of statistical distributions can be added arithmetically in aggregation", which implies that percentiles cannot simply be added — [SPE PRMS Guidelines 2011](https://www.spe.org/industry/docs/PRMS_Guidelines_Nov2011.pdf)
- A 2022 SPE Journal paper argues that P90/P50/P10 from a *single* distribution reflect that distribution's spread, not the "range of uncertainty" across alternative models. It recommends using the P50 or mean of each category — [SPE Journal 2022](https://onepetro.org/SJ/article/27/03/1763/480378/Probabilistic-Reserves-Categorization-Using)

**Finance (VaR → Expected Shortfall)**
- Basel FRTB replaces 10-day 99% VaR plus stressed VaR with **Expected Shortfall at 97.5%**, calibrated to a 250-day stressed period. ES "considers both the size and likelihood of losses" beyond the threshold. The PRA also notes that FRTB constrains diversification benefits "to better recognise that correlations between very different risks behave unpredictably in periods of stress" — [Bank of England PRA](https://www.bankofengland.co.uk/prudential-regulation/publication/2022/november/implementation-of-the-basel-3-1-standards/market-risk); [Risk Hub FRTB](https://riskhub.org/frm-ii/course-content/market-risk/fundamental-review-of-the-trading-book/basel-framework-changes-in-frtb-824)
- Hull & White: 97.5% ES ≈ 99% VaR under normality, but ES is "liable to be quite a bit greater" when losses are non-normal. Back-testing a *stressed* model is not possible because no second stressed period is available — [Risk.net, Hull & White](https://www.risk.net/risk-management/market-risk/2375185/hull-and-white-on-the-pros-and-cons-of-expected-shortfall)

**Insurance / catastrophe models**
- A catastrophe model has four modules: hazard (a simulated event catalogue), vulnerability, exposure and financial. Its outputs are exceedance-probability curves (occurrence/OEP and aggregate/AEP) and average annual loss (AAL) — [NAIC](https://content.naic.org/cipr-topics/catastrophe-models-property)
- Good practice under Solvency II includes using multiple models, deterministic Realistic Disaster Scenarios, TVaR, and points on the EP curve beyond 1-in-200. Model uncertainty should be investigated by peril, region and line of business — [Industry Good Practice for Cat Modelling under SII](https://www.catriskcredentials.org/wp-content/uploads/2025/03/Industry-Good-Practice-for-CAT-modelling-under-SII1-1.pdf)
- The Actuaries Institute warns that weighting several models adds parameters that "may add to, rather than reduce, result uncertainty". It recommends reverse stress testing and comparison with historical events — [Actuaries Institute 2024](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-2093352434-55708)

**Marine war-risk insurance (pricing signal relevant to naval threat)**
- Additional war-risk premiums are quoted as % of hull value per transit:
  - Red Sea: about 2% at the 2024 Houthi peak ([Reuters, Dec 2025](https://www.reuters.com/legal/litigation/war-insurance-costs-spike-ship-owners-black-sea-threats-grow-sources-say-2025-12-04)); fell to about 0.2% after the October 2025 ceasefire ([S&P Global, Dec 2025](https://www.spglobal.com/energy/en/news-research/latest-news/shipping/120425-maritime-war-risk-premiums-fall-in-red-sea-rise-in-black-sea-amid-changing-security-dynamics))
  - Black Sea Russian ports: 0.6–1% in December 2025 ([Reuters](https://www.reuters.com/legal/litigation/war-insurance-costs-spike-ship-owners-black-sea-threats-grow-sources-say-2025-12-04))
  - Strait of Hormuz: 7.5–10% in July 2026, up from 1–3% weeks earlier ([S&P Global, Jul 2026](https://www.spglobal.com/energy/en/news-research/latest-news/shipping/072226-middle-east-shipping-insurance-costs-rise-on-hormuz-risks-marsh))
- Marsh: news and vessel tracking now let rates adjust with "unprecedented speed and frequency". When attacks intensify, underwriters may withdraw cover rather than re-price it — [S&P Global, Jul 2026](https://www.spglobal.com/energy/en/news-research/latest-news/shipping/072226-middle-east-shipping-insurance-costs-rise-on-hormuz-risks-marsh)

### Inferences
- PRMS conventions map directly onto naval outputs. For example: "P90 = with 90% probability, at least N interceptors remain"; or, for losses, take care to state whether P90 means a 90% chance of *at most* N losses. The direction of the percentile convention must be stated explicitly, because PRMS uses exceedance while cost S-curves use non-exceedance.
- A war-risk premium (% of hull value per transit) is a market-implied, roughly loss-probability-times-severity estimate. It could serve as a rough external plausibility check on modelled per-transit merchant-ship loss probabilities in a given threat environment. This is an analogy, not a validated mapping.
- "Percentiles don't add; means do" (PRMS) matters when aggregating per-ship or per-salvo outputs into fleet-level statistics. Aggregation must happen inside each iteration, not by summing per-ship P90s.

### Gaps
- No public documentation was found of how war-risk underwriters actually model per-voyage loss probability (proprietary).
- No sources were found on Monte Carlo in supply-chain/logistics risk in commercial practice beyond generic statements. This was not searched in depth.

---

## Q3. Standards for credibility of simulation results (NASA-STD-7009, DoD VV&A / MIL-STD-3022, ASME V&V 40, UK guidance)

### Takeaway
All the major standards share three ideas: (1) credibility is judged **for a specific intended use**, not in general; (2) required rigour scales with the consequence of a wrong decision; (3) results must be reported with their uncertainty, sensitivity, limitations and pedigree. NASA-STD-7009 is the most operational of them, with eight credibility factors and mandatory reporting items.

### Cited Findings

**DoD VV&A**
- DoDI 5000.61 (updated 17 September 2024) defines accreditation as "the official certification that a model, simulation, or distributed simulation is acceptable for use for a specific purpose". Required documentation covers: date and responsible party, model version, **intended use**, acceptability criteria, V&V activities, **data sources with date stamps and metadata**, summary of "capabilities, limitations, risks, potential impacts… and assumptions", and the accreditation decision — [DoDI 5000.61 (2024)](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/500061p.PDF)
- The 2024 DoDI 5000.61 explicitly adds **uncertainty quantification** as amplifying information for accreditation, "whether due to inherent variability or lack of knowledge". This is the aleatory/epistemic distinction. It also adds maturity and confidence assessments (use history, pedigree) — [DoDI 5000.61 (2024)](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/500061p.PDF)
- MIL-STD-3022 provides templates for four core documents: V&V Plan, V&V Report, Accreditation Plan and Accreditation Report. The 2025 DoD M&S for T&E Guidebook encourages producing equivalent information through digital or model-based means rather than documents. Its validation step: "determine differences between the model and real-world data for acceptability criteria of each response variable using appropriate statistical methods" — [DoD M&S for T&E Guidebook 2025](https://www.cto.mil/wp-content/uploads/2025/08/MS-TE-Guidebook-May-2025-1.pdf)
- Army DA PAM 5-11 (May 2025): models accredited for a class of applications "must be accredited for each intended use". The V&V Report documents "M&S assumptions, capabilities, limitations, risks, and impacts" — [DA PAM 5-11](https://armypubs.army.mil/epubs/DR_pubs/DR_a/ARN42194-PAM_5-11-000-WEB-1.pdf)
- The NAVAIR approach uses risk-based accreditation with 10 M&S characteristics in three categories: capability, accuracy and usability. The accreditor can accept residual risk, require workarounds, or refuse accreditation — [DSIAC 2024](https://dsiac.dtic.mil/articles/what-makes-a-simulation-credible-cost-effective-vva-in-the-systems-engineering-process)

**NASA-STD-7009**
- NASA-STD-7009B (March 2024) has the purpose "to reduce the risks associated with M&S-influenced decisions". 7009B restructures credibility assessments across the development and use phases. Recommended practices cover input pedigree, V&V, uncertainty characterisation and sensitivity analysis — [NASA-STD-7009B](https://standards.nasa.gov/sites/default/files/standards/NASA/B/1/NASA-STD-7009B-Final-3-5-2024.pdf); [NASA standards page](https://standards.nasa.gov/standard/NASA/NASA-STD-7009)
- The eight credibility factors are: Data Pedigree, Verification, Validation, Input Pedigree, Uncertainty Characterization, Results Robustness, M&S History, and M&S Process/Product Management. Results must be reported with a criticality assessment, caveats, uncertainty, credibility assessment, risk assessment and documentation — [NASA KSC M&S FAQ](https://public.ksc.nasa.gov/MnS/FAQ)
- 7009A requirements, from the handbook:
  - [M&S 30] document the extent and results of sensitivity analyses
  - [M&S 31] assess credibility for each factor
  - set sufficiency thresholds for each factor
  - document "physical processes, effects, scenarios, or environments **not** considered" in uncertainty characterisation

  [NASA-HDBK-7009A](https://standards.nasa.gov/sites/default/files/standards/NASA/A/0/nasa-hdbk-7009a.pdf)

**ASME V&V 40**
- ASME V&V 40-2018 is a risk-informed credibility framework. It starts with a question of interest and a context of use, then sets model risk from **model influence × decision consequence**, then credibility goals over 13 credibility factors. ASME says it is general enough for other disciplines. It is not a step-by-step or quantitative method — [ASME V&V 40](https://www.asme.org/codes-standards/find-codes-standards/assessing-credibility-of-computational-modeling-through-verification-and-validation-application-to-medical-devices); [Springer overview](https://link.springer.com/chapter/10.1007/978-3-032-09180-2_5)

**Oberkampf / Roy / Trucano (V&V science)**
- Verification "is the assessment of the accuracy of the solution to a computational model"; validation "is the assessment of the accuracy of a computational simulation by comparison with experimental data". A validation metric should reflect experimental replication, and should propagate both random and lack-of-knowledge uncertainty nondeterministically. The "ineffective" end of the spectrum is "the 'view-graph norm'" — [Oberkampf, Trucano & Hirsch, SAND 2003](https://www.osti.gov/servlets/purl/918370)

**UK MOD / Dstl / HMT**
- The HM Treasury AQuA Book (2025 update) says quality assurance must include verification ("error-free and satisfies its specification") and validation ("fit for the purpose"). Uncertainty is inherent in inputs and outputs. Senior leaders must create a culture of proportionate uncertainty handling, and decision-makers must challenge analysts — [AQuA Book](https://www.gov.uk/guidance/the-aqua-book)
- The NAO (2023) cites the AQuA Book: "if the impact of uncertainty on outcomes is not analysed explicitly, it will be done implicitly when decisions are made". It recommends qualitative description and scenario planning where likelihoods are unknown — [NAO Managing Uncertainty 2023](https://www.nao.org.uk/wp-content/uploads/2023/08/Good-practice-guide-Managing-uncertainty.pdf)
- The Dstl "Evidence Framework" (2019) judges whether a wargame or model is fit for purpose. It scores evidence quality (comprehensiveness and similar criteria) from "further evidence is likely to change the findings" up to "beyond reasonable doubt", to "set 'limits' on findings" and avoid gold-plating — [Dstl Evidence Framework](http://www.professionalwargaming.co.uk/EFAApproach.pdf)
- The UK MOD Wargaming Handbook (2017) classifies adjudication as free, rigid, semi-rigid or consensual. It warns that adjudicators must not become "a 'dominant player'" — [MOD Wargaming Handbook](https://assets.publishing.service.gov.uk/media/5a82e90d40f0b6230269d575/doctrine_uk_wargaming_handbook.pdf). The French CICDE handbook adds that stochastic mechanisms help avoid adjudication "subject to cognitive, cultural or confirmation bias" — [CICDE Wargaming Handbook 2024](https://www.professionalwargaming.co.uk/CICDE-WargamingHandbook-V1.4.pdf)

### Inferences
- For the naval model, a lightweight MIL-STD-3022-style package is achievable: intended use, acceptability criteria, input pedigree table with dates, V&V evidence, limitations. A NASA-7009-style factor table, with self-assessed levels for each of the 8 factors, would also make credibility explicit.
- ASME V&V 40's "model influence × consequence" logic suggests that a public or educational naval Monte Carlo needs less rigour than one informing procurement. The intended use should be stated up front.

### Gaps
- I did not retrieve the exact NASA-STD-7009 Credibility Assessment Scale level definitions (0–4) for each factor. The full standard PDF would be needed.
- No dedicated Dstl published guide on uncertainty in operational analysis was found. Only the Evidence Framework, wargaming handbooks and the cross-government AQuA/Uncertainty Toolkit were found.

---

## Q4. Known failures where models misled decisions, and the lessons

### Takeaway
The recurring failure modes are: (1) adjudication or scripting that overrides model outcomes (Millennium Challenge 2002); (2) metrics that are measurable but do not capture what matters (McNamara-era systems analysis in Vietnam); (3) thin-tailed or Gaussian dependence assumptions, and single-number risk summaries treated as worst cases (2008 VaR and the Gaussian copula); (4) un-modelled secondary perils and bad exposure data (Katrina catastrophe models); (5) incomplete risk scope (NASA JCL excluding external risks). In most cases the warnings were known in advance.

### Cited Findings

**Millennium Challenge 2002 (adjudication / scripting)**
- MC02 cost $250M. The Red force under Van Riper used commercial ships and radio-silent aircraft and sank 19 US ships, including the carrier, in about 10 minutes. JFCOM paused the game, "refloated" the ships and constrained enemy tactics — [Washington Post 2024](https://www.washingtonpost.com/investigations/2024/10/30/usa-war-military-money-report); [Spokesman-Review reprint](https://www.spokesman.com/stories/2024/oct/30/how-the-us-military-lost-a-250-million-war-game-in)
- Van Riper's declassified after-action report:
  - An SME judged that a number of Blue ships were lost. JECG adjudication instead ruled that "only 4 Blue ships were destroyed".
  - "Previously unrecognized modeling and simulation federation limitations" meant Blue missiles could not shoot down air-launched enemy missiles, and the SME had to re-evaluate.
  - His conclusion: "the MC-02 scenario was 'scripted'… The result was preordained."

  [Van Riper report, NSArchive](https://nsarchive.gwu.edu/sites/default/files/2024-11/2002-08-12-Opposition-Force-Senior-Mentor's-Observations-of-Millennium-Challenge.pdf)
- JFCOM's own 752-page report admitted that "OPFOR free-play was eventually constrained to the point where the end state was scripted", ensuring a Blue victory — [War on the Rocks](https://warontherocks.com/millennium-challenge-the-real-story-of-a-corrupted-military-exercise-and-its-legacy). The official report also claimed the experimental concepts "greatly enhanced" warfighting ability — [MC02 Experiment Report](https://www.esd.whs.mil/Portals/54/Documents/FOID/Reading%20Room/Joint_Staff/12-F-0344-Millennium-Challenge-2002-Experiment-Report.pdf)
- JFCOM commander Kernan defended the decision by distinguishing "an experiment versus an exercise" — [DoD transcript, GlobalSecurity](https://www.globalsecurity.org/military/library/news/2002/09/mil-020917-dod01b.htm)

**McNamara-era systems analysis**
- USNI Proceedings (1985): the systems-analysis mindset led McNamara to frame Vietnam as "making the costs exceed the benefits" instead of attacking the enemy's will. Quantitative analysis "tends to stifle innovation and reinforce an 'attrition' style of warfare". Body counts and the hamlet evaluation system were harmful examples, while WWII convoy and ASW analysis were helpful ones — [USNI Proceedings 1985](https://www.usni.org/magazines/proceedings/1985/november/how-much-enough)
- The American Academy of Actuaries case study: McNamara "accepted the story at face value without sufficiently challenging either the data or the conclusions" — [Actuary.org](https://actuary.org/article/data-disasters-learning-from-history-case-studies-in-analytic-decision-making)
- Navy officers' account of Enthoven's Systems Analysis Office (the pilots-per-seat and aircraft-per-carrier disputes) — [USNI Proceedings 2022](https://www.usni.org/magazines/proceedings/2022/june/whiz-kids-and-chiefs)

**2008 financial crisis: VaR and the Gaussian copula**
- VaR relied on recent history, so calm periods understated risk. Traders gamed it by hiding tail risk — [Actuary.org](https://actuary.org/article/data-disasters-learning-from-history-case-studies-in-analytic-decision-making)
- VaR "quickly became thought of as an actual 'worst-case' bound". It encouraged trades that "pay off 99% of the time" but fail in ignored scenarios. Pullen's conclusion is that approaches that oversimplify risk "are worse than useless since they are so likely to be abused" — [Pullen, ION GNSS 2009](https://web.stanford.edu/group/scpnt/gpslab/pubs/papers/Pullen_IONGNSS_2009.pdf)
- The Gaussian copula has no tail dependence: defaults become independent as their size grows, so it under-models default clustering. Donnelly and Embrechts recommend using it alongside models that capture extremes — [Donnelly & Embrechts 2010](https://people.math.ethz.ch/~embrecht/ftp/CD_PE_devil_Jan10.pdf)
- Shreve (2009): "The sensitivity of the model to the correlation assumption was well known"; stress testing may have stopped "because the Gaussian copula model could not pass the tests" — [Shreve, CMU](http://www.math.cmu.edu/~shreve/ModelRisk.pdf)
- Duffie warned banks that the copula "was not suitable for use in risk management or valuation". He also showed that inconsistent correlation parameters across tranches signalled model invalidity — [Wharton WIFPR](https://wifpr.wharton.upenn.edu/wp-content/uploads/2021/07/15-01.pdf)
- Counterpoint: a CBS thesis found that switching to a Student-t copula did not materially improve tranche pricing. Its conclusion was that input *assumptions* mattered more than the copula choice — [CBS thesis 2017](https://research.cbs.dk/files/59763158/346456_Thesis_upload.pdf)
- MacKenzie and Spears: Gaussian copulas required Monte Carlo in practice and remained "the canonical way" of modelling CDO correlation — [MacKenzie & Spears](https://www.pure.ed.ac.uk/ws/files/15459604/Formula_final2.pdf)
- Defence cost analysts imported this lesson. MDA's Christian Smart argues that reliance on correlation alone, which is linear dependence, "bears some of the blame" for average cost growth of about 50% in DoD and NASA development programmes. He recommends copulas — [Smart, "Beyond Correlation"](https://www.iceaaonline.com/wp-content/uploads/2015/06/RI11-Paper-Smart-Beyond-Correlation.pdf)

**Catastrophe models (Katrina)**
- Katrina cost insurers over $41B. Initial model estimates identified about a quarter of that. The models underestimated surge and flood damage and assumed buildings met code — [Marsh 2015](https://www.marsh.com/content/dam/marsh/Documents/PDF/US-en/A%20Decade%20of%20Advances%20In%20Catastrophe%20Modeling%20and%20Risk%20Financing-10-2015.pdf). Some insurers' actual losses were "more than 10 times" modelled, partly because of poor exposure data — [Marsh 2015 Katrina](https://www.marsh.com/content/dam/marsh/Documents/PDF/US-en/10%20Years%20After%20Hurricane%20Katrina-08032015.pdf)
- Both AIR and RMS underestimated Katrina, Ike and Sandy, where losses came from "areas that are not modelled or well understood" — [JLT Re via NAIC](https://content.naic.org/sites/default/files/inline-files/cipr_topic_catastrophe_models_JLTRe.pdf)
- The 2011 RMS v11 model change raised the modelled hurricane AAL by about 50% in Louisiana and 76–89% in Texas. About 59% of the 1-in-100 change came from medium-term rate assumptions. This shows epistemic model uncertainty dwarfing sampling noise — [Louisiana LPCIC minutes 2011](https://wwwcfprd.doa.louisiana.gov/boardsAndCommissions/MeetingMinutes/510_LPCICMinutes04-14-11.pdf); [Lloyd's v11 validation](https://assets.lloyds.com/assets/pdf-model-validation-validation-of-external-catmodels-illustrative-example-for-us-windstorm/1/pdf-model-validation-Validation-of-External-CatModels-illustrative-example-for-US-Windstorm.pdf); [Lloyd's Y4507](https://assets.lloyds.com/assets/y4507/1/Y4507.pdf)

**NASA JCL scope failures** — see Q1: external risks routinely omitted; JWST rebaselined at 66% JCL and still grew 95% — [NASA OIG CT-18-002](https://oig.nasa.gov/wp-content/uploads/2024/02/CT-18-002.pdf); [GAO-20-405](https://www.gao.gov/assets/gao-20-405.pdf)

### Inferences
Lessons for the naval model:
- **(a)** Never override stochastic outcomes ad hoc. If adjudication rules exist, such as a "leaker" ruling, encode them as explicit, documented model logic, and report runs with and without them.
- **(b)** Check for MC02-style federation gaps. In particular, verify that every interaction class the scenario needs is represented: air-launched as well as surface-launched ASMs, decoys and soft-kill, and unconventional launch platforms.
- **(c)** Do not let P(kill) or expected losses become the sole metric. Report tail metrics (P95/P99 losses, conditional expected loss beyond P90), analogous to Expected Shortfall.
- **(d)** Model common-cause dependence, such as degraded radar in a sea state or EW affecting all interceptors at once. Do not treat interceptor shots as independent Bernoulli trials, because independence produces exactly the thin-tail failure seen with the Gaussian copula.
- **(e)** State explicitly what is not modelled, as NASA-7009 requires and as Katrina showed.

### Gaps
- No quantitative source was found on how far Vietnam-era systems-analysis estimates were off. The critiques are qualitative.
- The MC02 numbers vary by source (16 vs 19 ships). Van Riper's own declassified report is partially illegible in the OCR excerpt. The Post and Spokesman-Review report 19 ships.

---

## Q5. How practitioners communicate Monte Carlo results to decision-makers

### Takeaway
Effective practice leads with the decision-relevant probability: the confidence of meeting a target, or the probability of exceeding a threshold. It shows a range or S-curve rather than a point estimate, rounds to avoid spurious precision, and uses sensitivity (tornado) charts to explain *why* the range is wide. It front-loads the two or three caveats that matter most, and it says explicitly when important uncertainties are *not* in the quantified range. Verbal probability terms need a fixed numeric lexicon (ICD 203).

### Cited Findings
- GAO/NASA S-curve practice: show the cumulative distribution, mark the probability of the point estimate, let the decision-maker pick the confidence level, and derive contingency from the difference — [GAO-20-195G](https://www.gao.gov/assets/gao-20-195g.pdf). NASA adds the JCL scatter plot with movable cost/date crosshairs — [NASA 2018](https://ntrs.nasa.gov/api/citations/20180003513/downloads/20180003513.pdf). NASA also says a single expected cost "may mislead the trade team by not revealing the potential for overruns" — [NASA CEH v4](https://www.nasa.gov/wp-content/uploads/2020/11/263676main_2008-nasa-cost-handbook-final_v6.pdf)
- GAO: best-practice models let sensitivity analyses run "without altering the model". Schedule slip should always be modelled and reported. Analysts should beware optimistic technology forecasts — [GAO Cost Guide: Assumptions, Sensitivity, Risk](https://gaoinnovations.gov/cost-guide/assumptions-sensitivity-and-risk-analysis.html)
- UK Government Uncertainty Toolkit:
  - "Do not present a range with incomplete coverage as final analysis if you know that there are substantial uncertainties that are not accounted for"
  - "If little is quantified, then it may be better to present no quantification at all"
  - Front-load two or three caveats and explain what they mean for the decision
  - Round to avoid spurious accuracy ("perhaps 40% rather than 38.7%")
  - Prefer ranges ("between 1,200 and 1,800" rather than "1,500")

  [Uncertainty Toolkit ch.6](https://analystsuncertaintytoolkit.github.io/UncertaintyWeb/chapter_6.html); [ch.4](https://rosiea1.github.io/UncertaintyWeb/chapter_4.html)
- The same toolkit says tornado diagrams show the *sources* of uncertainty. Because they vary one factor at a time, they "can be misleading in complex models", for example when a bottleneck moves — [Uncertainty Toolkit ch.6](https://analystsuncertaintytoolkit.github.io/UncertaintyWeb/chapter_6.html)
- NOAA: present uncertainty in the middle of the message, leading with what is known. Numbers tied to a decision threshold improved decisions in experiments. People misread concepts such as "100-year flood" — [NOAA Risk Communication Guide 2019](https://www.noaa.gov/sites/default/files/2022-08/Natural_Hazard_Risk_Communication_Practical_Guide.pdf). The National Research Council recommends maps or plots of 10/50/90% exceedance values and a "measuring stick" for evaluating forecasts — [NRC 2006](https://www.nationalacademies.org/read/11699/chapter/6)
- Intelligence lexicon:
  - Sherman Kent found that analysts read "serious possibility" as anything from 20% to 80%. This led to words of estimative probability.
  - ICD 203 ranges: almost no chance 1–5%; very unlikely 5–20%; unlikely 20–45%; roughly even 45–55%; likely 55–80%; very likely 80–95%; almost certain 95–99%.
  - The NATO AJP-2.1 bands differ: <10, 10–40, 40–60, 60–90, >90%.

  [NATO STO MP-SAS-OCS-ORA-2019](https://publications.sto.nato.int/publications/STO%20Meeting%20Proceedings/STO-MP-SAS-OCS-ORA-2019/MP-SAS-OCS-ORA-2019-M-02-1.pdf); [RAND PE-A3490-2](https://www.rand.org/content/dam/rand/pubs/perspectives/PEA3400/PEA3490-2/RAND_PEA3490-2.pdf)
- Duke et al. (2024), from experiments with 275, 796 and 510 participants: adding numeric ranges or a lexicon improved decision-makers' reading of probability phrases, but *not* of confidence levels. Telling them the *source* of the analyst's uncertainty improved the link between confidence and operational approval decisions — [Duke et al., J. Behav. Decis. Making 2024](https://onlinelibrary.wiley.com/doi/10.1002/bdm.2364)
- In catastrophe insurance, communication centres on the EP curve, AAL and specific return periods (1-in-100, 1-in-200), plus deterministic Realistic Disaster Scenarios as narrative anchors — [NAIC](https://content.naic.org/cipr-topics/catastrophe-models-property); [Cat Modelling Good Practice](https://www.catriskcredentials.org/wp-content/uploads/2025/03/Industry-Good-Practice-for-CAT-modelling-under-SII1-1.pdf)

### Inferences
- For a naval briefing, a defensible format would have four parts:
  1. A headline probability against a decision threshold, e.g. "P(carrier mission-killed) ≈ 15–25%".
  2. An S-curve or exceedance curve of ships lost or leakers, marked at P10/P50/P90.
  3. A tornado or Sobol bar chart of the top drivers.
  4. Two or three front-loaded "not modelled" caveats, with verbal terms tied to ICD 203 bands.
- Where epistemic uncertainty dominates (unknown Pk of a new ASM), show a p-box or a family of S-curves rather than a single curve (see Q6).

### Gaps
- I found no empirical study of how naval or defence decision-makers specifically interpret Monte Carlo outputs. The evidence is from intelligence, weather and cost domains.
- Good Judgment Project / IARPA ACE calibration evidence was not retrieved in this pass.

---

## Q6. Transferable methodological best practices for a naval combat Monte Carlo model

### Takeaway
The evidence supports five core practices:
1. Separate epistemic uncertainty (unknown Pk, unknown enemy doctrine) from aleatory uncertainty (shot-by-shot randomness) with nested two-loop Monte Carlo and p-boxes.
2. Run global sensitivity analysis (Sobol, PRCC or space-filling designs), not one-at-a-time.
3. Model dependence explicitly. Ignoring correlation can understate spread by tens of percent.
4. Replicate enough to report percentile confidence intervals.
5. Document intended use, input pedigree and un-modelled effects in a VV&A-style package.

### Cited Findings

**Epistemic vs aleatory: nested (two-loop) Monte Carlo**
- Roy and Oberkampf (2011) represent epistemic uncertainty as intervals and aleatory uncertainty as probability distributions. For each outer-loop epistemic sample, aleatory uncertainty is propagated to give one CDF. The envelope of the M CDFs forms a **p-box**, which "expresses both epistemic and aleatory uncertainty in a way that does not confound the two". The result is an interval-valued probability — [Roy & Oberkampf, CMAME 2011](http://ftp.demec.ufpr.br/disciplinas/TM798/Artigos_seminarios/roy_oberkampf_2011-verification.pdf)
- NASA's 2025 UQ course sets out the double-loop algorithm: outer loop i = 1..M samples the epistemic parameter from an interval; inner loop j = 1..N samples aleatory inputs; build a CDF for each i; take the min/max envelope. It contrasts this with Bayesian treatment, which puts probability distributions on epistemic inputs and runs a single loop — [NASA NESC Intro to UQ 2025](https://ntrs.nasa.gov/api/citations/20250006412/downloads/NESC_Academy_Intro_to_UQ_2025-06-25.pdf); [NASA UQ perspective 2024](https://ntrs.nasa.gov/api/citations/20240007433/downloads/boeing_uq.pdf)
- A common classification rule: aleatory if the quantity "has a measurable frequency of occurrence", epistemic if it is a single occurrence — [NASA UQ perspective 2024](https://ntrs.nasa.gov/api/citations/20240007433/downloads/boeing_uq.pdf)
- Mahadevan describes up to three loops (distribution type, then parameters, then values) and proposes flattening them with an auxiliary variable — [Riedmaier et al., Arch. Comput. Methods Eng. 2020](https://link.springer.com/article/10.1007/s11831-020-09473-7)
- Parametric p-boxes give "a clear separation of aleatory and epistemic uncertainty": the distribution family is aleatory and the parameter intervals are epistemic — [Zhang 2020, Math. Probl. Eng.](https://onlinelibrary.wiley.com/doi/10.1155/2020/6068203)

**Sensitivity analysis**
- Saltelli et al. (2019) found that 34% of highly cited papers used one-at-a-time SA, and that "up to 65%" rely on inadequate methods. Uncertainty analysis was "unclear/absent" in 72%. As a result, "uncertainty is generally underestimated and sensitivity is wrongly estimated" — [Saltelli et al., Env. Modelling & Software 2019](https://www.sciencedirect.com/science/article/pii/S1364815218302822)
- Saltelli (2006): for a scalar output, variance-based measures are "model free (also works for non-monotonic, non-additive models)" and reduce to standardised regression coefficients for linear models. OAT is justified only for linear models. PRCC is cited as an appropriate correlation/regression-based global method — [Saltelli et al., Sensitivity analysis practices](https://www.andreasaltelli.eu/file/repository/Sensitivity_analysis_practices.pdf)
- Sobol indices capture interaction effects and allow factor subsets, but they require independent inputs and "vast numbers of model runs", or an emulator — [arXiv 2506.11471 review](https://arxiv.org/html/2506.11471)
- Teaching checklist from Tarantola et al. (Risk Analysis 2026):
  - explore globally, not OAT
  - sample structures and problem framings, not just parameters
  - never run the model just once, and use a Monte Carlo driver during model building to find bugs
  - do not vary every factor by the same fixed percentage
  - explain results in plain English

  [Tarantola et al., Risk Analysis 2026](https://onlinelibrary.wiley.com/doi/10.1111/risa.70242?af=R)
- Defence data farming practice:
  - Nearly orthogonal Latin hypercubes (NOLH) handle up to 29 factors in 257 design points, with maximum pairwise correlation <0.05. Larger designs reach 100 factors in 512 points. A 29-factor 2^29 factorial would take "over 17 years" at one second per run.
  - NOAB designs cover mixed discrete and continuous factors.
  - "A design that ignores factors simply to reduce the number of design points is bad."

  [Sanchez, Sánchez & Wan, WSC 2018](https://www.informs-sim.org/wsc18papers/includes/files/022.pdf); [Data Farming: Meanings and Methods, NPS 2022](https://calhoun.nps.edu/server/api/core/bitstreams/746200ab-3291-4554-b4f2-dc14c5890349/content); [Hernandez, Lucas & Carlyle 2012](https://faculty.nps.edu/mcarlyle/docs/hernandezLucasCarlyleTOMACS2012.pdf)
- Crossing a decision-factor design with a noise-factor design allows "apples to apples" comparison of options across uncertainty — [Sanchez, WSC 2014](https://informs-sim.org/wsc14papers/includes/files/072.pdf)
- FOI (Sweden) found a Latin hypercube (NONB) design more robust than A* or genetic-algorithm searches for simulating military operational plans — [FOI, Schubert & Hörling](https://foi.se/download/18.7fd35d7f166c56ebe0bffb4/1542623689557/A-comparative-study-between_FOI-S--4828--SE.pdf)

**Correlated inputs**
- GAO: "Correlation should never be ignored". Ignoring it will "understate the spread… resulting in a false sense of confidence" — [GAO-20-195G](https://www.gao.gov/assets/gao-20-195g.pdf). NASA: "assuming a correlation factor of zero is still a correlation assumption" — [NASA CEH App. J](https://www.nasa.gov/wp-content/uploads/2020/11/ceh_appj.pdf)
- The DoD/NASA Joint Agency CSRUH recommends a **default correlation of 0.3**. In its five-element example, ignoring a 0.3 correlation understated the total standard deviation by 46% — [JA CSRUH](https://mosaicprojects.com.au/PDF-Gen/CSRUH.pdf)
- Further evidence on default correlations:
  - 30 elements assumed independent at a true correlation of 0.2 understates σ by about 60% ([ICEAA Advanced Cost Risk](http://www.iceaaonline.com/wp-content/uploads/2015/06/CEA-05-Risk-Analysis-Advanced.pdf))
  - Smart's error-minimising "robust" default is higher, around 0.6 ([Smart 2013](https://www.iceaaonline.com/wp-content/uploads/2017/09/R2-9_Paper_RobustDefaultCorrelationForCostRiskAnalysis_Smart.pdf))
  - Aerospace pairwise correlations are typically 0.3–0.6 ([NASA CEH App. G](https://www3.nasa.gov/sites/default/files/files/CEH_AppG.pdf))
- Modelling shared **risk drivers** (one random factor applied to many elements) induces correlation naturally and avoids estimating pairwise matrices — [GAO-20-195G](https://www.gao.gov/assets/gao-20-195g.pdf); [AACE 57R-09](https://web.aacei.org/docs/default-source/toc/toc_57r-09.pdf)
- Beyond linear correlation, tail dependence needs copulas, for example the Gumbel or t copula — [Donnelly & Embrechts](https://people.math.ethz.ch/~embrecht/ftp/CD_PE_devil_Jan10.pdf); [Smart, Beyond Correlation](https://www.iceaaonline.com/wp-content/uploads/2015/06/RI11-Paper-Smart-Beyond-Correlation.pdf)

**Garbage-in / data pedigree / scope**
- GAO: poorly executed or low-quality-data risk analysis gives management "a false sense of security". Focusing only on the risks the programme office cares about biases results — [GAO-20-195G](https://www.gao.gov/assets/gao-20-195g.pdf)
- DoDI 5000.61 requires data sources with date stamps and metadata. NASA-7009 lists data and input pedigree as credibility factors — [DoDI 5000.61](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/500061p.PDF); [NASA KSC](https://public.ksc.nasa.gov/MnS/FAQ)
- Choose distributions that are open-ended (lognormal or Weibull) rather than triangular for cost — [NAOCON correlation overview](https://www.naocon.org/wp-content/uploads/An-Overview-of-Correlation.pdf)

### Inferences
These are my synthesis for the naval model and are not individually sourced.
- **Two-loop design.** Outer loop: epistemic parameters such as ASM Pk against a given ship class, SAM Pk, seeker ECM susceptibility, enemy salvo size and doctrine, sampled as intervals (Latin hypercube or NOLH). Inner loop: aleatory per-engagement draws, with N in the thousands. Report a p-box (an envelope of S-curves) for key outputs, plus the epistemic-driver ranking from Sobol or PRCC on the outer loop.
- **Dependence.** Use shared random factors for sea state, EW environment, crew readiness and sensor degradation, which affect all shots in a salvo. This creates realistic clustering of leakers, the analogue of default clustering. Test sensitivity to the dependence assumption, e.g. independent vs ρ = 0.3 vs ρ = 0.6.
- **Reporting.** Report P10/P50/P90 with the direction of the convention stated, a tail metric (mean losses in the worst 5% of runs), the probability of magazine exhaustion, and Monte Carlo standard error or bootstrap confidence intervals on each reported percentile.
- **Validation.** Before any naval historical comparison, cross-check against closed-form results: Hughes/Armstrong means and variances ([Armstrong 2005](https://pubsonline.informs.org/doi/10.1287/opre.1040.0195)) and the RAND layered-defence formula ([RAND MR-390](https://www.rand.org/content/dam/rand/pubs/monograph_reports/2005/RAND_MR390.pdf)). This is code verification in Oberkampf's sense.
- **No ad hoc overrides.** Record every scenario rule. Run "Red free play" variants, the MC02 lesson.

### Gaps
- I did not retrieve explicit guidance on Monte Carlo sample size or convergence (e.g. how many iterations a given percentile precision needs) from a defence or NASA standard. The only defence examples are the 500 replications per design point in the NPS thesis and the RAND 100 × 64 runs.
- I did not retrieve Marino et al. (2008) on the PRCC/eFAST methodology. PRCC is only mentioned via Saltelli 2006.
- I did not find published guidance specific to sensitivity analysis on *categorical* doctrine choices (e.g. shoot-look-shoot vs shoot-shoot-look) beyond the NOAB designs.
