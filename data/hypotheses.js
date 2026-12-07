// Competing hypotheses about where the three states are going, the research problems they open,
// scenarios by country, and the theoretical lenses behind them.
// Verdicts are judgements made in December 2026, meant to be revised as the signposts move.

window.VERDICTS = {
  likely: ["Likely", "green"],
  plausible: ["Plausible", "teal"],
  contested: ["Contested", "ochre"],
  unlikely: ["Unlikely", "red"],
  interpretive: ["Interpretive lens", "purple"]
};

window.FAMILIES = {
  structural: "Structural and historical",
  institutional: "Institutional",
  fiscal: "Fiscal and political-economic",
  critical: "Critical theory",
  mobilization: "Demographic and mobilization",
  geopolitical: "Geopolitical and ecological",
  social: "Religion, caste and class",
  territorial: "Territorial and integrative futures"
};

window.HYP = [
{id:"H1", fam:"structural", verdict:"likely", hz:"Explanatory",
 t:"One inheritance, three variations",
 claim:`India's formal democracy and Pakistan's and Bangladesh's authoritarian episodes are variations on one structural tension, inherited from the Raj: a strong executive state built for control, and a mass politics organized by identity.`,
 mech:`The colonial state left powerful unelected institutions and weak representative ones. Whichever force captured the state at independence, a party or the army and bureaucracy, set the path, but neither could escape the tension, so authoritarian practices recur even in India and democratic pressures recur even in Pakistan.`,
 forv:`Emergency laws, preventive detention and Section 144 survive in all three. Executive aggrandizement recurs in India (1975, and critics argue since 2014). Pakistan's civilian governments and Bangladesh's elected ones have repeatedly used the same coercive tools as military rulers.`,
 against:`The hypothesis risks explaining everything and predicting nothing. India's seventy years of turnover are a difference of kind, not degree, and Tudor shows that party strength and class coalitions at independence, not the inheritance alone, made the difference. Naseemullah adds that the inheritance was itself uneven across regions.`,
 nuance:`Best read as a statement about the range of possibilities, not about outcomes. The inheritance sets the repertoire; politics chooses from it.`,
 sign:["Use of colonial-era laws (sedition, preventive detention, Section 144) by elected governments","Whether new constitutional amendments strengthen or weaken executive power"],
 rp:["R1","R2"], lib:["democracy and authoritarianism in south asia","the state in post-colonial societies","patchwork states"]},

{id:"H2", fam:"institutional", verdict:"likely", hz:"Explanatory",
 t:"The founding coalition decides the regime",
 claim:`Regimes in the region were set by the strength of the party that captured the state at independence and by the class coalition behind it.`,
 mech:`A disciplined party with a cross-class coalition (Congress) could subordinate the army and bureaucracy; a weak party of landlords (the Muslim League in the Pakistan areas) could not. Early choices then locked in through institutions and expectations.`,
 forv:`Tudor's comparison of India and Pakistan; the speed of Pakistan's slide (dissolution in 1954, coup in 1958); the Awami League's dominance and quick collapse into one-party rule in Bangladesh, which fits a strong party with a weak commitment to competition.`,
 against:`Bangladesh began with a strong founding party and still fell to the army within four years, which suggests the party's commitment to rules matters as much as its strength. Threat environment (Jalal) and leaders' deaths (Jinnah, Liaquat) are alternative explanations for Pakistan.`,
 nuance:`Strength without commitment to losing is not enough. The variable is a party strong enough to control the state and committed enough to competition to share it.`,
 sign:["Not predictive in itself; it frames how new founding moments, such as Bangladesh after 2024, might settle"],
 rp:["R3"], lib:["the promise of power","the state of martial rule"]},

{id:"H3", fam:"structural", verdict:"unlikely", hz:"10–25 years",
 t:"Balkanization: India or Pakistan will break apart",
 claim:`Pakistan, India or both will lose territory to secession in the medium term, as Pakistan did in 1971.`,
 mech:`Peripheral grievance, insurgency, economic crisis and an overstretched centre combine until a region breaks away, as East Pakistan did and as the USSR and Yugoslavia did.`,
 forv:`Pakistan's Baloch insurgency is the longest and most violent yet, with coordinated attacks across the province in 2026; the TTP operates from Afghanistan; Khyber Pakhtunkhwa and Balochistan account for nearly all of Pakistan's violence-related deaths. India faces north-south tension over delimitation and fiscal transfers.`,
 against:`Since 1945 successful secessions have needed an intervening outside power (Bangladesh, Kosovo, East Timor) or a centre that dissolved itself (USSR, Yugoslavia). No neighbour will sponsor Baloch secession: Iran has its own Baloch, China has heavy investments, and no power will partition a nuclear state. Balochistan holds about 6 per cent of Pakistan's population. India has absorbed secessionist pressure repeatedly, through linguistic states and accords.`,
 nuance:`The hypothesis confuses state weakness with state breakdown. The likelier failure is hollowing out (H4), and fragmentation would require specific signposts that are absent.`,
 sign:["Ethnic splits in Pakistan's army or a failure to pay soldiers","Open sponsorship of separatists by a major power","The Punjabi elite concluding a periphery costs more than it is worth","In India, a southern political consensus that the union is extractive, combined with economic crisis"],
 rp:["R4","R5","R6"], lib:["patchwork states","pakistan: a hard country","remapping india","networks of rebellion"]},

{id:"H4", fam:"structural", verdict:"likely", hz:"Under way",
 t:"Decay in place: Pakistan hollows out without breaking",
 claim:`Pakistan's borders will hold while the state's authority retreats from its peripheries, insurgency becomes chronic, growth stays low and the educated leave.`,
 mech:`A narrow fiscal base, a security-first state and an elite bargain that resists reform leave the state unable to deliver in its peripheries, while external rescues and emigration prevent crisis from becoming collapse.`,
 forv:`Rising insurgent violence in two provinces since 2021; record emigration of graduates; tax-to-GDP near 10 per cent and IMF expectations of stagnation; the state's reliance on military operations in Balochistan and Khyber Pakhtunkhwa.`,
 against:`Lieven argues kinship networks and patronage make Pakistan resilient, and its core, Punjab and urban Sindh, keeps functioning. The army's improved standing after May 2025 and renewed external support may buy time and investment.`,
 nuance:`Decay and resilience can coexist: too resilient to collapse, too captured to reform. The question is the trend at the edges, not the core.`,
 sign:["Territory or highways the state cannot secure","Fiscal transfers to provinces cut or delayed","Emigration figures","Investment projects in Balochistan stalled"],
 rp:["R6","R7","R8"], lib:["pakistan: a hard country","pakistan: the economy of an elitist state","military inc"]},

{id:"H5", fam:"fiscal", verdict:"likely", hz:"10 years",
 t:"The garrison holds while patrons pay",
 claim:`Pakistan's military-led order will remain stable as long as external finance (IMF, Gulf, China, the United States) covers the gap left by a narrow tax base.`,
 mech:`Skocpol's conditions for regime collapse are external pressure, fiscal crisis, elite split and mobilization from below. Pakistan has the first; external money prevents the second; the army's cohesion prevents the third; and Punjab's demobilization limits the fourth.`,
 forv:`Every past crisis ended in a rescue. The 27th Amendment shows the high command united and entrenched. The crackdown after May 2023 broke mass mobilization.`,
 against:`Patrons' willingness is not guaranteed: geopolitical shifts, US-China rivalry or Gulf priorities could end it. Debt service is rising. A severe climate disaster or war could overwhelm rescues.`,
 nuance:`The hypothesis implies that reform will come, if at all, only through a crisis that patrons refuse to fund, the route by which South Korea and Indonesia changed course.`,
 sign:["Size and conditions of IMF programmes","Gulf and Chinese deposits and rollovers","Debt service as a share of revenue","Any public division in the high command"],
 rp:["R7","R9"], lib:["states and social revolutions","gambling on development","pakistan: the economy of an elitist state"]},

{id:"H6", fam:"institutional", verdict:"contested", hz:"10–15 years",
 t:"Convergence: the three states drift toward competitive authoritarianism",
 claim:`India's democratic exception is eroding while Pakistan entrenches military primacy and Bangladesh rebuilds a dominant-party system, so that the three converge on regimes with elections but a tilted field.`,
 mech:`Majoritarian mandates, captured institutions and pressure on courts, press and opposition, in Levitsky and Way's sense, under the pressure of populist and security politics common to the region.`,
 forv:`V-Dem and Freedom House downgraded India after 2014; the 26th and 27th Amendments in Pakistan; the Awami League's exclusion from Bangladesh's 2026 election and a new supermajority.`,
 against:`India's ruling party still loses state elections (Kerala and Tamil Nadu in 2026, Karnataka and Himachal earlier) and lost its single-party majority in 2024. Bangladesh's 2026 election was judged credible by EU observers. Classification by indices is disputed.`,
 nuance:`Convergence in direction is not convergence in kind. India remains competitive; the question is whether competition survives a long period of one-party dominance.`,
 sign:["Defeat of the ruling party in a national election and a peaceful handover (India)","Treatment of the Awami League and the press (Bangladesh)","Judicial independence after the 27th Amendment (Pakistan)"],
 rp:["R10","R11"], lib:["competitive authoritarianism","killing a constitution","voting in a hybrid regime"]},

{id:"H7", fam:"institutional", verdict:"plausible", hz:"5–10 years",
 t:"India's federal bargain will be renegotiated, painfully",
 claim:`The end of the freeze on parliamentary seats after the next census, together with disputes over tax devolution and language, will force a new federal bargain between the populous north and the richer south.`,
 mech:`Seat allocation by population shifts power to slower-developing northern states, which southern parties see as a penalty for success; at the same time a dominant national party wins in the east (West Bengal 2026) while regional parties hold the south.`,
 forv:`Southern chief ministers' coordinated objections to delimitation; disputes over GST and Finance Commission transfers; the 2026 state results, which an ISAS brief read as a further sign of centralisation.`,
 against:`India has renegotiated federal bargains before, through linguistic states and coalition governments, and the freeze can be extended, as it was in 2001. Seat numbers can be expanded rather than redistributed.`,
 nuance:`Renegotiation can strengthen the union if it is bargained, and destabilize it if imposed. This is India's most important structural risk, and its most likely source of a new settlement.`,
 sign:["The census timetable and the delimitation commission's terms","Whether the total number of seats rises","Southern states' joint actions","Changes to the Finance Commission formula"],
 rp:["R12"], lib:["remapping india","why ethnic parties succeed"]},

{id:"H8", fam:"mobilization", verdict:"unlikely", hz:"10 years",
 t:"The youth bulge brings a Bangladesh-style rupture to Pakistan",
 claim:`Pakistan's very young, underemployed and connected population will produce an uprising that topples the military-led order, as students toppled Hasina in 2024.`,
 mech:`Goldstone's demographic-structural pressure: more educated aspirants than positions, rising prices and blocked mobility, mobilized through social media.`,
 forv:`PTI's mass youth support and the May 2023 protests; graduate unemployment; Bangladesh's demonstration effect.`,
 against:`In 1990 and 2024 Bangladesh's regimes fell because the army refused to defend them; Pakistan's army is the regime. The 2023 protests were crushed. Emigration drains the educated. Nonviolent discipline and cross-class coalitions (Chenoweth and Stephan) are absent outside the lawyers' movement precedent.`,
 nuance:`The bulge raises the odds of unrest, not of democracy. A rupture is more plausible in Bangladesh again, if the new government repeats the old habits, than in Pakistan.`,
 sign:["Divisions in the army","Cross-class alliances (lawyers, traders, students)","Economic shocks to the urban middle class in Punjab"],
 rp:["R13","R14"], lib:["why civil resistance works","revolution and rebellion in the early modern world","a clash of generations"]},

{id:"H9", fam:"critical", verdict:"interpretive", hz:"Explanatory",
 t:"Dominance without hegemony",
 claim:`The successor states, like the Raj, rule more through coercion and patronage than through consent to a shared project. Their elites have achieved dominance but not hegemony, so legitimacy crises recur.`,
 mech:`Guha's analysis of colonial power, Chatterjee's passive revolution in which a new elite takes the state without transforming society, and Aasim Sajjad Akhtar's account of a Pakistani \"politics of common sense\" in which patronage substitutes for ideology.`,
 forv:`The recurrence of crises of legitimacy; the use of religion and nationalism to manufacture consent (Pakistan's ideology, Hindu nationalism in India); Chatterjee's political society, in which most citizens deal with the state as populations to be managed.`,
 against:`As a predictive claim it is weak: dominance without hegemony has lasted for decades. India's elections and Hindu nationalism's mass appeal suggest hegemony is achievable, if contested. The lens can make every state look illegitimate.`,
 nuance:`Most useful for explaining why order needs constant force and patronage, and why ideological projects (Islamization, Hindutva) are attempts at hegemony. Use it as a lens, not a forecast.`,
 sign:["Not a forecast; read alongside H5 and H6 for what coercion-based order implies"],
 rp:["R15","R16"], lib:["dominance without hegemony","the politics of the governed","the politics of common sense"]},

{id:"H10", fam:"institutional", verdict:"likely", hz:"Under way",
 t:"Courts that become powerful get captured",
 claim:`Where courts rise to check the executive, the executive and its allies answer by changing how judges are chosen and what courts may hear.`,
 mech:`Kureshi's account of Pakistan: the court's alliance with the lawyers and the middle class let it challenge governments, which made it valuable to control. Similar dynamics appear in disputes over appointments in India and Bangladesh.`,
 forv:`Pakistan's 26th and 27th Amendments; Bangladesh's 16th Amendment (2014) giving parliament power to remove judges, struck down by the court, whose Chief Justice then left office; disputes over India's collegium and the struck-down National Judicial Appointments Commission (2015).`,
 against:`India's collegium has resisted change, and courts in all three have also been accused of overreach. Court-curbing can be a democratic correction as well as capture.`,
 nuance:`The direction of capture matters: by elected majorities, by the army, or by the judges themselves.`,
 sign:["Who appoints judges and constitutional benches","Cases transferred or withdrawn","Treatment of judges who rule against the executive"],
 rp:["R17"], lib:["seeking supremacy","killing a constitution"]},

{id:"H11", fam:"fiscal", verdict:"likely", hz:"Explanatory and predictive",
 t:"Institutions follow the political settlement",
 claim:`Formal reforms fail unless they match the distribution of holding power among organized groups. Pakistan's tax and governance reforms fail because the groups they would tax hold more power than the groups that would gain.`,
 mech:`Mushtaq Khan's political settlements framework; Dercon's elite bargains; Slater's protection pacts, in which elites accept a strong, taxing state only when they fear disorder from below.`,
 forv:`Repeated IMF-backed reforms in Pakistan that do not raise the tax ratio; Bangladesh's growth under competitive clientelism; India's 1991 reforms, which succeeded because business and political elites shared an interest in growth.`,
 against:`The framework can explain any outcome after the fact. Some reforms succeed against powerful interests through crisis or leadership.`,
 nuance:`Its predictive use is negative: expect reforms to stall where they threaten the strongest groups, and look for shifts in holding power, not new laws, as the sign of change.`,
 sign:["Taxation of agricultural income and real estate actually collected","New entrants to the elite (exporters, tech) gaining political weight","Military business brought under audit"],
 rp:["R9","R18"], lib:["political settlements","gambling on development","ordering power"]},

{id:"H12", fam:"geopolitical", verdict:"plausible", hz:"Conditional",
 t:"Peace would civilianize Pakistan",
 claim:`A durable normalization of India–Pakistan relations would be the strongest force for civilian rule in Pakistan, because the threat from India is the army's central claim to primacy.`,
 mech:`Lower threat reduces the army's budget share, its warrant and its control of foreign policy, and opens trade that strengthens business groups with an interest in peace.`,
 forv:`The army's standing rose after the May 2025 conflict; periods of thaw (1999 Lahore, 2004–2007 backchannel) coincided with economic gains; trade studies show large potential gains.`,
 against:`Normalization is unlikely: the 2025 conflict and India's suspension of the Indus Waters Treaty moved the other way. The western front with Afghanistan now supplies a threat of its own. The army could adapt its warrant to internal security.`,
 nuance:`Plausible as a conditional, improbable as a forecast. The water question may become the next great source of hostility.`,
 sign:["Resumption of trade and dialogue","The status of the Indus Waters Treaty","Defence budget share"],
 rp:["R19"], lib:["army and nation","the army and democracy"]},

{id:"H13", fam:"fiscal", verdict:"contested", hz:"5–10 years",
 t:"The Bangladesh paradox continues",
 claim:`Bangladesh will keep developing faster than its governance would predict, because the bargain behind its growth (garments, remittances, NGOs, elite fear of disorder) survives changes of government.`,
 mech:`Hossain's \"aid lab\": elites accepted social provision to prevent disorder after the 1974 famine; competitive clientelism shared the rents of growth between parties.`,
 forv:`Growth and social gains continued through military rule, two-party rule and Awami League dominance; the 2026 election's peaceful conduct.`,
 against:`Graduation from Least Developed Country status removes trade preferences; garment automation and competition threaten jobs; graduate unemployment drove the 2024 uprising; banking sector losses under the previous government were large.`,
 nuance:`The paradox may have depended on a growth model now reaching its limits. The next decade tests whether the bargain can be rebuilt around new sectors.`,
 sign:["Export diversification","Banking reform","Treatment of the opposition","Youth unemployment"],
 rp:["R20"], lib:["the aid lab","political settlement dynamics","bangladesh: politics, economy and civil society"]},

{id:"H14", fam:"mobilization", verdict:"likely", hz:"Under way",
 t:"Exit stabilizes the regime and weakens reform",
 claim:`Mass emigration of the educated, especially from Pakistan, lowers the pressure for change while draining the constituency that would carry it.`,
 mech:`Hirschman's exit, voice and loyalty: when exit is easy, voice weakens. Remittances also finance households and the balance of payments, cushioning crises.`,
 forv:`Record emigration from Pakistan after 2022; remittances as a large source of foreign exchange in Pakistan and Bangladesh; diaspora politics that is loud abroad and weak at home.`,
 against:`Diasporas can fund and amplify opposition (PTI's overseas base); return migration brings skills and expectations; remittances can finance independent media and civil society.`,
 nuance:`Exit changes the form of voice rather than ending it. The net effect on reform is an open research question.`,
 sign:["Emigration and remittance data","Diaspora voting rights","Restrictions on travel or speech of diaspora critics"],
 rp:["R14"], lib:["exit, voice, and loyalty"]},

{id:"H15", fam:"geopolitical", verdict:"plausible", hz:"10–25 years",
 t:"Water and climate become the next driver of conflict",
 claim:`Climate stress and water disputes will reshape the region's politics, through floods, heat, river disputes and migration, and will test states more than insurgencies do.`,
 mech:`Disasters strain fiscal capacity and legitimacy; shared rivers (the Indus, the Ganges–Brahmaputra) become instruments of rivalry; displacement feeds urban pressure.`,
 forv:`Pakistan's 2022 floods; India's holding of the Indus Waters Treaty in abeyance in 2025; Bangladesh's exposure to sea-level rise and cyclones.`,
 against:`Disasters have also produced cooperation and state capacity (Bangladesh's cyclone preparedness); water wars have rarely occurred historically.`,
 nuance:`Climate acts through existing institutions: it magnifies weak states' weaknesses. It is a multiplier, not a cause.`,
 sign:["Treaty status and river data sharing","Disaster losses as a share of GDP","Climate finance flows"],
 rp:["R19","R21"], lib:["unruly waters"]},

{id:"H16", fam:"geopolitical", verdict:"contested", hz:"Historical",
 t:"The strategic-partition thesis: Britain divided India with the Great Game in mind",
 claim:`Britain came to favour a separate Pakistan because it expected a Muslim state on the Soviet frontier, near the Gulf's oil, to be a more reliable strategic partner than a Congress-led India; strategic calculation, not only communal deadlock, shaped Partition and its boundaries.`,
 mech:`A century of Great Game thinking had trained British officials to see the north-west as the hinge of Asia. With the Soviet Union rising and Nehru committed to non-alignment, officials such as Caroe and Wavell, on Sarila's reading, preferred an arrangement that kept the frontier, Kashmir's north and the route to the Gulf in friendly hands.`,
 forv:`Caroe's own writing, from the Round Table in 1949 to Wells of Power in 1951, argued exactly this logic and found an audience in Washington. Sarila, who served as Mountbatten's aide-de-camp, assembles British documents on strategic fears about the Soviet Union and the oil wells. In Gilgit a British officer led the coup that took the region to Pakistan in November 1947. Pakistan joined Western alliances within seven years.`,
 against:`Mountbatten's instructions sought a unitary government, and the Cabinet Mission of 1946 tried to keep India united. Philip Ziegler's review judged Sarila's theory largely wrong: absence of strategic language in Mountbatten's minutes is read as duplicity, which cannot be falsified. Jalal's <i>The Sole Spokesman</i> explains Partition through Jinnah's bargaining and the Congress's refusal of a loose federation. The Radcliffe award gave India Gurdaspur, its road to Kashmir, which a pro-Pakistan design would not have done.`,
 nuance:`Separate three claims: that a strategic mindset existed (well supported); that it shaped events at the edges, in Gilgit and in the treatment of the frontier (plausible); and that it caused Partition (not established). The thesis also risks denying Indian agency, Muslim and Congress alike.`,
 sign:["Not a forecast. It matters for how each state tells its founding story, and for Pakistan's belief that its value lies in its location"],
 rp:["R22"], lib:["the shadow of the great game","the sole spokesman","wells of power","the future of the great game"]},

{id:"H17", fam:"geopolitical", verdict:"likely", hz:"Under way",
 t:"Geopolitical rent: Pakistan's geography pays for its garrison",
 claim:`Pakistan's military-led order survives because its location, between South Asia, Central Asia, Iran, China and the Gulf, earns external rent that the army brokers; each new great-power contest renews the rent and postpones the domestic bargain that would require taxing elites.`,
 mech:`A rentier logic: external finance tied to alignment flows through the security establishment, strengthens it against civilians and makes elite taxation unnecessary. The Great Game, the Cold War, the Afghan jihad, the war on terror, China's Belt and Road and now US–China rivalry and the Iran war are successive markets for the same asset.`,
 forv:`American alliances in 1954–55 preceded the 1958 coup; aid surges coincided with Zia's and Musharraf's rule; CPEC from 2015; the Saudi defence pact of September 2025; Washington's courting of Pakistan's army chief and minerals deals in 2025 and 2026; Pakistan's hosting of US–Iran talks in 2026. Throughout, the tax ratio stayed near 10 per cent.`,
 against:`Rent has repeatedly dried up, after 1965, after 1990 and after 2011, without ending military primacy, which suggests the army's position rests on more than rent. China's investment has brought debt as well as cash. India, with no rent of this kind, also built a strong security state.`,
 nuance:`Rent is a sustaining condition, not the origin, of military primacy. The hypothesis predicts that civilian control and elite taxation become likelier when geopolitical demand for Pakistan falls, and less likely when it rises, as it has since 2025.`,
 sign:["New defence or minerals agreements with the United States, China or the Gulf","Whether external money comes with fiscal conditions","US–China rivalry and the Iran war's outcome","Baloch reaction to minerals deals in their province"],
 rp:["R23","R9"], lib:["wells of power","disenchanted allies","magnificent delusions","the china-pakistan axis"]},

{id:"H18", fam:"social", verdict:"plausible", hz:"10–25 years",
 t:"Religion becomes the master variable",
 claim:`Religious nationalism, not institutions or economics, will increasingly define politics in all three states: Hindu nationalism in India, an Islamic state identity contested by more radical movements in Pakistan, and a resurgent Islamist party in Bangladesh.`,
 mech:`Each state's founding question, who the nation is, was never settled. Mass politics organized around religion since 1909 rewards parties that claim to speak for the majority faith, and social media amplifies it.`,
 forv:`The BJP's dominance since 2014; the street power of religious parties such as the TLP in Pakistan and blasphemy politics; Jamaat-e-Islami's strong second place in Bangladesh's 2026 election, the best in its history.`,
 against:`Voters in all three still respond to economics, caste, region and candidates; the BJP lost its majority in 2024; Pakistan's religious parties win few seats; Bangladesh's voters chose the BNP, not Jamaat.`,
 nuance:`Religion works best as a framer of who belongs, rather than as a direct determinant of votes. Read with H9: religious nationalism is the main bid to turn dominance into hegemony.`,
 sign:["Vote shares of religious parties","Laws on conversion, blasphemy and citizenship","Curricula and the treatment of minorities"],
 rp:["R24","R15"], lib:["creating a new medina","the saffron wave","god willing"]},

{id:"H19", fam:"social", verdict:"plausible", hz:"Explanatory and predictive",
 t:"Revolution from below: caste and class decide democratic depth",
 claim:`Democracy deepens where subordinate castes and classes gain political power through elections, as in India's "silent revolution" of lower-caste parties; it stays shallow where landed elites keep their hold, as in much of rural Pakistan.`,
 mech:`Elections give numbers power only where the numerous are organized. In India, Ambedkar's legacy, reservations and caste-based parties turned votes into representation. In Pakistan, the absence of thorough land reform left landed families as the electable intermediaries whom the army and parties court.`,
 forv:`Jaffrelot's account of the rise of lower castes in north Indian politics; the coalition era; the persistence of landed "electables" in Pakistan's parliaments; Bangladesh's comparatively flat agrarian structure and its NGO-mobilized poor.`,
 against:`Lower-caste empowerment in India coexists with majoritarian consolidation, as the BJP has absorbed many lower-caste voters. Pakistan's urban middle class, not peasants, has driven its recent politics.`,
 nuance:`The variable is organization, not numbers. India's caste count in the coming census will reopen the question of representation.`,
 sign:["India's caste enumeration and any demand to lift the reservation ceiling","Land reform or agricultural taxation in Pakistan","Representation of the poor in Bangladesh's new parliament"],
 rp:["R25","R16"], lib:["india's silent revolution","annihilation of caste","pakistan: the economy of an elitist state"]},

{id:"H20", fam:"territorial", verdict:"plausible", hz:"5–25 years",
 t:"Internal reorganization: new provinces and states",
 claim:`The next changes to the map will be inside existing borders: new provinces in Pakistan, new states in India, and a settled constitutional status for Gilgit-Baltistan.`,
 mech:`Large provinces deliver services poorly and contain regions that feel neglected (Saraiki south Punjab, Bahawalpur, Hazara, Karachi). Parties court their voters. India's practice shows that new units can be created without weakening the union.`,
 forv:`India's reorganizations of 1956, 2000 and 2014; Pakistan's merger of the tribal areas in 2018; the federal government's proposal of new provinces in July 2026, with ministers speaking of several by the New Year.`,
 against:`Pakistan has never created a province. Article 239 requires the affected province's assembly to agree, and the Sindh Assembly rejected division in September 2026. The NFC formula, Senate parity and the 1991 water accord would all have to be reopened.`,
 nuance:`The decisive question is direction. Bargained with the provinces, reorganization deepens federalism; imposed from the centre, it can dilute the provinces strengthened by the 18th Amendment and serve centralisation under the name of devolution.`,
 sign:["A published map or draft amendment","Votes in the affected provincial assemblies","How the NFC award and Senate seats are reallocated","Gilgit-Baltistan's constitutional status"],
 rp:["R26"], lib:["remapping india","is pakistan about to carve out"]},

{id:"H21", fam:"territorial", verdict:"unlikely", hz:"Within 10 years; plausible over 25",
 t:"Functional reintegration: corridors, trade and a revived region",
 claim:`The borders of 1947 will soften before they move: corridors, trade, water and power sharing, and a revived regional organization.`,
 mech:`Economic gains, religious and family ties, and climate pressures push toward cooperation; security establishments and nationalist politics push against it. Small, functional openings can build trust if they survive crises.`,
 forv:`The Kartarpur Corridor showed a visa-free crossing could work; Bangladesh's new government and the Maldives pressed for SAARC's revival in 2026; the World Bank estimates regional trade far below its potential.`,
 against:`Kartarpur has been shut from India's side since May 2025; there has been no SAARC summit since 2014 and India's position has not changed; bilateral trade has been largely suspended since 2019; the Indus Waters Treaty is in abeyance.`,
 nuance:`Reintegration is the companion of H12: it depends on India–Pakistan normalization and would reinforce it. Sub-regional links that exclude Pakistan, with Bangladesh, Bhutan and Nepal, may advance while the wider region stays frozen.`,
 sign:["Kartarpur reopened from India's side","Trade through Wagah resumed","A SAARC summit convened","Indus Waters Treaty restored"],
 rp:["R27"], lib:["a glass half full","members push to revive saarc","extant security scenario"]},

{id:"H22", fam:"territorial", verdict:"unlikely", hz:"25 years and beyond",
 t:"Reunification of a partitioned province, or a subcontinental union",
 claim:`The partitions of Punjab and Bengal, or of the subcontinent itself, will be undone in some form: a united Punjab, a united Bengal, a confederation or a South Asian union.`,
 mech:`Shared language, culture and memory across the partition lines, and the economic logic of a single region, would eventually overcome the political logic of separation.`,
 forv:`Deep shared culture across both lines; the unity projects of 1947 (the Unionists in Punjab, the Suhrawardy–Bose plan in Bengal); proposals by Lohia and Jayaprakash Narayan for an India–Pakistan confederation; the European Union as a model.`,
 against:`The partition lines follow religious majorities and coincide with the cores of existing states: a united Punjab would require Pakistan's dissolution. Bangladesh's nationhood rests on an identity distinct from West Bengal's. Historical reunifications of divided nations came through war (Vietnam), a bloc's collapse (Germany) or a fragile merger later broken (Yemen), and none involved nuclear states. \"Akhand Bharat\" rhetoric makes the idea threatening to neighbours.`,
 nuance:`The cultural bonds are real, and they are a resource for H21, not a path to merger. Reintegration is thinkable only as voluntary cooperation among sovereign states.`,
 sign:["Political movements, not only cultural ones, for cross-border union","Official use of Akhand Bharat or confederation language","Opinion surveys in both Punjabs and both Bengals"],
 rp:["R28"], lib:["khizr tiwana","bengal divided","guilty men of india's partition"]}
];

