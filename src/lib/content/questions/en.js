export default [
  {
    id: 'hunger',
    category: 'Food and basic needs',
    title: 'Why do people go hungry even when food is available?',
    summary: 'How do we make reliable access to food a condition of society rather than a reward for purchasing power?',
    status: 'proposal',
    response: 'Ensure people can afford food where it is available, and ensure food actually reaches people where it is not. Neither money nor a full warehouse is enough on its own.',
    evidence: [
      { kind: 'analogy', source: 'wfp', claim: 'The World Food Programme already combines cash, direct food aid and nutritional support according to local availability, prices and access. This establishes a practical precedent for separating affordability from availability, not evidence that AUBI works.' },
      { kind: 'design', source: 'aubi', claim: 'AUBI proposes an unconditional material baseline and explicit real-resource adequacy safeguards. The integrated entitlement, supply, funding and delivery arrangements have not been demonstrated at scale.' }
    ],
    problem: 'Consider a family that cannot buy enough food despite a stocked grocery shop, and another family whose local shops have no food. Their immediate experience is similar, but their constraints differ. Conflict, displacement, income loss, monopolistic distribution, transport problems and unsafe food can also interact. Any response must distinguish the causes rather than assume that one lever solves hunger.',
    difference: [
      'The proposed AUBI baseline is not conditional on employment, community contribution or gratitude. Its §5.1.4 distinguishes a monetary entitlement from the availability of actual essentials. The baseline must not be used to replace indispensable care or services.',
      'The supply-chain framework proposes diversified local and regional sources for essentials while retaining trade where it is useful. Together these proposals aim to connect purchasing power, stock, transport and actual receipt, not simply increase a benefit or maximize local production.',
      'This is an attempted integration, not something GGF invented alone. WFP and many public and community programmes already make similar distinctions. The test is whether the GGF arrangement makes access more reliable without adding barriers.'
    ],
    resistance: 'Retailers and producers may fear price controls or unstable procurement; taxpayers and public managers may question funding and administrative capacity; recipients may fear that a new benefit displaces existing support. These are concerns to investigate, not motives to ascribe to everyone in a group.',
    failure: 'Cash could chase scarce supplies, late payments could drive small suppliers out, and registration or technology requirements could exclude the people most in need. A system that reports entitlements but cannot show timely food access has failed its purpose.',
    existing: 'The World Food Programme already works with governments and local partners to match food, cash and nutrition support to circumstances. Local food networks and existing public benefits may also know where access breaks down. Strengthening one of these may be faster, cheaper and more reliable than introducing a GGF mechanism.',
    today: 'Work with an existing food-support programme and willing suppliers. Compare its current practice with a small, funded test of simultaneous affordability and availability checks, with an independent complaint channel. Do not remove existing benefits or delay direct emergency food aid.',
    test: 'Measure unmet food needs, actual receipt, choice, delivery time, excluded households, costs and supplier payment. Compare against improving the existing service with the same resources. If simpler provision works as well or better, narrow or abandon the additional mechanism.',
    prompt: 'What stops people near you from getting enough nutritious food: price, transport, availability, access to support, or something we have missed?',
    frameworks: ['aubi', 'supply'],
    external: ['wfp']
  },
  {
    id: 'ai-and-work',
    category: 'Livelihood and technology',
    title: 'What if AI makes my occupation disappear?',
    summary: 'How might technological progress increase freedom rather than dependence on employers or platforms?',
    status: 'proposal',
    response: 'Protect the ability to meet basic needs through a transition, protect workers’ existing rights, and make meaningful activities possible without requiring everyone to find another wage job.',
    evidence: [
      { kind: 'analogy', source: 'ilo', claim: 'The ILO’s 2025 task-exposure study suggests that many occupations will change; it is a model of exposure, not a forecast of lost jobs or evidence for a particular response.' },
      { kind: 'tested', source: 'kela', claim: 'Finland’s 2017–2018 experiment with 2,000 unemployed people reported better perceived economic security and wellbeing and small employment effects. It did not test a universal system, AUBI, mass AI displacement or the financing of a nationwide transition.' },
      { kind: 'design', source: 'work', claim: 'The GGF combination of a protected baseline, voluntary contribution and governed technology deployment is a design proposal, not a tested labour-market transition.' }
    ],
    problem: 'Someone whose work is automated may lose income, status, colleagues, routine and bargaining power together. Other workers may instead be relieved of difficult tasks or gain skills. The question is who receives the benefits of productivity, what happens to indispensable work, and whether a person can refuse harmful work without becoming destitute.',
    difference: [
      'AUBI proposes a baseline independent of proof of usefulness. Work in Liberation v2.0.3 offers voluntary, worker-governed Community Provider pathways alongside ordinary employment, with refusal, privacy, exit and return. It does not replace existing labour law.',
      'Technology Governance v3.8.1 attaches oversight to concrete uses and dependencies, including labour effects and continuity of essentials. Assessments do not grant regulatory authority. Deployment and remedy must have an independently valid basis.',
      'A distinctive ambition is to share gains in the form of time and autonomy, not merely retrain everyone for another job. How this can be funded and organized across an entire economy remains open.'
    ],
    resistance: 'Employers may worry about staffing and transition cost; unions may worry about weaker contracts or replacement of paid positions; workers may reasonably prefer secure conventional jobs; finance ministries may question aggregate affordability. The transition must preserve credible options for all.',
    failure: 'A baseline could be inadequate or unreliable, essential care may go unfilled, or voluntary roles could become unpaid compulsory substitutes for employment. The latest Work in Liberation candidate flags persistent essential needs but does not confer power to compel workers.',
    existing: 'The ILO studies changes in occupations and supports labour policy. Kela evaluated an actual income experiment. Unions, social insurance agencies and employers already work on employment transitions; they may be better placed to resolve a particular workplace problem than a new institution.',
    today: 'Begin with worker-led transition planning, income protection and retraining under existing labour and social-protection arrangements. Test voluntary contribution separately, without making existing benefits depend on it. Include workers and care recipients in defining success.',
    test: 'Compare income and service continuity, worker autonomy, pay, staffing and meaningful participation with conventional transition support. Record who cannot refuse, not just how many join. Do not scale if deprivation, unpaid substitution or staffing gaps increase.',
    prompt: 'If your employment disappeared, what would you need in order to feel secure and free to choose your next activity?',
    frameworks: ['aubi', 'work', 'technology'],
    external: ['ilo', 'kela']
  },
  {
    id: 'peace',
    category: 'Peace and security',
    title: 'How can people move toward peace when trust has broken down?',
    summary: 'Can we support dialogue and repair without imposing a settlement or confusing mediation with enforcement?',
    status: 'proposal',
    response: 'Offer plural, locally requested peace support: space for negotiation, consent-based mediation, repair and reconstruction. Keep protection and justice available through separate, accountable pathways.',
    evidence: [
      { kind: 'analogy', source: 'un-mediation', claim: 'UN mediation guidance emphasizes consent, impartiality, inclusion, local ownership and preparedness. This is a practical and normative precedent, not a trial of the GGF Peace Support Commons.' },
      { kind: 'design', source: 'peace', claim: 'Peace v1.9 is a controlled successor candidate. Its support federation and continuity arrangements are proposed; it does not demonstrate that they prevent war or sustain peace.' }
    ],
    problem: 'A community may need physical safety, acknowledgement of past harm, a way to resolve disputes and confidence that concessions will not be exploited. Different people may fear different outcomes. A negotiated agreement can help, but silence or absence of fighting is not sufficient evidence of justice or a durable peace.',
    difference: [
      'Peace v1.9 proposes a non-sovereign Peace Support Commons: a federation of support nodes that can offer mediators, training, request routing, protected learning and practical coordination when invited.',
      'The earlier v1.8 revision removed automatic escalation, compulsory developmental classification and enforcement from peacebuilding. The v1.9 candidate adds safe refusal and exit and continuity when handoffs fail. Mediation failure does not authorize coercion.',
      'This is a way of organizing support across levels while keeping affected people free to choose. It does not create a global peace authority or replace local peacebuilders, lawful protection or justice.'
    ],
    resistance: 'Parties may distrust neutrality, fear strategic disadvantage or face constituencies that reject compromise. Survivors may reasonably refuse contact or reconciliation. Authorities may dispute mandates. These concerns must not be treated as evidence of dangerousness.',
    failure: 'Consultations could be dominated by powerful parties; sensitive disclosures could expose people; a coerced settlement could disguise unresolved harm. If no party consents, the mediation pathway may not be available. Peace support cannot promise safety that a lawful protector does not provide.',
    existing: 'UN mediation support and existing local or regional mediators already provide established resources and experience. A trusted local process may need only funding or safety support, not a new international network.',
    today: 'Where requested, support an existing mediator or local peacebuilding network rather than establishing a competing institution. Establish confidentiality, consent, clear boundaries and referrals for needs the mediator cannot meet.',
    test: 'Ask affected participants whether participation and withdrawal were genuinely safe; check whether agreements are implemented and essential services continue. Compare with existing practice. If an added coordinating layer reduces trust or adds delays, remove it.',
    prompt: 'What would make a peace process trustworthy to someone who has been harmed and does not want to participate?',
    frameworks: ['peace'],
    external: ['un-mediation']
  },
  {
    id: 'shared-water',
    category: 'Water and local autonomy',
    title: 'Who should decide what happens to a river shared by several communities?',
    summary: 'A river crosses political borders. How can its governance reflect that without taking power away from the people who live there?',
    status: 'proposal',
    response: 'Govern shared water according to the whole watershed, while keeping decision rights, local responsibilities, Indigenous authority and appeal routes distinct.',
    evidence: [
      { kind: 'analogy', source: 'unece', claim: 'The UNECE Water Convention requires cooperating parties sharing waters to make agreements and establish joint bodies. This is an existing legal model for cross-border coordination; it does not establish that the GGF’s architecture is superior.' },
      { kind: 'design', source: 'water', claim: 'Water v5.2.3 proposes watershed democracy and a protected essential minimum while separating planning, utility control, allocation and adjudication. This combined architecture is a successor candidate, not an operating basin authority.' }
    ],
    problem: 'Imagine an upstream community facing drought and a downstream community depending on river water. Both have real needs, but decisions made in one place change the options available in another. Water quality, ecological flows, farming, Indigenous relationships to water, drinking needs and jobs may create conflicts even with accurate measurements.',
    difference: [
      'The Water framework proposes watershed-scale participatory planning, an essential water and sanitation minimum, ecological protection and clear decision rights. A Water Assembly can discuss and plan; it does not automatically control utilities, set tariffs or adjudicate disputes.',
      'Polycentric Governance v0.6.3 distinguishes territorial institutions from cross-boundary commons institutions and respects Indigenous authority rather than treating a larger territorial council as everyone else’s superior. Hydrological facts inform coordination but do not grant jurisdiction.',
      'The aim is to make the level and function of authority fit the problem: cooperate across the basin where necessary and leave other decisions where they belong.'
    ],
    resistance: 'Upstream users may fear losing reliable access; downstream users may fear that upstream power dominates; elected authorities and Indigenous nations may contest the proposed body’s legitimacy; smaller communities may lack money or capacity for participation.',
    failure: 'A basin body could become another unaccountable centre or fail to resolve a drought. A map of the watershed cannot tell us whose rights prevail. If an agreed essential minimum physically cannot be delivered, competent shortage planning is still necessary; a framework cannot create more water.',
    existing: 'The Water Convention provides an existing legal cooperation mechanism, including joint bodies among participating countries. Basin commissions and water authorities may already do the necessary coordination. A new assembly is warranted only if an actual uncovered function is identified.',
    today: 'Start with existing basin or water authorities. Test whether a voluntary shared map of dependencies, independent sampling and a clearly scoped planning compact address a concrete coordination failure. Do not transfer permits, ownership or jurisdiction by pilot agreement alone.',
    test: 'Track access, ecological flows, unresolved disputes, participation and distributional impacts. Compare against strengthening the existing river commission. Remove redundant structures; ask whether weaker communities can challenge a decision without losing access.',
    prompt: 'Which decisions should be local, which must be shared, and who should be able to challenge either?',
    frameworks: ['water', 'polycentric'],
    external: ['unece']
  },
  {
    id: 'climate-noncooperation',
    category: 'Climate and international cooperation',
    title: 'What if powerful countries simply refuse to cooperate on climate change?',
    summary: 'A planetary problem cannot always be resolved by willing participants alone.',
    status: 'open',
    response: 'We do not yet have a satisfactory answer that ensures sufficient global action when powerful non-participants can continue causing harm. Voluntary cooperation is worth pursuing, but its limits must be tested rather than wished away.',
    evidence: [
      { kind: 'analogy', source: 'paris', claim: 'The Paris Agreement already provides a framework for national climate contributions and successive commitments. Its existence is not evidence that additional climate-coalition mechanisms will produce sufficient participation or emissions reductions.' },
      { kind: 'design', source: 'climate', claim: 'Climate v2.2.3 proposes regenerative trade cooperation and distinguishes genuine attraction from pressure. Whether this works without imposing unacceptable costs on non-participants is an open hypothesis.' }
    ],
    problem: 'Climate impacts cross borders, but governments differ in energy resources, histories, security concerns and ability to finance a transition. A state may decline a coalition for reasons ranging from material constraints to protection of incumbent interests. Even strong domestic action by willing countries may leave damaging emissions abroad.',
    difference: [
      'Climate v2.2.3 explores cooperation among willing participants around clean energy and regenerative trade, while allowing equivalent ecological outcomes outside the proposed zone. It distinguishes attraction from pressure on exporters, workers and households.',
      'The Treaty v1.3.2 candidate offers a constitutional route through duly ratified agreements. It does not grant authority over non-parties by publication or emergency rhetoric. Existing lawful international processes remain relevant.'
    ],
    resistance: 'Carbon-intensive producers, workers, energy-dependent households, developing economies and governments could each face different costs. Some may already pursue effective alternatives. Refusal cannot by itself establish either wrongdoing or consent to another institution.',
    failure: 'A climate coalition might be too small to affect the outcome, displace emissions beyond its borders, or make unwilling outsiders materially worse off. Calling economic pressure voluntary would not make it so. A treaty cannot solve the refusal of actors whose actions it cannot lawfully reach.',
    existing: 'The UNFCCC and its parties already negotiate and implement climate commitments through the Paris Agreement. Existing climate diplomacy, national clean energy programmes and adaptation initiatives can proceed without the GGF. If they can secure wider, fairer cooperation, the GGF should learn from them rather than compete.',
    today: 'Support existing climate cooperation, equitable finance, emissions reduction and adaptation where authorities and affected communities agree. Test participation incentives against alternatives, including equivalent action outside the coalition. Do not promise that this solves non-cooperation.',
    test: 'Compare emissions, leakage, affordability, distributional costs and freedom to decline under alternative participation arrangements. If a regenerative zone depends on pressure rather than attraction, revise or retire that design. Keep the question open unless a credible way to deal with remaining external harms is shown.',
    prompt: 'What legitimate and effective options exist when cooperation remains insufficient, without turning a global institution into an unchecked power?',
    frameworks: ['climate', 'treaty'],
    external: ['paris']
  }
];
