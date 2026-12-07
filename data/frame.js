// The frame of the atlas: the six questions and their classifications, the seven levels of comparison,
// the six parts and their essays, and the closing pages. Entries are in data/entries-*.js,
// hypotheses and research problems in data/hypotheses.js, the comparison grid in data/chart.js.

// Each classification: [name, colour]. Colours are defined in index.html for light and dark themes.
window.CODES = {
  power: {key: "pw", tok: "p", label: "Power", short: "Power", names: {
    crown: ["The colonial executive", "slate"],
    party: ["A mass party", "blue"],
    army: ["The army", "red"],
    bureaucracy: ["The bureaucracy", "gray"],
    court: ["The courts", "purple"],
    leader: ["A leader or a dynasty", "ochre"],
    street: ["The street", "green"],
    bargain: ["A negotiated bargain", "teal"]}},
  warrant: {key: "wa", tok: "w", label: "Warrant", short: "Warrant", names: {
    order: ["Order and security", "red"],
    mandate: ["An electoral mandate", "blue"],
    law: ["The constitution and the law", "purple"],
    faith: ["Faith and ideology", "ochre"],
    nation: ["Nation and liberation", "green"],
    necessity: ["Necessity and emergency", "magenta"],
    development: ["Development and delivery", "teal"]}},
  fisc: {key: "fi", tok: "f", label: "Who paid", short: "Paid by", names: {
    land: ["Land revenue", "ochre"],
    narrow: ["A narrow base that spares the powerful", "red"],
    broad: ["A broad tax base", "green"],
    patron: ["Foreign patrons and lenders", "slate"],
    rents: ["Rents and state enterprise", "magenta"],
    workers: ["Exports and remittances", "teal"]}},
  periphery: {key: "pe", tok: "e", label: "Periphery", short: "Periphery", names: {
    accommodate: ["Accommodated", "green"],
    centralise: ["Centralised", "blue"],
    coerce: ["Coerced", "red"],
    exclude: ["Excluded", "ochre"],
    lost: ["Lost", "gray"],
    unaffected: ["Not at stake", "slate"]}},
  check: {key: "ch", tok: "c", label: "Check", short: "Checked by", names: {
    voters: ["Voters", "blue"],
    courts: ["Courts", "purple"],
    society: ["Press and civil society", "teal"],
    street: ["The street", "green"],
    none: ["No effective check", "red"]}},
  fate: {key: "fa", tok: "t", label: "Fate", short: "Fate", names: {
    kept: ["Built and kept", "green"],
    converted: ["Kept in form, converted in use", "ochre"],
    reversed: ["Adopted, then reversed", "gray"],
    defeated: ["Refused or defeated", "red"],
    live: ["Still open", "teal"]}}
};

window.COUNTRY = {
  raj: "The Raj", india: "India", pakistan: "Pakistan", bangladesh: "Bangladesh", region: "The region"
};

window.QUESTIONS = [
  ["power", "Power", "Who decided?",
   "The colonial executive, a mass party, the army, the bureaucracy, the courts, a leader or a dynasty, the street, or a negotiated bargain?",
   `<p>The question asks where decisive power sat in each episode, which is often not where the constitution placed it. In 1935 the constitution placed it with ministers and the governor's reserve powers placed it with the governor. In Pakistan after 2018 the constitution placed it with parliament and the phrase "on the same page" placed it with the army. The classification records the answer the evidence supports, and the prose says where formal and real power parted.</p>
   <p>Across the atlas, three patterns stand out. Under the Raj power sat with an executive answerable to London, and Indian politics grew up as a negotiation with that executive. After 1947 India's power passed to a mass party and then to a competitive party system; Pakistan's passed, within a decade, to the army and the senior bureaucracy; Bangladesh's swung between a founding party, the army, two dynastic parties and, twice, the street. The courts appear as a holder of power late, and mostly in Pakistan, where judicial power grew in the 2000s and was then cut back by amendment.</p>`],
  ["warrant", "Warrant", "By what claim?",
   "Order and security, an electoral mandate, the constitution and the law, faith and ideology, nation and liberation, necessity and emergency, or development and delivery?",
   `<p>The warrant is the claim a ruler makes to be obeyed. It matters because each claim invites its own kind of challenge: a mandate can be lost at the next election, a claim of necessity lasts only as long as the emergency, and a claim of faith can be contested by those who claim to know the faith better.</p>
   <p>The colonial warrant was order. Its successors inherited both the claim and the machinery that went with it, and every military ruler in the atlas has returned to it, usually as necessity, the doctrine Pakistan's courts named in 1955. India's warrant has been the mandate, stretched under Indira Gandhi in 1975 and again, critics argue, by large majorities after 2014. Pakistan alternated between faith, under the Objectives Resolution and Zia, and order. Bangladesh began with the strongest warrant in the region, liberation, and spent it fast; its later governments have leaned on development, which a growing economy made credible until 2022.</p>`],
  ["fisc", "Who Paid", "Who paid for the state?",
   "Land revenue, a narrow base that spares the powerful, a broad tax base, foreign patrons and lenders, rents and state enterprise, or exports and remittances?",
   `<p>The fiscal question is the one Skocpol's theory of revolution turns on, and the one most often left out of political histories. A state that can tax its own elites can reform them. A state that cannot must borrow, sell its geography to patrons, or print money, and each of those choices has a political price.</p>
   <p>The Raj paid for itself through land revenue and kept Indian taxation low by design, because a low tax was the price of quiet. India built a broader base slowly, with general government revenue far above Pakistan's. Pakistan's state has rested on a narrow base, with agricultural incomes, real estate and military business largely protected, and has repeatedly turned to foreign patrons: the United States in the 1950s, 1980s and 2000s, the Gulf states, China and the IMF. Bangladesh's state, too, taxes little, but its economy grew on garment exports and remittances, which gave governments revenue without forcing a bargain with landed or military elites.</p>`],
  ["periphery", "Periphery", "How was the periphery held?",
   "Accommodated, centralised, coerced, excluded, or lost?",
   `<p>Each of the three states contains regions whose people did not choose the centre's terms: Kashmir, Punjab, Nagaland, Mizoram and the Naxal belt in India; East Bengal, Balochistan, the Pashtun belt and Sindh in Pakistan; the Chittagong Hill Tracts in Bangladesh. The question asks how the centre held each one.</p>
   <p>The pattern is clearer than on any other question. India accommodated more often than it coerced: linguistic states in 1956, accords in Mizoram in 1986 and, for a time, Punjab in 1985, though Kashmir and the Northeast also saw long coercion. Pakistan centralised early, with One Unit in 1955, coerced often, and lost its largest province in 1971. The 18th Amendment of 2010 was its most serious accommodation, and it has been under pressure since. Bangladesh, the most homogeneous of the three, centralised by default and signed one accord, in 1997, which it implemented only in part.</p>`],
  ["check", "Check", "Who could hold power to account?",
   "Voters, courts, the press and civil society, the street, or no effective check?",
   `<p>The question asks who, in practice, could make power change course. The classification takes the check that actually bit, not the one that existed on paper.</p>
   <p>In India voters have been the decisive check, most memorably in 1977, with the Supreme Court a second check from the basic structure judgment of 1973. In Pakistan voters have rarely been allowed to decide; the street, the lawyers and, for a decade, the Supreme Court were the checks that bit, and each was later contained. In Bangladesh the street has been the check of last resort, in 1990 and in 2024, because elections stopped being one after 2014. Where the atlas records no effective check, it means the episode was decided inside the state.</p>`],
  ["fate", "Fate", "What became of it?",
   "Built and kept, kept in form but converted in use, adopted and then reversed, refused or defeated, or still open?",
   `<p>The last question is the one the hypotheses turn on. A settlement can be built and kept: India's constitution, Bangladesh's founding language. It can be kept in form and converted in use, which is the commonest fate in the atlas: the colonial steel frame kept as the civil service and converted into an instrument of whoever held power; Pakistan's parliament kept and converted into the civilian face of a hybrid regime. It can be adopted and then reversed, as the caretaker system was in Bangladesh. It can be refused or defeated, as the Awami League's victory of 1970 was refused. Or it can be still open.</p>
   <p>Conversion matters most for prediction, because a converted institution can be reclaimed. An abolished one must be rebuilt.</p>`]
];