window.RP = [
 {id:"R1", t:"Measuring the colonial legacy in law", q:"How often, by whom and against whom are colonial-era laws (sedition, preventive detention, Section 144) used in each country since 1947?", m:"Build a comparative dataset of cases and orders from court records, gazettes and news archives.", hy:["H1","H9"]},
 {id:"R2", t:"The district as a unit of comparison", q:"Does the colonial district administration still govern differently from elected local government, and does that vary across the three states?", m:"Paired district studies across a border (Punjab–Punjab, Bengal–Bengal).", hy:["H1"]},
 {id:"R3", t:"Founding moments compared", q:"Does Bangladesh after 2024 fit Tudor's founding-coalition model, and what does the new constitution-making process reveal about party commitment to competition?", m:"Process tracing of the July Charter and its implementation.", hy:["H2"]},
 {id:"R4", t:"Why secessions fail", q:"What separated 1971 from the failed secessions in the region (Khalistan, Mizoram, Balochistan)?", m:"Structured comparison of cases on territory, sponsorship, elite splits and accommodation.", hy:["H3"]},
 {id:"R5", t:"Subnational orders", q:"Where does the state govern directly, by bargain or not at all, and how has that map changed since 2001?", m:"Map governance types by district using Naseemullah's categories and violence data.", hy:["H3","H4"]},
 {id:"R6", t:"The Baloch insurgency's social base", q:"How have the BLA's recruitment, the BYC's nonviolent movement and the state's response changed since 2004, and what would accommodation require?", m:"Event data, interviews, analysis of enforced-disappearance cases.", hy:["H3","H4"]},
 {id:"R7", t:"Hollowing out, measured", q:"Can state retreat be measured: service delivery, tax collection, courts and security by district over time?", m:"Composite subnational state-capacity index.", hy:["H4","H5"]},
 {id:"R8", t:"Emigration and the state", q:"Who leaves Pakistan, from where, with what skills, and what does it do to institutions they leave?", m:"Bureau of Emigration data, surveys of graduates, institutional case studies.", hy:["H4","H14"]},
 {id:"R9", t:"Who is not taxed", q:"How large are the untaxed incomes of agriculture, real estate, retail and military enterprise, and who defends their exemption?", m:"Tax expenditure analysis; legislative and lobbying histories.", hy:["H5","H11"]},
 {id:"R10", t:"Measuring democratic erosion without indices", q:"What indicators of democratic quality in India are robust to the disputes over V-Dem and Freedom House?", m:"Build indicators from court cases, election data, press cases and agency actions.", hy:["H6"]},
 {id:"R11", t:"Dominant parties compared", q:"How do the BJP since 2014, the Awami League after 2009 and the BNP after 2026 compare in their treatment of opposition and institutions?", m:"Comparative institutional analysis.", hy:["H6"]},
 {id:"R12", t:"Delimitation scenarios", q:"What are the political consequences of the possible delimitation formulas for India's federal balance?", m:"Simulation of seat allocations and coalition outcomes.", hy:["H7"]},
 {id:"R13", t:"Why Pakistan's mobilizations fail", q:"Why did the lawyers' movement succeed and the PTI's mobilization of 2023 fail?", m:"Comparison on coalition breadth, nonviolence and security-force response.", hy:["H8"]},
 {id:"R14", t:"Youth, graduates and politics", q:"How do graduate unemployment, emigration intentions and political participation relate among the young in the three countries?", m:"Comparable youth surveys.", hy:["H8","H14"]},
 {id:"R15", t:"Hegemony projects", q:"Are Islamization in Pakistan and Hindu nationalism in India comparable attempts to turn dominance into hegemony?", m:"Gramscian comparative analysis of curricula, media and party organization.", hy:["H9"]},
 {id:"R16", t:"Political society in practice", q:"How do the urban poor in Karachi, Delhi and Dhaka negotiate with the state, and through whom?", m:"Comparative ethnography.", hy:["H9"]},
 {id:"R17", t:"Court-curbing compared", q:"How did each country's executive respond when courts became powerful, and with what effect on judicial behaviour?", m:"Judgment-level data before and after amendments.", hy:["H10"]},
 {id:"R18", t:"Political settlements mapped", q:"How has the distribution of holding power among the army, landed families, business groups, religious parties and the urban middle class shifted in Pakistan since 2008?", m:"Elite mapping and network analysis.", hy:["H11"]},
 {id:"R19", t:"Water and rivalry", q:"How will the Indus Waters Treaty's suspension affect Pakistan's agriculture, politics and civil-military balance?", m:"Hydrological and political-economic modelling.", hy:["H12","H15"]},
 {id:"R20", t:"The Bangladesh paradox", q:"Which explanation of Bangladesh's development, aid, garments, women's work, elite fear of disorder or competitive clientelism, carries the most weight?", m:"Subnational and temporal comparison with Pakistan and West Bengal.", hy:["H13"]},
 {id:"R22", t:"Archives of strategic intent", q:"What do British, American and Pakistani archives show about how strategic thinking (the frontier, Kashmir's north, the Gulf) shaped decisions in 1946–48?", m:"Archival study of the India Office, Foreign Office and State Department records, including Caroe's papers.", hy:["H16"]},
 {id:"R23", t:"Pricing geography", q:"How closely have external inflows to Pakistan tracked geopolitical events, and how did each surge affect civil-military balance and the tax ratio?", m:"Time series of aid, loans and deposits against alliances, wars and regime type, 1950–2026.", hy:["H17","H5"]},
 {id:"R24", t:"Religion and the vote", q:"How much does religious identity explain voting in the three states once caste, class, region and candidate are controlled for?", m:"Comparable post-election surveys; analysis of Jamaat's 2026 vote and the TLP's.", hy:["H18"]},
 {id:"R25", t:"Caste, class and representation", q:"How will India's caste enumeration change claims to representation, and why has nothing comparable happened with class in Pakistan?", m:"Census analysis; comparison of legislators' social backgrounds across the three parliaments.", hy:["H19"]},
 {id:"R26", t:"Provinces and power", q:"Would new provinces in Pakistan devolve power or recentralise it, and what did India's new states (Jharkhand, Telangana) do to governance and growth?", m:"Fiscal and Senate simulations; comparison with India's reorganizations.", hy:["H20"]},
 {id:"R27", t:"The cost of a closed border", q:"What do trade, pilgrimage and water cooperation forgone between India and Pakistan cost, and who bears it?", m:"Natural experiments: Kartarpur 2019–25, the 2019 trade suspension.", hy:["H21","H12"]},
 {id:"R28", t:"Identities across the line", q:"How do Punjabis and Bengalis on each side of the partition lines see each other, and what do ideas of reunification or Akhand Bharat mean to them?", m:"Matched surveys in both Punjabs and both Bengals; diaspora studies.", hy:["H22"]},
 {id:"R21", t:"Disasters and legitimacy", q:"Do major disasters strengthen or weaken trust in the state and the army?", m:"Before-and-after surveys around the 2022 floods and cyclones in Bangladesh.", hy:["H15"]}
];

