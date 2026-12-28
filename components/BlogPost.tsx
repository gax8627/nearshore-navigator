"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BlogPost as BlogPostType } from "@/app/constants/blog-data";
import { useLanguage } from "@/app/context/LanguageContext";
import { ChevronLeft, Calendar, Clock, Share2, ArrowRight } from "lucide-react";
import { Button } from "@/components/Button";

export function BlogPost({ post }: { post: BlogPostType }) {
  const [copied, setCopied] = useState(false);
  const { language, t } = useLanguage();

  // Handle localization
  const currentTitle = post.locales?.[language]?.title || post.title;
  const currentContent = post.locales?.[language]?.content || post.content || "";
  const currentExcerpt = post.locales?.[language]?.excerpt || post.excerpt;
  const currentTags = post.locales?.[language]?.tags || post.tags;

  // Calculate read time based on word count
  const wordCount = currentContent.replace(/<[^>]*>?/gm, '').split(/\s+/).length;
  const readTime = Math.ceil(wordCount / 200); // Average 200 wpm

  return (
    <article className="min-h-screen bg-gray-50 dark:bg-gray-900/40">
      
      {/* Premium Full-Bleed Hero Banner */}
      <div className="relative w-full h-[50vh] md:h-[60vh] min-h-[380px] md:min-h-[500px] flex items-end pb-10 md:pb-16 overflow-hidden">
        <Image
            src={post.imageUrl}
            alt={`${currentTitle} - Nearshore Navigator Industrial Insight`}
            fill
            className="object-cover transition-transform duration-1000 hover:scale-105 premium-image-filter"
            priority
        />
        {/* Deep Gradient Overlays for High-Legibility Typography */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
        <div className="absolute inset-0 bg-primary-900/20 mix-blend-multiply" />

        <div className="container mx-auto px-4 max-w-5xl relative z-10">
            <Link 
              href={`/${language}/insights`}
              className="inline-flex items-center text-primary-300 hover:text-white mb-6 uppercase tracking-widest text-xs font-bold transition-colors group"
            >
              <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> 
              {t('nav.insights') || "Back to Insights"}
            </Link>

            <div className="flex flex-wrap gap-2 mb-6">
                {currentTags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-xs font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight tracking-tight max-w-4xl drop-shadow-lg">
              {currentTitle}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-300 font-medium">
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-primary-400" /> {post.date}</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary-400" /> {readTime} Min Read</span>
              <span className="text-gray-400">|</span>
              <Link href={`/${language}/about/denisse-martinez`} className="text-white hover:text-primary-300 transition-colors underline font-medium">By Denisse Martinez</Link>
            </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl pt-16 pb-32">
        <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Main Content Area */}
            <div className="lg:w-2/3">
                <div className="bg-white dark:bg-gray-800 rounded-3xl p-5 sm:p-8 md:p-12 shadow-xl border border-gray-100 dark:border-gray-700">
                    <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-light leading-relaxed mb-5 border-l-4 border-primary-500 pl-6 italic speakable-summary speakable-direct-answer direct-answer-capsule">
                        {currentExcerpt}
                    </p>

                    {/* Above-the-fold Independence & Compensation Disclosure */}
                    <div className="mb-6 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong className="text-slate-900 dark:text-white">Disclosure:</strong> Nearshore Navigator is an independent advisory and brokerage firm. We may receive referral or brokerage compensation from selected industrial parks or providers when introductions convert; this does not increase your quoted terms. We are not a law firm, Employer of Record, or licensed customs broker.
                    </div>

                    {/* Above-the-fold Executive Consultation Hook (Visible in first 20s) */}
                    <div className="mb-10 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary-950 via-slate-900 to-primary-900 text-white border border-primary-500/30 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-full bg-primary-500/20 text-primary-300 font-bold flex items-center justify-center shrink-0 text-sm border border-primary-400/30">
                          DM
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white leading-tight">
                            Evaluate Your Nearshore Strategy
                          </h4>
                          <p className="text-xs text-slate-300 mt-1">
                            Speak directly with Denisse Martinez (Principal Advisor) — 15-min confidential briefing.
                          </p>
                        </div>
                      </div>
                      <a
                        href="https://calendly.com/denisse-nearshorenavigator/30min?utm_source=blog_inline_hero&utm_campaign=executive_briefing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto shrink-0"
                        onClick={() => {
                          if (typeof window !== 'undefined' && (window as any).gtag) {
                            (window as any).gtag('event', 'click_calendly', {
                              event_category: 'lead_generation',
                              event_label: 'blog_inline_hero',
                            });
                          }
                        }}
                      >
                        <Button size="sm" className="w-full sm:w-auto bg-primary-500 hover:bg-primary-400 text-slate-950 font-bold px-4 py-2.5 text-xs flex items-center justify-center gap-1.5 shadow-md transition-all">
                          <span>Book Strategy Call</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Button>
                      </a>
                    </div>

                    <div 
                      className="prose prose-lg md:prose-xl dark:prose-invert max-w-none break-words overflow-hidden prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary-600 dark:prose-a:text-primary-400 prose-a:no-underline hover:prose-a:underline prose-img:rounded-2xl prose-img:shadow-lg prose-hr:border-gray-200 dark:prose-hr:border-gray-800"
                      dangerouslySetInnerHTML={{ __html: currentContent }}
                    />

                    {/* Visible FAQ Section aligned 1:1 with FAQPage JSON-LD schema */}
                    {post.faqSchema && post.faqSchema.length > 0 && (
                      <section className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700" aria-labelledby="article-faq-heading">
                        <h2 id="article-faq-heading" className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                          Frequently Asked Questions
                        </h2>
                        <div className="space-y-4">
                          {post.faqSchema.map((item, idx) => (
                            <details
                              key={idx}
                              className="group rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/70 dark:bg-gray-900/40 p-5"
                              open={idx === 0}
                            >
                              <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white list-none flex items-center justify-between gap-4">
                                <span>{item.q}</span>
                                <span className="text-primary-500 text-lg leading-none shrink-0 group-open:rotate-45 transition-transform">+</span>
                              </summary>
                              <p className="mt-3 text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed faq-answer">
                                {item.a}
                              </p>
                            </details>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Global YMYL Advisory Notice */}
                    <aside className="mt-10 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/50 text-xs md:text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
                      <strong>Advisory Notice:</strong> This guide is provided for general informational purposes only and does not constitute legal, tax, accounting, or customs brokerage advice. Nearshore Navigator is an independent advisory and brokerage firm; we do not act as an Employer of Record, licensed customs broker (<em>Agente Aduanal</em>), or law firm. Always consult licensed counsel and qualified specialists before making operational, tax, or regulatory decisions. Any cost or timeline figures cited are directional benchmarks only — request a customized assessment for project-specific quotes.
                    </aside>

                    {/* Strategic PageRank Funnel & Authority Pillar Silo */}
                    <div className="mt-12 p-8 bg-gradient-to-r from-gray-50 to-primary-50/30 dark:from-gray-800 dark:to-primary-950/20 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                            <span>Strategic Nearshoring & Industrial Intelligence</span>
                        </h3>
                        <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed m-0">
                            For North American executives, CFOs, and supply chain directors evaluating cross-border manufacturing, explore our master portal on{' '}
                            <Link href={`/${language}`} className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                                nearshoring Mexico
                            </Link>
                            , review Class A availability and park vacancy in our comprehensive dossier on{' '}
                            <Link href={`/${language}/locations/tijuana/master-guide`} className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                                industrial real estate Tijuana
                            </Link>
                            , evaluate operational risk mitigation under{' '}
                            <Link href={`/${language}/services/shelter-services`} className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                                maquiladora advisory and shelter services
                            </Link>
                            , or model your exact multi-state savings using the interactive{' '}
                            <Link href={`/${language}/tools/cost-calculator`} className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                                nearshore landed cost calculator
                            </Link>
                            .
                        </p>
                    </div>
                </div>
            </div>

            {/* Floating Sidebar */}
            <div className="lg:w-1/3">
                <div className="sticky top-32 space-y-8">
                    
                    {/* Share Widget */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                           <Share2 className="w-4 h-4" /> Share Insight
                        </div>
                        <div className="flex gap-2">
                            <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-sm font-semibold hover:bg-blue-100 dark:hover:bg-blue-900/40 text-center transition-colors"
      >
        LinkedIn
      </a>
      <button
        onClick={() => {
          if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }
        }}
        className="flex-1 py-2 bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
      >
        {copied ? "Copied!" : "Copy Link"}
      </button>
                        </div>
                    </div>

                    {/* Integrated Lead Interception CTA (Book Call) */}
                    <div className="bg-gradient-to-br from-primary-900 to-gray-900 rounded-2xl p-8 shadow-2xl relative overflow-hidden text-center border border-primary-500/20">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 rounded-full blur-[60px] opacity-30 pointer-events-none -mr-16 -mt-16" />
                        
                        <div className="relative z-10">
                            <h3 className="text-white text-2xl font-bold mb-3 tracking-tight">Evaluate Your Landed Cost</h3>
                            <p className="text-primary-100 text-sm mb-6 leading-relaxed opacity-90">
                                Stop guessing. Speak directly with Denisse Martinez to model your nearshore footprint in Baja California and bypass 6 months of traditional research.
                            </p>
                             <a 
                               href="https://calendly.com/denisse-nearshorenavigator/30min" 
                               target="_blank" 
                               rel="noopener noreferrer" 
                               className="block w-full"
                               onClick={() => {
                                 if (typeof window !== 'undefined' && (window as any).gtag) {
                                   (window as any).gtag('event', 'click_calendly', {
                                     event_category: 'engagement',
                                     event_label: 'blog_sidebar_cta'
                                   });
                                 }
                               }}
                             >
                                 <Button className="w-full bg-white text-primary-900 hover:bg-gray-100 font-bold py-3 shadow-lg flex items-center justify-center gap-2 group">
                                     Talk to Denisse
                                     <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                 </Button>
                             </a>
                        </div>
                    </div>
                    
                </div>
            </div>

        </div>
      </div>
    </article>
  );
}
