# Ship Staying Power and ASCM Damage: Parameters for a Monte Carlo Naval Missile-Combat Model

Research notes, Dec 2026. Confidence tags: **[H]** = primary/official source, quoted directly; **[M]** = reputable secondary source, or a primary source read via OCR; **[L]** = estimate, derived value, or a single weak source. Anything computed in these notes (not printed in a source) is marked **(derived)**.

Access note: archive.org, cdn.ima.org.uk, DTIC and Calhoun DSpace landing pages could not be fetched directly, but excerpts were retrieved through a search/extract service. Beall's 1990 thesis itself could not be read; its content is known only through Hughes, Larham, the CIMSEC/Cares-Cowden summaries and later NPS theses.

---

## 1. Empirical relationship between displacement and hits to put out of action (OOA) or sink (Beall 1990, Hughes, Schulte 1994, Humphrey, Larham)

### Takeaway
There are three rules in the literature. (a) The Beall/Hughes "cube-root rule": the ordnance needed for OOA scales with displacement^(1/3), measured in Thousand-Pound-Bomb Equivalents (TPBE). One worked example puts 8,000 t at about 2 TPBE OOA. (b) The Brookings/Hughes length rule: one large warhead per ship up to 300 ft long, plus one per additional 100 ft. (c) Schulte's 1994 ASCM-only regression: hits scale with ln(displacement), which gives a flatter curve, about 1–2 Exocet-equivalents OOA for 150–7,000 t. Sinking takes about 2–4× the ordnance needed for OOA. The scatter is very large (R² ≈ 0.4), so staying power should be sampled from a distribution, not fixed.