// Scenarios: [label, what it looks like, signposts, likelihood key]
window.SCEN = {
 india: {lead:`India's elections remain competitive, its economy grows, and its federation has absorbed more strain than any other in the region. The main risks lie in the steady weakening of checks and in north-south tension over power and money.`, rows:[
  ["Competitive majoritarianism","Elections and growth continue; checks on the executive keep eroding","Further wins for the ruling party; pressure on courts, press and universities","likely"],
  ["Federal renegotiation","Delimitation and fiscal transfers force a new federal bargain","Southern states coordinating; disputes over devolution","plausible"],
  ["Democratic correction","A coalition era restores institutional independence","A hung parliament; voters punishing overreach, as in 1977","plausible"],
  ["Fragmentation","A region seeks to leave the union","A regional consensus that the union is extractive, plus economic crisis","unlikely"]]},
 pakistan: {lead:`Pakistan's future depends on whether its elite bargain changes. External money, army cohesion and a demobilized Punjab make collapse unlikely; low taxation and insurgency on two fronts make progress unlikely too.`, rows:[
  ["Entrenched hybrid stagnation","Military primacy, recurring IMF programmes, slow growth, emigration","Tax ratio stuck near 10 per cent; repeated IMF reviews","likely"],
  ["Hollowing out","Chronic insurgency in Balochistan and Khyber Pakhtunkhwa; the core holds","Rising attacks; unsecured highways and projects","likely"],
  ["Crisis-driven bargain","A shock that patrons will not fund forces a genuine elite reform pact","Agricultural and property taxes collected; settlement in Balochistan; normalization with India or Kabul","contested"],
  ["Fragmentation","A province breaks away","Ethnic splits in the army; unpaid soldiers; great-power sponsorship","unlikely"]]},
 bangladesh: {lead:`Bangladesh's question is whether the 2024 uprising changed the rules of the game or only the players. The 2026 election produced a strong mandate; the test is how it is used.`, rows:[
  ["Rotation without reconciliation","Elections continue, winner-take-all habits persist with new winners","Cases against opponents; pressure on press and courts","likely"],
  ["Institutional reset","The July Charter's reforms take root","Reforms implemented; peaceful handover at the next election","plausible"],
  ["Relapse","A new dominant-party regime or military-backed caretaker","Supermajority used against courts or term limits; army in politics","plausible"]]}
};

