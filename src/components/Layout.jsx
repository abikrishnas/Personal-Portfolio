import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PortfolioNav, PortfolioFooter } from './PortfolioChrome';
import CustomCursor from './CustomCursor';
import { useTheme } from '../context/ThemeContext';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const { setTheme } = useTheme();

  useEffect(() => {
    document.body.classList.add('no-transition');
    setTheme('light');

    const t = setTimeout(() => {
      document.body.classList.remove('no-transition');
    }, 100);

    return () => clearTimeout(t);
  }, [pathname, setTheme]);

  return (
    <div
      className="min-h-screen bg-white text-[#313131] overflow-x-clip selection:bg-[#ff0000]/15 selection:text-[#313131]"
      style={{ fontFamily: 'var(--font-satoshi)' }}
    >
      <CustomCursor />
      <PortfolioNav />
      <main>{children}</main>
      <PortfolioFooter />
    </div>
  );
}
