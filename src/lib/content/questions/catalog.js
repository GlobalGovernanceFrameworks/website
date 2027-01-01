import en from './en.js';
import sv from './sv.js';

export const revisionDate = '2027-01-01';
export const corpusCommit = '0c04913f300bff9e2420b66f0581f6ce8cc3b92c';

function framework(slug, tier, version, title, titleSv, blob) {
  return {
    slug, tier, version, title, titleSv, blob,
    url: 'https://github.com/GlobalGovernanceFrameworks/website/blob/' +
      corpusCommit + '/src/lib/content/framework-outlines/en/tier-' + tier + '/' + slug + '/current.md'
  };
}

export const frameworks = {
  aubi: framework('adaptive-universal-basic-income', 1, '2.7.4', 'Adaptive Universal Basic Income', 'Adaptiv universell basinkomst', 'fe784edb68723b3e27f55059d8828576c69e82cd'),
  supply: framework('global-supply-chains-and-logistics', 1, '1.5.0', 'Global Supply Chains and Logistics', 'Globala försörjningskedjor och logistik', '1604be83a5ab8d810dbf03ff2650eb1386201089'),
  work: framework('work-in-liberation', 1, '2.0.3', 'Work in Liberation', 'Work in Liberation – arbete i frihet', '80c1eb287c583ed3b1ffb9792677d999a01d78f4'),
  technology: framework('technology-governance', 1, '3.8.1', 'Technology Governance', 'Teknikstyrning', '62b824f5d41472bd3d5bda29dac14e8efe20cdc4'),
  peace: framework('peace-and-conflict-resolution', 1, '1.9', 'Peace and Conflict Resolution', 'Fred och konfliktlösning', '59636794cb5843329775333abcb97cb4e2038abd'),
  water: framework('water-and-sanitation-governance', 2, '5.2.3', 'Water and Sanitation Governance', 'Vatten- och sanitetsstyrning', '5e870b08bbb33549b16e201fd00651a5c3aacf88'),
  polycentric: framework('polycentric-governance-architecture', 1, '0.6.3', 'Polycentric Governance Architecture', 'Polycentrisk styrningsarkitektur', '31257f06ebaa91896416c55c451827a699f2e987'),
  climate: framework('climate-and-energy-governance', 2, '2.2.3', 'Climate and Energy Governance', 'Klimat- och energistyrning', '5571f559355a381945b9e7c8da5122ba60d6a947'),
  treaty: framework('treaty-for-our-only-home', 0, '1.3.2', 'Treaty for Our Only Home', 'Fördraget för vårt enda hem', 'ba277bd9f4e0fec4aa8ca3a6e0871d38a8d081fc'),
  genesis: framework('genesis-protocol', 0, '0.9', 'Genesis Protocol', 'Genesisprotokollet', 'ad4db0cdc71faa84765ce856b185979ad98d88c3'),
  'meta-governance': framework('meta-governance', 1, '1.6.3', 'Integrated Meta-Governance', 'Integrerad metastyrning', '6e533dcf59f630d7009e4de027cda0a0f1b4995c')
};

export const externalSources = {
  wfp: {title: 'World Food Programme — Types of WFP assistance', url:'https://www.wfp.org/wfp-assistance'},
  ilo: {title: 'ILO — Generative AI and jobs: A 2025 update (research brief, 2025)', url:'https://www.ilo.org/node/706776'},
  kela: {title: 'Kela — Basic income experiment (2017–2018; results 2020)', url:'https://tietotarjotin.fi/en/information-package/158070/basic-income-experiment'},
  'un-mediation': {title:'UN — Guidance for Effective Mediation (2012)', url:'https://peacemaker.un.org/en/documents/united-nations-guidance-effective-mediation-0'},
  unece: {title:'UNECE — About the Water Convention', url:'https://unece.org/environment-policy/water/about-the-convention/introduction'},
  paris: {title:'UNFCCC — Nationally Determined Contributions', url:'https://unfccc.int/process-and-meetings/the-paris-agreement/nationally-determined-contributions-ndcs'},
  'un-charter': {title:'United Nations — Charter (Articles 2, 24–25 and 27)', url:'https://www.un.org/en/about-us/un-charter/full-text'},
  'eu-conferral': {title:'European Union — Treaty on European Union, Article 5', url:'https://eur-lex.europa.eu/eli/treaty/teu_2016/art_5/oj/eng'}
};

export const questionsByLanguage = { en, sv };
export const questionIds = en.map(q => q.id);
export const languageFor = lang => lang === 'sv' ? 'sv' : 'en';
export const getQuestions = lang => questionsByLanguage[languageFor(lang)];
export const getQuestion = (id, lang) => getQuestions(lang).find(q => q.id === id);
export function getSource(id, lang) {
  if (frameworks[id]) {
    const f = frameworks[id];
    return { title: (lang === 'sv' ? f.titleSv : f.title) + ' v' + f.version + (lang === 'sv' ? ' (källtext)' : ' (source outline)'), url: f.url };
  }
  return externalSources[id];
}

