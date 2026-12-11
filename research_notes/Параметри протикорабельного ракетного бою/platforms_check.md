# Open-source check of the 10 platforms in the model's "Платформи" table

Scope: README.md, section "Платформи" (columns DP, ASuW, Ph, Dmg, PDS, ECM, Sensors, Signature). Engine semantics checked in README "Механіка бою": Signature raises both detection probability and the chance of being targeted (higher = more visible). PDS is used twice: as an interception chance (`pds × 0.55 × …`) and as a Ph penalty (`− 0.35 × pds`). Research date: Dec 2026; sources are open-source and include manufacturer and state claims, which are flagged.

## Q1. Are the ASuW counts (anti-ship missiles carried) realistic for an anti-ship mission?

### Takeaway
Six of the ten counts are within open-source ranges: FREMM 8, P-8 4, Gorshkov 16 (first four hulls), Grigorovich 8, Yasen-M 32 and Kilo 4. Four look inconsistent. **Burke 8** applies only to the 28 Flight I/II ships (Harpoon). Most Burkes (Flight IIA/III) carry no Harpoon, and their anti-ship load is a variable number of Maritime Strike Tomahawks in the VLS. **Virginia 12** assumes every VLS tube holds an anti-ship Tomahawk, and the "Harpoon" label is doubtful. The **NSM coastal battery at 6** is half of a standard Polish battery (12). **Tu-22M3 at 3** is the overload maximum, while 1 is the usual load.

