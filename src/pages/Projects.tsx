import CaseStudyList, { CaseStudy } from './CaseStudyList';
import { projects } from '../data/projects.js';

export default function Projects() {
  return (
    <CaseStudyList
      title="Policy Research Practice Projects"
      intro="Five independently developed practice frameworks. They demonstrate research design, not completed empirical findings or client assignments."
      basePath="/projects"
      items={projects as CaseStudy[]}
    />
  );
}