// The seven levels of comparison: [key, label, question, sub, essay]
window.LEVELS = [
  ["military", "The Military", "Who holds the guns, and whom do they obey?",
   "Recruitment, command, budgets, business, and the army's place in the constitution.",
   `<p>All three armies descend from the British Indian Army, and their divergence is the single sharpest in the atlas. Steven Wilkinson's <i>Army and Nation</i> shows that India's leaders deliberately broke the colonial army's dependence on a few \"martial\" groups and built layers of civilian control: a defence ministry run by civil servants, rotation of chiefs, no single commander over all three services until 2019. Pakistan inherited the Punjabi and Pashtun core of that army, faced India from its first day, and let the army grow into the state's senior institution. Its chiefs took power four times, and since 2025 the army chief has been Chief of Defence Forces under the constitution itself. Bangladesh's army was born in a liberation war, split between freedom fighters and repatriates from West Pakistan, and intervened through assassinations and coups in 1975, through Ershad in 1982, and through the military-backed caretaker of 2007; in 1990 and 2024 its refusal to defend a ruler decided the outcome.</p>
   <p>The comparison yields the atlas's most important hypothesis about regime change: in all three countries, governments fell to the street only when the army declined to defend them. It also yields the sharpest measure of Pakistan's predicament. Ayesha Siddiqa's <i>Military Inc.</i> describes a military with its own business empire; its economic interests are then part of the elite bargain that keeps taxation narrow.</p>
   <p><b>Compare:</b> civilian control of promotions; the share of the budget and who audits it; military business; recruitment by region and ethnicity; the legal basis of command; who decides foreign and security policy.</p>`],
  ["bureaucracy", "The Bureaucracy", "Who administers, and for whom?",
   "The steel frame's descendants, their recruitment, their independence, and their relation to elected power.",
   `<p>The Indian Civil Service was the Raj's governing class. India kept it as the Indian Administrative Service and bound it to elected ministers; Sardar Patel defended it in the Constituent Assembly as the guarantee of unity. Pakistan inherited fewer officers, made them the state's first rulers (Ghulam Muhammad and Iskander Mirza were civil servants), and later saw them subordinated to the army, purged by Ayub in 1959 and Yahya in 1969 and restructured by Bhutto in 1973. Bangladesh inherited an administration of East Pakistani officers that was politicised by every government in turn, with recruitment and promotion becoming instruments of party patronage.</p>
   <p>The comparison tests Hamza Alavi's thesis of the \"overdeveloped\" state, in which a military-bureaucratic oligarchy stands above the propertied classes. It fits Pakistan in the 1950s and 1960s closely, fits Bangladesh intermittently, and fits India mainly at the district level, where the collector remains the state's face. In all three, the colonial habits survive: Section 144, the district magistracy, preventive detention and a culture of command rather than service, which Ilhan Niaz calls the culture of power.</p>
   <p><b>Compare:</b> recruitment and its quotas; tenure security and transfers; the relation of district officers to elected local government; capacity to tax and to deliver; corruption and its uses.</p>`],
  ["politicians", "The Political Class", "Who competes for power, and how?",
   "Parties, dynasties, patronage, and the social coalitions behind them.",
   `<p>Maya Tudor's <i>The Promise of Power</i> argues that India became democratic because Congress was a disciplined party resting on a coalition of the urban middle class with landed and business allies, while the Muslim League was a weak party of landlords with little organization in the regions that became Pakistan. That founding difference shaped what followed. India's party system moved from one-party dominance to coalitions after 1989 and back to a dominant party after 2014, but competition stayed real. Pakistan's parties, the PPP, the PML-N and later the PTI, have been dynastic or personal, and each has risen with the army's help and fallen with its displeasure. Bangladesh's two great parties, the Awami League and the BNP, were the vehicles of two dynasties and treated politics as war.</p>
   <p>Two comparative points matter for the future. First, dynasty is common to all three, and Kanchan Chandra's work shows it reaches deep into Indian politics as well. Second, India's parties have repeatedly accepted defeat, which is the core of democracy in Przeworski's minimal sense; Pakistan's and Bangladesh's have rarely had the chance, or taken it.</p>
   <p><b>Compare:</b> internal party democracy; turnover of power through elections; the role of money and criminal candidates; whether parties rest on programmes, identities or patrons; how often losers accept results.</p>`],
  ["judiciary", "The Judiciary", "Do courts check power, or license it?",
   "Constitutional courts, the doctrine of necessity, basic structure, judicial activism, and court-curbing.",
   `<p>The three judiciaries descend from the same colonial courts and the same common law, and their paths diverged early. In Pakistan the Federal Court, in the Tamizuddin Khan case and the Governor-General's reference of 1955, let stand the dissolution of the Constituent Assembly and articulated a doctrine of necessity. The court validated the coup of 1958 in the Dosso case on Kelsen's theory of revolutionary legality, and necessity returned to validate the coups of 1977 and 1999. In India the Supreme Court in Kesavananda Bharati (1973) held that parliament could not amend away the constitution's basic structure; it bowed during the Emergency, in the habeas corpus case of 1976, and then reasserted itself. Bangladesh's Supreme Court adopted basic structure reasoning in the Eighth Amendment case (1989) and later annulled the caretaker system in 2011, a judgment that opened the way to one-party elections.</p>
   <p>Yasser Kureshi's <i>Seeking Supremacy</i> explains Pakistan's turn: after the lawyers' movement restored Chief Justice Iftikhar Chaudhry in 2009, the court became an actor in its own right, dismissing a prime minister in 2012 and another in 2017. Politicians and the army answered with the 26th Amendment (2024) and the 27th (2025), which moved constitutional cases to a new court and changed how judges are chosen. The comparison suggests a general law of the region: a court that becomes powerful enough to check the executive becomes valuable enough to capture.</p>
   <p><b>Compare:</b> how judges are appointed; whether courts have validated coups; doctrines of basic structure and necessity; public-interest litigation; amendments that curb courts.</p>`],
  ["society", "Civil Society and the Press", "Who speaks for society outside the state?",
   "Associations, movements, NGOs, lawyers, students, the press and the religious networks.",
   `<p>Partha Chatterjee distinguishes civil society, the realm of rights-bearing citizens and formal associations, from political society, where the poor negotiate with the state as populations through patronage and mobilization. The distinction fits all three countries: a thin, urban civil society alongside a vast political society. Ashutosh Varshney's <i>Ethnic Conflict and Civic Life</i> adds that cross-communal associations make cities resistant to riots, which explains why civic life matters for order as well as for liberty.</p>
   <p>The differences are large. India's press and associations are the deepest, though press freedom indices and critics record pressure since 2014. Pakistan's civil society produced the lawyers' movement of 2007 to 2009, the region's most successful middle-class mobilization, while its press works under enforced self-censorship and its rights movements in the peripheries face arrests and bans. Bangladesh built the developing world's largest NGO sector, BRAC and Grameen above all; Naomi Hossain's <i>The Aid Lab</i> argues it helped deliver health and education gains under poor governance. Students, in 1952, 1969, 1990 and 2024, have been Bangladesh's decisive political force.</p>
   <p><b>Compare:</b> the legal space for NGOs and foreign funding; press freedom and ownership; the role of lawyers and students; religious networks as civil society; the relation between civil and political society.</p>`],
  ["capital", "Economic Elites and the Fisc", "Who pays, and who is spared?",
   "Taxation, landed and business elites, military business, external finance and the bargain among them.",
   `<p>The state's fiscal base is where the theories in this atlas meet. Skocpol's revolutions began in fiscal crises that elites would not let the state solve. Mushtaq Khan's political settlements framework argues that institutions work only when they match the distribution of holding power among organized groups. Stefan Dercon asks whether elites have struck a bargain to pursue growth.</p>
   <p>The three states sit at different points. India built a broad, if inequitable, fiscal base and a dense business class whose interests are tied to national growth; its 1991 reforms followed a balance-of-payments crisis without any change of regime. Pakistan's tax-to-GDP ratio has hovered around 10 per cent, among the lowest in the world, because agricultural incomes, real estate, retail and military business are lightly taxed, and the gap is filled by IMF programmes and friendly governments. Bangladesh's tax ratio is lower still, but garments and remittances have generated foreign exchange and jobs, and the elite bargain, Mirza Hassan and Mushtaq Khan argue, rested on competitive clientelism in which both parties shared the rents of growth.</p>
   <p><b>Compare:</b> tax-to-GDP and who is exempt; the business class and its access to the state; military enterprise; dependence on the IMF and patrons; the role of remittances; who owns land.</p>`],
  ["world", "The World Outside", "Who sponsors, who threatens, and at what price?",
   "Great powers, patrons, rivals and the price each state charges for its geography.",
   `<p>The Raj governed India's north-west as a frontier in a contest with Russia, and its successors inherited both the frontier and the habit of thinking about it strategically. Olaf Caroe's <i>Wells of Power</i> (1951) argued that Pakistan's location at the junction of South Asia, Central Asia and the Gulf made it the West's natural partner, and Pakistan's rulers made that location their chief asset. India, under Nehru, refused to join either bloc; under Indira Gandhi it signed a treaty with Moscow; since 2000 it has built a partnership with Washington while insisting on strategic autonomy. Bangladesh was born in 1971 in a war in which India and the Soviet Union stood on one side and the United States and China on the other.</p>
   <p>The comparison yields the atlas's main geopolitical hypothesis (H17): external rent and military primacy reinforce each other. Each wave of patronage for Pakistan, American in the 1950s, 1980s and 2000s, Chinese from 2015, Saudi and American again in 2025 and 2026, flowed through the army and spared the state the need to tax its elites. India's refusal to depend on one patron, costly as it has been, kept foreign policy under elected control.</p>
   <p><b>Compare:</b> who makes foreign policy; dependence on external finance; alliances and treaties; the role of the diaspora; how each state prices its geography; the effect of great-power rivalry (the United States, China, Russia, the Gulf) on civil-military relations.</p>`],
  ["periphery", "Centre and Periphery", "How does the centre hold its edges?",
   "Federalism, language, insurgency, accords and the frontier.",
   `<p>Adnan Naseemullah's <i>Patchwork States</i> argues that colonial rule governed South Asia unevenly: directly in the core, indirectly through princes and tribal chiefs in the frontier, and not at all in some hills. The successor states inherited those patterns, and today's insurgencies cluster where indirect rule lasted longest: Balochistan and the former tribal areas in Pakistan, the Northeast and the forest belt in India, the Chittagong Hill Tracts in Bangladesh.</p>
   <p>Paul Staniland's <i>Ordering Violence</i> adds that states do not simply fight armed groups; they choose among alliance, containment, limited cooperation and suppression, according to how they see each group's ideology. Pakistan's distinction between \"good\" and \"bad\" Taliban, and India's ceasefire agreements in the Northeast, are examples. The 1971 breakup remains the region's only successful secession; it needed a separated territory, a refused election and an Indian army.</p>
   <p><b>Compare:</b> the share of revenue going to provinces or states; language policy; how many insurgencies and how they ended; accords signed and kept; emergency laws in the periphery; how the centre counts people and draws seats.</p>`]
];

