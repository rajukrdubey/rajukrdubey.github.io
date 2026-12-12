import Admin from './pages/Admin';
import { Route, Routes } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Research from './pages/Research';
import ArticlePage from './pages/Article';
import Projects from './pages/Projects';
import PoliticalConsulting from './pages/PoliticalConsulting';
import CaseStudyDetail from './pages/CaseStudyDetail';
import Dashboards from './pages/Dashboards';
import Briefs from './pages/Briefs';
import BriefDetail from './pages/BriefDetail';
import Resume from './pages/Resume';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/admin" element={<Admin />} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="skills" element={<Skills />} />
        <Route path="research" element={<Research />} />
        <Route path="research/:id" element={<ArticlePage />} />
        <Route path="dashboards" element={<Dashboards />} />
        <Route path="briefs" element={<Briefs />} />
        <Route path="briefs/:id" element={<BriefDetail />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:id" element={<CaseStudyDetail kind="projects" />} />
        <Route path="political-consulting" element={<PoliticalConsulting />} />
        <Route path="political-consulting/:id" element={<CaseStudyDetail kind="political" />} />
        <Route path="resume" element={<Resume />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
