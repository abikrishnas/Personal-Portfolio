import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Work from './pages/Work';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import ArticleDetail from './pages/ArticleDetail';
import Contact from './pages/Contact';
import Blog from './pages/Blog';

import SilvaletCaseStudy from './pages/SilvaletCaseStudy';
import CaseStudy from './pages/CaseStudy';

export default function App() {
  const location = useLocation();

  return (
    <ThemeProvider>
      <Layout>
        <ScrollToTop />
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/case-study" element={<CaseStudy />} />
            <Route path="/case-studies" element={<Navigate to="/case-study" replace />} />
            <Route path="/works" element={<Work />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/ui-ux" element={<Navigate to="/works" replace />} />
            <Route path="/case-study/silvalet" element={<SilvaletCaseStudy />} />
            <Route path="/silvalet" element={<SilvaletCaseStudy />} />
            <Route path="/ui-ux/:slug" element={<ProjectDetail />} />
            <Route path="/designs" element={<Navigate to="/works" replace />} />
            <Route path="/about" element={<Navigate to="/" replace />} />
            <Route path="/writing" element={<Navigate to="/works" replace />} />
            <Route path="/writing/:slug" element={<ArticleDetail />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </ThemeProvider>
  );
}