window.PARTS = {
  raj: ["The Raj's state", "1858–1947", "The Raj's State: Command Before Consent", `
    <p>The Raj governed India as an executive state. After 1858 the Crown ruled through a Viceroy answerable to a Secretary of State in London, a small Indian Civil Service, an army recruited heavily from groups the British called martial, and a body of emergency and preventive law. Representation came late and narrow: elected Indians gained places on councils in 1909 and 1919, and provincial ministries under the Act of 1935, always with an executive that could override them.</p>
    <p>Three features of this state outlived it. It was built to keep order cheaply, so it taxed land lightly and spent on soldiers and administrators rather than schools or health. It ruled different regions differently, directly in the core and through princes and chiefs at the edges. And it organized political participation by community, through separate electorates from 1909, so that mass politics grew up around religious categories.</p>
    <p>The entries in this part are the inheritance. Every later part asks what the successor states did with it.</p>`],
  founding: ["Founding settlements", "1947–1958", "Founding Settlements: Who Captured the State", `
    <p>The first decade decided most of what followed. India's Constituent Assembly, dominated by Congress, wrote a long constitution by 1949, held universal-suffrage elections in 1951 and 1952, and reorganized its states by language in 1956. Pakistan's Assembly took nine years to write a constitution, passed the Objectives Resolution in 1949, lost its founder in 1948 and its first prime minister in 1951, saw its Assembly dissolved by a Governor-General in 1954 with the courts' approval, merged its western provinces into One Unit to balance the Bengali majority, and fell to a coup in 1958.</p>
    <p>Tudor's question is the right one for this part: why did the same inheritance produce a parliamentary democracy in one state and a military-bureaucratic regime in the other within eleven years? The answers on offer are the strength of the founding party, the class coalition behind it, the threat environment, and the accidents of leadership. The entries let you weigh them.</p>`],
  india: ["India's republic", "1950–now", "India's Republic: Competition Under Strain", `
    <p>India is the region's great exception and its most argued-about case. It has held regular, competitive elections since 1952, transferred power peacefully many times, and kept the army out of politics. It has also suspended its own democracy once, from 1975 to 1977, and since 2014 has been the subject of a fierce argument over whether a dominant party is eroding the checks that made the exception possible.</p>
    <p>This part follows the institutions that carried the exception: the Supreme Court's basic structure doctrine, the electorate that removed Indira Gandhi, the coalition era that dispersed power to regional parties, the economic reforms of 1991, and the recent contests over Kashmir, the farm laws, the federal balance and the next delimitation. The question it asks is whether India's democracy rests on institutions or on the balance of political forces, and what happens when the balance shifts.</p>`],
  pakistan: ["Pakistan's garrison", "1958–now", "Pakistan's Garrison: The Arbiter and Its Bargain", `
    <p>Pakistan's army has ruled directly for more than thirty years and indirectly for most of the rest. This part follows the forms that rule has taken: the coups of 1958, 1977 and 1999; the constitutional engineering of Zia's Eighth Amendment and its presidential power to dismiss governments; the civilian decade of the 1990s, in which four governments were dismissed; the lawyers' movement and the 18th Amendment, the high point of civilian and judicial assertion; and the hybrid arrangement since 2018, ending in the 26th and 27th Amendments of 2024 and 2025.</p>
    <p>The part also follows the bargain beneath the arbiter: a narrow tax base, military business, repeated rescues by patrons and the IMF, and emigration as a safety valve. Read together, the entries test the atlas's central predictive claim about Pakistan, that it is more likely to stagnate and hollow out than to break apart or transform.</p>`],
  bangladesh: ["Bangladesh", "1971–now", "Bangladesh: Liberation Without Settlement", `
    <p>Bangladesh began with the strongest founding warrant in the region and the weakest settlement. Its liberation war of 1971 followed the refusal to let the Awami League take power after it won Pakistan's first general election. Within four years Sheikh Mujibur Rahman had created a one-party system, BAKSAL, and been assassinated. Military rule followed until 1990, when a united movement of students and parties forced Ershad out.</p>
    <p>The democratic period after 1991 was a duel between Sheikh Hasina and Khaleda Zia, the \"two Begums,\" in which neither accepted defeat. The caretaker system was invented to make elections credible and abolished in 2011; a military-backed caretaker ruled from 2007 to 2008; elections in 2014, 2018 and 2024 were widely seen as unfree. The July uprising of 2024 ended Hasina's rule, and the BNP won a two-thirds majority in February 2026, with the Awami League barred. Bangladesh is also the region's development puzzle: faster gains in health, girls' schooling and income than Pakistan, under governance that rarely looked better.</p>`],
  periphery: ["Peripheries and insurgencies", "1947–now", "Peripheries and Insurgencies: Holding the Edges", `
    <p>This part gathers the region's struggles over its edges, because the question of whether the subcontinent will break apart again is answered here, case by case. It includes the one secession that succeeded, East Pakistan in 1971, alongside the many that did not: Khalistan, the Naga and Mizo insurgencies, five Baloch insurgencies, the Pashtun movements and the Chittagong Hill Tracts.</p>
    <p>The cases show that how a centre holds its periphery is a choice, made repeatedly, and that accommodation has worked more often than its critics expect. India's linguistic states and the Mizo accord, Pakistan's 18th Amendment and Bangladesh's Hill Tracts accord are the accommodations; Kashmir, Balochistan and the tribal areas are the coercions. The entries ask in each case what the centre offered, what it withheld, and why.</p>`]
};

