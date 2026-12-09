import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ChapterSeal, MarginNote, ParallaxImage } from './primitives.jsx'
import { manifesto } from '../data/content.js'

/**
 * Chapter 01 — the reading light.
 * The manifesto lives on glass: every word is illumined by your scroll,
 * and nothing about the surface fights the letters.
 */

const DIM = '#55524a'
const LIT = '#F2EEE6'
const GOLD = '#D4AF67'
const GOLD_DIM = '#6b5a33'

function ReadingWord({ progress, start, end, gold, children }) {
  const reduced = useReducedMotion()
  const color = useTransform(progress, [start, end], gold ? [GOLD_DIM, GOLD] : [DIM, LIT])
  return (
    <motion.span
      style={reduced ? undefined : { color }}
      className={`mr-[0.26em] inline-block ${gold ? 'text-aurum' : 'text-ivory'}`}
    >
      {children}{' '}
    </motion.span>
  )
}

export default function Manifesto() {
  const sectionRef = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const footOpacity = useTransform(scrollYProgress, [0.84, 0.98], [0, 1])

  const lines = manifesto.map((line) => line.split(' '))
  const total = lines.reduce((sum, words) => sum + words.length, 0)
  let cursor = 0

  return (
    <section id="house" ref={sectionRef} className="relative min-h-[240svh]">
      <div className="sticky top-0 flex min-h-svh items-center overflow-hidden">
        <ParallaxImage
          src="/images/manifesto.jpg"
          alt=""
          className="absolute inset-0"
          strength={5}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-ink/72" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/35 to-ink/80" />

        <MarginNote side="left">CH. 01 — The House</MarginNote>

        <div className="relative z-10 w-full">
          <div className="cast px-6 py-16 text-center sm:px-12 sm:py-20 lg:px-24">
            <ChapterSeal num="01" label="The House" className="justify-center" />

            <div className="mt-12 space-y-5 sm:space-y-6">
              {lines.map((words, lineIndex) => (
                <p
                  key={manifesto[lineIndex]}
                  className={`display text-[clamp(1.55rem,4.4vw,3.2rem)] ${
                    lineIndex === manifesto.length - 1 ? '' : 'text-ivory'
                  }`}
                >
                  {words.map((word) => {
                    const index = cursor
                    cursor += 1
                    const start = (index / total) * 0.78
                    const end = Math.min(start + 0.16, 1)
                    const gold = lineIndex === manifesto.length - 1
                    return (
                      <ReadingWord
                        key={`${word}-${index}`}
                        progress={scrollYProgress}
                        start={start}
                        end={end}
                        gold={gold}
                      >
                        {word}
                      </ReadingWord>
                    )
                  })}
                </p>
              ))}
            </div>

            <motion.div
              className="mx-auto mt-14 max-w-md"
              style={reduced ? undefined : { opacity: footOpacity }}
            >
              <div className="hairline mx-auto mb-7 h-px w-24 opacity-70" />
              <p className="text-sm leading-[1.9] text-ivory-dim">
                VENO Holdings is the parent — the keeper of standards, capital, and
                patience. The work itself lives in five companies, each with its own
                name, its own team, and its own door to the world.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
