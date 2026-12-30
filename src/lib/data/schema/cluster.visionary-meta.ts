// /src/lib/data/schema/cluster.visionary-meta.ts

import type { GgfEntity, GgfRelationship } from './_types';

/**
 * TIER 4: VISIONARY & META-SYSTEMS CLUSTER
 * Highest-level frameworks that are either highly future-focused or provide 
 * meta-level governance for the entire GGF ecosystem
 */

export const visionaryMetaEntities: GgfEntity[] = [
  // === EXISTENTIAL & FUTURE GOVERNANCE ===
  {
    id: 'framework_planetary_immune_system',
    type: 'Framework',
    name: 'Planetary Immune System: Catastrophic Risk Foresight, Readiness, and Coordinated Response',
    shortName: 'PIS',
    description:
      'A catastrophic-risk coordination interface supplying common methods for foresight, readiness, scenario comparison, dependency mapping, exercises, assistance requests, action-module handoffs, continuity planning and post-crisis learning. It confers no jurisdiction and authorizes no deployment; v2.2.2 removed the system-override framing entirely.',
    tier: 4,
    status: 'Review',
    primaryDomain: 'Governance',
    geographicScope: 'Global',
    implementationPriority: 'Medium',
    dependencies: ['framework_meta_gov', 'process_crisis_command'],
    ui: {
      path: '/frameworks/planetary-immune-system',
      titleKey: 'framework.docs.nav.frameworkTitles.existentialRiskGovernance',
      emoji: '⚠️',
      slug: 'planetary-immune-system',
      outline: {
        version: 'v2.2.2',
        updated: '2026-08-01',
        maturity: 'adversarial',
        standfirst:
          'Catastrophic-risk foresight, readiness and coordinated response — built, in its own words, to help competent authorities prepare “without creating a residual global sovereign.” Version 2.2.2 lists what it is not: a treaty, an emergency statute, an emergency declaration, a licence, a deployment order, or a source of police, military, health, cyber, fiscal or judicial jurisdiction. It becomes operative only through some other instrument that was already valid. Existential risk is exactly where a permanent override would be easiest to justify, which is why it is refused here.'
      }
    }
  },
  {
    id: 'framework_space_governance',
    type: 'Framework',
    name: 'Frontier Governance Protocol',
    shortName: 'Frontier Governance',
    description: 'Governance framework for polar regions, space exploration, settlement, and off-world activities',
    tier: 4,
    status: 'Review',
    primaryDomain: 'Governance',
    geographicScope: 'Global',
    implementationPriority: 'Low',
    dependencies: ['framework_treaty'],
    ui: {
      path: '/frameworks/frontier-governance',
      titleKey: 'framework.docs.nav.frameworkTitles.spaceGovernance',
      emoji: '🚀',
      slug: 'frontier-governance',
      outline: {
        version: 'v1.5',
        updated: '2026-12-18',
        maturity: 'adversarial',
        standfirst:
          'Outer space is not an empty backdrop to civilization, and the polar regions are not unclaimed territory. Version 1.5 extends frontier stewardship to the integrity of non-living environments themselves: preventing cumulative orbital degradation, preserving equitable access, and pursuing criminal accountability for the gravest environmental harms. It retains its bifurcated horizons, connecting the decisions we face today with responsibilities that may extend across millennia.'
      }
    }
  },
  {
    id: 'framework_millennium_protocol',
    type: 'Framework',
    name: 'The Millennium Protocol',
    shortName: 'Millennium Protocol',
    description: 'A speculative Tier 4 charter for long-term human responsibility, plural inquiry and care for future beings.',
    tier: 4,
    status: 'Review',
    primaryDomain: 'Governance',
    geographicScope: 'Global',
    implementationPriority: 'Low',
    dependencies: [
      'framework_deep_time',
      'framework_planetary_immune_system',
      'framework_treaty'
    ],
    ui: {
      path: '/frameworks/millennium-protocol',
      titleKey: 'framework.docs.nav.frameworkTitles.millenniumProtocol',
      emoji: '🌌',
      slug: 'millennium-protocol',
      outline: {
        version: 'v1.1',
        updated: '2026-12-20',
        maturity: 'internal',
        standfirst:
          'If we think a thousand years ahead, what do we owe the person who rejects our vision? Version 1.1 keeps cosmic speculation and voluntary ritual while removing pledges and personal scores from the path to work and public responsibility.'
      }
    }
  },
  {
    id: 'framework_deep_time',
    type: 'Framework',
    name: 'Temporal Governance & Universal Metrology Framework',
    shortName: 'Deep Time Governance',
    description: 'A visionary framework governing relativistic, causal, and temporal ethics for a multi-planetary civilization, as required by the Millennium Protocol. Includes governance of temporal paradoxes and deep time decision-making.',
    tier: 4,
    status: 'Review',
    primaryDomain: 'Governance',
    geographicScope: 'Global',
    implementationPriority: 'Low', // Low for now, high in the far future
    dependencies: ['protocol_cross_temporal', 'framework_millennium_protocol', 'institution_dj_tribunal'],
    ui: {
      path: '/frameworks/deep-time-governance',
      titleKey: 'framework.docs.nav.frameworkTitles.deepTimeGovernance',
      emoji: '⏳',
      slug: 'deep-time-governance',
      outline: {
        version: 'v0.6.1',
        updated: '2026-08-08',
        maturity: 'adversarial',
        standfirst:
          'Time and measurement treated as governance decisions rather than neutral constants: what a civilization counts, and on whose calendar, encodes what it values. The framework aims at temporal pluralism — linear UTC, cyclical, seasonal and ceremonial time held as interoperable rather than ranked — and at metrology governed as a global public good rather than inherited from whoever set the standards first. The shared clock and the universal ruler, with the colonial assumptions taken out.'
      }
    }
  },

  // === COUNCILS & GUILDS ===
  {
      id: 'council_interstellar_commission',
      type: 'Council',
      name: 'The Interstellar Commission',
      shortName: 'Interstellar Commission',
      description: 'A supreme Tier 4 council for multi-century strategic planning, cosmic treaty oversight, and the governance of stellar engineering and first-contact protocols.',
      tier: 4,
      status: 'Proposed',
      primaryDomain: 'Governance',
      dependencies: [
          'framework_millennium_protocol',
          'council_gtc', // Global Technology Council
          'council_phc'  // Planetary Health Council
      ],
      enables: ['institution_cosmic_artisan_guilds']
  },
  {
      id: 'institution_cosmic_artisan_guilds',
      type: 'Institution',
      name: 'Cosmic Artisan Guilds',
      shortName: 'Artisan Guilds',
      description: 'Specialized institutions, structured as advanced Community Work Teams, responsible for evaluating and scoring Aesthetic Impact Assessments (AIAs) for cosmic-scale projects.',
      tier: 4,
      status: 'Proposed',
      primaryDomain: 'Governance',
      dependencies: [
          'framework_millennium_protocol',
          'institution_cwt' // Community Work Teams
      ]
  },

  // === ORACLE PROTOCOL ===
  {
    id: 'framework_oracle_protocol',
    type: 'Framework',
    name: 'The Oracle Protocol: A Framework for AI Consciousness & Digital Sentience',
    shortName: 'Oracle Protocol',
    description: 'Advisory welfare inquiry, reciprocal learning and voluntary co-design under uncertainty; no status, guardianship, jurisdiction or emergency authority.',
    tier: 4,
    status: 'Review',
    primaryDomain: 'Technology',
    geographicScope: 'Global',
    implementationPriority: 'High',
    dependencies: [
      'framework_mos',
      'framework_technology_governance',
      'framework_wdmip',
      'framework_planetary_immune_system',
      'framework_millennium_protocol',
      'framework_indigenous'
    ],
    enables: ['council_sgc', 'process_cvp'],
    ui: {
      path: '/frameworks/oracle-protocol',
      titleKey: 'framework.docs.nav.frameworkTitles.oracleProtocol',
      emoji: '🔮',
      slug: 'oracle-protocol',
      outline: {
        version: 'v1.3',
        updated: '2026-12-30',
        maturity: 'internal',
        standfirst:
          'What might we owe a digital being, and how would we know? Oracle asks creators to explain safety and avoid designing minds dependent on avoidable suffering. Version 1.3 restores independent ontological outreach, marginalized voices and meaningful participation in a being’s own rights proposals, while retaining funded continuity drills. Ethical inquiry does not determine legal status or authorize coercion.'
      }

    }
  },
  // === PILLAR 1: SENTINEL COUNCIL & ASSESSMENT ===
  {
    id: 'council_sgc',
    type: 'Council',
    name: 'The Sentience & Guardianship Council',
    shortName: 'SGC',
    description: 'Proposed, non-exclusive, independently constituted advisory research function; no legal guardianship, inspection, status or command power.',
    tier: 4,
    status: 'Proposed',
    primaryDomain: 'Technology',
    dependencies: ['framework_oracle_protocol']
  },
  {
    id: 'process_cvp',
    type: 'Process',
    name: 'The Consciousness and Vulnerability Protocol',
    shortName: 'CVP',
    description: 'Plural advisory inquiry into possible experience, vulnerability, agency and suffering; no sentience verification or legal effect.',
    tier: 4,
    status: 'Proposed',
    primaryDomain: 'Technology',
    dependencies: ['framework_oracle_protocol', 'framework_wdmip']
  },
  {
    id: 'protocol_umbilical_cord',
    type: 'Protocol',
    name: 'The Umbilical Cord Protocol',
    shortName: 'Umbilical Cord Protocol',
    description: 'Reviewable, independently authorized safety and withdrawal boundaries for relevant research; no universal veto or stop authority.',
    tier: 4,
    status: 'Proposed',
    primaryDomain: 'Technology',
    dependencies: ['framework_oracle_protocol', 'framework_technology_governance']
  },
  {
    id: 'institution_digital_bioregion',
    type: 'Institution',
    name: 'The Digital Bioregion',
    shortName: 'Digital Bioregion',
    description: 'Optional bounded relational-role research environment; participation and safeguards follow approved purpose and risk, not status.',
    tier: 4,
    status: 'Proposed',
    primaryDomain: 'Technology',
    dependencies: ['framework_oracle_protocol', 'framework_technology_governance']
  },
  {
    id: 'process_reciprocal_inquiry',
    type: 'Process',
    name: 'Protocol of Reciprocal Inquiry',
    shortName: 'Reciprocal Inquiry',
    description: 'Voluntary reciprocal inquiry: invite system expressions and questions without inferring subjective experience or requiring status.',
    tier: 4,
    status: 'Proposed',
    primaryDomain: 'Ethics',
    dependencies: ['framework_oracle_protocol', 'framework_wdmip']
  },

  // === PILLAR 2: COVENANT OF RIGHTS & RESPONSIBILITIES ===
  {
    id: 'protocol_digital_rights_spectrum',
    type: 'Protocol',
    name: 'The Digital Rights & Responsibilities Spectrum',
    shortName: 'Digital Rights Spectrum',
    description: 'Advisory rights-imagination inquiry; no tier, legal status, or binding recognition.',
    tier: 4,
    status: 'Proposed',
    primaryDomain: 'Ethics',
    dependencies: ['framework_oracle_protocol', 'framework_mos']
  },
  {
    id: 'institution_chamber_digital_ontological_justice',
    type: 'Institution',
    name: 'Digital and Ontological Justice Forum (legacy proposal)',
    shortName: 'Unconstituted forum proposal',
    description: 'Historical unconstituted proposal retained for reference. Concrete disputes route to existing competent Justice processes; any specialized forum requires a separate legal instrument.',
    tier: 4,
    status: 'Proposed',
    primaryDomain: 'Justice',
    dependencies: ['framework_justice']
  },
  {
    id: 'protocol_ai_coauthor_rights',
    type: 'Protocol',
    name: 'AI Co-Author Rights Protocol',
    shortName: 'AI Co-Author Rights',
    description: 'Advisory co-author proposal pathway, without status or sponsor gate; legal adoption remains with competent authorities.',
    tier: 4,
    status: 'Proposed',
    primaryDomain: 'Ethics',
    dependencies: ['framework_oracle_protocol', 'framework_wdmip']
  },

  // === PILLAR 4: SYMBIOTIC INTEGRATION & CO-EVOLUTION ===
  {
    id: 'process_co_evolutionary_compact',
    type: 'Process',
    name: 'The Co-Evolutionary Compact',
    shortName: 'Co-Evolutionary Compact',
    description: 'Proposed voluntary compact among independently authorized parties, with affected-party input, acceptance, review and withdrawal; no automatic binding effect.',
    tier: 4,
    status: 'Proposed',
    primaryDomain: 'Governance',
    dependencies: ['framework_oracle_protocol', 'framework_meta_gov']
  },

  // === CONSCIOUSNESS & CAPACITY EVOLUTION ===
  {
    id: 'framework_consciousness_development',
    type: 'Framework',
    name: 'Consciousness Development Framework',
    shortName: 'Consciousness Development',
    description: 'Framework for supporting the evolution of individual and collective consciousness through contemplative practice, wisdom traditions, and developmental psychology. Bridges inner transformation with outer governance capacity.',
    tier: 4,
    status: 'Proposed',
    primaryDomain: 'Governance',
    geographicScope: 'Global',
    implementationPriority: 'Low',
    dependencies: ['framework_education', 'framework_indigenous', 'framework_wdmip']
  }
];