window.PARTS.game = ["The Great Game, then and now", "1893–now", "The Great Game, Then and Now: Geography as Destiny and as Rent", `
    <p>For a century before 1947 the British ran India's frontier as a theatre of rivalry with Russia, the contest later called the Great Game. They fought two Afghan wars, drew the Durand Line, governed the tribes through allowances and collective punishment, and trained a generation of officials, Olaf Caroe among them, to think of the subcontinent's north-west as the hinge of Asia. After 1947 Caroe argued in <i>Wells of Power</i> that the Gulf's oil was the prize of the next contest and that Pakistan, not Nehru's India, was the natural partner for defending it. Washington listened.</p>
    <p>Two arguments follow, and this part keeps them apart. The first, made most forcefully by Narendra Singh Sarila in <i>The Shadow of the Great Game</i> (2005), is that strategic calculation shaped Partition itself: that Britain came to want a separate Pakistan as a reliable ally on the Soviet frontier. Critics such as Philip Ziegler answer that Mountbatten's instructions sought a united India, and Ayesha Jalal's account of Jinnah's bargaining and the Congress's choices explains Partition without a British design. The evidence supports a strategic mindset and its influence at the edges, in Gilgit and in the frontier, more than a plan for Partition (H16).</p>
    <p>The second argument is stronger and matters more for the future: whatever Britain intended, Pakistan learned to sell its geography. American alliances in the 1950s, the Afghan jihad of the 1980s, the war on terror after 2001, the China–Pakistan corridor from 2015, the Saudi defence pact of 2025 and the US–Iran mediation of 2026 are versions of one bargain, in which the army brokers the country's location for external rent, and the rent sustains the army's primacy and spares the elite from taxation (H17). India's answer, from non-alignment to strategic autonomy, was to refuse a single patron; Bangladesh, born in a war decided by great-power alignments, is learning to balance again.</p>`];

