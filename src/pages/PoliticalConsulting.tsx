import CaseStudyList, { CaseStudy } from './CaseStudyList';
import { politicalProjects } from '../data/projects.js';

export const SimulationNotice = () => (
  <p className="border-l-4 border-gold bg-gold/10 p-4 text-sm font-medium text-navy-900">
    ACADEMIC SIMULATION: these case studies are not actual political campaigns or client assignments. No voter
    surveys, ground reports or election intelligence are used or implied, and no claims are made about caste,
    religion or voter preferences.
  </p>
);

export default function PoliticalConsulting() {
  return (
    <CaseStudyList
      title="Political Research and Electoral Analysis"
      intro="Practice simulations outlining methods for electoral analysis, constituency research and political communication. These are not campaign assignments, client work or completed empirical studies."
      basePath="/political-consulting"
      items={politicalProjects as CaseStudy[]}
      notice={<SimulationNotice />}
    />
  );
}
