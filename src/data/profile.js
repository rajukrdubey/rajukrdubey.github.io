// ============================================================
// CENTRAL PROFILE FILE. Edit everything about you here.
// Do not add degrees, employers, clients, awards or publications
// that are not real. Placeholders are marked "your-" below.
// ============================================================

export const profile = {
  name: 'Raju Kumar Dubey',
  headline:
    'Public Policy Research | Governance Analysis | Political Research | Digital Governance',
  location: 'Delhi NCR, India',

  hero: {
    headline: ['Understanding Policy.', 'Analysing Politics.', 'Improving Governance.'],
    subheadline:
      "An engineering and software background applied to independent research on public policy, governance, elections and digital government in India.",
  },

  summary:
    'I am an electrical and electronics engineer and former Java software developer transitioning into public policy research and political analysis. My background combines professional experience in software development with sustained, self-directed study of Indian polity, governance, public administration and the economy. I am building practical research capability through independently developed, source-led projects.',

  // Biography paragraphs for the About page. Edit freely; keep claims factual.
  about: [
    'I trained as an electrical and electronics engineer, graduating in 2015, and worked as a software developer at Cognizant from 2015 to 2018, building Java applications in an IT services setting.',
    'In 2018 I began full-time independent preparation for the UPSC Civil Services Examination, which continued until 2026. This was self-directed study, not employment. It gave me a broad grounding in Indian polity and the Constitution, public administration, the economy, social justice, government schemes, international relations and current affairs.',
    'My research interests include how public programmes are designed, financed, implemented and evaluated, and how institutions and political context shape delivery. I approach these questions through structured problem definition, documentary research, transparent methods and careful use of data. Where evidence has not yet been collected, I label the work as a sample or research plan rather than presenting assumptions as findings.',
    'I am seeking entry-level opportunities in public policy research, governance analysis and political research. The projects on this site are independently developed practice samples, not client assignments, campaign work or completed commissioned research. Their status and data limitations are disclosed on each page.',
  ],

  careerObjective:
    'To contribute to public policy research, governance analysis and political research by combining a technical problem-solving background with transparent, evidence-led analysis.',

  // Formal qualifications only.
  education: [
    {
      degree: "Bachelor's Degree in Electrical & Electronics Engineering",
      year: '2015',
      institution: 'Birla Institute of Technology, Mesra, Ranchi',
    },
  ],

  // Paid employment only.
  experience: [
    {
      role: 'Software Developer',
      organisation: 'Cognizant',
      period: '2015–2018',
      note: 'Professional experience in Java application development within an IT services environment. Specific project outcomes and technologies are not listed because they have not been independently documented in this portfolio.',
    },
  ],

  // Self-directed work. NOT employment and NOT an awarded qualification.
  independentLearning: [
    {
      title: 'UPSC Civil Services Examination preparation',
      period: '2018–2026',
      note: 'Self-directed study. This is not employment, consulting experience or a qualification.',
      areas: [
        'Indian Polity and Constitution',
        'Governance and Public Administration',
        'Indian Economy',
        'Social Justice',
        'Government Policies and Schemes',
        'International Relations',
        'Indian History and Geography',
        'Ethics and Public Administration',
        'Current Affairs and Political Developments',
      ],
    },
  ],

  careerInterests: [
    'Public policy research',
    'Governance and public administration',
    'Political and electoral research',
    'Constituency-level public data analysis',
    'Public finance and scheme evaluation',
    'Technology policy and digital governance',
    'AI governance in public services',
    'Research communication and policy briefs',
  ],

  // Each entry is editable. type: 'education' | 'employment' | 'independent' | 'transition'
  timeline: [
    { period: '2015', title: 'Completed Electrical & Electronics Engineering', type: 'education' },
    { period: '2015–2018', title: 'Software development at Cognizant', type: 'employment' },
    { period: '2018–2026', title: 'Prepared for UPSC Civil Services Examination', type: 'independent' },
    { period: '2026 onwards', title: 'Transitioning into public policy and political consulting', type: 'transition' },
  ],

  // Placeholders. Replace before publishing.
  contact: {
    email: 'rajukr.self@gmail.com',
    linkedin: 'https://www.linkedin.com/in/your-profile',
    github: 'https://github.com/rajukrdubey',
  },

  // PDF in public/documents/. Rebuild it with: python3 scripts/make_resume.py
  resumePdf: 'documents/resume.pdf',
};
