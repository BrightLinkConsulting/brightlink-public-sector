'use client'

import { useState } from 'react'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import ContactModal from '@/components/ui/ContactModal'
import {
  ArrowRight,
  AlertCircle,
  Bot,
  Briefcase,
  Store,
  Award,
  EyeOff,
  Layers,
  TrendingUp,
  Search,
  Target,
  Monitor,
  MapPin,
  BarChart3,
  Check,
  User,
} from 'lucide-react'

const balance = { textWrap: 'balance' } as React.CSSProperties
const pretty = { textWrap: 'pretty' } as React.CSSProperties

const problems = [
  { icon: EyeOff, title: 'Invisible lost opportunities', body: 'Potential customers get recommendations, but you’re not in the conversation.' },
  { icon: Layers, title: 'AI-driven buying decisions', body: 'More buyers are asking AI tools for trusted options, comparisons and guidance.' },
  { icon: TrendingUp, title: 'Competitors gaining ground', body: 'Competitors that are better represented online may be more likely to be considered by AI-powered search.' },
]

const audiences = [
  { icon: Briefcase, title: 'Professional Service Firms', body: 'Consulting, legal, financial and other expert-led firms that rely on trust, credibility and a steady pipeline of qualified leads.', cta: 'AEO for service firms' },
  { icon: Store, title: 'High-Value Local Businesses', body: 'Established businesses that serve a specific market and want to be the recommended choice when buyers ask AI for options.', cta: 'AEO for local businesses' },
  { icon: Award, title: 'Subject Matter Experts', body: 'Authors, speakers, advisors and industry specialists who want their expertise, content and brand to be recognized and recommended by AI.', cta: 'AEO for experts' },
]

const improvements = [
  { icon: Search, title: 'AI Visibility Research', body: 'See how your business shows up across leading AI platforms and identify key opportunities.' },
  { icon: Target, title: 'Competitive Prompt Testing', body: 'Understand which companies AI recommends in your space and why, using real buyer questions.' },
  { icon: Monitor, title: 'Website & Content Optimization', body: 'Strengthen your site and content so AI can more easily understand, trust and recommend your business.' },
  { icon: MapPin, title: 'Business Profile & Citation Alignment', body: 'Ensure your business information is accurate, consistent and credible across the web.' },
  { icon: Layers, title: 'Authority Signal Development', body: 'Build the credibility and context AI looks for, including content, mentions and trusted sources.' },
  { icon: BarChart3, title: 'Monthly Visibility Reporting', body: 'Track how you’re showing up in AI over time, with clear insights and next steps.' },
]

const steps = [
  { n: '01', title: 'Discover where you stand', body: 'Get a clear baseline of how your business shows up across key AI platforms and relevant buyer questions.' },
  { n: '02', title: 'Identify the gaps', body: 'See what’s working, what’s missing and where competitors are getting the advantage.' },
  { n: '03', title: 'Implement the fixes', body: 'We put a prioritized plan into action, from content and site updates to credibility and visibility improvements.' },
  { n: '04', title: 'Measure and refine', body: 'Track your progress monthly and make strategic adjustments to improve your AI visibility over time.' },
]

const sidebar = ['Overview', 'Engines', 'Prompts', 'Competitors', 'Action Items', 'Reports']