window.PARTS.integration = ["Divided lands, shared futures", "1923–now", "Divided Lands, Shared Futures: Beyond Breakup", `
    <p>Breakup is only one way the map of 1947 could change. This part gathers the others. Inside states, lines can be redrawn: India has created new states repeatedly without weakening the union, while Pakistan, which has never created a province, began in 2026 to debate several. Between states, borders can soften without moving: the Kartarpur Corridor of 2019 showed a visa-free crossing could work, and its closure from India's side in 2025 showed how fragile such openings are; SAARC, the region's one organization, has not held a summit since 2014.</p>
    <p>And the partitions themselves had alternatives. Punjab's Unionist Party governed a united province across religious lines until March 1947, and in Bengal Suhrawardy and Sarat Chandra Bose proposed a united, independent Bengal. Both failed, and reunification today faces structural obstacles: the partition lines follow religious majorities and coincide with the cores of existing states. The entries test three hypotheses: that internal reorganization is the likeliest territorial change, with its direction the real question (H20); that functional reintegration is blocked now and possible later (H21); and that reunification is very unlikely, though the cultural bonds it draws on are real (H22).</p>`];

window.MAPREAD = {
  power: `The colonial executive dominates the first part. After 1947 the colours separate by country: parties in India, the army in Pakistan, and in Bangladesh a mix of leaders, the army and the street. The courts appear late and mostly in Pakistan.`,
  warrant: `Order and necessity run through the Raj and Pakistan's military regimes. The mandate dominates India. Faith appears in Pakistan's founding and under Zia; nation and liberation in Bangladesh and the peripheries.`,
  fisc: `A narrow base that spares the powerful is the most common answer after 1947 outside India. Foreign patrons cluster in Pakistan's military decades, and exports and remittances in Bangladesh.`,
  periphery: `Accommodation appears more often in India; coercion and centralisation in Pakistan. The single loss is 1971.`,
  check: `Voters check power most often in India; the street in Bangladesh; in Pakistan, the episodes with no effective check outnumber the rest.`,
  fate: `Conversion is the commonest fate across all three: institutions kept in form and turned to new uses. The open cases cluster in the present.`
};

window.QUARRELS = `
  <p>The same few disagreements recur across eighty years. Knowing which one an argument belongs to is often the quickest way to place it.</p>
  <h3>Structure or agency</h3>
  <p>Did the colonial inheritance and the threat environment decide Pakistan's path (Jalal, Alavi), or did leaders and parties make choices that could have gone otherwise (Tudor, and in a different key Cohen)? The same quarrel divides accounts of India's Emergency and of Bangladesh's slide after 2011.</p>
  <h3>Hegemony or domination</h3>
  <p>Ranajit Guha argued that colonial rule was dominance without hegemony: power that ruled by coercion without winning consent. Critics of the successor states, Aasim Sajjad Akhtar for Pakistan among them, extend the argument: postcolonial elites rule through coercion and patronage rather than a shared project. Liberal institutionalists answer that elections and courts do produce consent, unevenly.</p>
  <h3>Order or liberty</h3>
  <p>The claim that a poor, divided country needs strong executive power first and liberties later, made by Ayub, by Indira Gandhi in 1975 and by every military regime, against the claim that liberty and accountability are how order becomes legitimate. Huntington's <i>Political Order in Changing Societies</i> is the classic statement of the first view.</p>
  <h3>Centre or federation</h3>
  <p>One Unit against the provinces, the 18th Amendment against its critics, India's delimitation against the southern states. The quarrel is whether unity needs a strong centre or a generous federation.</p>
  <h3>Design or drift in 1947</h3>
  <p>Did Britain partition India by design, to keep a reliable ally on the Soviet frontier and near the Gulf's oil (Sarila, and in a different key Caroe's own writing), or did Partition follow from the failure of Congress and the League to agree, with Britain hurrying out (Jalal, Ziegler)? The quarrel matters because it shapes how each state tells its founding story, and how Pakistan understands its value to patrons.</p>
  <h3>Patron or autonomy</h3>
  <p>Pakistan's alliances with Washington, Beijing and Riyadh against India's non-alignment and strategic autonomy. The quarrel is whether a weak state should sell its geography or refuse to.</p>
  <h3>Partition as final or provisional</h3>
  <p>Whether the lines of 1947 are settled facts, to be softened at most by corridors and trade, or provisional arrangements that history may yet revise, whether by further division (Pashtunistan, Khalistan, Balochistan) or by reunion (Akhand Bharat, a united Bengal or Punjab). Each state's official answer is that its own borders are final; each has movements that dissent.</p>
  <h3>Courts as guardians or as players</h3>
  <p>Basic structure and public-interest litigation as protections of citizens, against the charge that unelected judges govern and, in Pakistan, that courts have served whichever power stood behind them.</p>
  <h3>Development or democracy</h3>
  <p>Bangladesh's growth under Hasina and Pakistan's under Ayub and Musharraf, against the argument that growth without accountability is fragile. The quarrel decides how one reads the 2024 uprising.</p>
  <h3>Faith and the state</h3>
  <p>The Objectives Resolution, Zia's Islamization, India's secular constitution and its Hindu nationalist challenge, Bangladesh's secularism of 1972 and the restoration of Islam as state religion in 1988. The quarrel is over what the nation is, and who belongs to it.</p>`;

