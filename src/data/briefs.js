// POLICY BRIEFS. All are SAMPLES. Resource estimates are qualitative and labelled illustrative.
// Evidence rows stay "To be sourced" until you add a checked figure from the original source.

const TO_SOURCE = 'To be sourced from original release';

export const briefs = [
  {
    id: 'youth-employability',
    title: 'Improving Youth Employability in India',
    date: '2026-12-11',
    status: 'Sample',
    problem:
      'Many young people complete education or training without moving into stable work. Programme reporting often counts people trained, not people employed, which hides whether training is working.',
    evidence: [
      { indicator: 'Youth unemployment and participation rates', source: 'MoSPI, PLFS', url: 'https://mospi.gov.in', status: TO_SOURCE },
      { indicator: 'Placement outcomes of skill programmes', source: 'Ministry of Skill Development and Entrepreneurship', url: 'https://www.msde.gov.in', status: TO_SOURCE },
    ],
    alternatives: [
      { name: 'Expand training capacity', description: 'Fund more training places. Simple to run, but it does not address whether skills match employer demand.' },
      { name: 'Outcome-linked funding', description: 'Link part of provider payments to verified placement and retention. Aligns incentives but needs reliable outcome tracking.' },
      { name: 'Employer-led curriculum councils', description: 'Give employers a formal role in setting course content by sector. Improves relevance but needs coordination effort.' },
    ],
    recommendation:
      'Provisional option for assessment, not an evidence-backed recommendation: Adopt outcome-linked funding supported by employer-led curriculum input, starting with a small group of sectors.',
    roadmap: [
      { phase: 'Months 0–3', actions: ['Define placement and retention measures.', 'Select pilot sectors and providers.'] },
      { phase: 'Months 4–12', actions: ['Run pilots with published outcome data.', 'Review results with employers.'] },
      { phase: 'Year 2', actions: ['Extend to further sectors based on pilot evidence.'] },
    ],
    resources: [
      'A programme management team in the implementing agency.',
      'A data function to verify placement outcomes.',
      'Provider payment budget, to be set after the pilot design.',
    ],
    indicators: ['Share of trainees placed within a set period', 'Retention at a later checkpoint', 'Wage level at placement', 'Share of trainees who are women'],
  },
  {
    id: 'ncr-urban-governance',
    title: 'Strengthening Urban Governance in Delhi NCR',
    date: '2026-12-11',
    status: 'Sample',
    problem:
      'Air quality, transport and water in the region cross the boundaries of several agencies and states. When responsibility is split, action on shared problems can stall.',
    evidence: [
      { indicator: 'Air quality readings across NCR cities', source: 'Central Pollution Control Board', url: 'https://cpcb.nic.in', status: TO_SOURCE },
      { indicator: 'Agency mandates for transport, water and pollution', source: 'Statutes and notifications', url: 'https://delhi.gov.in', status: TO_SOURCE },
    ],
    alternatives: [
      { name: 'Informal coordination', description: 'Rely on meetings between agencies. Low cost, but outcomes depend on goodwill.' },
      { name: 'Binding coordination protocol', description: 'Agree written duties and timelines across agencies. Clearer accountability, needs political agreement.' },
      { name: 'Single regional authority', description: 'Create one body for specified functions. Strongest accountability but the hardest to establish.' },
    ],
    recommendation:
      'Provisional option for assessment, not an evidence-backed recommendation: Begin with a binding coordination protocol and a public mandate map, and review after one year whether a stronger body is needed.',
    roadmap: [
      { phase: 'Months 0–6', actions: ['Publish a map of who is responsible for each function.', 'Agree shared data standards.'] },
      { phase: 'Months 6–18', actions: ['Operate the protocol and publish a joint progress report.'] },
      { phase: 'Year 2', actions: ['Independent review of whether to strengthen arrangements.'] },
    ],
    resources: [
      'A small secretariat to run coordination.',
      'Shared monitoring data platform.',
      'Staff time from participating agencies.',
    ],
    indicators: ['Number of cross-agency actions completed on schedule', 'Public availability of monitoring data', 'Air quality trend against the baseline year'],
  },
  {
    id: 'ai-government-service-delivery',
    title: 'AI Adoption in Government Service Delivery',
    date: '2026-12-11',
    status: 'Sample',
    problem:
      'Departments are exploring AI for citizen services, but without common rules on oversight, data use and appeal, errors can affect people without clear accountability.',
    evidence: [
      { indicator: 'Named AI systems used in public services', source: 'Ministry and department publications', url: 'https://www.meity.gov.in', status: TO_SOURCE },
      { indicator: 'Applicable data protection rules', source: 'Statute and rules', url: 'https://www.meity.gov.in', status: TO_SOURCE },
    ],
    alternatives: [
      { name: 'Department-by-department guidance', description: 'Each department sets its own rules. Flexible but inconsistent.' },
      { name: 'Common minimum standards', description: 'One set of rules on registration, human review and appeal. Consistent, needs central coordination.' },
      { name: 'Pause on citizen-facing use', description: 'Delay deployment until a full framework exists. Lowest risk, but forgoes service improvements.' },
    ],
    recommendation:
      'Provisional option for assessment, not an evidence-backed recommendation: Adopt common minimum standards, starting with a public register of systems and a guaranteed human review for adverse decisions.',
    roadmap: [
      { phase: 'Months 0–3', actions: ['Draft minimum standards with affected departments.'] },
      { phase: 'Months 4–9', actions: ['Create the public register.', 'Pilot the review and appeal route in two services.'] },
      { phase: 'Year 2', actions: ['Extend the standards to all citizen-facing AI uses.'] },
    ],
    resources: ['A standards-setting team.', 'Technical reviewers.', 'Training for officials who act on AI outputs.'],
    indicators: ['Share of citizen-facing systems on the register', 'Time to resolve appeals', 'Share of adverse decisions reviewed by a person'],
  },
  {
    id: 'bihar-healthcare-access',
    title: 'Improving Healthcare Access in Bihar',
    date: '2026-12-11',
    status: 'Sample',
    problem:
      'Access to care can differ widely between districts. Counting facilities may overlook whether they are staffed, equipped and reachable.',
    evidence: [
      { indicator: 'Health indicators by district', source: 'NFHS', url: 'https://rchiips.org/nfhs', status: TO_SOURCE },
      { indicator: 'Facilities and staffing by district', source: 'Government of Bihar', url: 'https://state.bihar.gov.in', status: TO_SOURCE },
      { indicator: 'Insurance coverage and claims', source: 'National Health Authority', url: 'https://pmjay.gov.in', status: TO_SOURCE },
    ],
    alternatives: [
      { name: 'Build more facilities', description: 'Adds capacity but not necessarily services that work.' },
      { name: 'Staff and equip existing facilities', description: 'Raises readiness where buildings already exist.' },
      { name: 'Strengthen referral and transport links', description: 'Improves reach for remote areas.' },
    ],
    recommendation:
      'Provisional option for assessment, not an evidence-backed recommendation: Prioritise staffing and readiness of existing facilities in the weakest districts, with referral links added where distances are long.',
    roadmap: [
      { phase: 'Months 0–6', actions: ['Create a district readiness scorecard.', 'Identify the weakest districts.'] },
      { phase: 'Months 6–24', actions: ['Fill staffing gaps and equipment shortfalls in priority districts.'] },
      { phase: 'Year 3', actions: ['Review scorecards and redirect resources.'] },
    ],
    resources: ['Recruitment and posting capacity.', 'Equipment and supply budget.', 'A monitoring unit for scorecards.'],
    indicators: ['Share of facilities meeting a defined readiness standard', 'Institutional delivery rate by district', 'Staff vacancy rate by district'],
  },
  {
    id: 'digital-transformation-institutions',
    title: 'Digital Transformation of Government Institutions',
    date: '2026-12-11',
    status: 'Sample',
    problem:
      'Digitising forms and files without redesigning the underlying process often moves delay online rather than removing it.',
    evidence: [
      { indicator: 'Time taken for selected citizen services', source: 'Department service charters', url: 'https://www.meity.gov.in', status: TO_SOURCE },
      { indicator: 'Share of services available online', source: 'Government portals', url: 'https://www.meity.gov.in', status: TO_SOURCE },
    ],
    alternatives: [
      { name: 'Digitise existing processes', description: 'Fast and visible, but keeps existing delays.' },
      { name: 'Redesign, then digitise', description: 'Simplify rules and steps first. Slower to start, larger gains.' },
      { name: 'Shared platforms across departments', description: 'Reuses common components. Cuts duplication, needs agreed standards.' },
    ],
    recommendation:
      'Provisional option for assessment, not an evidence-backed recommendation: Redesign the process before digitising it, and reuse shared platform components where standards allow.',
    roadmap: [
      { phase: 'Months 0–3', actions: ['Map the current steps and delays for chosen services.'] },
      { phase: 'Months 4–12', actions: ['Simplify steps, then build or reuse digital components.'] },
      { phase: 'Year 2', actions: ['Publish service time and satisfaction data.'] },
    ],
    resources: ['Process design staff.', 'Technology team or vendor.', 'Change management and training for staff.'],
    indicators: ['Median time to complete the service', 'Share of applications completed without a visit', 'Citizen satisfaction score'],
  },
];
