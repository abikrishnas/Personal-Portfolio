import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ErrorBoundary from './components/ErrorBoundary';

const Work = lazy(() => import('./pages/Work'));
const ArticleDetail = lazy(() => import('./pages/ArticleDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const Blog = lazy(() => import('./pages/Blog'));
const SilvaletCaseStudy = lazy(() => import('./pages/SilvaletCaseStudy'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const Resume = lazy(() => import('./pages/Resume'));

function LazyRoute({ component: RouteComponent }) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <RouteComponent />
    </Suspense>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <ThemeProvider>
      <Layout>
        <ScrollToTop />
        <ErrorBoundary>
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/case-study" element={<LazyRoute component={CaseStudy} />} />
              <Route path="/case-studies" element={<Navigate to="/case-study" replace />} />
              <Route path="/works" element={<LazyRoute component={Work} />} />
              <Route path="/blog" element={<LazyRoute component={Blog} />} />
              <Route path="/ui-ux" element={<Navigate to="/works" replace />} />
              <Route path="/case-study/silvalet" element={<LazyRoute component={SilvaletCaseStudy} />} />
              <Route path="/silvalet" element={<LazyRoute component={SilvaletCaseStudy} />} />
              <Route path="/ui-ux/:slug" element={<Navigate to="/works" replace />} />
              <Route path="/designs" element={<Navigate to="/works" replace />} />
              <Route path="/about" element={<Navigate to="/" replace />} />
              <Route path="/writing" element={<Navigate to="/works" replace />} />
              <Route path="/writing/:slug" element={<LazyRoute component={ArticleDetail} />} />
              <Route path="/resume" element={<LazyRoute component={Resume} />} />
              <Route path="/contact" element={<LazyRoute component={Contact} />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </ErrorBoundary>
      </Layout>
    </ThemeProvider>
  );
}