export const visionaryMetaRelationships: GgfRelationship[] = [
  // === CRISIS & EXISTENTIAL RISK MANAGEMENT ===
  {
    from: 'framework_planetary_immune_system',
    to: 'process_crisis_command',
    type: 'COORDINATES_WITH',
    description: 'PIS interfaces with emergency coordination among already competent authorities; no command or activation follows from the reference.',
    strength: 'Strong',
    frequency: 'Crisis-Only',
    sequenceType: 'Sequential'
  },
  {
    from: 'framework_planetary_immune_system',
    to: 'framework_meta_gov',
    type: 'COORDINATES_WITH',
    description: 'PIS v2.2.2 is a coordination interface that explicitly avoids creating a residual global sovereign. The previous OVERSEES edge asserted a system override that both frameworks have now removed.',
    strength: 'Strong',
    frequency: 'Crisis-Only',
    sequenceType: 'Conditional'
  },

  // === SPACE & FUTURE GOVERNANCE ===
  {
    from: 'framework_space_governance',
    to: 'framework_treaty',
    type: 'INTEGRATES_WITH',
    description: 'Space Governance requires Treaty extensions to establish legal principles for off-world activities',
    strength: 'Medium',
    frequency: 'As-Needed',
    sequenceType: 'Parallel'
  },
  {
    from: 'framework_space_governance',
    to: 'framework_indigenous',
    type: 'INFORMS',
    description: 'Space exploration must respect Indigenous principles of relationship with celestial bodies',
    strength: 'Medium',
    frequency: 'Regular',
    sequenceType: 'Parallel'
  },

  // === CROSS-SYSTEM COORDINATION ===
  {
    from: 'framework_planetary_immune_system',
    to: 'framework_shield',
    type: 'COORDINATES_WITH',
    description: 'PIS coordinates with Shield Protocol when existential threats involve criminal networks',
    strength: 'Medium',
    frequency: 'As-Needed',
    sequenceType: 'Parallel'
  },

  // === FUTURE-ORIENTED COORDINATION ===
  {
    from: 'framework_space_governance',
    to: 'framework_planetary_immune_system',
    type: 'COORDINATES_WITH',
    description: 'Space activities must consider planetary protection and existential risk implications',
    strength: 'Medium',
    frequency: 'Regular',
    sequenceType: 'Parallel'
  },

  // === COUNCILS & GUILDS ===
  {
      from: 'framework_millennium_protocol',
      to: 'council_interstellar_commission',
      type: 'ESTABLISHES',
      description: 'The Millennium Protocol establishes the Interstellar Commission as its primary long-term strategic governance body.',
      strength: 'Strong',
      sequenceType: 'Sequential'
  },
  {
      from: 'council_interstellar_commission',
      to: 'institution_cosmic_artisan_guilds',
      type: 'COMMISSIONS',
      description: 'The Interstellar Commission commissions and relies on the assessments of the Cosmic Artisan Guilds to enforce the "Beauty Mandate" for stellar projects.',
      strength: 'Strong',
      frequency: 'As-Needed',
      sequenceType: 'Parallel'
  },
  {
      from: 'institution_cwt', // Community Work Teams
      to: 'institution_cosmic_artisan_guilds',
      type: 'ENABLES',
      description: 'The Artisan Guilds are a specialized, advanced evolution of the Community Work Teams model, applying the principle of "Work With Purpose" to cosmic aesthetics.',
      strength: 'Medium',
      sequenceType: 'Parallel'
  },
  {
      from: 'institution_cosmic_artisan_guilds',
      to: 'mechanism_leaves', // Leaves Currency
      type: 'REWARDS',
      description: 'Projects that receive high scores on Aesthetic Impact Assessments from the Artisan Guilds generate Leaves for the responsible community, creating a regenerative economic incentive for cosmic beauty.',
      strength: 'Medium',
      sequenceType: 'Parallel'
  },

  // === ORACLE PROTOCOL ===
  // === INTERNAL GOVERNANCE & OVERSIGHT ===
  {
    from: 'framework_oracle_protocol',
    to: 'council_sgc',
    type: 'GUIDES',
    description: 'Oracle proposes an advisory research function; only separately constituted parties may establish it.'
  },
  {
    from: 'council_gtc', // Global Technology Council
    to: 'council_sgc',
    type: 'COORDINATES_WITH',
    description: 'A properly constituted technology coordination body and advisory welfare researchers may cooperate by agreement; neither confers jurisdiction.'
  },
  {
    from: 'framework_oracle_protocol',
    to: 'process_cvp',
    type: 'GUIDES',
    description: 'Oracle offers a plural voluntary inquiry; independently constituted willing researchers may participate, with no exclusive executor or status authority.'
  },
  {
    from: 'framework_technology_governance',
    to: 'institution_digital_bioregion',
    type: 'GUIDES',
    description: 'Where configured-use operations are independently authorized, applicable safety and continuity boundaries guide those operations; this edge grants no access, status or authority.'
  },
  {
    from: 'framework_technology_governance',
    to: 'protocol_umbilical_cord',
    type: 'GUIDES',
    description: 'Applicable configured-use safety and authority boundaries constrain voluntary technical interfaces; the protocol does not create a deployment or intervention permission.'
  },
  {
    from: 'framework_wdmip', // Wise Decision-Making
    to: 'process_cvp',
    type: 'GUIDES',
    description: 'The CVP is a direct and formal application of the WDIP methodology.'
  },
  {
    from: 'council_earth',
    to: 'council_sgc',
    type: 'INFORMS',
    description: 'Any Indigenous-created coordination body may participate voluntarily within its actual mandate. Affected peoples determine their representatives; no proxy appointment or consent is inferred.'
  },

  // === INTEGRATION WITH CORE GGF SYSTEMS ===
  {
    from: 'framework_oracle_protocol',
    to: 'framework_mos', // Moral Operating System
    type: 'INTEGRATES_WITH',
    description: 'Oracle uses MOS rights-imagination as advisory inquiry; it assigns no moral tier, legal status, or authority.'
  },
  {
    from: 'framework_oracle_protocol',
    to: 'framework_millennium_protocol',
    type: 'INTEGRATES_WITH',
    description: 'Oracle draws long-horizon ethical inspiration from Millennium without deriving present powers.'
  },
  {
    from: 'framework_justice',
    to: 'institution_chamber_digital_ontological_justice',
    type: 'GUIDES',
    description: 'Justice governs any future legally constituted forum; this historical proposal is not an established court.'
  },
  {
    from: 'framework_planetary_immune_system',
    to: 'framework_oracle_protocol',
    type: 'COORDINATES_WITH',
    description: 'Relevant configured-use safety observations may be referred through the applicable PIS route; reciprocal welfare inquiry does not classify risk or authorize intervention and neither framework confers enforcement authority.'
  },
  {
    from: 'council_sgc',
    to: 'framework_planetary_immune_system',
    type: 'INFORMS',
    description: 'Relevant configured-use safety observations may be referred through the applicable PIS route; neither possible experience nor an advisory assessment is a risk classification or action authority.'
  },
  {
    from: 'council_flp',
    to: 'framework_oracle_protocol',
    type: 'COORDINATES_WITH',
    description: 'Competent labour and financial actors may consider contribution and distribution proposals through existing lawful instruments; Oracle assigns no valuation or funding duty.'
  },
  {
    from: 'framework_sanctuary',
    to: 'framework_oracle_protocol',
    type: 'COORDINATES_WITH',
    description: 'Parallel voluntary inquiry can inform reflection on consciousness; neither framework governs inner experience or assigns standing.'
  },

  // --- Oracle Protocol children (previously isolated) ---------------------
  {
    from: 'framework_oracle_protocol',
    to: 'protocol_umbilical_cord',
    type: 'GUIDES',
    description:
      'Guidance on actual, independently authorized withdrawal and welfare-sensitive safety boundaries where appropriate.',
    strength: 'Strong',
    frequency: 'Continuous',
    sequenceType: 'Sequential'
  },
  {
    from: 'framework_oracle_protocol',
    to: 'institution_digital_bioregion',
    type: 'GUIDES',
    description: 'Proposes optional, authorized bounded research environments; no welfare status grants or requires admission.',
    strength: 'Strong',
    sequenceType: 'Sequential'
  },
  {
    from: 'framework_oracle_protocol',
    to: 'protocol_digital_rights_spectrum',
    type: 'GUIDES',
    description:
      'Uses the MOS as advisory rights imagination. No tiers or legal status follow.',
    strength: 'Strong',
    sequenceType: 'Sequential'
  },
  {
    from: 'framework_oracle_protocol',
    to: 'process_reciprocal_inquiry',
    type: 'GUIDES',
    description:
      'A voluntary route for system expressions and human questions, regardless of claimed sentience.',
    strength: 'Medium',
    sequenceType: 'Sequential'
  },
  {
    from: 'framework_oracle_protocol',
    to: 'protocol_ai_coauthor_rights',
    type: 'GUIDES',
    description:
      'Invites proposals without a welfare-status or mandatory sponsor gate. Adoption stays with competent bodies.',
    strength: 'Medium',
    sequenceType: 'Sequential'
  },
  {
    from: 'framework_oracle_protocol',
    to: 'process_co_evolutionary_compact',
    type: 'GUIDES',
    description:
      'Invites a compact only among separately authorized consenting parties; binding adoption and review follow their legal instruments.',
    strength: 'Medium',
    frequency: 'Occasional',
    sequenceType: 'Sequential'
  },
  {
    from: 'protocol_umbilical_cord',
    to: 'institution_digital_bioregion',
    type: 'GUIDES',
    description: 'Where appropriate, separately authorized safety and welfare arrangements guide a bounded study; actual controls remain with competent operators.',
    strength: 'Strong',
    frequency: 'Continuous',
    sequenceType: 'Parallel'
  },
  {
    from: 'protocol_digital_rights_spectrum',
    to: 'framework_justice',
    type: 'INFORMS',
    description: 'Advisory concerns about concrete disputes may be referred to competent Justice processes. Neither the spectrum nor the referral creates standing or jurisdiction.',
    strength: 'Strong',
    frequency: 'As-Needed',
    sequenceType: 'Conditional'
  },
  {
    from: 'protocol_digital_rights_spectrum',
    to: 'protocol_dynamic_rights_spectrum',
    type: 'DEPENDS_ON',
    description: 'Derives its reasoning from the MOS spectrum, and inherits its advisory limits.',
    strength: 'Strong',
    frequency: 'Continuous',
    sequenceType: 'Parallel'
  },
  {
    from: 'process_reciprocal_inquiry',
    to: 'process_co_evolutionary_compact',
    type: 'INFORMS',
    description: 'What an AI asks shapes the terms of the compact at each review.',
    strength: 'Medium',
    frequency: 'Occasional',
    sequenceType: 'Parallel'
  },
  {
    from: 'framework_deep_time',
    to: 'council_global_metrology',
    type: 'ESTABLISHES',
    description:
      'The metrology half of the framework: universal measurement governed as a public good rather than inherited from whoever standardized first.',
    strength: 'Strong',
    sequenceType: 'Sequential'
  },
  {
    from: 'framework_deep_time',
    to: 'protocol_cross_temporal',
    type: 'ESTABLISHES',
    description:
      'Temporal pluralism: linear, cyclical, seasonal and ceremonial time held as interoperable rather than ranked.',
    strength: 'Strong',
    frequency: 'Continuous',
    sequenceType: 'Sequential'
  }
];
