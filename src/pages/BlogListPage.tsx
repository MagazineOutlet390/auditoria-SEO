import React, { useEffect, useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { fetchSanityPosts, SANITY_CONFIG } from '../lib/sanity';
import { getCachedArticles } from '../lib/blogArticles/cache';
import { SanityPost } from '../types';
import { SEOHead } from '../components/common/SEOHead';
import { useLanguage } from '../i18n/LanguageContext';
import { getHreflangs } from '../i18n/routes';
import { buildBlogListJsonLd } from '../lib/seoSchemas';
import { Clock, User, ArrowRight, SlidersHorizontal } from 'lucide-react';

interface BlogListPageProps {}

export const BlogListPage: React.FC<BlogListPageProps> = () => {
  const { lang, t, getLocalizedPath } = useLanguage();
  const location = useLocation();
  const initialCached = getCachedArticles(lang);
  const [posts, setPosts] = useState<SanityPost[]>(() => initialCached || []);
  const [loading, setLoading] = useState(!initialCached);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedCategory('all');
    const cached = getCachedArticles(lang);
    if (cached && !SANITY_CONFIG.isConfigured) {
      setPosts(cached);
      setLoading(false);
      return;
    }

    setLoading(!cached);
    if (cached) {
      setPosts(cached);
    }

    fetchSanityPosts(lang)
      .then((data) => setPosts(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [lang]);

  const bData = t.blog;
  const hreflangs = getHreflangs(location.pathname);

  const jsonLd = useMemo(() => {
    const pageUrl = `https://auditoriaseo.com.br${location.pathname}`;
    return buildBlogListJsonLd(lang, pageUrl);
  }, [lang, location.pathname]);

  const categories = useMemo(() => {
    if (lang === 'es') {
      return [
        { id: 'all', label: bData.filterAll },
        { id: 'SEO para Abogados', label: 'SEO para Abogados' },
        { id: 'SEO Local', label: 'SEO Local' },
        { id: 'Páginas de Destino', label: 'Páginas de Destino' },
        { id: 'Google Ads', label: 'Google Ads' },
        { id: 'SEO Técnico', label: 'SEO Técnico' },
      ];
    }
    if (lang === 'en') {
      return [
        { id: 'all', label: bData.filterAll },
        { id: 'SEO for Lawyers', label: 'SEO for Lawyers' },
        { id: 'Local SEO', label: 'Local SEO' },
        { id: 'Landing Pages', label: 'Landing Pages' },
        { id: 'Google Ads', label: 'Google Ads' },
        { id: 'Technical SEO', label: 'Technical SEO' },
      ];
    }
    return [
      { id: 'all', label: bData.filterAll },
      { id: 'SEO para Advogados', label: 'SEO para Advogados' },
      { id: 'SEO Local', label: 'SEO Local' },
      { id: 'Landing Pages', label: 'Landing Pages' },
      { id: 'Google Ads', label: 'Google Ads' },
      { id: 'SEO Técnico', label: 'SEO Técnico' },
    ];
  }, [lang, bData.filterAll]);

  const filteredPosts =
    selectedCategory === 'all'
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  return (
    <main className="bg-white">
      {/* Route-specific SEO Metadata */}
      <SEOHead
        title={t.meta.blogTitle}
        description={t.meta.blogDescription}
        canonicalPath={location.pathname}
        ogType="website"
        ogImage="/og-image.png"
        currentLang={lang}
        hreflangs={hreflangs}
        jsonLd={jsonLd}
      />

      {/* Blog Hero Header */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold sm:font-semibold tracking-wider text-[#EA4335] sm:text-[#1A73E8] uppercase">
                {bData.heroKicker}
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-xs text-slate-500 font-medium">
                {bData.heroCategoryBadge}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              {bData.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {bData.heroSubtitle}
            </p>
          </div>

          <article className="mt-8 rounded-2xl border border-blue-200/80 bg-white overflow-hidden shadow-sm hover:border-[#1A73E8]/50 transition-all grid grid-cols-1 md:grid-cols-12 items-center">
            <Link
              to={
                lang === 'es'
                  ? '/es/regex-google-search-console'
                  : lang === 'en'
                  ? '/en/google-search-console-regex'
                  : '/regex-google-search-console'
              }
              className="md:col-span-5 block aspect-video w-full overflow-hidden bg-slate-950"
            >
              <img
                src="/images/tools/regex-google-search-console.webp"
                alt={
                  lang === 'es'
                    ? 'Portada de la guía sobre Regex en Google Search Console con panel de Rendimiento y herramientas SEO'
                    : lang === 'en'
                    ? 'Cover image of Google Search Console Regex guide featuring Performance report and interactive SEO tools'
                    : 'Capa do guia Regex no Google Search Console com painel de Desempenho e ferramentas de SEO'
                }
                width={1600}
                height={900}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </Link>
            <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1A73E8] block">
                  {lang === 'es'
                    ? 'Herramienta Gratuita + Guía Pilar RE2'
                    : lang === 'en'
                    ? 'Free RE2 Tool + Pillar Guide'
                    : 'Ferramenta Gratuita + Guia Pilar RE2'}
                </span>
                <h2 className="text-base sm:text-xl font-bold text-slate-900 leading-snug hover:text-[#1A73E8] transition-colors">
                  <Link
                    to={
                      lang === 'es'
                        ? '/es/regex-google-search-console'
                        : lang === 'en'
                        ? '/en/google-search-console-regex'
                        : '/regex-google-search-console'
                    }
                  >
                    {lang === 'es'
                      ? 'Generador de Regex para Google Search Console, Probador RE2 y Biblioteca SEO'
                      : lang === 'en'
                      ? 'Google Search Console Regex Generator, RE2 Tester & SEO Pattern Library'
                      : 'Gerador de Regex para Google Search Console, Testador RE2 e Biblioteca SEO'}
                  </Link>
                </h2>
              </div>
              <div>
                <Link
                  to={
                    lang === 'es'
                      ? '/es/regex-google-search-console'
                      : lang === 'en'
                      ? '/en/google-search-console-regex'
                      : '/regex-google-search-console'
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1A73E8] hover:bg-[#174EA6] text-xs font-bold text-white whitespace-nowrap transition-colors"
                >
                  <span>
                    {lang === 'es'
                      ? 'Abrir herramienta gratis'
                      : lang === 'en'
                      ? 'Open free Regex tool'
                      : 'Abrir ferramenta gratuita'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="py-8 border-b border-slate-100 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          <span className="text-xs font-medium text-slate-400 mr-2 flex items-center gap-1 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{bData.filterLabel}</span>
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Listing */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="py-20 text-center text-slate-400 text-sm">
            {bData.loading}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">
            {bData.noPosts}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post._id}
                className="bg-white rounded-xl border border-slate-200/90 shadow-sm hover:border-[#1A73E8]/40 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
              >
                <div className="p-7">
                  {/* Zero-Pill unboxed metadata */}
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-3 font-medium">
                    <span className="text-[#1A73E8] font-semibold">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readingTimeMinutes} {bData.minRead}</span>
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 mb-3 hover:text-[#1A73E8] transition-colors leading-snug">
                    <Link to={getLocalizedPath(`/blog/${post.slug.current}`)}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="px-7 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>{post.author.name}</span>
                  </div>

                  <Link
                    to={getLocalizedPath(`/blog/${post.slug.current}`)}
                    className="inline-flex items-center gap-1 font-semibold text-[#1A73E8] hover:text-[#174EA6]"
                  >
                    <span>{bData.readArticle}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