window.LENSES = `
  <p>The hypotheses draw on a small number of theoretical lenses. Each sees something the others miss; none is sufficient alone.</p>
  <h3>The postcolonial state</h3>
  <p><b>Hamza Alavi</b>: the overdeveloped state, whose military-bureaucratic oligarchy mediates among landed, industrial and metropolitan interests. <b>Ayesha Jalal</b>: democracy and authoritarianism as variations on a shared structure, with the threat environment shaping Pakistan's priorities. <b>Adnan Naseemullah</b>: patchwork states that inherited uneven colonial rule.</p>
  <h3>Revolution and regime collapse</h3>
  <p><b>Theda Skocpol</b>: external pressure, fiscal crisis, elite division and mobilization from below. <b>Jack Goldstone</b>: demographic pressure and elite overproduction. <b>Erica Chenoweth and Maria Stephan</b>: nonviolent campaigns succeed more often and leave democracy behind.</p>
  <h3>Elites, bargains and settlements</h3>
  <p><b>Mushtaq Khan</b>: political settlements and holding power. <b>Dan Slater</b>: protection pacts and the elite collective action that builds strong states. <b>Stefan Dercon</b>: elite bargains for development. <b>Maya Tudor</b>: founding coalitions and parties.</p>
  <h3>Regimes and institutions</h3>
  <p><b>Steven Levitsky and Lucan Way</b>: competitive authoritarianism. <b>Daron Acemoglu and James Robinson</b>: the narrow corridor between a despotic and an absent state. <b>Steven Wilkinson</b>: how India coup-proofed its army. <b>Yasser Kureshi</b>: the pursuit of judicial power. <b>Paul Staniland</b>: how states order violence.</p>
  <h3>Geopolitics</h3>
  <p><b>Olaf Caroe</b>: the north-west as the hinge of Asia and Pakistan as the guardian of the Gulf's "wells of power". <b>Narendra Singh Sarila</b>: Partition in the shadow of the Great Game. <b>Peter Brobst</b>: Caroe and the future of the Great Game. <b>Andrew Small</b> and <b>Husain Haqqani</b>: Pakistan's patrons, Chinese and American. The rentier-state literature supplies the mechanism: external income weakens the need to tax, and so the need to bargain with society.</p>
  <h3>Critical theory</h3>
  <p><b>Ranajit Guha</b>: dominance without hegemony. <b>Partha Chatterjee</b>: passive revolution, and political society beside civil society. <b>Sudipta Kaviraj</b>: the trajectory of the Indian state. <b>Aasim Sajjad Akhtar</b>: the politics of common sense and the struggle for hegemony in Pakistan. <b>Frantz Fanon</b>: the pitfalls of a national bourgeoisie that inherits the colonial state. Critical theory asks whom the state serves and how consent is produced; it is strongest at explanation and weakest at forecasting.</p>
  <h3>Older resources</h3>
  <p><b>Ibn Khaldun</b>: the rise and decay of ruling groups through ʿaṣabiyya, group solidarity, a frame that suits dynastic parties and military corporatism. <b>Albert Hirschman</b>: exit, voice and loyalty. <b>Samuel Huntington</b>: political order and the gap between mobilization and institutions.</p>`;
