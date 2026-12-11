# How professional OR models and commercial/hobby wargames model anti-ship missile combat (benchmarks for a Monte Carlo naval missile model)

Note on access: direct fetches of some hosts (e.g. chinaselectcommittee.house.gov, naval.com.br) were blocked in this session; content was retrieved through a search/extract service instead. RAND, Dstl and CNA primary documents on naval missile adjudication were not retrieved — see Gaps.

## 1. Professional / military models: Hughes salvo model, Armstrong stochastic salvo model, Lanchester, NSS, STORM, JTLS, CSIS Taiwan wargame

### Takeaway
Professional practice runs from closed-form aggregate models to stochastic campaign simulations. At one end are Hughes's deterministic salvo equations and Armstrong's stochastic version. At the other are stochastic entity- and campaign-level simulations (NSS, STORM, JTLS) run as many Monte Carlo replications. The best-documented public benchmark for an ASCM "hit chain" is the CSIS 2023 Taiwan wargame. It multiplies a published chain of probabilities: launch failure 15%, interceptor Pk 0.7 per shot with two shots per missile, terminal hard/soft-kill 70%, terminal guidance miss 10%, plus two 5% "fat tails". The result is compressed into a d20 leaker table.

### Cited Findings
**Hughes salvo model (deterministic)**
- Hughes published the salvo model in 1995 (Naval Research Logistics) to compare the military worth of warship capabilities. Its conclusions: combat becomes unstable as combat power grows relative to survivability, and weak staying power is the likely root cause of instability. — [Hughes 1995, NRL](https://onlinelibrary.wiley.com/doi/abs/10.1002/1520-6750(199503)42:2%3C267::AID-NAV3220420209%3E3.0.CO;2-Y)
- Basic form: ΔB = (αA − b3·B)/b1. α is the number of well-aimed ASCMs per ship, b3 the number of missiles each defending ship eliminates, and b1 the hits needed to put a ship out of action (staying power). Losses are bounded at zero, so negative losses are not allowed. The expanded form adds scouting effectiveness σ (0–1) on offence and defender alertness τ (0–1) on defence: ΔB = (σA·a2·A − τB·b3·B)/b1. — [Naval War College Newport Paper 48 (2025), essays in memory of Hughes](https://digital-commons.usnwc.edu/cgi/viewcontent.cgi?params=%2Fcontext%2Fusnwc-newport-papers%2Farticle%2F1047%2F&path_info=NP48_Hughes_entire_pass06.pdf)
- The same Newport Paper notes that a3/b3 were originally "monolithic factors" for active and passive defence. Real ships have several layered systems with different ranges and Pk, plus fire-control-channel and magazine limits. Soft-kill decoys such as Nulka "do not have a linear effect against ASCMs/ASBMs". — [NWC Newport Paper 48](https://digital-commons.usnwc.edu/cgi/viewcontent.cgi?params=%2Fcontext%2Fusnwc-newport-papers%2Farticle%2F1047%2F&path_info=NP48_Hughes_entire_pass06.pdf)
- Model assumptions listed in an NPS thesis: good shots are uniformly distributed over the opposing force, and striking power is the sum of good shots. Hughes's own findings were that force-size advantage is the most significant factor and that an uncountered first strike often wins even against a superior force. — [NPS thesis "Using Hughes' Salvo model to examine ship characteristics"](https://calhoun.nps.edu/server/api/core/bitstreams/669bb166-b171-4ebe-b9b1-d8e2e5dd9bcd/content)
- Proceedings (1991) critique: in the model, a side that loses half its ships loses exactly half its defensive firepower. That holds for area/mutual defence but not for soft kill. Each missile targets one ship, so its chance of being decoyed does not depend on how many defending ships remain. — [USNI Proceedings, "Punching Combat's Equations", 1991](https://www.usni.org/magazines/proceedings/1991/july/punching-combats-equations)
- An NPS "Modified Salvo Model" makes striking power = salvo size × ASCM reliability × ASCM Ph and lets a share of accurate ASCMs "leak through" imperfect defences. It also defines defensive readiness τ with the example of INS Hanit (2006, C-802 hit). — [NPS thesis "An analysis of small navy tactics using a modified Hughes' Salvo Model"](https://calhoun.nps.edu/server/api/core/bitstreams/54bfc24b-804d-4ab5-984e-3532b59c0181/content)

**Armstrong stochastic salvo model**
- Armstrong (Operations Research 53(5), 2005) derives the mean and variance of surviving force strength and the probabilities of salvo outcomes, in forms simple enough for a spreadsheet. The deterministic and stochastic models give similar average survivors, but "this average by itself can be highly misleading with respect to the likely outcomes of the battle". — [Armstrong 2005, Operations Research](https://pubsonline.informs.org/doi/10.1287/opre.1040.0195)
- Parameters of the stochastic salvo model as used in a 2019 Winter Simulation Conference data-farming study: number of ASMs per ship per salvo; p_α, the probability that a single ASM strikes successfully (range 0.5–1.0); number of SAMs per ship per salvo; p_y, the probability that a single SAM intercepts (0.5–1.0); and losses per hit u = 1/w, modelled as Normal(mean 0.25–0.50, sd 0.1–0.2). Fourteen factors in all. — [WSC 2019, "A Data Farming Analysis of a Simulation of Armstrong's Stochastic Salvo Model"](https://www.informs-sim.org/wsc19papers/238.pdf)
- Verification: Armstrong compared the stochastic model with a Monte Carlo simulation across 486 scenarios. It performed well even for small battles and non-normal damage per missile. Accuracy fell when missiles were positively correlated rather than independent. — [Annals of Operations Research 2011](https://link.springer.com/content/pdf/10.1007/s10479-011-0889-0.pdf)
- Follow-up work covers how many targets a salvo should be spread over (Naval Research Logistics 54(1), 2007; measures are expected loss inflicted and probability of eliminating the enemy) and "The salvo combat model with area fire" (Naval Research Logistics 60(8), 2013). — [RePEc NRL 2007](https://econpapers.repec.org/RePEc:wly:navres:v:54:y:2007:i:1:p:66-77); [IDEAS citation list](https://ideas.repec.org/a/inm/oropre/v53y2005i5p830-841.html)
- The salvo model is a discrete-time "pulse" analogue of Lanchester's square law. ASCMs are fired in small numbers, each with a high Ph if not intercepted and a heavy warhead, so a pulse model fits better than continuous attrition. — [Wikipedia, Salvo combat model](https://en.wikipedia.org/wiki/Salvo_combat_model)

**Navy and joint simulations**
- Naval Simulation System (NSS): an object-oriented Monte Carlo simulation from the early 1990s for force employment and course-of-action analysis. Its focus is command and control: sensors, communication networks, fusion into a local tactical picture, and decisions based on that picture. In Fleet Battle Experiment Delta, Monte Carlo excursion runs varied attack assets and weapon Pk, and simulated operator performance was tuned to observed team data. — [CCRTS 1999, NSS support to Fleet Battle Experiments](http://www.dodccrp.org/events/1999_CCRTS/pdf_files/track_2/004steve.pdf)
- NSS has more than 1.3 million lines of code. Users include COMPACFLT, NAVAIR, NWDC, OPNAV N81, ONI and OSD CAPE. — [Metron, Navy SBIR success sheet (2013)](https://www.navysbir.com/success/docs/Metron_Revised1.pdf)
- STORM is OPNAV N81's primary campaign tool: a large stochastic campaign simulation producing gigabytes of output per replication. NPS work addressed how many replications to run (sequentially), verification and validation, and post-processing. — [WSC 2014, STORM extended abstract](https://informs-sim.org/wsc14papers/includes/files/440.pdf); [NPS thesis (Seymour), "Capturing the Full Potential of STORM"](https://calhoun.nps.edu/handle/10945/44000)
- NSWC Dahlgren and Carderock built a government STORM team for Future Surface Combatant Force studies. NUWC helped "calibrate and validate airborne weapons systems". — [NAVSEA news 2021](https://www.navsea.navy.mil/Media/News/Article/2523428/nswc-dahlgren-and-nswc-carderock-divisions-collaborate-to-develop-storm-analysi)
- JTLS-GO adjudication:
  - Air-to-air: stochastic, using pH and pK.
  - Surface-to-air: stochastic, using probability of engage (pE) and pK.
  - Surface-to-surface missiles and precision-guided munitions: stochastic, using pH/pK.
  - Area weapons: deterministic.
  - Land combat: deterministic Lanchester.
  — [JTLS-GO overview](https://jtlsgo.com/)
- An NPS thesis (1989) on the Enhanced Naval Warfare Gaming System cruise-missile model found that its salvo scatter routine "does not scatter them randomly". In the real world, the number of missiles acquiring a given target depends on ship spacing in the formation. — [NPS thesis, ENWGS release 2 cruise missile model validation](https://calhoun.nps.edu/server/api/core/bitstreams/530a3d45-0389-4e26-b302-88e618d2f8b2/content)

**CSIS "The First Battle of the Next War" (January 2023)**
- Rules came from the "method of history" and the "method of Pks". Probabilities of detection, hit and weapon effect come from historical or test data, or from subject-matter experts when nothing better exists. They can be aggregated into a cumulative Pk. The same rule set applied to every iteration. — [CSIS report (mirror PDF)](https://www.naval.com.br/blog/wp-content/uploads/2023/01/Wargaming-a-chinese-invasion-of-Taiwan.pdf)
- The ASCM chain:
  1. 15% of missiles fail to launch or malfunction (based on Desert Storm Tomahawk data).
  2. Each interceptor has a 70% chance of hitting; with two interceptors per supersonic ASCM, 91% are stopped.
  3. 10% suffer terminal-guidance failure (historically 8.7% of ASCMs missed undefended civilian targets).
  4. Terminal defence plus electronic warfare is 70% effective, "based on historic attacks against military ships without interceptors".
  5. Two fat tails are added: a 5% chance of a catastrophic attacker error (e.g. gross target-location error) and a 5% chance of a catastrophic defender error (e.g. no AEW overhead, or the crew does not react).
  — [CSIS report](https://www.naval.com.br/blog/wp-content/uploads/2023/01/Wargaming-a-chinese-invasion-of-Taiwan.pdf)
- Table 1 (per salvo of 25 supersonic ASCMs, roll d20):

  | d20 | Probability | Hits on the task force |
  |---|---|---|
  | 1–6 | 30% | 0 |
  | 7–13 | 35% | 1 |
  | 14–17 | 15% | 2 |
  | 18–19 | 10% | 3 |
  | 20 | 5% | Destroyed |

  Hits are assigned randomly among the ships in the group. In the worked example, 96 YJ-12s in four salvos produce 3 hits, one on each of two Arleigh Burkes and a Ticonderoga, and the group is "combat ineffective". — [CSIS report](https://www.naval.com.br/blog/wp-content/uploads/2023/01/Wargaming-a-chinese-invasion-of-Taiwan.pdf)
- Justification for the 0.70 single-shot Pk:
  - A Naval War College thesis cites 0.60–0.80 for SM-2.
  - The Missile Defense Agency record is 79 of 97 hit-to-kill attempts since 2001 (0.81).
  - SM-3 Ph is set somewhat higher and ESSM lower.
  - The base case yields only 5.6% (subsonic) and 7.4% (supersonic) of ASCMs hitting, against a historical 27% (34 hits from 124 missiles) on alert, defended ships.
  - An excursion sets 0.25 total Pk per anti-ship missile.
  — [CSIS report](https://www.naval.com.br/blog/wp-content/uploads/2023/01/Wargaming-a-chinese-invasion-of-Taiwan.pdf)
- CSIS presentation slide on data sources:
  1. Launch and transit failures: GAO on Desert Storm Tomahawks, CALCM data, civilian rockets.
  2. Interception: MDA Standard Missile tests, a RAND interception study, historical ASCM interception rates.
  3. Terminal guidance: TOW and AIM-9 success rates, ASCM hits on civilian ships.
  4. Damage: "plotting transferred energy of missiles vs. displacements of ships sunk by various munitions".

  The game used 125 pages of "Rules for Umpires" plus die rolls, combat results tables and computer programs. — [CSIS briefing to House China Select Committee](https://chinaselectcommittee.house.gov/sites/evo-subsites/selectcommitteeontheccp.house.gov/files/evo-media-document/CSIS%20Simulation%20Results.pdf)
- CSIS argued that "a table of probable outcomes is preferable to a deterministic result because of the fat-tailed nature of combat results". It ran 24 iterations with base and excursion scenarios, used the iterations to find sensitive parameters (e.g. JASSM-ER anti-ship capability), and warned against trusting test data uncritically: the AIM-9J was projected at 92% Ph and achieved 13% in Vietnam. — [CSIS report](https://www.naval.com.br/blog/wp-content/uploads/2023/01/Wargaming-a-chinese-invasion-of-Taiwan.pdf)

### Inferences
- CSIS's chain (launch reliability → per-interceptor Pk with shoot-shoot doctrine → terminal guidance → terminal hard/soft kill → fat-tail catastrophes) maps almost one-to-one onto a detection → salvo → point defence/ECM → hit pipeline. The 5% attacker and 5% defender "catastrophic error" tails are a cheap way to represent crew-quality and readiness failures (Sheffield, Moskva, Stark).
- Armstrong's results suggest the small Monte Carlo model should report outcome distributions, such as P(at least one ship out of action) and P(force eliminated), not just means. Its correlation finding suggests adding optional correlated failures, e.g. a shared targeting error that affects a whole salvo.

### Gaps
- No publicly available RAND, CNA or Dstl document giving specific naval ASCM adjudication tables was retrieved. The UK DMSO/Dstl use of Command PE is documented, but Dstl's internal naval models are not.
- The JICM naval model was not researched.
- No NSS or STORM numerical Pk tables are public. They are classified or study-specific.

## 2. Commercial/hobby: Harpoon (Larry Bond / Admiralty Trilogy) — damage points, Ph, point defence, ECM, criticals

### Takeaway
Harpoon pairs a deterministic damage-point (DP) pool, scaled to displacement, with stochastic d100/d20 critical hits whose fires and floods grow over time. ASCM hits come from a table that crosses the missile seeker's technology "generation" with the target's ECM/decoy generation and signature size. Its DP equations are public and calibrated against historical cases (USS Buchanan SINKEX, Eilat).

### Cited Findings
- Ship damage points depend on standard displacement:
  - 2006 standard: DP = 0.177 × Displ^0.80
  - 2012 standard: DP = 0.85 × Displ^0.667
  - Conversions: full load × 0.85, lightship × 1.13, GRT × 0.75.
  — [Admiralty Trilogy 2012 Standard DP Summary](https://admiraltytrilogy.com/cic/GameSupport/DP_Summary_25_Jun_14.pdf); [Harpoon V "America's Navy" Annex Z](https://files.spawningpool.net/docs/Tabletop%20Gamez/Vault%202.0/Vault2.0.-.TTRPG-Gamebooks/Harpoon%20V/Harpoon%20V%20-%20Americas%20Navy.pdf)
- DP modifiers:

  | Construction or type | Modifier |
  |---|---|
  | Merchant/civil | −50% |
  | Supertanker | −75% |
  | Merchant converted to warship | −35% |
  | Mercantile-standard warship, laid down before 1990 / from 1990 | −25% / −15% |
  | Titanium | +15% |
  | Glass-reinforced plastic (GRP) | −10% |
  | Aluminium superstructure | −15% |
  | Aluminium hull and superstructure | −25% |
  | Wood | −25% |
  | Submarine (submerged displacement) | −50% |
  | Hovercraft/SES | −30% |
  | Multihull | −25% |
  | National modifier | −10% |
  | Auxiliary/amphibious/minelayer | −25% |
  | Laid down before 1925 | −15% |

  Speed and capability thresholds sit at 25/50/75/90/100% of DP. Size classes: A >18,001 t; B 5,501–18,000 t; C 1,501–5,500 t; D 351–1,500 t; E 101–350 t; F 21–100 t; G ≤20 t. — [Harpoon V Annex Z](https://files.spawningpool.net/docs/Tabletop%20Gamez/Vault%202.0/Vault2.0.-.TTRPG-Gamebooks/Harpoon%20V/Harpoon%20V%20-%20Americas%20Navy.pdf)
- Weapon damage is computed from energy:
  - Missile DP = 0.5 × (Blast energy + Fragment energy + Residual-mass energy)^(1/3)
  - Blast energy = 0.6 × W × TE × 4132
  - Residual mass energy = ½ × 0.33 × missile weight × v²/1000
  - Fragment mass = case weight × 90% (AP), 70% (SAP) or 50% (HE)
  - Bombs and shells omit the residual-mass term.
  — [Harpoon V Annex Z](https://files.spawningpool.net/docs/Tabletop%20Gamez/Vault%202.0/Vault2.0.-.TTRPG-Gamebooks/Harpoon%20V/Harpoon%20V%20-%20Americas%20Navy.pdf); [ATG "Weapons Effects and Warship Vulnerability" (CW2006)](https://admiraltytrilogy.com/pdf/CW2006_Weapons_Effects_Brief_and_Warship_Vulnerability.pdf)
- Example values:
  - Harpoon 1C (520 kg, 221 kg warhead): 40 DP (was 45 in Harpoon 4).
  - P-700 Granit (7,000 kg, 750 kg warhead): 70 DP (was 125).
  - Hellfire: 5 DP. GBU-24: 58 DP.
  - Underwater contact damage: DP = 12.1 × (W×TE)^(1/3).
  - Underwater influence damage: DP = 7.6 × (W×TE)^(1/2); Mk48 = 177 DP.
  — [ATG CW2006](https://admiraltytrilogy.com/pdf/CW2006_Weapons_Effects_Brief_and_Warship_Vulnerability.pdf); [ATG DP Summary](https://admiraltytrilogy.com/cic/GameSupport/DP_Summary_25_Jun_14.pdf)
- Historical calibration:
  - USS Buchanan (3,570 t) has 169 DP under the new standard (105 under the old). Damage taken: 3 Hellfire (15) + 2 Harpoon (80) + 1 GBU-24 (58) = 153 DP, giving P(sink) of about 99%. This "can now explain USS Buchanan".
  - Eilat: 2 SS-N-2A hits give P(sink) = 91%, versus 55% under the Humphrey model, matching Soviet estimates of 1–2 P-15s to sink a destroyer.
  - ATG fitted a probability-of-sinking curve against fraction of DP: y = −2.3683x³ + 3.3839x² − 0.0292x + 0.0017 (R² = 0.9997).
  - ATG states that "many naval wargames use a combination of damage points (deterministic) and critical hits (stochastic)", and that "wargaming is best served by a hybrid approach".
  — [ATG "Staying Power" (CW2012)](https://admiraltytrilogy.com/pdf/CW2012_Staying_Power.pdf)
- Critical hits (Harpoon 4.1 expanded, d100, surface combatants):

  | d100 | Result |
  |---|---|
  | 01–30 | Weapon (sub-roll 26–30: magazine detonation) |
  | 31–50 | Sensor |
  | 51–55 | Minor flooding: 2% of original DP lost per 30-min turn |
  | 56–58 | Major flooding: 4% per turn, speed ≤15 kt |
  | 59–60 | Severe flooding: 6% per turn |

  Separate d10 fire table: minor 2%, major 4%, severe 6% of DP per turn. — [H4 Expanded Critical Hit Tables](https://admiraltytrilogy.com/cic/Harpoon/H4_Expanded_CH_Tables.pdf)
- Harpoon V critical hits: a d100 breakdown of each d20 column. A critical requires damage of at least 1% of the target's original DP. Light guns are limited to certain critical types. Armour must be penetrated for asterisked criticals. — [Harpoon V Expanded Critical Hit Tables (2026)](https://www.admiraltytrilogy.com/cic/Harpoon/H5_Expanded_Critical_Hit_Tables_20260301.pdf)
- The ASCM hit table is entered by the target's signature size (e.g. Small) and the ECM generation versus the missile seeker generation. Columns cover no countermeasures, jamming only, decoys only, and both, rolled on 1D100. Example: a 3rd-generation radar missile against a small ship with 2nd-generation decoys hits on 60%. Countermeasures are used automatically if fitted and are assumed to be employed correctly. A minimum 1% chance to hit always remains (in another example, a very small missile signature cut a SAM's chance to −5%, floored at 1%). — [Harpoon 4.1 rules, French edition (ATG)](http://www.admiraltytrilogy.com/cic/Harpoon/Harpoon4.1enFrancais.pdf)
- Harpoon 4 rated all weapons in technology generations 1–4 (Harpoon = generation 3), compared against target jamming/deception and signature. It also introduced the "3-second rule": an ASCM shot down within 3 seconds of impact still damages the target as an airburst. This is a community review, not the rulebook. — [TheMiniaturesPage review](http://theminiaturespage.com/rules/mod/harpoon.html)
- Harpoon 4.2 and V direction:
  - Point defence resolved in six 30-second impulses.
  - Engagement opportunities depend on approach geometry, SAM and ASCM speeds, reaction time and kill-assessment delay.
  - Crossing targets get fewer engagements and lower Ph.
  - SAM Ph depends on range.
  - Fire-control generation and director channels set the engagement rate.
  - Data links up to CEC are modelled.
  - Ship damage input came from Capt. Wayne Hughes.
  — [ATG "Harpoon 4.2 update" (2018)](https://www.admiraltytrilogy.com/pdf/Hist2018_Harpoon4.2_Update.pdf)
- Computer Harpoon (Harpoon 3 / Advanced Naval Warfare):
  - Point defence (chaff, flares, defensive ECM, CIWS, point-defence SAMs) fires automatically even under weapons-tight.
  - Offensive ECM cuts all radars in range by 75% (25% for phased arrays), adjusted by radar ECCM.
  - Defensive ECM lowers a radar-guided weapon's probability of kill.
  — [HarPlonk HQ Harpoon 3 FAQ](https://www.harplonkhq.com/Harpoon/FrequentlyAskedQuestions.htm)
- Harpoon Classic: ship DP derived from tonnage. Critical categories are weapon mounts, sensors, flooding, fire, engineering, bridge/CIC, rudder, flight deck, hangar, cargo, pressure hull, keel, sonar and aircraft. Fire and flooding can spread and destroy the unit. Aircraft have no DP; a hit kills them. — [Harpoon Classic 97 Operations Manual](https://shared.steamstatic.com/store_item_assets/steam/apps/3086120/manuals/OPMANUAL.PDF?t=1730786010)

### Inferences
- For a small model, Harpoon's DP = 0.85·D^0.667 (or 0.177·D^0.8) and its warhead-energy cube-root formula give a public, historically calibrated durability baseline. Fire and flooding as a percentage of DP per turn gives time-dependent loss, so a ship can sink hours later as Sheffield and Moskva did.
- The ATG P(sink | %DP) cubic is a ready-made smooth function to replace a hard "DP ≥ 100% = sunk" threshold.

### Gaps
- The full numerical Harpoon V ASCM hit table and point-defence tables were not retrieved; they are paid rulebooks. Only the worked example (60%) is cited.

## 3. Command: Modern Operations / Command Professional Edition (and other computer and board games)

### Takeaway
CMO/CPE resolves each weapon's endgame stochastically. Each weapon has a database base PH, modified multiplicatively (as of the 2026 update) for target speed/agility, crew proficiency, range, crossing angle and similar factors. Before that roll comes a separate point-defence/countermeasure stage (decoys, DECM, chaff), with a re-attack option for some weapons. Damage is component-based with DP, armour, and fire/flood meters. Command PE has a built-in Monte Carlo batch mode, is used by 25+ nations (including the UK DMSO/Dstl and US services), and has been examined on a Falklands vignette. Its makers explicitly did not claim that vignette validated the tool.

### Cited Findings
**CMO / Command PE mechanics**
- Guided missiles have a database base PH modified by the targeted platform. Logged example: a Sea Dart has base PH 70% against an A-4P. Nominal agility 3 is adjusted for altitude to 2.5, for "Regular" proficiency to 2, and for weight fraction to 1.63; the final agility modifier is −10%, giving final PH 60%. The roll of 71 was a miss. Gun example: 20 mm Oerlikon base Ph 0.3%, final 1%. — [Hagley et al., MODSIM 2021](https://mssanz.org.au/modsim2021/papers/M7/hagley.pdf)
- The Command PE manual (v2.4, 2024) describes a public override `Public.DisablePointDefence`. It disables "the entire point-defence sequence that transpires when a weapon is about to perform its endgame attack… The point-defence step includes decoys, DECM and expendables (e.g. chaff/flares)". `Public.AAW_WeaponPH` replaces the terminal anti-air engagement model with tabulated PH values from an Excel file. Further overrides cover endgame/impact calculations, sensor detections, kinematics and AI. — [Command PE User Manual (USMC University)](https://www.usmcu.edu/Portals/218/Krulak/Wargaming%20Directorate/Command%20PE%20User%20Manual.pdf?ver=suXVJOA2gk5qY7xvZESIKA%3D%3D)
- CMO manual:
  - Missile defence happens in steps: identification (timed by the OODA clock and proficiency), then hard kill, then countermeasures (chaff/DECM), "treated as a separate calculation before the dodge phase".
  - Whether DECM spoofs a weapon "depends on both random chance and the generations of both the DECM device and the seeker".
  - Automated point defence can ignore the OODA countdown.
  - Fire and flood meters grow over time; if either fills, the unit is destroyed regardless of DP.
  - Damage-control ability depends on crew proficiency and on how fast the ship is moving.
  - Weapon Release Authorization sets how many weapons go at each target, with a "missile defence value" in Harpoon-equivalents (2 for a small ship, up to 96 for a high-end Ticonderoga or Kirov) to avoid overkill.
  - Re-attack: weapons that are decoyed or fail the hit check can re-attack after a reliability check; the dud chance is ¼ of the original PoH.
  - Proficiency runs over five levels from Novice to Ace. Novice crews take twice the nominal OODA time. Proficiency affects reaction time, damage control and accuracy of unguided weapons.
  — [CMO Game Manual](https://ftp-us.matrixgames.com/pub/CommandModernOperations/CMO%20manual%20EBOOK.pdf); [CMO Manual Addendum](https://command.matrixgames.com/?page_id=2711)
- Mega-FAQ: rocket-powered SAM PH peaks at 50% of maximum range and falls to 50% of base PH at full range. Ramjet weapons keep full PH out to 75% of range and lose at most 25%. — [CMO Mega-FAQ](https://command.matrixgames.com/?page_id=2920)
- 2026 developer notes:
  - PH modifiers are now multiplicative rather than additive. Example: 90% × (1 − 0.6) = 36%, where additive subtraction gave 30%.
  - Platform component damage was reworked.
  - Impact angle and crossing target now factor into guided-weapon endgame: line-of-sight rate, interceptor agility, closing rate. ESSM degrades less than Sea Sparrow.
  - Slow air targets get a PH bonus of +10% below half and +20% below a quarter of the weapon's maximum target speed.
  — [Command: Modern Operations dev blog (Nov 2026)](https://command.matrixgames.com/); [May 2026 post](https://command.matrixgames.com/?m=202605)
- Monte Carlo and users: "Run any scenario 10 times or 100,000 times", in parallel or from the command line, with an event export of weapon endgame events. Command PE is "used in 25+ nations for analysis, training and education". Dstl is quoted: "half the time and cost". The open database has 7,300+ sensors. — [Command PE presentation, Oct 2024](https://ftp-us.matrixgames.com/pub/CommandPro/CommandProPresentation_v2(ProductPage)(October2024).pdf)
- Matrix Pro Sims lists the US Army, Air Force, Navy and Marine Corps, the UK MOD, Dstl, RAAF, Boeing, BAE and Lockheed Martin as users. — [MatrixProSims](https://www.matrixprosims.com/game/command-professional-edition)
- UK Strategic Command's Defence Modelling and Simulation Office (DMSO) contracted Command PE in August 2024: "No two runs through the same scenario are the same". — [GOV.UK, 23 Aug 2024](https://www.gov.uk/government/news/new-wargaming-and-analysis-software-for-defence)
- The vendor site claims 27 nations, 200+ organisations and 3,000+ users. This is a vendor claim. — [Command PE page](https://command.matrixgames.com/?page_id=3822)
- Validation (Falklands vignette, Australian authors, MODSIM 2021): 100 iterations per design point. With 6 bombs, P(at least one UK ship destroyed) was 31%; with 8 bombs, 58%. The authors stress that "the results from this paper should not be used to promote 'validity' of the tool… no attempt was made to validate the underlying models". They recommend checking Command PE against authoritative models and datasets. — [Hagley et al., MODSIM 2021](https://mssanz.org.au/modsim2021/papers/M7/hagley.pdf)

**Other games**
- Sea Power (Triassic Games / MicroProse, early access since November 2024): modelling of radar, sonar, ECM and visual identification; OODA reaction time and the number of contacts a ship can process affect air defence; chaff and ECM effectiveness depends on era and equipment. This comes from a product listing and a Japanese review. — [gamescom listing](https://www.gamescom.global/en/product/sea-power); [ailvgames review (2026)](https://ailvgames.com/2025/10/12/sea-power-naval-combat-in-the-missile-age-introduction)
- Cold Waters (Killerfish): a real-time submarine simulation with countermeasures (noisemaker, decoy, chaff, knuckle). No public numerical Ph model was found. — [Killerfish](http://killerfishgames.com/games/cold-waters)
- Next War (GMT board game series):
  - Naval units must be Detected (Area or Point detection by die roll on a Naval Detection Chart) before they can be struck.
  - Defence is layered: SAM rolls, then a Naval AAA/CIWS column with −1 DRM for all ships and an extra −1 for USN ships.
  - Damage is stepped: Strike 1, then Strike 2, then Eliminated.
  - DF-21/26 strikes resolve as a "Naval 3" strike.
  — [Next War series rules](https://gamers-hq.de/media/pdf/c8/49/a4/Series-Rules-NWI.pdf); [Next War Supplement #3](https://gamers-hq.de/media/pdf/15/72/9b/NWSS3_Rules.pdf)
- A Naval Wargames Society amateur ruleset: opposed D6 rolls; over-the-horizon launch needs a helicopter or aircraft for targeting; bearing-only launches are less accurate (the target rolls 2D6). — [Naval Wargames Society, Modern Naval Rules](https://navalwargamessociety.org/Modern_Naval_Rules.pdf)

### Inferences
- CMO's pipeline (identify on an OODA clock → hard kill → separate soft-kill/DECM stage → endgame PH with multiplicative modifiers → component damage + fire/flood meters → optional re-attack) is the most detailed public commercial analogue of the planned model. Its switch to multiplicative modifiers is a direct design lesson: keep probabilities in (0,1) and avoid additive "stacking" that can push a Ph to zero.
- The "defence double-counting" limitation is handled in CMO and Harpoon by explicit sequencing. Area SAMs, then point defence, then soft kill each act once per missile, limited by channels, OODA timing and magazines. This replaces Hughes's aggregate b3, where kills are subtracted from the salvo once per ship.

### Gaps
- No published CMO validation against Moskva or Sheffield was found. Forum recreations exist, but they are community content and were not verified.
- Fleet Command (2000) and Naval Ops mechanics were not documented in retrieved sources.
- Specific CMO database values (e.g. Harpoon or Exocet base PH) were not retrieved. The database is open-source, but not looked up here.

## 4. Historical validation data and treatment of the model's known limitations

### Takeaway
The main empirical anchor used by Hughes, CSIS and later analysts is Schulte's 1994 NPS thesis. Its historical Ph values for ASCMs: defenseless 0.913, defendable but not defending 0.684, defended 0.264. Alert soft kill defeated every salvo it was used against. Moskva and Sheffield are widely read as readiness/alertness failures (Hughes's τ near 0) combined with fire, not as defensive saturation. The other limitations listed by the caller are handled unevenly:
- Re-detection and scouting: σ in Hughes; detection rolls in Next War; sensor models in CMO.
- Crew quality: τ; CSIS fat tails; CMO proficiency.
- Salvo coordination: CMO Weapon Release Authorization (WRA) and salvo allocation; Armstrong's target-spread papers.
- Range and manoeuvre: CMO's range-dependent PH and crossing angles; Harpoon V geometry.
- Submarines and aircraft: Harpoon's separate torpedo and critical tables; CMO's aircraft-damage option; CSIS's separate submarine rules.

### Cited Findings
- Schulte (NPS, 1994), historical probability of hit:

  | Target category | Total | Post-1982 |
  |---|---|---|
  | Defenseless | 0.913 | 0.981 |
  | Defendable | 0.684 | 0.630 |
  | Defended | 0.264 | 0.450 |

  "Softkill measures… were extremely successful, seducing or decoying every missile they were used against. In every engagement where a defender was alerted and deployed softkill measures, every missile salvo was entirely defeated." Staying power is expressed in Exocet equivalents for ships of 7,000 t or less. — [Schulte thesis (NPS Calhoun)](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content); [DTIC ADB192139](https://apps.dtic.mil/sti/html/tr/ADB192139/index.html)
- The Center for Maritime Strategy notes:
  - Schulte's data underpinned Hughes's defence assumptions and was "still in use as valid in 2018 assessments".
  - It warns that the analysis "is unreliable when extended to warship larger than 7,000 tons" and predates Aegis.
  - Red Sea 2023–24: roughly 40–70 merchant ships attacked with missiles, 2 hit, 1 sunk.
  — [CMS "Missile Warfare Outside the Lab" (2024)](https://centerformaritimestrategy.org/publications/missile-warfare-outside-the-lab); [CMS "Time to Update the Salvo Equations" (2022)](https://centerformaritimestrategy.org/publications/time-to-update-the-salvo-equations/)
- Moskva: hit by 2 Neptune missiles with 330 lb warheads, followed by fire and a reported secondary explosion; she sank under tow. The rule of thumb that thousand-pound-bomb equivalents to disable ≈ cube root of (tonnage/1000) predicted about 5 Neptunes, not 2. Sheffield was lost to residual-fuel fire. — [USNI Proceedings, May 2022](https://www.usni.org/magazines/proceedings/2022/may/antiship-missile-lessons-sinking-moskva)
- With alertness τ, reportedly near 0 because the crew was distracted by drones, the expanded salvo equations match Moskva. "Fighting the Fleet" stresses "combat entropy" (a 2-missile salvo has 4² = 16 outcome combinations) and a "knife-edge distribution" of damage: "Damage in a salvo fight is anything but average." — [RealClearDefense, "More on the Sinking of the MOSKVA", 2022](https://www.realcleardefense.com/articles/2022/04/26/more_on_the_sinking_of_the_moskva_829068.html)
- CIMSEC: most historical ASCM victims (Sheffield, Stark, Moskva) were hit by "exceedingly small salvos of only one or two missiles" because of poor readiness and awareness, not saturation. — [CIMSEC, 2022](https://cimsec.org/40-years-of-missile-warfare-what-the-losses-of-hms-sheffield-and-rfs-moskva-tell-us-about-war-at-sea)
- CSIS: of ASCMs fired at military ships, 37% struck; against alert, defended ships, 124 missiles scored 34 hits (27%). — [CSIS report](https://www.naval.com.br/blog/wp-content/uploads/2023/01/Wargaming-a-chinese-invasion-of-Taiwan.pdf)

### Inferences
Recommendations for the small Monte Carlo model:
1. A per-missile chain like CSIS's: reliability, then layered hard kill with limited channels and magazines (each missile engaged once per layer, so defence is not double-counted), then soft kill as an independent per-missile stage, then terminal Ph.
2. Readiness/alertness τ, plus a small catastrophic-error tail on both sides.
3. A scouting/targeting factor σ for re-detection.
4. Harpoon-style DP from displacement and warhead energy, with stochastic criticals and time-dependent fire and flooding.
5. Calibration against Schulte's three Ph categories and spot-checks against Sheffield, Stark, Hanit, Moskva, Eilat and the Buchanan SINKEX.
6. Report distributions and fat tails rather than means, and the number of replications (as STORM practice does).

### Gaps
- No published side-by-side validation of a specific simulator (CMO, Harpoon, NSS) against the Falklands as a whole or against Moskva was found. Only the MODSIM 2021 vignette, which explicitly disclaims validity, and analytic salvo-model reconciliations.
- Hughes's numerical staying-power values per ship type (e.g. hits per destroyer from Fleet Tactics) were not retrieved verbatim.