### Cited Findings
**Beall (1990) / cube-root rule**
- Beall's NPS thesis (March 1990) built a naval battle model on Hughes' tactical theory and validated it against 14 historical battles. [M] — [Calhoun record / search summary](https://calhoun.nps.edu/entities/publication/64917974-ef8f-499a-ac81-64a72c2a720e)
- "Beall develops a model of the quantity of ordnance (measured in Thousand Pound Bomb Equivalents TPBE) required to render a ship mission killed, this is a power law of the ship's displacement." Beall derived the exponent from plots of displacement against weapon yield for mission-killed ships only. He mixed armoured, unarmoured and carrier data and measured attack size by total energy. Larham calls cube-root proportionality "with the same coefficient … for all types of man-of-war and all types of attack implausible". [M] — [Larham, "Historical Data in Modelling Warships Battle Damage Survival Probability", IMA Mathematics in Defence 2011](https://cdn.ima.org.uk/wp/wp-content/uploads/2011/10/Historical-Data-in-Modelling-Warships-Battle-Damage-Survival-Probability.pdf)
- 1 TPBE = TNT-equivalent of a US 1,000 lb heavy-case bomb = **660 lb** of explosive. [M] — [Larham 2011](https://cdn.ima.org.uk/wp/wp-content/uploads/2011/10/Historical-Data-in-Modelling-Warships-Battle-Damage-Survival-Probability.pdf); [CIMSEC 2023](https://cimsec.org/distributed-maritime-operations-a-salvo-equation-analysis)
- Worked example from Cares & Cowden (*Fighting the Fleet*, 2022, p. 23) as quoted by CIMSEC: "8,000 tons. Using the 'cube root rule,' … it takes two TPBEs to put a ship out of action … 2 × 660 lbs, or 1,320 lbs … Assuming a warhead size of 500 lbs, it would take 2.64 warheads" (a₁ = b₁ = 2.64). The authors call hits-to-OOA "probably the most controversial aspect" and recommend running a parametric range. [M] — [CIMSEC, "Distributed Maritime Operations – A Salvo Equation Analysis"](https://cimsec.org/distributed-maritime-operations-a-salvo-equation-analysis)
- Beall "concluded that ship vulnerability is proportional to the cube root of ship displacement". Displacement ∝ L·B·T, so the cube root reduces to length. [M] — [NPS thesis, "An analysis of small navy tactics using a modified Hughes' Salvo Model"](https://calhoun.nps.edu/server/api/core/bitstreams/54bfc24b-804d-4ab5-984e-3532b59c0181/content)
- Hughes: "the weight of ordnance to put a warship out of action increases only as the one-third power of its displacement … if a 300 foot ship will be put out of action by a certain … quantity of ordnance, then it takes only three … times the ordnance to incapacitate a 900 foot ship." [H] — [Hughes, "A Flotilla to Support a Strategy of Offshore Control" (DoD reading room)](https://www.esd.whs.mil/Portals/54/Documents/FOID/Reading%20Room/Litigation_Release/Litigation%20Release%20-%20A%20Flotilla%20to%20Support%20a%20Strategy%20of%20Offshore%20Control%20201212.pdf). The same source says these data (Beall, Schulte, BuShips sinkings) are summarized in Hughes, *Fleet Tactics and Coastal Combat* (2000), pp. 156–164.

**Brookings length rule (Hughes-endorsed)**
- "A hit by one large warhead would incapacitate a modern warship up to 300 feet long, and another similar warhead is required for every additional 100 feet." One thesis appendix turns this into N = 1 if L ≤ (z/w)·300; else N = 1 + [L − (z/w)·300]/[(z/w)·100], where L = length in ft, z = warhead weight and w = reference warhead weight. With w = 363 lb (Exocet), a 500 ft Sovremenny needs 3 Exocets or 1.7 Harpoons (488 lb). [M] — [NPS thesis, modified Hughes salvo model](https://calhoun.nps.edu/server/api/core/bitstreams/54bfc24b-804d-4ab5-984e-3532b59c0181/content)

**Schulte (1994): the only ASCM-specific regression**
- The dataset holds 30 historical warship-damage cases from 1967–1988 (Styx, Gabriel, Exocet, Harpoon, Sea Skua, Standard and Sparrow hits), with ships of 150–7,000 t. Hits were normalized to "Exocet missile equivalents" (EME) three ways: warhead HE (250 lb), total missile weight (1,439 lb), and kinetic energy. [H/M, OCR] — [Schulte, NPS thesis Sept 1994](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content); [DTIC abstract ADB192139](https://apps.dtic.mil/sti/html/tr/ADB192139/index.html)
- Best OOA model: EME (by kinetic energy) regressed on **ln(full-load displacement)**, R² = 0.4414. Best sinking model: EME (by warhead weight) regressed on ln(displacement), R² = 0.3751. "The staying power of small combatants against anti-ship missiles varies with the natural logarithm of the full load displacement … flatter … than … square or cube root" (the bomb, shell and torpedo studies). [H/M] — [Schulte 1994](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content)
- OCR of the equations reads "S = 0.0057 × (f(d))^2 - 6572" (OOA) and "S = 0.038 × (f(d)) 20256" (sinking), with f(d) = ln(d). The most plausible reading is **S_OOA = 0.0057·(ln D)^2.6572** and **S_sink = 0.038·(ln D)^2.0256**. **(derived reconstruction, [L–M])**: it gives OOA ≈ 0.41 / sink ≈ 0.99 at 150 t and OOA ≈ 1.87 / sink ≈ 3.15 at 7,000 t. That matches the thesis text ("two to three times" more to sink at the small end) and the 1–2 hit OOA range. The superscripts should be checked against the original PDF. — [Schulte 1994](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content)
- Dataset means: "an average of 1.2 hits put the ships out of action, while an average of 1.8 hits sank the ships." "For ships displacing between 150 and 7000 tons, it takes two to three times the number of missiles to sink a warship as it does to put it out of action." Schulte warns the analysis is "unreliable when extended to warship larger than 7,000 tons". [H] — [Schulte 1994](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content)
- Merchant-ship comparison (Tanker War): tankers of 13,000–30,000 t were heavily damaged 80% of the time by a single Exocet, and tankers of ≥70,000 t 60% of the time. For 13–30 kt freighters and tankers the split was 20% sunk / 60% major damage / 20% minor. [H/M] — [Schulte 1994](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content)
- Sample raw data rows: Stark FFG 3,660 t, 2 Exocet, not sunk; Sahand FF 1,540 t, 3 Harpoon to sink; Joshan PBM 275 t, 5 Standard; Waheed PBM 311 t, 1 Harpoon; Glamorgan DD 6,200 t, 1 Exocet, not sunk; T-43 MSO 500 t, 2 Sea Skua, not sunk. [H] — [Schulte 1994 App. A](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content)

**Humphrey (1990) and Larham (2011): probabilistic forms**
- Humphrey used the same data set as Beall but modelled the probability of mission kill as a function of attack yield. He also got roughly cube-root dependence for the yield at 50% P(mission kill). Larham's generic form: **P_mk = 1 − exp(−k·v^α / D^β)**, so v₅₀ = [ln 2 / k]^(1/α)·D^(β/α), and staying power ∝ D^(β/α). [M] — [Larham 2011](https://cdn.ima.org.uk/wp/wp-content/uploads/2011/10/Historical-Data-in-Modelling-Warships-Battle-Damage-Survival-Probability.pdf)
- Comparison points: Humphrey gives 1.6 TPBE of bombs for 50% P(mission kill) on a 15,000 t ship, against about 0.75 TPBE in Larham's WW2 carrier fit. For torpedoes, Humphrey gives 1.6 US 21-in torpedo equivalents to sink a 3,000 t ship with 80% probability and 3.5 for 15,000 t. Larham's RN-cruiser fit gives 0.88 and 2.48. The RN cruiser + Abdiel fit peaks at exponent β/α ≈ 0.66, and "anything from a cube root to linear dependence on displacement … is consistent with both data sets." [M] — [Larham 2011](https://cdn.ima.org.uk/wp/wp-content/uploads/2011/10/Historical-Data-in-Modelling-Warships-Battle-Damage-Survival-Probability.pdf)
- Larham's post-WW2 ASCM data set was not usable for fitting: "the data represents hits with more than enough energy to disable/sink the targets". [M] — [Larham 2011](https://cdn.ima.org.uk/wp/wp-content/uploads/2011/10/Historical-Data-in-Modelling-Warships-Battle-Damage-Survival-Probability.pdf)
- Larham's a-priori physics: if a mission kill needs destroyed *volume*, staying power ∝ D; if it needs destroyed *area*, ∝ D^(2/3); if *linear* destruction, ∝ D^(1/3). [M] — [Larham 2011](https://cdn.ima.org.uk/wp/wp-content/uploads/2011/10/Historical-Data-in-Modelling-Warships-Battle-Damage-Survival-Probability.pdf)

**OOA vs sink**
- Hughes: "the amount of ordnance required to sink a ship is on the order of two to four times as much as would be required to achieve a firepower kill." [H] — [Hughes, "The Value of Warship Attributes in Missile Combat" (NPS working paper)](https://archive.org/download/valueofwarshipat00hugh/valueofwarshipat00hugh.pdf)
- Clash of Arms damage model (built from Humphrey, NWC 1922 and the RN 1929 wargame rules): "Probability of Disabling = 2 × Probability of Sinking." [M] — [Clash of Arms, "Staying Power" presentation](https://clashofarms.com/files/staying_power.pdf)

**Contradicting view (Hughes himself, 2014)**
- "We have no combat data for a warship of 10,000 tons hit by a missile, but there is a large body of data from World War II and more recent experimental data from which to infer that one missile will usually put a DDG out of action." "One torpedo hit would cripple anything up to a 12,000 ton cruiser." [H] — [Hughes, "Advantages of Single-Purpose Warships for Littoral Combat", 2014](https://nps.edu/documents/151816058/0/HughesAdvantagesOfSinglePurposeWarshipsII-unabridged-March2014+(1).pdf/79cc66ee-5d82-4810-a774-14ba7fbe3776?t=1725051581731)

### Inferences
- **(derived)** Calibrating the cube-root rule to the Cares/Cowden point (8,000 t → 2 TPBE) gives **TPBE_OOA ≈ 0.1·D^(1/3)**, with D in tons. That yields 500 t → 0.79; 1,000 t → 1.0; 2,000 t → 1.26; 4,000 t → 1.59; 6,000 t → 1.82; 9,000 t → 2.08; 12,000 t → 2.29; 25,000 t → 2.92; 100,000 t → 4.64 TPBE. Multiply by about 2–4 for sinking. The coefficient is inferred from one worked example, not read from Beall: **[L]**.
- **(derived)** Missile-equivalents per TPBE ≈ 660 lb / warhead weight (lb), following the Cares/Cowden convention, which treats the whole warhead weight as explosive. For a 9,000 t DDG (2.08 TPBE OOA): ~2.8 Harpoon, ~3.8 Exocet (364 lb), ~4.2 Neptune (330 lb), ~5.2 NSM (264 lb), ~1.4 LRASM (1,000 lb). These figures sit well above Hughes' 2014 "one missile usually puts a DDG OOA". Model this as epistemic uncertainty, for example by sampling an OOA multiplier of 0.5–1.5 around the rule.
- **(derived)** Schulte's reconstructed curve (Exocet-equivalents): 500 t OOA 0.73 / sink 1.54; 1,000 t 0.97 / 1.91; 4,000 t 1.57 / 2.75; 7,000 t 1.87 / 3.15. Extrapolated (beyond the validated range): 9,000 t 2.02 / 3.33; 12,000 t 2.19 / 3.55.
- Recommended MC parameterisation: a damage-point pool DP = c·D^γ with γ ∈ [1/3, 2/3]. Default γ = 1/3 for OOA; also run a sensitivity case at 2/3, per Larham and the Clash of Arms exponent 0.667. Set sink threshold = k_sink × OOA threshold with k_sink ~ U(2, 3), or 2–4 per Hughes. Per-hit damage should be lognormal or another heavy-tailed draw (see §5).

### Gaps
- Beall's actual exponent/coefficient table and his 14-battle dataset could not be accessed (Calhoun returned 500 and DTIC was under maintenance). Get them from Hughes, *Fleet Tactics and Coastal Combat* (2000), pp. 156–164, or *Fleet Tactics and Naval Operations* (3rd ed., 2018), ch. 13.
- The exponents in Schulte's equations come from OCR and need visual verification.
- No found source gives an empirical OOA figure for ASCM hits on ships above about 7,000 t, other than Moskva (one event).

---

## 2. Hughes salvo model (NRL 1995): parameter definitions and typical values

### Takeaway
ΔB = (αA − b₃B)/b₁ and ΔA = (βB − a₃A)/a₁. Here α and β are well-aimed missiles per ship, a₃ and b₃ are missiles defeated per ship, and a₁ and b₁ are staying power in hits to OOA. Armstrong renames these to (α, y, w) and (β, z, x). Typical exploratory values are 2–12 missiles per ship per salvo, 1–6 defensive kills, and 1–4 hits staying power. Staying power is assumed to degrade linearly with hits.

### Cited Findings
- Equations and definitions: "ΔB = (αA − b₃B)/b₁; ΔA = (βB − a₃A)/a₁". α = "number of well aimed missiles fired by each A unit"; a₁ = "number of hits by B's missiles needed to put one A OOA"; a₃ = "number of well aimed missiles destroyed by each A". [H] — [Hughes NPS working paper](https://archive.org/download/valueofwarshipat00hugh/valueofwarshipat00hugh.pdf); published as [Hughes 1995, NRL 42(2):267–289](https://onlinelibrary.wiley.com/doi/abs/10.1002/1520-6750(199503)42:2%3C267::AID-NAV3220420209%3E3.0.CO;2-Y)
- Assumptions: staying power counts standard or notional hits to OOA, not to sinking. "Remaining staying power … and firepower … degrade linearly with … hits received." Counterfire is subtractive. Square-law conditions apply (fire shifts instantly off OOA ships). [H] — [Hughes working paper](https://archive.org/download/valueofwarshipat00hugh/valueofwarshipat00hugh.pdf); [NPS thesis "Using Hughes' Salvo model…"](https://calhoun.nps.edu/server/api/core/bitstreams/669bb166-b171-4ebe-b9b1-d8e2e5dd9bcd/content)
- Extended terms: scouting effectiveness σ, training effectiveness τ, defender alertness δ (0 = complete surprise, 1 = full readiness), and soft-kill seduction or distraction. [H/M] — [Hughes working paper](https://archive.org/download/valueofwarshipat00hugh/valueofwarshipat00hugh.pdf); [RealClearDefense on Moskva/defender alertness](https://www.realcleardefense.com/articles/2022/04/26/more_on_the_sinking_of_the_moskva_829068.html)
- Conclusions: staying power is "the ship design element least affected by the particulars of a battle, including poor tactics". Weak staying power is the root cause of instability. Numerical superiority is the most consistently advantageous attribute. [H] — [NRL abstract](https://onlinelibrary.wiley.com/doi/abs/10.1002/1520-6750(199503)42:2%3C267::AID-NAV3220420209%3E3.0.CO;2-Y)
- Non-linear aggregation example: two ships may achieve only 1.7× the hits of one. [H] — [Hughes working paper](https://archive.org/download/valueofwarshipat00hugh/valueofwarshipat00hugh.pdf)
- Example parameter sets from later NPS theses: Blue FFG configurations of 8 ASCM/6 defensive or 12 ASCM/4 defensive [M] — [NPS small-navy thesis](https://calhoun.nps.edu/server/api/core/bitstreams/54bfc24b-804d-4ab5-984e-3532b59c0181/content); offensive power α = 3, β = 4 with defensive a₃ = 2, b₃ = 3 [M] — [NPS thesis "The effect of staying power…"](https://ia600107.us.archive.org/6/items/theeffectofstayi1094539892/theeffectofstayi1094539892.pdf); six 8,000 t ships per side with a₁ = b₁ = 2.64 [M] — [CIMSEC](https://cimsec.org/distributed-maritime-operations-a-salvo-equation-analysis).
- Armstrong's stochastic salvo model (Operations Research 53(5):830–841, 2005) makes offensive, defensive and staying power random variables. Staying power w is "the number of SSM hits needed to achieve a firepower kill on it". He finds that the mean surviving force "can be highly misleading" about likely outcomes. [H] — [Armstrong 2004 preprint](https://pdfs.semanticscholar.org/2b2d/e343e1643e33102cb1c2322224a812bda3e2.pdf)
- Data-farming ranges (Kesler, Lucas, Sanchez, WSC 2019) on Armstrong's model: ASMs per ship per salvo 2–4; P(single ASM successful strike) 0.5–1.0; SAMs per ship per salvo 1–2; P(single SAM intercept) 0.5–1.0; **mean losses per hit u = 0.25–0.50** (that is, staying power 2–4 hits) with **SD 0.1–0.2**; force size 9–18. [H] — [Kesler et al. 2019](https://www.informs-sim.org/wsc19papers/238.pdf)

### Inferences
- In an MC model, "damage per hit" maps to Armstrong's per-hit loss fraction u = 1/w. A normal or beta draw with mean 0.25–0.5 and SD 0.1–0.2 is a literature-backed default for destroyer- and frigate-class targets.

### Gaps
- Hughes' 1995 table of assumed values ("Salvo Assumptions" in the Center for Maritime Strategy article) appears as an image and could not be extracted — [Center for Maritime Strategy](https://centerformaritimestrategy.org/publications/time-to-update-the-salvo-equations/).
- Armstrong's later NRL papers (2004 lethality, 2007 and 2014 on Coral Sea/salvo validation) were not accessed in full.

---

## 3. Hits-to-kill estimates for modern combatants, submarines and aircraft

### Takeaway
Historical ASCM data cover ships ≤ 7,000 t (plus Moskva). They support roughly 1 hit OOA for small combatants and FFGs and about 2 hits to sink. Rules for destroyers and cruisers (8,000–12,000 t) give about 2–3 Harpoon-class hits OOA, though Hughes later argued that one usually suffices. No sourced quantitative data for submarines or aircraft was found in this literature.

### Cited Findings
- Schulte's FFG scenario (alerted, leaker probability 0.544): a raid of 4 Exocets puts an FFG OOA and a raid of 7 sinks it. PC scenario: under surprise, 1 Exocet OOA and 3 sink; alerted, 2 OOA and 3 sink. [H] — [Schulte 1994](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content)
- Cube-root example: 8,000 t → 2 TPBE → 2.64 × 500 lb warheads. [M] — [CIMSEC](https://cimsec.org/distributed-maritime-operations-a-salvo-equation-analysis)
- Brookings rule: a ~500 ft ship needs 3 Exocets or 1.7 Harpoons. [M] — [NPS thesis](https://calhoun.nps.edu/server/api/core/bitstreams/54bfc24b-804d-4ab5-984e-3532b59c0181/content)
- WWII: torpedoes put 19 US cruisers OOA and sank 11. [H] — [Schulte 1994](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content). In 1942, 13 of the 23 carriers engaged in the four big carrier battles were put OOA. [H] — [Hughes working paper](https://archive.org/download/valueofwarshipat00hugh/valueofwarshipat00hugh.pdf)
- Clash of Arms damage points: ships have DP = 0.85·D^0.667 (new) or 0.177·D^0.8 (old), with D = standard displacement in tons. Missile damage values: P-15 Styx = 48 DP; Harpoon = 40 DP; Hellfire = 5 DP. Examples: Eilat (1,730 t) 123 DP gives P(sink) 36% / P(disable) 72% from 1 Styx and P(sink) 91% from 2 Styx (Humphrey model: 55%). Sahand (3,570 t) 169 DP. Queen Elizabeth BB (27,500 t) 660 DP. [M] — [Clash of Arms "Staying Power"](https://clashofarms.com/files/staying_power.pdf). *Check (derived)*: 0.85·1730^0.667 ≈ 123 and 0.177·1730^0.8 ≈ 69 both match the Eilat numbers. The Sahand and QE values do not match the plain formula exactly, so modifiers are presumably applied.

### Inferences
- **(derived)** Suggested starting ranges (Harpoon-class, ~220 kg warhead, OOA / sink):
  - FAC/corvette 300–1,000 t: 1 / 1–2
  - Light frigate 2,000–4,000 t: 1–2 / 2–4
  - Frigate 4,000–6,000 t: 1–2 / 3–5
  - DDG 9,000 t: 1–3 / 4–8
  - Cruiser 12,000 t: 2–3 / 5–9
  - Carrier ~100,000 t: ~4–6 OOA (flight deck) / ≫10
  
  These are **[L]**. They blend the cube-root, Schulte and Hughes-2014 views, with sink = 2–3× OOA.
- Submarines (pressure hull) and aircraft are normally single-hit kills in salvo-model practice, but no source here quantifies this. Treat as an assumption (staying power = 1).

### Gaps
- No CNA/CSBA public quantitative "hits to kill" tables were found in this search budget.
- There is no published empirical data on modern DDGs (Arleigh Burke, Type 45) taking ASCM hits.

---

## 4. Warhead masses and scaling of damage with warhead size and kinetic energy

### Takeaway
Warheads range from about 120 kg (NSM) to 1,000 kg (Kh-22). Damage-per-missile is usually scaled linearly by warhead explosive weight (the TPBE method). Schulte found that OOA correlated best with missile *kinetic energy*, and sinking with *explosive* content. Supersonic missiles add significant kinetic energy; a Kh-22-class missile at Mach 3+ carries KE comparable to several hundred kg of TNT (derived).

### Cited Findings
| Missile | Warhead | Speed | Source / confidence |
|---|---|---|---|
| Harpoon (A/RGM-84A–D) | 221 kg (488 lb) WDU-18/B penetrating blast-frag; AGM-84H/K SLAM-ER 360 kg | Mach 0.85 | [H] [Designation-Systems](https://designation-systems.net/dusrm/m-84.html) |
| Exocet MM38/AM39/MM40 | 165 kg HE-frag (Block 3: 160 kg); USNI gives 364 lb for Sheffield's AM39 | high subsonic | [M] [CSIS](https://missilethreat.csis.org/missile/exocet); [USNI Naval History 2024](http://www.usni.org/magazines/naval-history/2024/december/legacy-exocet) |
| NSM | 120–125 kg titanium-cased blast/frag. **Conflict**: Raytheon "500-pound class" as reported by Militrax | high subsonic | [M] [Wikipedia](https://en.wikipedia.org/wiki/Naval_Strike_Missile); [Militrax](https://militrax.com/news/lrasm-vs-naval-strike-missile-anti-ship-comparison) |
| LRASM (AGM-158C) | 1,000 lb (454 kg) WDU-42/B penetrating blast-frag | subsonic | [H] [Lockheed Martin product card](https://www.lockheedmartin.com/content/dam/lockheed-martin/mfc/pc/long-range-anti-ship-missile/22-14207-ADSW_LRASM_Product_Card_Updates.pdf) |
| Tomahawk (TASM / conventional) | 454 kg | subsonic | [M] [CSIS](https://missilethreat.csis.org/missile/Tomahawk/) |
| P-800 Oniks / Yakhont | 200 kg HE or 250 kg semi-AP; launch 3,000 kg | ~Mach 2.2 at altitude | [M] [CSIS](https://missilethreat.csis.org/missile/ss-n-26); [AeroCorner](https://aerocorner.com/blog/anti-ship-missiles/) |
| 3M54 Kalibr ASCM | 3M54 (export 3M54E) 200 kg; 3M54M1/3M54E1 400–450 kg HE. CSIS's "Warhead 1,920 kg" line is evidently a typo for launch weight | 3M54 terminal sprint ~Mach 2.9 | [M] [CSIS](https://missilethreat.csis.org/missile/ss-n-27-sizzler) |
| 3M22 Zircon | **No reliable source found**; ~1,000 km range, Russian-claimed speed ~Mach 9 | hypersonic | [L] [GlobalMilitary](https://www.globalmilitary.net/missiles/category/ashm); [AeroCorner](https://aerocorner.com/blog/anti-ship-missiles/) |
| Kh-22 / Kh-22M | 1,000 kg RDX (Kh-22M: 960 kg); 5,780–5,820 kg missile | Mach 3.3–4.6 | [M] [Wikipedia Kh-22](https://en.wikipedia.org/wiki/Kh-22) |
| Kh-32 | 500 kg | ~Mach 5 | [M] [Wikipedia Kh-22](https://en.wikipedia.org/wiki/Kh-22) |
| R-360 Neptune | 150 kg (330 lb); Long Neptune 260 kg; missile 870 kg | subsonic | [M] [Wikipedia](https://en.wikipedia.org/wiki/Neptune_(cruise_missile)); [USNI Proceedings 2022](https://www.usni.org/magazines/proceedings/2022/may/antiship-missile-lessons-sinking-moskva) |
| C-802 | no warhead weight found in fetched sources | ~1,111 km/h | [L] [GlobalMilitary](https://www.globalmilitary.net/missiles/category/ashm) |

- Schulte normalized each missile to Exocet equivalents by warhead HE (250 lb), missile weight (1,439 lb) and KE (½mv²). "The best statistical correlation for putting small warships out of action related … ln(displacement) and kinetic energy content of the missile … The best statistical correlation for sinking … ln(displacement) and the explosive content." He adds: "It is hard to find a physical explanation." [H] — [Schulte 1994](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content)
- Unburnt propellant is a major damage contributor. Sheffield: the warhead "failed to explode but residual propellant ignited an uncontrollable fire" [M] — [Air Power Australia](http://www.ausairpower.net/Warship-Hits.html). Stark: the unexploded missile "deposit[ed] several hundred pounds of burning rocket propellant", with fires above 3,500 °F [M] — [USNI News](https://news.usni.org/2017/05/17/the-attack-uss-stark-at-30). USNI notes the trade-off between warhead weight and fuel/range: small-warhead missiles disabled and sank Sheffield and Moskva [M] — [USNI Proceedings 2022](https://www.usni.org/magazines/proceedings/2022/may/antiship-missile-lessons-sinking-moskva).
- In the Clash of Arms model, Styx (≈454 kg-class warhead, not stated there) = 48 DP while Harpoon (221 kg) = 40 DP. Damage is clearly not linear in warhead mass in that model. [M] — [Clash of Arms](https://clashofarms.com/files/staying_power.pdf)

### Inferences
- **(derived)** Kinetic energy: KE = ½mv². With TNT = 4.184 MJ/kg and assumed terminal masses and speeds (unsourced):
  - Exocet (~650 kg, ~310 m/s): ~31 MJ ≈ 7–8 kg TNT, small next to the 165 kg warhead.
  - Oniks (~2,500 kg terminal, ~700 m/s): ~0.6 GJ ≈ 150 kg TNT, comparable to its warhead.
  - Kh-22 (~4,000 kg, ~1,100 m/s): ~2.4 GJ ≈ 580 kg TNT.
  - Zircon (hypothetical 1,000 kg at 2,000 m/s): ~2 GJ ≈ 480 kg TNT.
  
  Suggested model term: effective damage = (HE mass + η·KE/4.184 MJ) with η ≈ 0.3–1, plus a fire/propellant bonus for missiles with large residual fuel. **[L]**
- Default scaling for damage per missile: linear in warhead HE (TPBE method; Cares/Cowden, Brookings w/z ratio). Offer a sub-linear alternative (∝ W^(2/3), blast-volume scaling) as a sensitivity case. **[L]**

### Gaps
- Zircon and C-802 warhead masses were not confirmed. HE fill fractions (explosive vs case weight) for most warheads were not found.

---

## 5. Real damage evidence and the fraction of hits causing critical damage

### Takeaway
Real outcomes span the whole range: a single non-detonating hit lost a 4,000-t-class destroyer (Sheffield), two hits left a 3,600–4,100 t frigate afloat (Stark), and two subsonic hits sank an ~11,500 t cruiser (Moskva). Fire, damage-control quality and defence posture dominate. Historical hit probability was about 0.9+ against defenseless targets and about 0.25–0.7 against defended ones.

### Cited Findings
- **Eilat** (1,700 t destroyer, 1967): 4 Styx fired, 4 hits. Hits 1–2 left her dead in the water and on fire; she sank after the third and fourth hits about 1.5 h later; 47 dead. [H/M] — [USNI Proceedings 1969](https://www.usni.org/magazines/proceedings/1969/october/aftermath-elath); [Air Power Australia](http://www.ausairpower.net/Warship-Hits.html)
- **Sheffield** (Type 42, 1982): 1 AM39 hit (364 lb warhead); the warhead likely did not detonate. It made a 4×15 ft hole 8 ft above the waterline, propellant fires in the auxiliary machinery and forward engine rooms, and knocked out steering and the fire main. 20 killed; she sank 6 days later. [H] — [NHHC Case Studies in Damage Control](https://www.history.navy.mil/content/dam/nhhc/research/publications/publication-508-pdf/Case%20Studies%20in%20Damage%20Control_508%20FINAL.pdf); [USNI Naval History 2024](http://www.usni.org/magazines/naval-history/2024/december/legacy-exocet)
- **Glamorgan** (County DD, 6,200 t FL per Schulte): 1 MM38, damaged, 13–14 dead, survived. [M] — [Air Power Australia](http://www.ausairpower.net/Warship-Hits.html); [Schulte](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content)
- **Stark** (FFG-7, 3,660 t FL per Schulte): 2 AM39, of which the first did not detonate. 37 killed and 21 wounded. Fire lasted about 24 h and melted the aluminium superstructure; she survived and was repaired for 15 months. [H] — [US Navy](https://www.navy.mil/Press-Office/News-Stories/Article/2239612); [NHHC](https://www.history.navy.mil/news-and-events/news/2024/nhm-051424.html); [USNI Proceedings 1988](https://www.usni.org/magazines/proceedings/1988/may/stark-report)
- **Hanit** (Sa'ar 5, 2006): 1 C-802 hit, 4 dead, damaged, not sunk. Some defenses had been switched off. [M] — [Air Power Australia](http://www.ausairpower.net/Warship-Hits.html); [AeroCorner](https://aerocorner.com/blog/anti-ship-missiles/)
- **Moskva** (Slava-class, ~11,490 t FL per AeroCorner; other sources give ~12,490): 2 Neptune (150 kg / 330 lb warheads). There was a large forward fire and a reported secondary magazine/missile explosion; she sank under tow. [M] — [USNI Proceedings May 2022](https://www.usni.org/magazines/proceedings/2022/may/antiship-missile-lessons-sinking-moskva); [AeroCorner](https://aerocorner.com/blog/anti-ship-missiles/). Applied to her tonnage, the cube-root rule says two hits is "below the threshold" to sink. The analysts' explanation is the "knife edge distribution" of damage: the rule describes average results for sunk ships, "not … deterministically predictive". [M] — [RealClearDefense 2022](https://www.realcleardefense.com/articles/2022/04/26/more_on_the_sinking_of_the_moskva_829068.html)
- **Praying Mantis 1988**: Joshan (FPB) sunk by 2 Harpoons (Schulte lists 5 Standard missiles); Sahand sunk by Harpoons + LGBs (Schulte: 3 Harpoon). [M] — [Air Power Australia](http://www.ausairpower.net/Warship-Hits.html); [Schulte](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content)
- **Tanker War**: Iraqi Exocets sank about 23 ships and left another ~75 as functional total losses. [M] — [USNI Naval History 2024](http://www.usni.org/magazines/naval-history/2024/december/legacy-exocet)
- **Hit and leaker probabilities (Schulte)**:
  - P(hit) per missile fired: defenseless 0.913 (0.981 post-1982); defendable 0.684 (0.630 post-1982); defended ~0.26. "Warship defenses have been able to shoot down or deceive 3 out of 4 missiles."
  - P(acquire) = 0.827. P(leaker | acquired): surprised 0.827, defended 0.320. For modern warships the figures are 0.761 (surprised) and 0.544 (defended).
  
  [H/M OCR] — [Schulte 1994](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content)
- Hughes: "when similar quantities of ordnance strike similar warships, the variation in the amount of damage is quite large." Beall also found hit probabilities were "unexpectedly low in many cases". [H] — [Hughes working paper](https://archive.org/download/valueofwarshipat00hugh/valueofwarshipat00hugh.pdf)
- Mines, for comparison: Schulte cites Samuel B. Roberts and Tripoli as mine casualties. Indian frigate Khukri: 3 torpedoes, sank in 3 min, 191 dead. Belgrano: 2 torpedoes, sank within 1 h, 368 dead. [H] — [Schulte 1994](https://calhoun.nps.edu/server/api/core/bitstreams/9974f637-75a9-450d-947d-ec65441930cb/content)

### Inferences
- **(derived)** Critical-hit fraction: of 7 large-ship (≥1,500 t) ASCM cases above (Eilat, Sheffield, Glamorgan, Stark, Hanit, Moskva, Sahand), about 3 single- or two-hit events led to loss (Sheffield, Moskva, Eilat after hits 1–2 left her dead in the water). Every first hit caused a mission kill or severe damage. This supports P(OOA | 1 hit) ≈ 0.6–0.9 for ships ≤ 5,000 t. Use P(critical fire/secondary explosion → eventual loss | hit) ≈ 0.2–0.4, in line with the Tanker War 20% sunk / 60% major / 20% minor split and Clash of Arms' P_disable = 2·P_sink. Small-sample, **[L]**.
- Suggested MC mechanics:
  1. Per-hit damage ~ Lognormal(mean = warhead-equivalent, CV ≈ 0.5–0.8). Equivalently, Armstrong's u with SD 0.1–0.2.
  2. Add an independent "critical" Bernoulli (p ≈ 0.1–0.3 per hit) that sets the ship OOA immediately and adds a fire state with a per-turn sink probability modulated by damage-control quality.
  3. Do not count dud warheads as zero damage: Sheffield and Stark show that a dud ASCM still delivers a large fire effect, roughly 0.3–0.7 of a live hit (**[L]**).

### Gaps
- Exact Sheffield, Hanit and Moskva full-load displacements were not confirmed from primary sources in this pass. Commonly cited values are Type 42 Batch 1 ≈ 4,350–4,800 t, Sa'ar 5 ≈ 1,065–1,275 t and Moskva ≈ 11,490–12,490 t. Treat as **[L]**.
- No public statistical breakdown was found of "fraction of hits causing combat-system loss vs structural-only" for modern ships. CNA/NSWC survivability studies are likely classified.
