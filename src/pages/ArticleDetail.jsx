import { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { getArticleBySlug, getNextArticle } from '../data/articles';
import { useTheme } from '../context/ThemeContext';

export default function ArticleDetail() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme('light');
  }, [slug, setTheme]);

  if (!article) return <Navigate to="/case-study" replace />;

  const next = getNextArticle(slug);

  return (
    <PageTransition>
      <div
        className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[80px] pt-[128px] md:pt-[204px]"
        style={{ fontFamily: 'var(--font-satoshi)' }}
      >
        <div className="max-w-[960px] mx-auto">
          <div className="mb-6">
            <Link
              to="/case-study"
              className="inline-flex items-center gap-2 text-[14px] uppercase tracking-wider text-[#848484] hover:text-[#ff0000] transition-colors no-underline"
            >
              <span>←</span>
              <span>Back to Case Studies</span>
            </Link>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-medium text-[clamp(2rem,5vw,3.75rem)] leading-[1.15] text-[#313131] mb-6"
            style={{ fontFamily: 'var(--font-notch)' }}
          >
            {article.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="flex flex-wrap items-center gap-4 text-[14px] text-[#848484] pb-8 border-b border-[#848484]/25"
          >
            <span className="px-3 py-1 rounded-[4px] bg-[#f7f7f7] border border-[#848484]/25 text-[#313131] font-medium uppercase text-[12px]">
              {article.category}
            </span>
            <img src="/images/home/dot-red.svg" alt="" className="w-[6px] h-[6px] shrink-0" />
            <span>{article.date}</span>
            <img src="/images/home/dot-red.svg" alt="" className="w-[6px] h-[6px] shrink-0" />
            <span>{article.readTime}</span>
          </motion.div>

          {article.image && (
            <ScrollReveal>
              <div className="my-10 rounded-[15px] overflow-hidden border border-[#848484]/25 bg-[#f7f7f7]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full max-h-[540px] object-cover block"
                />
              </div>
            </ScrollReveal>
          )}

          <ScrollReveal delay={0.08}>
            <article
              className="prose-article mt-8"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </ScrollReveal>

          {next && (
            <div className="mt-16 pt-10 border-t border-[#848484]/25">
              <p className="font-bold text-[12px] tracking-wider uppercase text-[#848484] mb-3">
                NEXT CASE STUDY
              </p>
              <Link
                to={`/writing/${next.slug}`}
                className="inline-flex items-center gap-3 text-[clamp(1.5rem,3vw,2.25rem)] font-medium text-[#313131] hover:text-[#ff0000] transition-colors no-underline"
                style={{ fontFamily: 'var(--font-notch)' }}
              >
                <span>{next.title}</span>
                <span>↗</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