export const ui = {
  en: {
    title: 'From questions to possibilities',
    lead: 'Start with something you care about. Explore our current best response, what supports it, where it could fail, and what remains open.',
    pilot: 'A pilot collection for discussion, not a catalogue of proven solutions.',
    questionList: 'Explore a question',
    read: 'Explore this question',
    response: 'Our current best response',
    openResponse: 'Our current position',
    vision: 'If this worked',
    openVision: 'What we would hope for',
    visionNote: 'An aspiration, not a prediction.',
    proposal: 'Proposed response',
    open: 'No satisfactory answer yet',
    evidence: 'What do we know?',
    evidenceNote: 'These labels describe the evidence behind individual claims, not the maturity of a whole framework.',
    tested: 'Tested elsewhere',
    analogy: 'Partly analogous',
    simulated: 'Simulated',
    design: 'Untested design',
    problem: 'Understanding the problem',
    difference: 'What the GGF would do differently',
    resistance: 'Who might resist, and why?',
    failure: 'What could make it fail?',
    existing: 'Who is already working on this?',
    today: 'What could we try today?',
    test: 'What would change our minds?',
    related: 'Relevant frameworks',
    source: 'Edition consulted',
    back: 'All questions',
    other: 'Explore another question',
    feedback: 'What do you see?',
    feedbackText: 'Share an objection, missing perspective, example, or a better approach. Feedback may lead us to change, narrow, or retire a proposal.',
    feedbackLink: 'Send a question or critique',
    feedbackSubject: 'Questions pilot',
    date: 'Drafted',
    editionNote: 'These are proposals, not adopted rules. Links to framework pages may move to newer versions; the cited editions are pinned separately.',
    jaFallback: 'This pilot is not yet available in Japanese and is shown in English.',
    homeLabel: 'Start with a question',
    homeTitle: 'What could we change together?',
    homeText: 'From hunger and livelihoods to water, peace and climate: explore what the GGF proposes, what is known, and where we still have no satisfactory answer.',
    homeLink: 'Explore questions'
  },
  sv: {
    title: 'Från frågor till möjligheter',
    lead: 'Börja med något du bryr dig om. Utforska vårt bästa svar just nu, vad som stöder det, var det kan brista och vilka frågor som återstår.',
    pilot: 'En pilot för samtal, inte en katalog över bevisade lösningar.',
    questionList: 'Utforska en fråga',
    read: 'Utforska frågan',
    response: 'Vårt bästa svar just nu',
    openResponse: 'Vår ståndpunkt just nu',
    vision: 'Om det här fungerade',
    openVision: 'Vad vi skulle hoppas på',
    visionNote: 'En förhoppning, inte en förutsägelse.',
    proposal: 'Föreslaget svar',
    open: 'Inget tillfredsställande svar ännu',
    evidence: 'Vad vet vi?',
    evidenceNote: 'Etiketterna beskriver beläggen bakom enskilda påståenden, inte hela ramverkets mognad.',
    tested: 'Prövat på annat håll',
    analogy: 'Delvis jämförbart',
    simulated: 'Simulerat',
    design: 'Oprövad design',
    problem: 'Att förstå problemet',
    difference: 'Vad GGF skulle göra annorlunda',
    resistance: 'Vem kan motsätta sig det, och varför?',
    failure: 'Vad kan få det att misslyckas?',
    existing: 'Vilka arbetar redan med detta?',
    today: 'Vad kan vi pröva redan idag?',
    test: 'Vad skulle få oss att ändra uppfattning?',
    related: 'Relevanta ramverk',
    source: 'Läst version',
    back: 'Alla frågor',
    other: 'Utforska en annan fråga',
    feedback: 'Vad ser du?',
    feedbackText: 'Dela en invändning, ett saknat perspektiv, ett exempel eller ett bättre tillvägagångssätt. Återkoppling kan leda till att vi ändrar, begränsar eller avvecklar ett förslag.',
    feedbackLink: 'Skicka en fråga eller invändning',
    feedbackSubject: 'Frågepiloten',
    date: 'Utkast',
    editionNote: 'Detta är förslag, inte antagna regler. Ramverkssidor kan uppdateras; de lästa versionerna är separat länkade.',
    jaFallback: '',
    homeLabel: 'Börja med en fråga',
    homeTitle: 'Vad kan vi förändra tillsammans?',
    homeText: 'Från hunger och försörjning till vatten, fred och klimat: utforska vad GGF föreslår, vad vi vet och var vi saknar tillfredsställande svar.',
    homeLink: 'Utforska frågor'
  }
};