window.UNANSWERED = `
  <p>Whether India's democracy rests on institutions or on a balance of forces. If on institutions, it should survive a dominant party; if on a balance, it should weaken when the balance tips. The evidence since 2014 is read both ways, and the answer will only be clear after a transfer of power.</p>
  <p>Why Bangladesh developed faster than Pakistan under governance no better. Aid and NGOs, garments, women's work, the rupture of 1971, elite fear of disorder and competitive clientelism are all candidates. No study has yet separated them.</p>
  <p>Whether Pakistan's army can reform the bargain it presides over. Military regimes elsewhere, in South Korea and Indonesia, presided over growth and then left. Pakistan's army has presided over neither, and the question is whether anything in its incentives could change that.</p>
  <p>How much of the present is colonial. Naseemullah traces today's insurgencies to colonial patterns of rule; others to post-1947 choices; still others to precolonial structures. The weight to give each is open.</p>
  <p>What the digital public sphere does to these states. Social media made the 2024 uprising possible and the 2023 crackdown visible, and it also carries disinformation and mobilization for majoritarian causes. Its net effect on democracy in the region is not yet known.</p>`;

window.TIMELINE = [
  ["1839–42", "First Anglo-Afghan War; the Great Game with Russia under way"],
  ["1857", "Uprising against Company rule; Crown rule from 1858"],
  ["1878–80", "Second Anglo-Afghan War"],
  ["1885", "Indian National Congress founded"],
  ["1893", "The Durand Line agreed with Afghanistan"],
  ["1907", "Anglo-Russian Convention fixes spheres in Persia, Afghanistan and Tibet"],
  ["1906", "All-India Muslim League founded"],
  ["1909", "Morley-Minto reforms: separate electorates"],
  ["1919", "Montagu-Chelmsford reforms; Jallianwala Bagh massacre"],
  ["1923", "Unionist Party founded in Punjab"],
  ["1935", "Government of India Act"],
  ["1940", "Lahore Resolution"],
  ["1943", "Bengal famine"],
  ["1947", "United Bengal plan rejected (May–June); independence and Partition; first Kashmir war"],
  ["1947 (November)", "Gilgit Scouts under Major William Brown depose the Dogra governor and declare for Pakistan"],
  ["1948", "Death of Jinnah; first Baloch insurgency"],
  ["1951", "Olaf Caroe's Wells of Power"],
  ["1954–55", "Pakistan's defence agreement with the United States; SEATO and the Baghdad Pact"],
  ["1949", "Objectives Resolution in Pakistan"],
  ["1950", "Indian Constitution in force"],
  ["1952", "Bengali Language Movement; India's first general election completed"],
  ["1954–55", "Dissolution of Pakistan's Constituent Assembly; Tamizuddin Khan case; One Unit"],
  ["1956", "Pakistan's first constitution; India's States Reorganisation Act"],
  ["1958", "Ayub Khan's coup"],
  ["1966", "Six Points of Sheikh Mujibur Rahman"],
  ["1969", "Mass uprising ends Ayub's rule; Yahya Khan takes power"],
  ["1970", "Awami League wins Pakistan's general election"],
  ["1971", "Indo-Soviet Treaty (August); liberation war; Bangladesh independent"],
  ["1973", "Pakistan's constitution; Kesavananda Bharati judgment in India; Baloch insurgency begins"],
  ["1975", "Emergency in India; BAKSAL and the assassination of Mujib"],
  ["1977", "Indira Gandhi defeated; Zia-ul-Haq's coup"],
  ["1979", "Soviet invasion of Afghanistan; Pakistan becomes a frontline state"],
  ["1985", "Eighth Amendment in Pakistan; Punjab accord in India"],
  ["1985", "SAARC founded in Dhaka"],
  ["1986", "Mizo accord"],
  ["1988", "Death of Zia; Islam made Bangladesh's state religion"],
  ["1989", "Eighth Amendment case in Bangladesh; coalition era begins in India; insurgency in Kashmir"],
  ["1990", "Ershad falls to a mass uprising"],
  ["1991", "India's economic reforms; parliamentary democracy restored in Bangladesh"],
  ["1996", "Bangladesh adopts caretaker governments"],
  ["1997", "Chittagong Hill Tracts accord"],
  ["1998", "Nuclear tests by India and Pakistan"],
  ["1999", "Kargil; Musharraf's coup"],
  ["2000", "Uttarakhand, Jharkhand and Chhattisgarh created"],
  ["2004", "Current Baloch insurgency begins"],
  ["2007", "Lawyers' movement; military-backed caretaker in Bangladesh"],
  ["2008", "Musharraf resigns; Awami League wins Bangladesh election"],
  ["2010", "18th Amendment in Pakistan"],
  ["2011", "Bangladesh abolishes the caretaker system"],
  ["2014", "BJP wins a national majority; Bangladesh election boycotted by the opposition"],
  ["2014 (June)", "Telangana created; the last SAARC summit had met in Kathmandu that year"],
  ["2015", "China–Pakistan Economic Corridor launched"],
  ["2016", "Islamabad SAARC summit collapses after India withdraws"],
  ["2018", "PTI government; the hybrid arrangement"],
  ["2019", "Article 370 revoked; Pakistan suspends bilateral trade; Kartarpur Corridor opens; citizenship law protests"],
  ["2020–21", "Farmers' protests force repeal of three farm laws"],
  ["2022", "Imran Khan removed by a no-confidence vote"],
  ["2023", "9 May protests and crackdown in Pakistan"],
  ["2024", "Contested Pakistani election; July uprising in Bangladesh; 26th Amendment"],
  ["2025", "Jaffar Express hijacking; India–Pakistan conflict; Indus Waters Treaty held in abeyance by India; Kartarpur suspended by India (May); US tariffs on India raised to 50 per cent; Saudi–Pakistan defence pact (September); Pakistan–Afghanistan border war and Doha ceasefire (October); 27th Amendment"],
  ["2026", "Coordinated Baloch attacks; BNP wins Bangladesh election and July Charter referendum; US–India interim trade framework; US–Israeli war on Iran and Pakistan-hosted Islamabad talks; BJP wins West Bengal; federal proposal for new provinces in Pakistan (July), rejected by the Sindh Assembly (September)"]
];

