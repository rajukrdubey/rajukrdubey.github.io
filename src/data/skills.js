// Edit levels here. Be honest: levels appear publicly on the Skills page.
// level: 1 = Learning, 2 = Developing, 3 = Working, 4 = Advanced
// basis: where the skill comes from, shown next to the level.
//   'Professional experience' | 'Independent study' | 'Self-learning'
export const levelLabels = { 1: 'Learning', 2: 'Developing', 3: 'Working', 4: 'Advanced' };

export const skillGroups = [
  {
    category: 'Policy and Governance',
    skills: [
      { name: 'Policy research', level: 2, basis: 'Independent study' },
      { name: 'Policy analysis', level: 2, basis: 'Independent study' },
      { name: 'Government schemes', level: 2, basis: 'Independent study' },
      { name: 'Governance frameworks', level: 2, basis: 'Independent study' },
      { name: 'Public administration', level: 2, basis: 'Independent study' },
      { name: 'Legislative analysis', level: 2, basis: 'Independent study' },
    ],
  },
  {
    category: 'Political Research',
    skills: [
      { name: 'Electoral data analysis', level: 2, basis: 'Self-learning' },
      { name: 'Political research', level: 2, basis: 'Independent study' },
      { name: 'Constituency analysis', level: 2, basis: 'Self-learning' },
      { name: 'Issue mapping', level: 2, basis: 'Self-learning' },
      { name: 'Strategic communication', level: 2, basis: 'Self-learning' },
    ],
  },
  {
    category: 'Technology',
    skills: [
      { name: 'Java', level: 3, basis: 'Professional experience' },
      { name: 'Software development', level: 3, basis: 'Professional experience' },
      { name: 'Python', level: 1, basis: 'Self-learning' },
      { name: 'SQL', level: 1, basis: 'Self-learning' },
      { name: 'Excel', level: 2, basis: 'Self-learning' },
      { name: 'Power BI', level: 1, basis: 'Self-learning' },
      { name: 'Data visualisation', level: 2, basis: 'Self-learning' },
    ],
  },
  {
    category: 'Research',
    skills: [
      { name: 'Report writing', level: 2, basis: 'Self-learning' },
      { name: 'Evidence synthesis', level: 2, basis: 'Independent study' },
      { name: 'Comparative policy analysis', level: 2, basis: 'Independent study' },
      { name: 'Data interpretation', level: 2, basis: 'Self-learning' },
      { name: 'Research documentation', level: 2, basis: 'Self-learning' },
    ],
  },
];
