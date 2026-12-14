'use client'

import { useState } from 'react'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import ContactModal from '@/components/ui/ContactModal'
import { ArrowRight } from 'lucide-react'
import { testimonials, byName } from '@/data/testimonials'

export default function TestimonialsClient() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Nav onOpenModal={() => setModalOpen(true)} />

      <main>
        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="bg-[#04080B] text-white grain-overlay">
          <div className="h-1 w-full bg-[#FF5833]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32 md:pb-24">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5833] mb-6">
              Client Reviews
            </p>
            <h1
              className="font-display font-black text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight max-w-4xl mb-6"
              style={{ textWrap: 'balance' } as React.CSSProperties}
            >
              A few words from people <span className="text-[#FF5833]">I&rsquo;ve worked with.</span>
            </h1>
            <p
              className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl"
              style={{ textWrap: 'pretty' } as React.CSSProperties}
            >
              Different industries. Different challenges. The common thread is helping capable people turn complexity into something clearer, more executable, and more valuable.
            </p>
          </div>
        </section>

        {/* ── TESTIMONIALS GRID ────────────────────────────────────── */}
        <section className="py-16 md:py-24 bg-[#F7F5F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map(({ quote, name, role, featured }) => (
                <figure
                  key={name}
                  className={`bg-white border border-gray-200/70 border-t-[3px] border-t-[#1E3A5F] rounded-sm p-7 md:p-8 flex flex-col ${
                    featured ? 'md:col-span-2 lg:col-span-3 lg:p-12' : ''
                  }`}
                >
                  <blockquote
                    className={`flex-1 mb-7 space-y-4 ${
                      featured
                        ? 'text-[17px] md:text-lg text-gray-800 leading-[1.8] max-w-4xl'
                        : 'text-[15.5px] text-gray-800 leading-[1.75]'
                    }`}
                  >
                    {quote.split('\n\n').map((para, i, arr) => (
                      <p key={i}>
                        {i === 0 && '\u201C'}
                        {para}
                        {i === arr.length - 1 && '\u201D'}
                      </p>
                    ))}
                  </blockquote>
                  <figcaption>
                    <p className="font-semibold text-[#04080B] text-base">{name}</p>
                    {role && <p className="text-sm text-gray-500 mt-0.5">{role}</p>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ── PULLQUOTE ────────────────────────────────────────────── */}
        <section className="py-20 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-6xl text-gray-100 font-serif mb-6 leading-none select-none">&ldquo;</p>
            <blockquote
              className="font-display font-bold text-2xl md:text-[2.15rem] md:leading-[1.2] text-[#04080B] leading-tight mb-6 mx-auto"
              style={{ textWrap: 'balance' } as React.CSSProperties}
            >
              Mike has completely transformed both my life and my business.
            </blockquote>
            <p className="text-gray-400 text-sm">— {byName('Iggy Odighizuwa').name}, {byName('Iggy Odighizuwa').role}</p>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────── */}
        <section className="bg-[#04080B] text-white py-20 md:py-28 grain-overlay">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2
              className="font-display font-bold text-4xl md:text-5xl leading-tight mb-10"
              style={{ textWrap: 'balance' } as React.CSSProperties}
            >
              Ready to write your own success story?
            </h2>
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#FF5833] text-white font-semibold rounded-md hover:bg-[#e84d2d] transition-colors text-base min-h-[52px]"
            >
              Start a Conversation
              <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </main>

      <Footer />

      <ContactModal
        isOpen={modalOpen}
        source="general"
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}