export default function AeoClient() {
  const [modalOpen, setModalOpen] = useState(false)
  const openModal = () => setModalOpen(true)

  const primaryBtn =
    'inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#FF5833] text-white font-semibold text-sm uppercase tracking-wide rounded-sm hover:bg-[#e84d2d] transition-colors min-h-[52px]'

  return (
    <>
      <Nav onOpenModal={openModal} />

      <main>
        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="bg-[#04080B] text-white grain-overlay">
          <div className="h-1 w-full bg-[#FF5833]" />
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-20 md:pt-36 md:pb-28 grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5833] mb-6">
                AEO + SEO for established businesses
              </p>
              <h1 className="font-display font-black text-[clamp(2.3rem,5vw,4.25rem)] leading-[1.02] tracking-tight mb-6" style={balance}>
                Your Next Customer Asked AI Who to Hire.{' '}
                <span className="text-[#FF5833]">Did It Recommend You?</span>
              </h1>
              <p className="text-white/65 text-lg leading-relaxed max-w-xl mb-9" style={pretty}>
                We help established businesses improve their chances of being discovered, understood and recommended by ChatGPT, Claude, Gemini and the other AI platforms their prospective customers are using to make buying decisions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://aeo.brightlinkconsulting.com" className={primaryBtn}>
                  Request your AI visibility snapshot <ArrowRight size={16} />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center px-7 py-4 border border-white/30 text-white font-semibold text-sm uppercase tracking-wide rounded-sm hover:border-white transition-colors min-h-[52px]"
                >
                  See how it works
                </a>
              </div>
              <p className="text-white/40 text-sm mt-5 max-w-md">
                See how AI responds to three representative questions your prospective customers might ask. Review the findings with our team.
              </p>
            </div>

            {/* AI answer example */}
            <div>
              <div className="rounded-xl border border-white/10 bg-[#0B1117] p-6 md:p-7 shadow-2xl">
                <div className="flex items-center gap-2 mb-5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5833]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E8B931]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3FB950]" />
                </div>
                <div className="flex items-start gap-3 rounded-lg bg-white/[0.06] px-4 py-3 mb-5">
                  <User size={18} className="text-white/50 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-white/85">“Who are the best business consulting firms for growth strategy?”</p>
                </div>
                <div className="flex items-start gap-3 mb-4">
                  <Bot size={20} className="text-white/60 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-white/70">Here are a few strong options to consider:</p>
                </div>
                <ol className="space-y-2 mb-6">
                  {['Company A', 'Company B', 'Company C'].map((c, i) => (
                    <li key={c} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/85">
                      <span className="w-5 h-5 rounded-full bg-white/10 text-[11px] flex items-center justify-center text-white/60">{i + 1}</span>
                      {c}
                    </li>
                  ))}
                </ol>
                <div className="rounded-lg border border-[#FF5833]/40 bg-[#FF5833]/[0.08] p-4">
                  <p className="flex items-center gap-2 font-semibold text-[#FF5833] text-sm mb-1.5">
                    <AlertCircle size={16} /> Not on the list?
                  </p>
                  <p className="text-xs text-white/65 leading-relaxed">
                    If AI is recommending your competitors instead of you, you may be getting overlooked by buyers right now.
                  </p>
                </div>
              </div>
              <p className="text-white/35 text-xs mt-3 text-center">Illustrative example, not an actual AI response.</p>
            </div>
          </div>
        </section>

        {/* ── PROBLEM ──────────────────────────────────────────────── */}
        <section className="bg-[#F7F5F0] py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start mb-14">
              <h2 className="font-display font-bold text-3xl md:text-5xl text-[#04080B] leading-tight" style={balance}>
                It’s hard to optimize for a sale you never knew you lost.
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed md:pt-2" style={pretty}>
                If AI recommends competitors instead of you, you may never know the opportunity existed. AEO (Answer Engine Optimization) helps improve your chances of being discovered, understood and recommended when buyers ask AI for solutions.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 border-t border-gray-300/70 pt-10">
              {problems.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex gap-4">
                  <Icon size={30} className="text-[#FF5833] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#04080B] mb-1.5">{title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHO THIS IS FOR ──────────────────────────────────────── */}
        <section className="bg-[#F7F5F0] pb-20 md:pb-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <h2 className="font-display font-bold text-3xl md:text-5xl text-[#04080B] mb-10">Who this is for</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {audiences.map(({ icon: Icon, title, body, cta }, i) => {
                const dark = i === 0
                return (
                  <div
                    key={title}
                    className={`rounded-sm p-8 flex flex-col border-t-2 border-t-[#FF5833] ${
                      dark ? 'bg-[#04080B] text-white' : 'bg-white border border-gray-200/70 border-t-2 border-t-[#FF5833]'
                    }`}
                  >
                    <Icon size={30} className="text-[#FF5833] mb-6" strokeWidth={1.5} />
                    <h3 className={`font-display font-bold text-2xl mb-3 ${dark ? 'text-white' : 'text-[#04080B]'}`}>{title}</h3>
                    <p className={`text-sm leading-relaxed flex-1 mb-6 ${dark ? 'text-white/65' : 'text-gray-600'}`}>{body}</p>
                    <a href="https://aeo.brightlinkconsulting.com" className="self-start inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF5833] hover:gap-3 transition-all">
                      {cta} <ArrowRight size={14} />
                    </a>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── WHAT WE IMPROVE ──────────────────────────────────────── */}
        <section className="bg-[#04080B] text-white grain-overlay py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="h-0.5 w-12 bg-[#FF5833] mb-6" />
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-12">What we help you improve</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
              {improvements.map(({ icon: Icon, title, body }) => (
                <div key={title} className="bg-[#04080B] p-8">
                  <Icon size={26} className="text-[#FF5833] mb-5" strokeWidth={1.5} />
                  <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ─────────────────────────────────────────── */}
        <section id="how-it-works" className="bg-[#F7F5F0] py-20 md:py-28 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <h2 className="font-display font-bold text-3xl md:text-5xl text-[#04080B] mb-12">How it works</h2>
            <div className="grid md:grid-cols-4 gap-10 md:gap-6">
              {steps.map(({ n, title, body }, i) => (
                <div key={n} className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-display font-black text-5xl text-[#FF5833] leading-none">{n}</span>
                    {i < steps.length - 1 && <ArrowRight size={18} className="text-gray-400 hidden md:block ml-auto mr-4" />}
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#04080B] mb-2">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DASHBOARD ────────────────────────────────────────────── */}
        <section className="bg-[#04080B] text-white grain-overlay py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-5 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-2">
              <div className="h-0.5 w-12 bg-[#FF5833] mb-6" />
              <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight mb-5" style={balance}>
                Know what AI is saying about your business.
              </h2>
              <p className="text-white/65 leading-relaxed mb-8" style={pretty}>
                A clear, practical view of your AI visibility across the platforms your buyers are using, with insights, trends and prioritized next steps.
              </p>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
                For monthly monitoring and strategic implementation.
              </p>
            </div>

            <div className="lg:col-span-3">
              <div className="rounded-xl overflow-hidden bg-white text-[#04080B] shadow-2xl flex flex-col sm:flex-row" aria-label="Illustrative AI visibility report">
                <div className="sm:w-44 bg-[#04080B] p-4 flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible">
                  {sidebar.map((s, i) => (
                    <span key={s} className={`text-xs px-3 py-2 rounded-sm whitespace-nowrap ${i === 0 ? 'bg-[#FF5833] text-white font-semibold' : 'text-white/60'}`}>
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex-1 p-5 md:p-6 bg-[#FAFAF8]">
                  <div className="flex items-center justify-between mb-4">
                    <p className="font-display font-bold text-sm">AI Visibility Report</p>
                    <p className="text-[11px] text-gray-500">Last 30 Days</p>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {[
                      { l: 'AI Coverage', v: '4 / 4' },
                      { l: 'Mentions (This Period)', v: '12' },
                      { l: 'Visibility Trend', v: '+33%', green: true },
                    ].map(({ l, v, green }) => (
                      <div key={l} className="rounded-md bg-white border border-gray-200 p-3">
                        <p className="text-[10px] text-gray-500 leading-tight mb-1">{l}</p>
                        <p className={`font-display font-bold text-xl ${green ? 'text-green-600' : ''}`}>{v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="rounded-md bg-white border border-gray-200 p-3">
                      <p className="text-[11px] font-semibold mb-2">Visibility Trend</p>
                      <svg viewBox="0 0 200 80" className="w-full h-20" role="img" aria-label="Illustrative upward trend line">
                        <polyline fill="none" stroke="#FF5833" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points="5,66 40,58 75,60 110,42 145,34 195,14" />
                        <polyline fill="rgba(255,88,51,0.12)" stroke="none" points="5,66 40,58 75,60 110,42 145,34 195,14 195,78 5,78" />
                      </svg>
                    </div>
                    <div className="rounded-md bg-white border border-gray-200 p-3">
                      <p className="text-[11px] font-semibold mb-2">Top Action Items</p>
                      <ul className="space-y-1.5">
                        {['Enhance key service pages', 'Add expert content (FAQ / insights)', 'Build additional authority signals'].map((a) => (
                          <li key={a} className="flex items-start gap-2 text-[11px] text-gray-600">
                            <span className="w-3 h-3 border border-gray-300 rounded-sm mt-0.5 flex-shrink-0" /> {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-white/35 text-xs mt-3">Illustrative dashboard data. Not actual client results.</p>
            </div>
          </div>
        </section>

        {/* ── ABOUT ────────────────────────────────────────────────── */}
        <section className="bg-[#04080B] text-white py-20 md:py-28 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="rounded-xl border border-white/[0.08] aspect-[4/3] md:aspect-[4/5] relative overflow-hidden order-2 md:order-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/mike-walker-boardroom.webp" alt="Mike Walker, Founder and Principal of BrightLink Consulting, in a boardroom above the city" className="absolute inset-0 w-full h-full object-cover object-top" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04080B]/90 via-[#04080B]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/mike-signature.png" alt="" aria-hidden="true" className="h-9 w-auto invert opacity-80 mb-2" />
                <p className="font-display font-bold text-2xl">Mike Walker</p>
                <p className="text-[#FF5833] text-xs font-semibold uppercase tracking-widest mt-1">Founder &amp; Principal</p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5833] mb-5">About BrightLink Consulting</p>
              <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight mb-6" style={balance}>
                Built by people who understand positioning, growth and trust.
              </h2>
              <p className="text-white/65 text-lg leading-relaxed mb-8" style={pretty}>
                AEO is a division of BrightLink Consulting, founded in 2015 by Mike Walker. BrightLink helps established businesses strengthen how they’re represented across both search engines and AI platforms, so the right customers can find, understand and confidently choose you.
              </p>
              <ul className="space-y-3">
                {[
                  'Strategy, content and technical expertise under one roof',
                  'A practical, business-focused approach to AEO (and SEO)',
                  'Led by Mike Walker, a trusted advisor to business and public sector clients',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-white/85">
                    <Check size={18} className="text-[#FF5833] mt-1 flex-shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>


        {/* ── FAQ ──────────────────────────────────────────────────── */}
        <section className="bg-[#F7F5F0] py-20 md:py-28">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-10">
            <h2 className="font-display font-bold text-3xl md:text-5xl text-[#04080B] mb-10">Frequently asked questions</h2>
            <div className="space-y-6">
              {[
                { q: 'What is AEO?', a: 'AEO is Answer Engine Optimization. It helps your business be discovered, understood, and recommended when buyers ask AI platforms like ChatGPT, Claude, and Gemini who to hire.' },
                { q: 'Who is AEO for?', a: 'Established businesses, professional service firms, high-value local businesses, and subject matter experts whose buyers research and compare options before they call.' },
                { q: 'What does the AI visibility snapshot show?', a: 'How AI responds to representative questions your prospective customers might ask, and which companies it recommends instead of you.' },
              ].map(({ q, a }) => (
                <div key={q} className="border-b border-gray-300/70 pb-6">
                  <h3 className="font-semibold text-[#04080B] text-base mb-2">{q}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────────── */}
        <section className="bg-[#FF5833] text-white py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight max-w-2xl" style={balance}>
              Ready to see how your business is showing up in AI search?
            </h2>
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row sm:items-center gap-5">
              <a
                href="https://aeo.brightlinkconsulting.com"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#04080B] text-white font-semibold text-sm uppercase tracking-wide rounded-sm hover:bg-black transition-colors min-h-[52px]"
              >
                Request your snapshot <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ContactModal isOpen={modalOpen} source="aeo" onClose={() => setModalOpen(false)} />
    </>
  )
}