window.ABOUT = `
  <p><b>What this atlas is.</b> A digital survey of politics and society in India, Pakistan and Bangladesh from the Raj to the present, built as a research instrument rather than a narrative. Its name pairs <i>siyāsat</i>, politics, with <i>samāj</i>, society, because the atlas reads the state through the society it governs and the history that made both. It is a companion to <a href="https://aasem.github.io/subcont-edu/" target="_blank" rel="noopener">Taʿlīm in the Subcontinent</a>, which reads the region's arguments about schooling, and shares its reader and its method: entries read through a fixed set of questions, set side by side, and met with their strongest objection.</p>
  <p><b>How it is built.</b> Sixty-seven entries, documents, institutions and episodes, are read through six questions: who held power, by what warrant, who paid, how the periphery was held, who could check power, and what became of it. Each entry is also placed at one of eight levels of comparison: the military, the bureaucracy, the political class, the judiciary, civil society and the press, economic elites and the fisc, the centre and its periphery, and the world outside. <a href="#big">The Big Picture</a> compares the three states, and the Raj they inherited, at each level.</p>
  <p><b>Hypotheses, not predictions.</b> The atlas states twenty-two competing hypotheses about where the three states are going, each with its mechanism, the evidence for and against, its nuances, a provisional verdict and the signposts that would change it. The verdicts are judgements made in December 2026, and are meant to be revised. Each hypothesis opens research problems, listed on their own page.</p>
  <p><b>The non-paper.</b> The argument of the atlas is set out as continuous prose in <a href="nonpaper.html"><i>South Asia's Three Trajectories</i></a>, a non-paper in progress: an informal text, in the diplomatic sense, that floats ideas for discussion without committing anyone to them. Its hypothesis numbers link back to the atlas.</p>
  <p><b>On sources and verification.</b> Arguments are paraphrased rather than quoted. Recent events were checked against news reports in December 2026; older dates and attributions follow the standard histories, and each entry lists under <i>To verify</i> what should be checked before citing. In the library, items are graded <i>essential</i>, <i>desirable</i> or <i>optional</i>; unless marked otherwise, every item is cited from memory and must be checked before it is cited.</p>
  <p><b>On the readings.</b> Each entry ends with an empty reading under the reader's name. The readings are the reader's own; none has been written for you.</p>
  <p class="colophon">Compiled by <a href="https://mechanomorph.substack.com" target="_blank" rel="noopener">Asim D. Bakhshi</a> with Claude, Anthropic's AI model. Each <i>Reading</i> belongs to the reader named above it.</p>
  <p>© 2026 <a href="https://mechanomorph.substack.com" target="_blank" rel="noopener">Asim D. Bakhshi</a>. Text and readings are licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">Creative Commons Attribution 4.0</a>; code under the MIT License. You may share and adapt this work with credit.</p>`;

