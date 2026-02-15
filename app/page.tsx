"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { dictionary, Language } from "@/lib/dictionary";

// Types
type NewsItem = {
  id: string;
  title: string;
  summary: string;
  url: string;
  date: string;
  source?: string;
};

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [lang, setLang] = useState<Language>('en');

  // Helper for translations
  const t = dictionary[lang];

  // Toggle Language
  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'zh' : 'en');
  };

  // --- FETCH REAL DATA ---
  useEffect(() => {
    fetch('/news.json')
      .then(res => res.json())
      .then(data => setNews(data))
      .catch(err => console.error("Failed to load news:", err));
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 font-sans p-6 sm:p-12">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* --- HERO SECTION --- */}
        <header className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold tracking-tight">Niko.dev</h1>
            
            <div className="flex items-center gap-6">
              {/* Language Toggle */}
              <button 
                onClick={toggleLang}
                className="p-2 rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-black dark:hover:bg-neutral-800 dark:hover:text-white transition"
                aria-label="Switch Language"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z" />
                </svg>
              </button>

              <div className="flex space-x-4 text-sm font-medium text-neutral-500">
                <Link href="#" className="hover:text-black dark:hover:text-white transition">{t.nav.blog}</Link>
                <Link href="#" className="hover:text-black dark:hover:text-white transition">{t.nav.projects}</Link>
                <Link href="#" className="hover:text-black dark:hover:text-white transition">{t.nav.news}</Link>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl">
              {t.hero.role} {t.hero.bio}
            </p>
          </div>

          <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm border border-green-200 dark:border-green-800">
            <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            {t.hero.hacking} <strong>{t.hero.hackingItem}</strong>
          </div>
        </header>

        {/* --- BENTO GRID LAYOUT --- */}
        <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* LEFT COLUMN: BLOG (66%) */}
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-400">{t.sections.thoughts}</h2>
            <div className="space-y-4">
              {t.posts.map((post) => (
                <div key={post.id} className="group block p-6 bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-100 dark:border-neutral-700 hover:shadow-lg hover:border-neutral-200 dark:hover:border-neutral-600 transition-all cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-md">{post.tag}</span>
                    <span className="text-xs text-neutral-400 font-mono">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">{post.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{post.excerpt}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: FEEDS (33%) */}
          <div className="space-y-6">
            
            {/* WIDGET: FEATURED PROJECT */}
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-400 mb-6">{t.sections.featured}</h2>
              <div className="p-6 bg-gradient-to-br from-neutral-900 to-neutral-800 text-white rounded-2xl shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl font-bold">git</div>
                <h3 className="text-2xl font-bold mb-1">{t.featured.title}</h3>
                <p className="text-neutral-400 text-sm mb-4">{t.featured.desc}</p>
                <div className="flex items-center space-x-2 text-xs text-yellow-400 mb-4 font-mono">
                  <span>★ {dictionary.en.featured.stars /* keep stars static or move to common data */}1240</span>
                  {["TypeScript", "AI"].map(tag => <span key={tag} className="text-neutral-500">#{tag}</span>)}
                </div>
                <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm border border-white/10">
                  <p className="text-xs italic text-neutral-300">"{t.featured.comment}"</p>
                </div>
              </div>
            </section>

            {/* WIDGET: DAILY NEWS */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-400">{t.sections.daily}</h2>
                <span className="text-xs text-green-600 font-mono animate-pulse">● {t.sections.live}</span>
              </div>
              <div className="bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-100 dark:border-neutral-700 p-5">
                <ul className="space-y-4">
                  {news.length === 0 ? (
                    <li className="text-sm text-neutral-400 italic">{t.sections.loading}</li>
                  ) : news.map((item) => (
                    <li key={item.id} className="border-b border-neutral-100 dark:border-neutral-700 last:border-0 pb-3 last:pb-0">
                      <a href={item.url} target="_blank" className="block group">
                        <h4 className="font-medium text-sm mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition line-clamp-2">{item.title}</h4>
                        <div className="flex justify-between items-center text-xs text-neutral-400">
                          <span>{item.source || t.sections.source}</span>
                          <span>{item.date}</span>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-700 text-center">
                  <a href="#" className="text-xs font-bold text-neutral-500 hover:text-black dark:hover:text-white transition uppercase tracking-wide">{t.sections.viewAll}</a>
                </div>
              </div>
            </section>

          </div>
        </main>
      </div>
    </div>
  );
}
