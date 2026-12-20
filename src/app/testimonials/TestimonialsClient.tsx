'use client'

import { useState } from 'react'
import Image from 'next/image'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import ContactModal from '@/components/ui/ContactModal'
import VideoTestimonial from './VideoTestimonial'
import { ArrowRight } from 'lucide-react'
import { testimonials, type Testimonial } from '@/data/testimonials'

/* Dark cards on the cream section, mirroring mikegwalker.com/testimonials,
   with BrightLink's orange in place of that site's gold. */

const CARD = 'bg-[#04080B] text-white rounded-md p-8 md:p-9 flex flex-col gap-6'

function Stars() {
  return (
    <p
      aria-label="Five out of five stars"
      className="mt-auto text-[#FF5833] text-[17px] tracking-[3px] leading-none select-none"
    >
      {'\u2605\u2605\u2605\u2605\u2605'}
    </p>
  )
}

function Person({ name, role, avatar }: Pick<Testimonial, 'name' | 'role' | 'avatar'>) {
  return (
    <div className="flex items-center gap-4">
      <Image
        src={avatar}
        alt={name}
        width={58}
        height={58}
        className="w-[58px] h-[58px] rounded-full object-cover shrink-0"
      />
      <figcaption>
        <p className="text-lg font-bold leading-tight">{name}</p>
        {role && <p className="text-sm text-white/50 mt-0.5 leading-snug">{role}</p>}
      </figcaption>
    </div>
  )
}

function Quote({ quote, large = false }: { quote: string; large?: boolean }) {
  const paras = quote.split('\n\n')
  return (
    <blockquote
      className={`space-y-4 text-white/75 ${
        large ? 'text-[17px] md:text-lg leading-[1.8]' : 'text-[16px] leading-[1.7]'
      }`}
      style={{ textWrap: 'pretty' } as React.CSSProperties}
    >
      {paras.map((para, i) => (
        <p key={i}>
          {i === 0 && '\u201C'}
          {para}
          {i === paras.length - 1 && '\u201D'}
        </p>
      ))}
    </blockquote>
  )
}

export default function TestimonialsClient() {
  const [modalOpen, setModalOpen] = useState(false)
  const featured = testimonials.find((t) => t.featured)
  const rest = testimonials.filter((t) => !t.featured)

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

        {/* ── TESTIMONIALS ─────────────────────────────────────────── */}
        <section className="py-16 md:py-24 bg-[#F7F5F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {/* Taylor leads: his quote runs two paragraphs, several times the
                length of the others, so in the grid it would leave one very
                tall column beside two short ones. */}
            {featured && (
              <figure className={`${CARD} md:p-12`}>
                <div className="max-w-4xl w-full mx-auto flex flex-col gap-6">
                  <Person name={featured.name} role={featured.role} avatar={featured.avatar} />
                  <Quote quote={featured.quote} large />
                  <Stars />
                </div>
              </figure>
            )}

            {/* Video testimonial */}
            <figure className={`${CARD} md:p-12`}>
              <div className="max-w-[900px] w-full mx-auto flex flex-col gap-5">
                <Person
                  name="Alisha Crafton"
                  role="Founder & CEO, Crafton Equities, Inc."
                  avatar="/images/testimonials/avatar-alisha-crafton.png"
                />
                <p className="text-[clamp(19px,1.7vw,23px)] font-semibold leading-snug">
                  How Mike Walker Helps Founders Get Unstuck
                </p>
                <VideoTestimonial />
                <Stars />
              </div>
            </figure>

            {/* The rest */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((t) => (
                <figure key={t.name} className={CARD}>
                  <Person name={t.name} role={t.role} avatar={t.avatar} />
                  <Quote quote={t.quote} />
                  <Stars />
                </figure>
              ))}
            </div>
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

      <ContactModal isOpen={modalOpen} source="general" onClose={() => setModalOpen(false)} />
    </>
  )
}