// [word, original script, language, definition, lang attribute]
window.WORDS = [
  ["siyāsat", "سیاست", "Urdu", "Politics, statecraft; from the Arabic for governing. The first half of this atlas's name.", "ur"],
  ["samāj", "سماج · समाज", "Urdu and Hindi, from Sanskrit", "Society, community; Bengali সমাজ. The second half of this atlas's name.", ""],
  ["riyāsat", "ریاست", "Urdu", "The state; also, historically, a princely state.", "ur"],
  ["iqtidār", "اقتدار", "Urdu", "Power, authority; the word for holding office in Urdu political speech.", "ur"],
  ["establishment", "", "Pakistani English", "The army high command and the intelligence services, with their allies in the bureaucracy; the usual euphemism for the military's political role.", ""],
  ["hybrid regime", "", "English", "A system in which elected civilians govern formally while the military holds decisive power. The usual description of Pakistan since 2018.", ""],
  ["doctrine of necessity", "", "Legal", "The principle that an otherwise unlawful act may be validated to avert a greater harm. Invoked by Pakistan's courts from 1955 to validate dissolutions and coups.", ""],
  ["basic structure", "", "Legal", "The doctrine that parliament may amend the constitution but not destroy its essential features. Established in India in 1973 and adopted in Bangladesh in 1989.", ""],
  ["One Unit", "", "Pakistani English", "The merger of West Pakistan's provinces into one province (1955–1970) to balance East Pakistan's majority.", ""],
  ["58(2)(b)", "", "Legal", "The article added by Pakistan's Eighth Amendment (1985) that let the president dismiss the National Assembly. Used four times before it was repealed in 1997, restored in 2003 and removed again in 2010.", ""],
  ["Chief of Defence Forces", "", "Pakistani English", "The post created by the 27th Amendment (2025), held by the army chief, with authority over all three services.", ""],
  ["steel frame", "", "English", "The Indian Civil Service, so called by Lloyd George; by extension, the colonial administrative state and its successors.", ""],
  ["martial races", "", "English", "The colonial theory that some groups were naturally warlike, used to concentrate recruitment in Punjab, the frontier and Nepal.", ""],
  ["separate electorates", "", "English", "Electoral rolls divided by religion, introduced in 1909, so that Muslims voted only for Muslim candidates.", ""],
  ["delimitation", "", "Indian English", "The redrawing of constituencies. India froze the number of seats per state on 1971 figures; the freeze ends after the first census after 2026.", ""],
  ["President's Rule", "", "Indian English", "Article 356 of India's constitution, letting the centre dismiss a state government. Used more than a hundred times, and restricted by the Supreme Court in the Bommai judgment (1994).", ""],
  ["caretaker government", "", "Bangladeshi English", "A non-party government that ran elections in Bangladesh from 1996 to 2008. Abolished by the 15th Amendment in 2011.", ""],
  ["BAKSAL", "বাকশাল", "Bengali", "The single national party created by Sheikh Mujibur Rahman in 1975 under the Fourth Amendment.", "bn"],
  ["July Charter", "জুলাই সনদ", "Bengali", "The reform agenda drafted after the July 2024 uprising and backed in a referendum in February 2026.", "bn"],
  ["Khawarij", "خوارج", "Arabic", "The early Islamic rebels who declared other Muslims apostate; used by Pakistan's military for the TTP.", "ur"],
  ["TTP", "تحریک طالبان پاکستان", "Urdu", "Tehrik-i-Taliban Pakistan, the Pakistani Taliban, an alliance of Islamist militants operating from Afghanistan.", "ur"],
  ["BLA and BYC", "", "English", "The Baloch Liberation Army, the largest armed separatist group, and the Baloch Yakjehti Committee, a nonviolent movement against enforced disappearances.", ""],
  ["PTM", "پښتون ژغورنه غورځنګ", "Pashto", "Pashtun Tahafuz (Protection) Movement, a nonviolent movement against military abuses in the former tribal areas.", ""],
  ["Milbus", "", "English", "Ayesha Siddiqa's term for military capital used for the personal benefit of the officer corps, outside normal accountability.", ""],
  ["political society", "", "Theory", "Partha Chatterjee's term for the domain in which the poor deal with the state as governed populations, through negotiation and mobilization rather than rights.", ""],
  ["dominance without hegemony", "", "Theory", "Ranajit Guha's description of colonial rule: power exercised mainly through coercion, without winning consent.", ""],
  ["passive revolution", "", "Theory", "Gramsci's term, applied to India by Partha Chatterjee and Sudipta Kaviraj, for a transformation in which a new elite takes over the state without mass transformation from below.", ""],
  ["political settlement", "", "Theory", "Mushtaq Khan's term for the distribution of holding power among organized groups that any set of institutions must match to survive.", ""],
  ["overdeveloped state", "", "Theory", "Hamza Alavi's term for a postcolonial state whose army and bureaucracy are stronger than any domestic class.", ""],
  ["protection pact", "", "Theory", "Dan Slater's term for a coalition of elites who back a strong state because they fear disorder from below.", ""],
  ["Akhand Bharat", "अखंड भारत", "Hindi", "\"Undivided India\": a Hindu nationalist idea of the subcontinent as one cultural nation, heard in Pakistan and Bangladesh as a threat.", "hi"],
  ["Saraiki", "سرائیکی", "Saraiki", "The language of much of southern Punjab, and the name of the movement for a province there.", "ur"],
  ["Unionist Party", "", "English", "Punjab's cross-communal party of Muslim, Hindu and Sikh landed interests (1923–47), the last government of a united Punjab.", ""],
  ["SAARC", "", "English", "The South Asian Association for Regional Cooperation, founded in 1985; no summit since 2014.", ""],
  ["Great Game", "", "English", "The nineteenth-century rivalry between Britain and Russia for influence in Central Asia, fought through Afghanistan and the frontier; by extension, any great-power contest over the region.", ""],
  ["forward policy", "", "English", "The British school of frontier strategy that favoured pushing control up to the Hindu Kush, against the \"masterly inactivity\" of holding back.", ""],
  ["Durand Line", "", "English", "The 1893 boundary between British India and Afghanistan, inherited by Pakistan and never formally accepted by Afghan governments.", ""],
  ["CPEC", "", "English", "The China–Pakistan Economic Corridor, launched in 2015, linking Xinjiang to Gwadar through Gilgit-Baltistan and Balochistan.", ""],
  ["strategic autonomy", "", "Indian English", "India's doctrine of keeping its options open among great powers; the successor to non-alignment.", ""],
  ["geopolitical rent", "", "Theory", "Income a state earns from its location and alignment rather than from taxing its own economy.", ""],
  ["youth bulge", "", "Theory", "An unusually large share of young adults in a population, associated with a higher risk of unrest.", ""]
];

// Names linked to an encyclopedia search the first time they appear on a page: [as written, search term].
window.TERMS = [
  ["Jinnah","Muhammad Ali Jinnah"],["Nehru","Jawaharlal Nehru"],["Patel","Vallabhbhai Patel"],["Ambedkar","B. R. Ambedkar"],
  ["Liaquat Ali Khan","Liaquat Ali Khan"],["Ghulam Muhammad","Malik Ghulam Muhammad"],["Iskander Mirza","Iskander Mirza"],["Ayub","Ayub Khan"],
  ["Yahya","Yahya Khan"],["Bhutto","Zulfikar Ali Bhutto"],["Zia-ul-Haq","Muhammad Zia-ul-Haq"],["Musharraf","Pervez Musharraf"],
  ["Benazir Bhutto","Benazir Bhutto"],["Nawaz Sharif","Nawaz Sharif"],["Imran Khan","Imran Khan"],["Asim Munir","Asim Munir"],
  ["Iftikhar Chaudhry","Iftikhar Muhammad Chaudhry"],["Indira Gandhi","Indira Gandhi"],["Jayaprakash Narayan","Jayaprakash Narayan"],
  ["Narendra Modi","Narendra Modi"],["Sheikh Mujibur Rahman","Sheikh Mujibur Rahman"],["Mujib","Sheikh Mujibur Rahman"],
  ["Ziaur Rahman","Ziaur Rahman"],["Ershad","Hussain Muhammad Ershad"],["Sheikh Hasina","Sheikh Hasina"],["Khaleda Zia","Khaleda Zia"],
  ["Tarique Rahman","Tarique Rahman"],["Muhammad Yunus","Muhammad Yunus"],["Mahrang Baloch","Mahrang Baloch"],["Manzoor Pashteen","Manzoor Pashteen"],
  ["Hamza Alavi","Hamza Alavi"],["Ayesha Jalal","Ayesha Jalal"],["Theda Skocpol","Theda Skocpol"],["Skocpol","Theda Skocpol"],
  ["Ranajit Guha","Ranajit Guha"],["Partha Chatterjee","Partha Chatterjee (political scientist)"],["Gramsci","Antonio Gramsci"],
  ["Huntington","Samuel P. Huntington"],["Hirschman","Albert O. Hirschman"],["Mushtaq Khan","Mushtaq Husain Khan"],
  ["Ayesha Siddiqa","Ayesha Siddiqa"],["Ashutosh Varshney","Ashutosh Varshney"],["Przeworski","Adam Przeworski"],
  ["Lal Denga","Laldenga"],["Bhindranwale","Jarnail Singh Bhindranwale"],["Nawab Akbar Bugti","Akbar Bugti"],["Akbar Bugti","Akbar Bugti"]
];