### Cited Findings
**Arleigh Burke (model: 8, "NSM / Harpoon + ESSM/SM")**
- Flight I has two Harpoon quad canisters (8 missiles). Flight IIA (DDG-79 onward) has 96 VLS cells, and "the modifications require removal of Harpoon missile capability" — [FAS DDG-51](https://man.fas.org/dod-101/sys/ship/ddg-51.htm)
- Flight I = DDG 51-71, Flight II = DDG 72-78, Flight IIA = DDG 79-124 and 127. Flight III starts at DDG 125. Full-load displacement 8,230–9,700 long tons. The official armament list (SM family, VLA, Tomahawk, CIWS, 5-in gun, ESSM) does not include Harpoon — [US Navy fact file DDG 51](https://www.navy.mil/Resources/Fact-Files/Display-FactFiles/Article/2169871/destroyers-ddg-51)
- "Only Flight I and baseline Flight II Arleigh Burkes are armed with Harpoon." USS Fitzgerald (DDG-62) was seen at RIMPAC 2024 with NSM launchers: two 4-round launchers, but only 2 canisters loaded — [TWZ, Jul 2024](https://www.twz.com/sea/navy-destroyer-modified-with-naval-strike-missiles-sailing-in-rimpac-wargames)
- NSM is fitted on "at least one Arleigh Burke". The US Navy is extending Harpoon's service life with new seekers (Block II+, about 124 km) — [Naval News, Jul 2025](https://www.navalnews.com/naval-news/2025/07/u-s-navy-to-modernize-harpoon-missiles-with-new-seekers)
- Mk 41 cannot launch LRASM, Harpoon or NSM/JSM. It can launch TLAM, Maritime Strike Tomahawk (MST) and the Standard Missile family — [USNI Proceedings, Feb 2026](https://www.usni.org/magazines/proceedings/2026/february/thinking-outside-box-launcher)
- MST (Tomahawk Block Va) has about 1,600 km range, about Mach 0.74 and a maritime seeker. Imagery suggests USS Spruance fired one in Operation Epic Fury on 28 Feb 2026 — [Army Recognition, Mar 2026](https://www.armyrecognition.com/news/navy-news/2026/us-navys-uss-spruance-destroyer-fires-new-maritime-strike-tomahawk-missile-in-epic-fury-operation) (secondary source; the black missile is identified as MST by inference from imagery)
- SM-6 Block I/IA has a demonstrated "extended range, over-the-horizon anti-surface capability". DOT&E says this was not operationally tested in a contested environment — [DOT&E FY2022 SM-6](https://www.dote.osd.mil/Portals/97/pub/reports/FY2022/navy/2022sm-6.pdf?ver=JtGbsvvWg8elnI6fT6_n3g%3D%3D); [DOT&E FY2024 SM-6](https://www.dote.osd.mil/Portals/97/pub/reports/FY2024/navy/2024sm-6.pdf)

**FREMM / Type 26 (model: 8, "NSM / Exocet")**
- French FREMM: 8 Exocet MM40, Aster 15, MdCN. Displacement 6,278 t. Crew 108 — [Marine nationale / defense.gouv.fr](https://www.defense.gouv.fr/marine/forces-surface/fregates-multimissions)
- French FREMMs carry MM40 Block 3 (Block 3c from Dec 2022). Italian GP variant: 8 Teseo Mk2/A. Italian ASW variant: 4 Teseo + 4 MILAS — [Wikipedia FREMM](https://en.wikipedia.org/wiki/FREMM_multipurpose_frigate)
- Italian FREMM: full load about 6,900 t. GP carries 8 Teseo Mk2A, ASW carries 4 — [Marina Militare](https://www.marina.difesa.it/noi-siamo-la-marina/pilastro-logistico/log_amm/marinalles/Pagine/FREMM.aspx)
- Type 26: 6,900 t, 24 Mk 41 cells plus Sea Ceptor (48 CAMM). Its heavy anti-ship missile will be the future FC/ASW. NSM is the interim weapon on Type 23 and Type 45 — [Royal Navy City class](https://www.royalnavy.mod.uk/equipment/ships/city-class); [Royal Navy, Sep 2026](https://www.royalnavy.mod.uk/news/2026/september/29/20260929-royal-navy-unleashes-new-ship-busting-missiles)
- The UK MoD would not say how many Type 26 / Type 45 will be NSM-capable by the end of 2026. NSM was originally planned for 11 Type 23/45 — [UK Defence Journal, Jul 2026](https://ukdefencejournal.org.uk/uk-withholds-which-warships-will-get-new-missiles)
- No Type 26 is operational yet. The first is expected to be operational in 2028 — [DE&S Type 26](https://des.mod.uk/what-we-do/navy-procurement-support/type-26-frigate)

**Virginia SSN (model: 12, "Harpoon / Tomahawk ASuW")**
- Blocks I–II have 12 VLS tubes. Blocks III–IV have 2 Virginia Payload Tubes holding 6 Tomahawks each (12). Block V with VPM adds 28, for 40. Displacement is about 7,800 t submerged (10,200 t with VPM). The boats also have 4 torpedo tubes for Mk 48 — [US Navy SSN fact file](https://www.navy.mil/resources/fact-files/display-factfiles/article/2169558/attack-submarines-ssn/)
- The US Navy retired UGM-84A in 1997 and later recertified it for Los Angeles-class boats. Proceedings says the torpedo-tube Harpoon is "not compatible with Virginia-class submarines" and that MST on SSNs was "still underway" in testing — [USNI Proceedings, Oct 2025](https://www.usni.org/magazines/proceedings/2025/october/conventional-submarines-would-bring-affordable-lethality); **contradicted by** [Wikipedia Virginia class](https://en.wikipedia.org/wiki/Virginia-class_submarine), which lists UGM-84 Harpoon for the torpedo tubes
- VPM-equipped boats were reclassified as SSGN in Aug 2026. The first (SSGN 803) is due in FY2029 — [US Navy press release, 3 Aug 2026](https://www.navy.mil/Press-Office/Press-Releases/display-pressreleases/Article/4562527/navy-to-reclassify-virginia-payload-module-equipped-ssns-unleashing-ne)

**P-8A (model: 4, "LRASM / Harpoon")**
- The P-8A has four underwing hardpoints for AGM-84D Harpoon — [b737.org.uk](http://www.b737.org.uk/mma.htm). DOT&E: crews demonstrated carrying and firing up to four AGM-84D — [DOT&E FY2014](https://www.dote.osd.mil/Portals/97/pub/reports/FY2014/navy/2014p8a_poseidon_mma.pdf?ver=2019-08-22-110356-577)
- LRASM integration was still under way in Aug/Sep 2025. Up to 4 AGM-158C under the wings. LRASM has a 454 kg warhead and about 1,000 km range (air-launched) — [Militarnyi, Sep 2025](https://militarnyi.com/en/news/p-8a-poseidon-patrol-aircraft-test-flights-a-long-range-lrasm-missile); [The Aviationist, Aug 2024](https://theaviationist.com/2024/08/17/p-8a-poseidon-multi-mission-pod/)

**NSM Coastal Defence System (model: 6)**
- Polish battery: 3 missile launch vehicles × 4 missiles = 12. Up to 6 launchers (24 missiles) can be networked. NMESIS (US) carries 2 missiles per launcher — [Seaforces NSM](https://www.seaforces.org/wpnsys/SURFACE/KDS-Naval-Strike-Missile.htm)
- Each Fire Control Centre can engage up to 12 targets or fire 12 missiles at one target. A network of 4 FCCs can control 48 engagements — [Kongsberg CDS](https://www.kongsberg.com/what-we-do/defence-and-security/integrated-air-and-missile-defence/coastal-defence-system)
- Typical launcher is an 8x8 or 6x6 truck with 4 NSMs. Poland's first contracts covered 50 missiles — [Shephard, Feb 2024](https://plus.shephardmedia.com/analysis/decisive-edge-securing-the-shoreline-why-coastal-defence-is-back-on-the-agenda)

**Admiral Gorshkov pr. 22350 (model: 16)**
- First four hulls (Gorshkov, Kasatonov, Golovko, Isakov) have 16 UKSK cells. Upgraded hulls (Amelko, Chichagov, Yumashev, Spiridonov) have 32. Full load 5,400 t — [Wikipedia 22350](https://en.wikipedia.org/wiki/Admiral_Gorshkov-class_frigate)
- **Conflicting:** russianships.info gives 2×8 cells, and 3×8 = 24 from hull №925 — [russianships.info](https://russianships.info/eng/warships/project_22350.htm). VOV (Vietnam state media) says Amelko has 24, with "second-generation" 32 — [VOV, Aug 2025](https://vov.vn/quan-su-quoc-phong/khinh-ham-do-doc-amelko-chien-binh-van-nang-cua-hai-quan-nga-post1225023.vov)
- The UKSK cells are shared by Kalibr land-attack missiles, Oniks, Tsirkon and Otvet ASW missiles — [US Army ODIN WEG](https://odin.t2com.army.mil/WEG/Asset/Admiral-Gorshkov_Class)

**Admiral Grigorovich pr. 11356R (model: 8)**
- 8 UKSK cells (Kalibr/Oniks, Tsirkon claimed) and 24 Shtil-1 VLS — [Wikipedia 11356](https://en.wikipedia.org/wiki/Admiral_Grigorovich-class_frigates); [kchf.ru](https://www.kchf.ru/eng/ship/frigates/admiral_grigorovich.htm)

**Yasen-M pr. 885M (model: 32)**
- 8 SM-346 modules: 4 Oniks or Tsirkon each (32), or 5 Kalibr each (40) — [National Interest, Jun 2026 citing RUSI](https://nationalinterest.org/blog/buzz/russia-building-yet-another-yasen-m-class-submarine-ps-062326); [Wikipedia Yasen](https://en.wikipedia.org/wiki/Yasen-class)
- **Inconsistent source:** Militarnyi says "10 VLS SM-346" but gives the same 32/40 totals. Displacement 13,800 t — [Militarnyi, Jun 2026](https://militarnyi.com/en/news/russia-begins-construction-of-ninth-yasen-m-nuclear-submarine-equipped-with-zircon-missiles/)
- Perm (fifth 885M, commissioned 27 Nov 2026) is described as the first built for Tsirkon as standard — [Militrax, Nov 2026](https://militrax.com/news/yasen-m-vs-virginia-block-v-submarine-comparison)

**Kilo pr. 636.3 (model: 4)**
- Six 533 mm tubes and 18 weapons. "Only four Kalibr missiles reportedly can be included as part of the Kilo armament mix." Displacement about 3,100 t submerged (some sources 3,950). No towed array — [USNI Proceedings, Aug 2023](https://www.usni.org/magazines/proceedings/2023/august/russias-kilo-class-submarine-improved-and-more-deadly-ever)
- A salvo of up to 4. Total missile load "can be up to eight", including 3M54 anti-ship — [Militarnyi, Jan 2026](https://militarnyi.com/en/articles/improved-kilo-class-submarines-an-export-project-that-has-become-a-mainstay-of-the-russian-navy)

**Tu-22M3 (model: 3)**
- "Normally, the Tu-22M3 carries a single Kh-22; two or even three … only at the expense of fuel." No in-flight refuelling — [TWZ, Sep 2022](https://www.twz.com/russias-secretive-long-range-bomber-operations-against-ukraine)
- "Up to three … in overload configuration, although one is more usual" — [TWZ, May 2022](https://www.twz.com/we-may-have-our-first-sight-of-a-russian-bomber-launching-missiles-at-ukraine)
- For strike missions it carries 1–2. Three are carried only for transport — [Kyiv Post, Dec 2023](https://www.kyivpost.com/post/26102)
- The Tu-22M3 fire-control system can launch all three Kh-22 in one salvo — [Waypoint/Harpoon community](https://www.warfaresims.com/waypoint/articles/Article_045.pdf)

### Inferences
- **Burke 8:** correct for DDG 51–78 with Harpoon (8), or one NSM-retrofitted hull (up to 8). For a representative Flight IIA/III the anti-ship load is "k MST in VLS" plus SM-6 in secondary anti-surface mode. A typical mixed load is unknown; 4–8 MST is a guess. Consider renaming the label to "Harpoon/NSM (Flight I/II) or MST", or splitting the platform in two.
- **FREMM/T26 8:** fine for French FREMM (Exocet) and Italian GP (Teseo); 4 for Italian ASW. Type 26 has no fielded anti-ship missile as of 2026, so the "NSM" label applies to Type 23/45, not Type 26.
- **Virginia 12:** an upper bound (all 12 tubes MST). A realistic anti-ship mission load is probably fewer, and the "Harpoon" label is doubtful for Virginia (USNI Proceedings). Block V/SSGN (40) arrives only from FY2029.
- **P-8 4:** correct.
- **Coastal NSM 6:** below one battery (12 ready rounds, 3 launchers). It is acceptable only if it represents half a battery or 1.5 launchers. A full battery is 12.
- **Gorshkov 16:** correct for the 4 ships in service. In an anti-ship mission not all 16 will be anti-ship missiles (some cells hold Kalibr land-attack or Otvet), so 8–16 anti-ship missiles is realistic. Later hulls have 24–32 (sources conflict).
- **Grigorovich 8, Yasen-M 32, Kilo 4:** consistent with open sources. The Yasen-M figure of 32 assumes a full anti-ship load of Oniks/Tsirkon.
- **Tu-22M3 3:** overstated for a combat sortie. 1 is normal and 2 is possible; 3 means reduced radius.

### Gaps
- No open data on a typical MST loadout per Burke or per Virginia, or on MST stock numbers.
- No confirmation of how many Burkes besides Fitzgerald have NSM.
- No official data on the Kh-32 combat load per aircraft.

## Q2. Relative PDS (air/missile defence) and EW strength

### Takeaway
The model's PDS order (Burke 0.42 > Gorshkov 0.34 > FREMM/T26 0.32 > Grigorovich 0.28) matches open-source magazine and sensor data in direction. Open data give no reliable fire-channel counts for any ship, and Russian Pk figures are manufacturer claims. FREMM/T26 sits close to Gorshkov but covers very different ships: a French ASW FREMM has only 16 Aster 15 and no CIWS, while a Type 26 has 48 CAMM. ECM values (0.04–0.14) are in a plausible order. The Burke ECM value (0.10) may understate the SEWIP Block 3 + Nulka retrofit.

### Cited Findings
- Burke: Aegis with SPY-1D (Flight III: SPY-6), Mk 99 fire control, 90/96 Mk 41 cells (SM-2, SM-6, ESSM quad-packed), Phalanx CIWS — [FAS DDG-51](https://man.fas.org/dod-101/sys/ship/ddg-51.htm); [US Navy fact file](https://www.navy.mil/Resources/Fact-Files/Display-FactFiles/Article/2169871/destroyers-ddg-51)
- Aegis combat suite: SM-2/3/6, ESSM, CIWS, SPQ-9B, SLQ-32 SEWIP, Cooperative Engagement Capability. ESSM Block 2, SM-2 Block IIIC and SM-6 are active missiles that "could enhance" performance against anti-ship missiles — [DOT&E FY2024 Aegis](https://www.dote.osd.mil/Portals/97/pub/reports/FY2024/navy/2024aegis.pdf?ver=BrLK2QWptzXPdGb6aVdGEQ%3D%3D)
- Burke EW: SLQ-32(V)6 (SEWIP Block 2, electronic support) is going on DDGs. SLQ-32(V)7 (SEWIP Block 3, electronic attack, first fitted on USS Pinckney in 2023) is going on selected Flight IIA. Plus Mk 36 SRBOC and Mk 53 Nulka — [Wikipedia AN/SLQ-32](https://en.wikipedia.org/wiki/AN/SLQ-32_electronic_warfare_suite); [Northrop Grumman SEWIP Block 3](https://www.northropgrumman.com/what-we-do/mission-solutions/electronic-warfare/surface-electronic-warfare-improvement-program-sewip)
- Nulka: one decoy can protect against several anti-ship missiles, 2 decoys per Mk 53 launcher — [Lockheed Martin Nulka brochure](https://www.lockheedmartin.com/content/dam/lockheed-martin/rms/documents/electronic-warfare/Nulka-Brochure.pdf)
- A Chinese review, based on photos, puts a Burke at 4 twin Nulka launchers (8 decoys), 4 SRBOC launchers and Mk 59 inflatable decoys. It also gives FREMM phased-array jammers of about 64 kW (France) and 160 kW (Italy) — [国外主战舰载电子战装备 (2024)](https://html.rhhz.net/jckxjsgw/html/74237.htm) (secondary, photo-inferred)
- SEWIP Block 2 operational testing on CVN 78 found shortfalls and reliability below threshold — [DOT&E FY2021 SEWIP](https://www.dote.osd.mil/Portals/97/pub/reports/FY2021/navy/2021sewip.pdf?ver=AEAxVk__uL1acP8tkawabw%3D%3D)
- Gorshkov: 32 Redut cells (4×8), loaded with 32 9M96E/E2 (up to 120–150 km) or 128 quad-packed 9M100 (15 km). Poliment 5P-20K radar has 4 S-band AESA faces. 2 Palash CIWS — [Areion24, 2019](https://www.areion24.news/2019/11/29/les-fregates-admiral-gorshkov-le-debut-du-renouvellement-de-la-flotte-hauturiere-russe); [Red Samovar](https://redsamovar.com/2020/04/16/actu-les-fregates-admiral-gorshkov-izd-22350)
- Russian Pk claims for 9M96: 0.9 against aircraft, 0.7 against Harpoon — [US Army ODIN WEG](https://odin.t2com.army.mil/WEG/Asset/Admiral-Gorshkov_Class) (manufacturer claim relayed)
- Gorshkov EW: Prosvet-M, TK-28, 2 KT-308 and 8 KT-216 decoy launchers, 2 5P-42 Filin optical jammers — [russianships.info 22350](https://russianships.info/eng/warships/project_22350.htm); [Wikipedia 22350](https://en.wikipedia.org/wiki/Admiral_Gorshkov-class_frigate)
- Grigorovich: 24 Shtil-1 (9M317M) cells, 2 AK-630M, Igla/Verba. EW: TK-25-5 and 4 KT-216 — [Wikipedia 11356](https://en.wikipedia.org/wiki/Admiral_Grigorovich-class_frigates). Shtil-1 "can simultaneously engage up to 12 targets" at 3.5–32 km — [Naval Technology](https://www.naval-technology.com/projects/project-11356-admiral-grigorovich-class-frigates/) (export brochure figure; this source also wrongly lists Kashtan, which is an Indian Talwar fit)
- FREMM: French ASW ships have 16 Aster 15 (A43), except Bretagne and Normandie with 16 A50 (Aster 15/30). AAW variants have 32 Aster. Simbad-RC is being added from 2025, plus Narwhal 20 mm and the NGDS decoy launcher. Italian FREMM has 16 Aster 15/30 — [Wikipedia FREMM](https://en.wikipedia.org/wiki/FREMM_multipurpose_frigate)
- Type 26: 48 CAMM (Sea Ceptor) plus 24 Mk 41 — [Royal Navy City class](https://www.royalnavy.mod.uk/equipment/ships/city-class)

### Inferences
- Interceptor magazine (approximate): Burke about 40–60+ SAMs per mission load (part of 96 cells, ESSM ×4 per cell). Gorshkov 32 medium-range, or up to 128 short-range. Type 26 48. FREMM-FR ASW 16. Grigorovich 24. Burke > Gorshkov > Grigorovich is supported. FREMM (16 Aster) would sit below Gorshkov, and Type 26 (48 CAMM) roughly level with it. Averaging the two into 0.32 hides a large spread; consider separate rows.
- Grigorovich PDS 0.28 versus FREMM 0.32: plausible, since both have about 16–24 medium-range SAMs, and Grigorovich has gun CIWS while the French FREMM has none.
- Engine note: PDS reduces success twice (interception, then the `−0.35×pds` Ph penalty). So a difference of 0.42 versus 0.28 acts larger than the raw numbers suggest. This is worth keeping in mind when calibrating.

### Gaps
- No credible open count of simultaneous fire channels for Aegis (illuminator-limited for SM-2; less so for SM-6/ESSM Block 2), Poliment-Redut (the often-quoted "16 targets / 32 missiles" was not found in a citable source here) or Shtil-1 beyond the export brochure.
- No open data on real combat performance of Poliment-Redut or Burke soft-kill against modern supersonic missiles.

## Q3. Missile Ph, speed and warhead comparison (Dmg column)

### Takeaway
The figures quoted in the brief mostly check out: NSM about 120–125 kg, Harpoon 221 kg, Oniks 200–250 kg, Kh-22 about 950–1,000 kg. Two need correcting. Kalibr anti-ship has 200 kg on the domestic 3M54T/K (the 400–450 kg figures are 3M54E1/M1 variants). Tsirkon's warhead is now assessed by Ukrainian HUR at about 120 kg (other UA estimate 220 kg), not 300–400 kg. Tsirkon speed is claimed at Mach 8–9; recorded speed is at most Mach 6.8, and about Mach 4.5 in the terminal phase. The model's Dmg spread (48–70) is very compressed against a roughly 8× warhead range, and it overrates Tsirkon-armed platforms relative to warhead size.

### Cited Findings
- NSM: 120 kg titanium penetrating warhead, Mach 0.93, launch weight 407 kg — [Seaforces](https://www.seaforces.org/wpnsys/SURFACE/KDS-Naval-Strike-Missile.htm). Another source gives 125 kg and 185+ km, passive imaging IR seeker, low-observable airframe — [Defense&Tech, Oct 2026](https://defenseandtech.com/nsm-vs-harpoon-vs-exocet-comparison/)
- Harpoon: 221 kg WDU-18/B, Mach 0.85. RGM-84D range 140 km — [Designation-Systems](https://designation-systems.net/dusrm/m-84.html)
- Exocet MM40 Block 3: 160 kg, about 180–200 km, high subsonic — [CSIS Exocet](https://missilethreat.csis.org/missile/exocet); [L&T MBDA brochure](https://corpwebstorage.blob.core.windows.net/media/46399/exocet-mm40-block-3.pdf)
- LRASM: 454 kg, about 1,000 km (air-launched), low-observable — [Militarnyi, Sep 2025](https://militarnyi.com/en/news/p-8a-poseidon-patrol-aircraft-test-flights-a-long-range-lrasm-missile)
- MST: about 1,600 km, about Mach 0.74 — [Army Recognition](https://www.armyrecognition.com/news/navy-news/2026/us-navys-uss-spruance-destroyer-fires-new-maritime-strike-tomahawk-missile-in-epic-fury-operation). Warhead mass not found in a citable source.
- Oniks: 300 km on a high trajectory, 120 km on a low one. Mach 2.2 at altitude, Mach 2 low. 200 kg HE or 250 kg semi-armour-piercing — [CSIS SS-N-26](https://missilethreat.csis.org/missile/ss-n-26)
- Kalibr 3M54K/T (Russian domestic): 200 kg warhead, sea-skimming, supersonic terminal dash of Mach 2.9 — [US Army ODIN 3M54K](https://odin.t2com.army.mil/WEG/Asset/3M54K_(SS-N-27_Sizzler)_Russian_Anti-Ship_Cruise_Missile). 3M54E 200 kg / 220 km. 3M54E1 400 kg / 300 km. 3M54M1 450 kg (subsonic throughout) — [CSIS SS-N-27](https://missilethreat.csis.org/missile/ss-n-27-sizzler)
- Tsirkon: HUR puts the warhead at about 120 kg and the recorded maximum speed at Mach 6.8, not sustained. It is solid-fuel and quasi-ballistic — [HUR War&Sanctions](https://gur.gov.ua/en/content/warsanctions-hur-mo-publikuie-detali-shchodo-rosiiskoi-balistychnoi-rakety-3m22-tsyrkon); [Kyiv Independent, Aug 2026](https://kyivindependent.com/ukraines-military-intelligence-reveals-technical-details-of-russian-zircon-missiles)
- Tsirkon: a Ukrainian military estimate gives 220 kg (about 80 kg of explosive). The UA Air Force says it slows to about Mach 4.5 in the terminal phase. About 41% of 46 launched were shot down. Russia claims Mach 8–9 and over 1,000 km — [Ukrainska Pravda, Jun 2026](https://www.pravda.com.ua/eng/articles/2026/06/28/8041466). Patriot interceptions are claimed (UA) — [AeroTime, Feb 2026](https://www.aerotime.aero/articles/video-patriot-intercepts-zircon-hypersonic-missile-ukraine)
- Kh-22: about 5.8 t. Kh-22M/MA carries 960 kg of RDX, Mach 3.3–4.6, 600 km. Kh-32 has about 500 kg, about Mach 4+ and about 1,000 km — [Wikipedia Kh-22](https://en.wikipedia.org/wiki/Kh-22). The UA Air Force says 950 kg — [Air & Cosmos, Jan 2023](https://air-cosmos.latribune.fr/article/defense/7109782052325/ukraine-les-degats-du-missile-russe-kh-22-dit-tueur-de-porte-avions). GICHD gives a 580 kg explosive fill and a shaped-charge warhead — [GICHD ordnance guide 2025](https://www.gichd.org/fileadmin/user_upload/Explosive_Ordnance_Guide_for_Ukraine__GICHD___Third_Edition.pdf)
- Kh-22 is inaccurate against land targets and misses by hundreds of metres. Ukraine did not intercept any of more than 210 launched through Jan 2023 — [Air & Cosmos](https://air-cosmos.latribune.fr/article/defense/7109782052325/ukraine-les-degats-du-missile-russe-kh-22-dit-tueur-de-porte-avions)

### Inferences
- Model Dmg ratio Kh-22 (70) : NSM-coastal (50) = 1.4, against a warhead ratio of about 8 (950 vs 120 kg); Kh-32 at about 500 kg gives about 4. Compression may be a deliberate abstraction (kill thresholds, Harpoon-style damage points), but it should be stated. If the abstraction is kept, the internal order is what matters.
- Order issues: Gorshkov 62 and Yasen-M 65 (Oniks/Tsirkon/Kalibr) are above Burke 52 (Harpoon 221 kg / MST) and Virginia 58. If Tsirkon really carries 120–220 kg and Kalibr 3M54T 200 kg, Russian per-missile Dmg should be about equal to Harpoon, not higher. Kinetic energy at Mach 2–6 partly offsets this, but that is not documented in open sources. P-8 with LRASM (454 kg) at 55 is low relative to Harpoon-armed Burke at 52; the order is fine only if the P-8 is assumed to carry Harpoon.
- Ph (0.68–0.82): all values are similar. Open sources do not give Ph. Factors open sources do support: Kh-22's poor accuracy in land attack (Tu-22M3 Ph 0.68 is the lowest, which fits); NSM/LRASM low-observable and IIR/passive seekers (resistant to RF soft-kill, which is arguably more relevant to the ECM term); Tsirkon's terminal slowdown and interceptability (the Yasen-M Ph of 0.82, the highest in the table, rests largely on Russian claims).

### Gaps
- No official MST warhead mass or Ph data in open sources.
- Tsirkon warhead (120 vs 220 vs earlier 300–400 kg estimates) remains contested. All Russian speed and range figures are unverified.
- No open-source hit-probability data for any of these missiles against defended ships.

## Q4. Other column checks: DP (displacement proxy), Sensors and Signature

### Takeaway
DP is broadly proportional to displacement for surface ships (Burke 9,700 t → 155; Type 26/FREMM 6,000–6,900 t → 110; Gorshkov 5,400 t → 125; Grigorovich about 4,000 t → 100). The Gorshkov value of 125 looks high against FREMM's 110 given its smaller displacement. Signature values are reasonable for the surface ships. For submarines, Yasen-M (0.20) slightly quieter than Virginia (0.22) is contested, and Kilo 0.28 is plausible only when snorkelling (it is very quiet on battery).

### Cited Findings
- Displacements: Burke 8,230–9,700 long tons — [US Navy](https://www.navy.mil/Resources/Fact-Files/Display-FactFiles/Article/2169871/destroyers-ddg-51). French FREMM 6,000–6,278 t; Italian FREMM about 6,900 t — [defense.gouv.fr](http://www.defense.gouv.fr/en/multi-missions-frigate); [Marina Militare](https://www.marina.difesa.it/noi-siamo-la-marina/pilastro-logistico/log_amm/marinalles/Pagine/FREMM.aspx). Type 26 6,900 t — [DE&S](https://des.mod.uk/what-we-do/navy-procurement-support/type-26-frigate). Gorshkov 5,400 t full load — [russianships.info](https://russianships.info/eng/warships/project_22350.htm). Virginia 7,800 t submerged; Yasen-M 13,800 t — [US Navy](https://www.navy.mil/resources/fact-files/display-factfiles/article/2169558/attack-submarines-ssn/); [Militarnyi](https://militarnyi.com/en/news/russia-begins-construction-of-ninth-yasen-m-nuclear-submarine-equipped-with-zircon-missiles/). Kilo 3,100–3,950 t submerged — [USNI](https://www.usni.org/magazines/proceedings/2023/august/russias-kilo-class-submarine-improved-and-more-deadly-ever)
- Gorshkov signature: composite superstructure, a single integrated mast, a stealth-shaped A-192M gun mount and reduced RCS — [Red Samovar](https://redsamovar.com/2020/04/16/actu-les-fregates-admiral-gorshkov-izd-22350); [Areion24](https://www.areion24.news/2019/11/29/les-fregates-admiral-gorshkov-le-debut-du-renouvellement-de-la-flotte-hauturiere-russe)
- Type 26 has an acoustically quiet hull. The Royal Navy describes it as "at the forefront of stealth" — [Royal Navy](https://www.royalnavy.mod.uk/equipment/ships/city-class). FREMM: "versatile, durable and stealthy" — [defense.gouv.fr](http://www.defense.gouv.fr/en/multi-missions-frigate)
- Yasen-M: low-magnetic steel hull and anechoic coating. "By most accounts, the quietest submarines Russia has ever built" (relative to other Russian boats, not to Virginia) — [Militarnyi](https://militarnyi.com/en/news/russia-begins-construction-of-ninth-yasen-m-nuclear-submarine-equipped-with-zircon-missiles/); [Defense&Tech, Oct 2026](https://defenseandtech.com/virginia-class-vs-yasen-m/). The same comparison gives Virginia the edge for "sensor, processing and quieting reputation" — [Defense&Tech](https://defenseandtech.com/virginia-class-vs-yasen-m/)
- Kilo 636: improved quieting. No towed array (sensor limitation) — [USNI Proceedings](https://www.usni.org/magazines/proceedings/2023/august/russias-kilo-class-submarine-improved-and-more-deadly-ever)
- Sensors: Gorshkov has Poliment 5P-20K, Furke-4, 34K1 Monolit (surface/anti-ship targeting), Zarya-M and Vinyetka towed sonar — [Wikipedia 22350](https://en.wikipedia.org/wiki/Admiral_Gorshkov-class_frigate). Grigorovich has Fregat-M2EM, Garpun-B and MGK-335EM with a towed array — [Wikipedia 11356](https://en.wikipedia.org/wiki/Admiral_Grigorovich-class_frigates). P-8A has radar, EO, ESM and sonobuoys — [DOT&E](https://www.dote.osd.mil/Portals/97/pub/reports/FY2014/navy/2014p8a_poseidon_mma.pdf?ver=2019-08-22-110356-577). NSM CDS radar is customer-selected (Poland: TRS-15C) — [Kongsberg](https://www.kongsberg.com/what-we-do/defence-and-security/integrated-air-and-missile-defence/coastal-defence-system); [Seaforces](https://www.seaforces.org/wpnsys/SURFACE/KDS-Naval-Strike-Missile.htm)

### Inferences
- Gorshkov DP 125 vs FREMM 110: Gorshkov displaces about 15–20% less than FREMM/Type 26. A DP of about 105–110 would be more consistent unless DP is meant to include other survivability factors.
- Sensors: Burke 0.88 > Gorshkov 0.82 > FREMM 0.80 > Grigorovich 0.74 is plausible. Kilo 0.78 looks high for a boat with no towed array and a small hull sonar; Virginia/Yasen at about 0.90–0.92 are plausible. Coastal NSM 0.65 depends on external targeting (over-the-horizon via network); this is a scenario assumption.
- Signature: Yasen (0.20) < Virginia (0.22) contradicts the typical Western view (Virginia at least as quiet). Swapping or equalising the two is defensible. Since Signature also drives targeting weight, giving submarines non-zero PDS/Signature against anti-ship missiles is a modelling abstraction: anti-ship missiles cannot engage submerged boats.

### Gaps
- No open RCS figures in m² for any of these ships, and no open acoustic source levels for Virginia, Yasen-M or Kilo. Relative quietness rests on qualitative statements.
- Displacement for Grigorovich (about 4,000 t full load) was not confirmed in the sources fetched here.
