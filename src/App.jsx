import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Work from './pages/Work';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import Writing from './pages/Writing';
import ArticleDetail from './pages/ArticleDetail';
import Contact from './pages/Contact';
import Posters from './pages/Posters';

export default function App() {
  const location = useLocation();

  return (
    <ThemeProvider>
      <Layout>
        <ScrollToTop />
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/ui-ux" element={<Work />} />
            <Route path="/ui-ux/:slug" element={<ProjectDetail />} />
            <Route path="/designs" element={<Posters />} />
            <Route path="/about" element={<About />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/writing/:slug" element={<ArticleDetail />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </ThemeProvider>
  );
}
