// RESEARCH LIBRARY. Every entry below is a SAMPLE showing the article structure.
// Evidence rows say "To be sourced" until you add a value from the ORIGINAL source.
// Never type a number here unless you have checked it against the official release.
//
// status: 'Sample' | 'In Progress' | 'Completed' | 'Published'
// pdfUrl: optional, e.g. '/documents/my-article.pdf' (file in public/documents/).
//         If empty, the "Save as PDF" button prints the article page instead.

const DRAFT = '2026-12-11';
const TO_SOURCE = 'To be sourced from original release';

const method = (extra) =>
  `Proposed desk-research method: review official publications and datasets. ${extra} Every figure will carry its indicator name, unit, reference year, geographical coverage and source link. Financial years, calendar years and survey years will not be mixed without explanation.`;

export const publications = [
  {
    id: 'youth-employment',
    title: "India's Youth Employment Challenge: A Review of Labour-Market Indicators",
    date: DRAFT,
    category: 'Public Policy',
    status: 'Sample',
    summary:
      'Structure for a review of Periodic Labour Force Survey indicators for young people and of how skill development programmes address the gap between education and employment.',
    researchQuestion:
      'What do PLFS indicators show about youth employment, and where do skill development programmes fall short of labour-market needs?',
    methodology: method('Primary source: PLFS annual and quarterly reports.'),
    evidence: [
      { indicator: 'Labour force participation rate, youth (15–29)', source: 'MoSPI, PLFS', url: 'https://mospi.gov.in', status: TO_SOURCE },
      { indicator: 'Worker population ratio, youth (15–29)', source: 'MoSPI, PLFS', url: 'https://mospi.gov.in', status: TO_SOURCE },
      { indicator: 'Unemployment rate by gender, youth', source: 'MoSPI, PLFS', url: 'https://mospi.gov.in', status: TO_SOURCE },
    ],
    findings: [
      'Hypothesis to test: youth unemployment differs sharply by gender and by level of education.',
      'Hypothesis to test: programme enrolment figures say little about placement outcomes.',
    ],
    implications: 'If confirmed, programme design would need to focus on employer demand and measured outcomes rather than training volumes.',
    recommendations: [
      'Publish placement and wage outcomes for skill programmes.',
      'Link course content to employer-validated skill requirements.',
    ],
    references: [
      { text: 'Ministry of Statistics and Programme Implementation, Periodic Labour Force Survey', url: 'https://mospi.gov.in' },
      { text: 'NITI Aayog', url: 'https://niti.gov.in' },
    ],
  },
  {
    id: 'centre-state-delivery',
    title: 'Centre–State Coordination in Welfare Scheme Delivery',
    date: DRAFT,
    category: 'Indian Governance',
    status: 'Sample',
    summary:
      'Structure for an analysis of how centrally sponsored schemes are funded, implemented and monitored across levels of government, and where coordination breaks down.',
    researchQuestion:
      'Which institutional arrangements in centrally sponsored schemes most affect the pace and quality of delivery at state and local level?',
    methodology: method('Document review of scheme guidelines, audit reports and Union Budget documents.'),
    evidence: [
      { indicator: 'Funding pattern between Centre and states, by scheme', source: 'Ministry of Finance, Union Budget documents', url: 'https://www.indiabudget.gov.in', status: TO_SOURCE },
      { indicator: 'Fund utilisation rate, by scheme', source: 'Ministry of Finance / scheme dashboards', url: 'https://www.finmin.nic.in', status: TO_SOURCE },
    ],
    findings: [
      'Hypothesis to test: delays in fund release are a larger constraint than the size of allocations.',
    ],
    implications: 'Coordination rules, not only budgets, may decide how far scheme outcomes vary between states.',
    recommendations: [
      'Standardise reporting of fund release and utilisation timelines.',
      'Pilot joint Centre–State review meetings with published action points.',
    ],
    references: [
      { text: 'Union Budget documents, Ministry of Finance', url: 'https://www.indiabudget.gov.in' },
      { text: 'NITI Aayog', url: 'https://niti.gov.in' },
    ],
  },
  {
    id: 'manifesto-budget',
    title: 'Reading Public Commitments Against Budget Allocations: A Method Note',
    date: DRAFT,
    category: 'Political Analysis',
    status: 'Sample',
    summary:
      'A method note on comparing publicly stated policy commitments with later budget documents, using only public records and without attributing motives.',
    researchQuestion:
      'How can stated policy commitments be compared fairly with budget allocations over time?',
    methodology: method('Coding of public documents into policy areas, then comparison with budget heads. This is an academic simulation.'),
    evidence: [
      { indicator: 'Budget allocation by policy area', source: 'Union Budget documents', url: 'https://www.indiabudget.gov.in', status: TO_SOURCE },
    ],
    findings: ['This note describes a method. It does not report findings about any party or government.'],
    implications: 'A transparent coding scheme lets others repeat the comparison and check it.',
    recommendations: ['Publish the coding rules and the document list with any comparison.'],
    references: [{ text: 'Ministry of Finance', url: 'https://www.indiabudget.gov.in' }],
  },
  {
    id: 'bihar-turnout-method',
    title: 'Turnout and Party Performance in Bihar Assembly Elections: A Method Note',
    date: DRAFT,
    category: 'Electoral Research',
    status: 'Sample',
    summary:
      'Academic simulation outlining how constituency-level results published by the Election Commission of India can be organised to study turnout and party performance over time.',
    researchQuestion:
      'How did turnout and party vote share vary across Bihar constituencies and regions over successive assembly elections?',
    methodology: method('Constituency-level results from the Election Commission of India. No surveys, ground reports or voter intelligence are used or implied. Academic simulation, not a campaign or client assignment.'),
    evidence: [
      { indicator: 'Turnout by constituency', source: 'Election Commission of India', url: 'https://eci.gov.in', status: TO_SOURCE },
      { indicator: 'Vote share by party and constituency', source: 'Election Commission of India', url: 'https://eci.gov.in', status: TO_SOURCE },
    ],
    findings: ['No findings reported. Analysis follows only after the official data are loaded and checked.'],
    implications: 'Clear handling of constituency boundary changes is needed before comparing across election years.',
    recommendations: ['Document boundary and naming changes before any time-series comparison.'],
    references: [{ text: 'Election Commission of India', url: 'https://eci.gov.in' }],
  },
  {
    id: 'union-budget-sectors',
    title: 'Union Budget Sectoral Allocation: How to Read the Trends',
    date: DRAFT,
    category: 'Public Finance',
    status: 'Sample',
    summary:
      'Structure for a guide to comparing sectoral allocations across Union Budgets, separating budget estimates, revised estimates and actuals.',
    researchQuestion:
      'How have allocations to major sectors changed, and how closely do actual expenditures follow budget estimates?',
    methodology: method('Union Budget expenditure statements; all values stated by financial year and stage (BE, RE or actuals).'),
    evidence: [
      { indicator: 'Allocation by ministry or sector', source: 'Union Budget, Expenditure Budget', url: 'https://www.indiabudget.gov.in', status: TO_SOURCE },
      { indicator: 'Gap between budget estimate and actuals', source: 'Union Budget documents', url: 'https://www.indiabudget.gov.in', status: TO_SOURCE },
    ],
    findings: ['Hypothesis to test: the gap between estimates and actuals differs more by sector than by year.'],
    implications: 'Comparing only budget estimates can overstate what was actually spent.',
    recommendations: ['Report all three stages (BE, RE, actuals) side by side.'],
    references: [{ text: 'Union Budget, Ministry of Finance', url: 'https://www.indiabudget.gov.in' }],
  },
  {
    id: 'digital-public-infrastructure',
    title: 'Digital Public Infrastructure and Service Delivery in India',
    date: DRAFT,
    category: 'Technology Policy',
    status: 'Sample',
    summary:
      'Structure for an assessment of Digital Public Infrastructure as a policy design choice, covering interoperability, access, privacy and institutional oversight.',
    researchQuestion:
      'What policy conditions make shared digital infrastructure improve service delivery rather than create new barriers?',
    methodology: method('Review of government policy documents, regulations and published evaluations.'),
    evidence: [
      { indicator: 'Transaction or user volumes on a named DPI system', source: 'Operator or ministry publication', url: 'https://www.meity.gov.in', status: TO_SOURCE },
    ],
    findings: ['Hypothesis to test: exclusion risks depend on fallback channels more than on the technology itself.'],
    implications: 'Oversight and redress arrangements matter as much as technical design.',
    recommendations: ['Require a non-digital fallback and a published grievance process for each service.'],
    references: [{ text: 'Ministry of Electronics and Information Technology', url: 'https://www.meity.gov.in' }],
  },
  {
    id: 'ai-public-services',
    title: 'AI in Public Service Delivery: Opportunities and Accountability',
    date: DRAFT,
    category: 'AI and Governance',
    status: 'Sample',
    summary:
      'Structure for an assessment of AI use in citizen services, with attention to data privacy, algorithmic accountability and a practical governance framework.',
    researchQuestion:
      'What safeguards should govern AI systems used in decisions that affect citizens?',
    methodology: method('Review of policy documents, legislation and published case studies from India and comparable jurisdictions.'),
    evidence: [
      { indicator: 'Named AI deployments in government services', source: 'Ministry or department publications', url: 'https://www.meity.gov.in', status: TO_SOURCE },
    ],
    findings: ['Hypothesis to test: most risk sits in how outputs are used by officials, not in the model alone.'],
    implications: 'Accountability needs to be assigned to a named office, with a route for citizens to challenge outcomes.',
    recommendations: [
      'Keep a public register of AI systems used in citizen-facing decisions.',
      'Require human review and a stated appeal route for adverse decisions.',
    ],
    references: [{ text: 'Ministry of Electronics and Information Technology', url: 'https://www.meity.gov.in' }],
  },
  {
    id: 'bihar-health-access',
    title: 'Healthcare Access in Bihar: Indicators and Delivery Gaps',
    date: DRAFT,
    category: 'Bihar Development',
    status: 'Sample',
    summary:
      'Structure for a district-level look at health indicators in Bihar using NFHS and state data, and at what limits access to care.',
    researchQuestion:
      'How do health outcomes and access to services vary across Bihar districts, and what explains the gaps?',
    methodology: method('NFHS district fact sheets and Bihar government publications; survey years stated for every figure.'),
    evidence: [
      { indicator: 'Institutional delivery rate, by district', source: 'NFHS', url: 'https://rchiips.org/nfhs', status: TO_SOURCE },
      { indicator: 'Health facilities per population, by district', source: 'Government of Bihar', url: 'https://state.bihar.gov.in', status: TO_SOURCE },
    ],
    findings: ['Hypothesis to test: staffing and facility readiness explain more of the gap than facility counts.'],
    implications: 'District-level targets could direct resources to the weakest-performing areas.',
    recommendations: ['Publish district health scorecards with survey year and source.'],
    references: [
      { text: 'National Family Health Survey', url: 'https://rchiips.org/nfhs' },
      { text: 'Government of Bihar', url: 'https://state.bihar.gov.in' },
    ],
  },
  {
    id: 'ncr-urban-governance',
    title: 'Urban Governance in Delhi NCR: Inter-Agency Coordination',
    date: DRAFT,
    category: 'Urban Governance',
    status: 'Sample',
    summary:
      'Structure for an analysis of traffic, air quality, water and municipal governance across the multiple agencies that operate in Delhi NCR.',
    researchQuestion:
      'Where does overlapping responsibility between agencies weaken action on air quality, transport and water?',
    methodology: method('Mapping of agency mandates from statutes and notifications, with published monitoring data.'),
    evidence: [
      { indicator: 'Air quality index, annual average by city', source: 'Central Pollution Control Board', url: 'https://cpcb.nic.in', status: TO_SOURCE },
      { indicator: 'Public transport ridership', source: 'Transport agency publications', url: 'https://delhi.gov.in', status: TO_SOURCE },
    ],
    findings: ['Hypothesis to test: problems that cross state boundaries are the least well covered by current arrangements.'],
    implications: 'A single accountable body or binding protocol may be needed for cross-boundary problems.',
    recommendations: ['Publish a mandate map showing which agency is responsible for each function.'],
    references: [{ text: 'Central Pollution Control Board', url: 'https://cpcb.nic.in' }],
  },
  {
    id: 'welfare-scheme-evaluation',
    title: 'Evaluating Flagship Welfare Schemes: A Common Framework',
    date: DRAFT,
    category: 'Social Sector Development',
    status: 'Sample',
    summary:
      'Structure for evaluating PM-KISAN, MGNREGA, Ayushman Bharat PM-JAY, PMAY and Jal Jeevan Mission on objectives, budgets, coverage, delivery challenges and outcomes.',
    researchQuestion:
      'Using one common framework, how do flagship schemes compare on coverage and measurable outcomes?',
    methodology: method('Scheme guidelines, Union Budget documents and official scheme dashboards.'),
    evidence: [
      { indicator: 'Budget allocation by scheme', source: 'Union Budget documents', url: 'https://www.indiabudget.gov.in', status: TO_SOURCE },
      { indicator: 'Beneficiary coverage by scheme', source: 'Official scheme dashboards', url: 'https://pmjay.gov.in', status: TO_SOURCE },
    ],
    findings: ['Hypothesis to test: coverage numbers are easier to find than outcome indicators for most schemes.'],
    implications: 'Evaluation depends on outcome data that many schemes do not publish regularly.',
    recommendations: ['Define one outcome indicator per scheme and report it on a fixed schedule.'],
    references: [
      { text: 'National Health Authority, PM-JAY', url: 'https://pmjay.gov.in' },
      { text: 'Union Budget, Ministry of Finance', url: 'https://www.indiabudget.gov.in' },
    ],
  },
];
