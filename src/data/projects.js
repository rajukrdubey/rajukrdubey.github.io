// CASE STUDIES. All are SAMPLES showing how each project would be structured.
// Indicator rows stay "To be sourced" until you enter a checked value from the original source.
// simulation: true shows the "academic simulation" banner (always use it for political work).

const TO_SOURCE = 'To be sourced from original release';

export const projects = [
  {
    id: 'youth-employment',
    title: "India's Youth Employment Challenge",
    status: 'Sample',
    simulation: false,
    summary:
      'A labour-market case study built around PLFS indicators and the fit between education, skill development and jobs.',
    sections: [
      {
        heading: 'Research questions',
        items: [
          "What are India's major labour-market challenges?",
          'What do PLFS indicators show?',
          'How do skill development programmes address the problem?',
          'What gaps exist between education and employment?',
        ],
      },
      {
        heading: 'Analysis plan',
        items: [
          'Labour force participation and worker population ratio, compared across age groups.',
          'Unemployment rate and youth employment trends over survey years.',
          'Gender differences in each indicator.',
          'Mapping of skill development programmes against the sectors where jobs are created.',
        ],
      },
      {
        heading: 'Skill development recommendations (draft direction)',
        items: [
          'Report placement and wage outcomes, not only enrolment.',
          'Align training content with employer-validated skill needs.',
          'Add targeted support for women re-entering the labour force.',
        ],
      },
    ],
    indicators: [
      { name: 'Labour force participation rate', source: 'MoSPI, PLFS', url: 'https://mospi.gov.in' },
      { name: 'Worker population ratio', source: 'MoSPI, PLFS', url: 'https://mospi.gov.in' },
      { name: 'Unemployment rate, by gender and age group', source: 'MoSPI, PLFS', url: 'https://mospi.gov.in' },
    ],
  },
  {
    id: 'welfare-scheme-evaluation',
    title: 'Evaluation of Government Welfare Schemes',
    status: 'Sample',
    simulation: false,
    summary:
      'One common framework applied to five flagship schemes: PM-KISAN, MGNREGA, Ayushman Bharat PM-JAY, PMAY and Jal Jeevan Mission.',
    sections: [
      {
        heading: 'Schemes in scope (one-line objectives, to be checked against official guidelines)',
        items: [
          'PM-KISAN: income support to eligible farmer families.',
          'MGNREGA: demand-driven wage employment in rural areas.',
          'Ayushman Bharat PM-JAY: health coverage for eligible families for hospital care.',
          'PMAY: support for housing, urban and rural.',
          'Jal Jeevan Mission: household tap water connections in rural areas.',
        ],
      },
      {
        heading: 'Evaluation framework (applied to each scheme)',
        items: [
          'Scheme objectives and target group.',
          'Budget allocation and the gap between estimate and actual spending.',
          'Beneficiary coverage against the eligible population.',
          'Implementation challenges.',
          'Outcome indicators, as distinct from output counts.',
          'Recommendations.',
        ],
      },
    ],
    indicators: [
      { name: 'Budget allocation, by scheme and financial year', source: 'Ministry of Finance, Union Budget', url: 'https://www.indiabudget.gov.in' },
      { name: 'Beneficiary coverage, by scheme', source: 'Official scheme dashboards', url: 'https://pmjay.gov.in' },
      { name: 'Outcome indicator, one per scheme', source: 'Scheme dashboard or NITI Aayog', url: 'https://niti.gov.in' },
    ],
  },
  {
    id: 'bihar-dashboard',
    title: 'Bihar Development and Governance Dashboard',
    status: 'Sample',
    simulation: false,
    summary:
      'A district comparison tool for Bihar. The interactive dashboard is built in Phase 6, using synthetic data until verified figures are loaded.',
    sections: [
      {
        heading: 'District-level indicators',
        items: [
          'Literacy',
          'Health',
          'Employment',
          'Road infrastructure',
          'Electricity',
          'Poverty',
          'Education',
          'Agricultural indicators',
        ],
      },
      {
        heading: 'Method notes',
        items: [
          'Each indicator will state its year, unit and source, and survey years will not be mixed with financial years.',
          'Until verified data are loaded, the dashboard uses labelled demonstration data.',
        ],
      },
    ],
    indicators: [
      { name: 'Literacy rate, by district', source: 'Census of India', url: 'https://censusindia.gov.in' },
      { name: 'Health indicators, by district', source: 'NFHS', url: 'https://rchiips.org/nfhs' },
      { name: 'Multidimensional poverty, by district', source: 'NITI Aayog', url: 'https://niti.gov.in' },
      { name: 'State-level economic indicators', source: 'Bihar Economic Survey', url: 'https://state.bihar.gov.in' },
    ],
  },
  {
    id: 'delhi-ncr-urban-governance',
    title: 'Delhi NCR Urban Governance',
    status: 'Sample',
    simulation: false,
    summary:
      'An analysis of how overlapping agencies handle congestion, air quality, transport, water and planning across the National Capital Region.',
    sections: [
      {
        heading: 'Areas of analysis',
        items: [
          'Traffic congestion',
          'Air pollution',
          'Public transportation',
          'Water management',
          'Urban planning',
          'Municipal governance',
          'Inter-agency coordination',
        ],
      },
      {
        heading: 'Practical recommendations (draft direction)',
        items: [
          'Publish a map of which agency is responsible for each urban function.',
          'Set up a standing coordination mechanism for problems that cross state boundaries.',
          'Share monitoring data openly so that agencies and citizens work from the same figures.',
        ],
      },
    ],
    indicators: [
      { name: 'Air quality index, annual average', source: 'Central Pollution Control Board', url: 'https://cpcb.nic.in' },
      { name: 'Public transport ridership', source: 'Transport agency publications', url: 'https://delhi.gov.in' },
    ],
  },
  {
    id: 'ai-digital-governance',
    title: 'AI and Digital Governance in India',
    status: 'Sample',
    simulation: false,
    summary:
      'An assessment of AI in public services, Digital Public Infrastructure and the safeguards a governance framework would need.',
    sections: [
      {
        heading: 'Areas of analysis',
        items: [
          'AI applications in public services',
          'Digital Public Infrastructure',
          'Data privacy',
          'Algorithmic accountability',
          'Citizen service delivery',
          'AI governance framework',
        ],
      },
      {
        heading: 'Framework elements (draft direction)',
        items: [
          'A public register of AI systems used in citizen-facing decisions.',
          'Human review and an appeal route for adverse decisions.',
          'A named office accountable for each system.',
        ],
      },
    ],
    indicators: [
      { name: 'Named AI deployments in government services', source: 'Ministry publications', url: 'https://www.meity.gov.in' },
    ],
  },
];

export const politicalProjects = [
  {
    id: 'bihar-electoral-analysis',
    title: 'Bihar Assembly Electoral Analysis',
    status: 'Sample',
    simulation: true,
    summary:
      'A structure for studying historical assembly election results in Bihar using only Election Commission data.',
    sections: [
      {
        heading: 'Analysis areas',
        items: [
          'Historical assembly election trends',
          'Constituency-level voting patterns',
          'Turnout',
          'Party performance',
          'Regional variations',
          'Demographic and socioeconomic context, only where reliable data exists',
        ],
      },
      {
        heading: 'Boundaries of this study',
        items: [
          'No voter surveys, ground reports or election intelligence are used or implied.',
          'No claims are made about caste, religion or voter preferences.',
          'Constituency boundary changes are documented before any comparison across years.',
        ],
      },
    ],
    indicators: [
      { name: 'Turnout, by constituency and election year', source: 'Election Commission of India', url: 'https://eci.gov.in' },
      { name: 'Vote share and seats, by party', source: 'Election Commission of India', url: 'https://eci.gov.in' },
    ],
  },
  {
    id: 'constituency-development-report',
    title: 'Constituency Development Report',
    status: 'Sample',
    simulation: true,
    summary:
      'A report template showing how a constituency profile would be assembled from public data. No real constituency or officeholder is assessed.',
    sections: [
      {
        heading: 'Report sections',
        items: [
          'Constituency profile',
          'Public infrastructure',
          'Health and education indicators',
          'Employment',
          'Local economic activities',
          'Public grievances',
          'Development priorities',
        ],
      },
      {
        heading: 'Sources for each section',
        items: [
          'Census of India and district statistical handbooks for the profile.',
          'NFHS and education department data for health and education.',
          'Public grievance portals for aggregate grievance categories, where published.',
        ],
      },
    ],
    indicators: [
      { name: 'Population and literacy, constituency or district level', source: 'Census of India', url: 'https://censusindia.gov.in' },
      { name: 'Health indicators, district level', source: 'NFHS', url: 'https://rchiips.org/nfhs' },
    ],
  },
  {
    id: 'political-communication-strategy',
    title: 'Political Communication Strategy',
    status: 'Sample',
    simulation: true,
    summary:
      'A framework for mapping public issues and stakeholders and for communicating policy clearly, with feedback channels built in.',
    sections: [
      {
        heading: 'Components',
        items: [
          'Issue mapping: identify public issues from official data and published media coverage.',
          'Public communication analysis: review how policies are explained in official communications.',
          'Policy communication: plain-language explanation of a scheme or reform.',
          'Stakeholder mapping: who is affected, who implements and who oversees.',
          'Public feedback mechanisms: how citizens can raise concerns and see responses.',
        ],
      },
      {
        heading: 'Boundaries of this study',
        items: [
          'This is a method demonstration, not a campaign plan.',
          'It uses public information only and makes no claims about voter groups.',
        ],
      },
    ],
    indicators: [],
  },
];
