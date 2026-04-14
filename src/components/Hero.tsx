import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect } from 'react'
import { useTypingEffect } from '../hooks/useTypingEffect'
import profileImg from '../assets/profile.png'

const roles = ['PHP Laravel Developer', 'Backend Developer', 'API Developer', 'Full Stack Developer']

export default function Hero() {
  const typed = useTypingEffect(roles)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateY = useTransform(mouseX, [-600, 600], [-14, 14])
  const rotateX = useTransform(mouseY, [-400, 400], [8, -8])
  const springY = useSpring(rotateY, { stiffness: 60, damping: 18 })
  const springX = useSpring(rotateX, { stiffness: 60, damping: 18 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2)
      mouseY.set(e.clientY - window.innerHeight / 2)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mouseX, mouseY])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#080810]">

      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-10%] right-[5%] w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-indigo-600 rounded-full blur-[80px] md:blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-[-10%] left-[5%] w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-violet-700 rounded-full blur-[80px] md:blur-[120px]"
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-16 flex flex-col lg:flex-row items-center gap-10 lg:gap-12">

        {/* ── Image — top on mobile ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex-shrink-0 flex justify-center w-full lg:w-auto lg:order-2"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            style={{ rotateY: springY, rotateX: springX, transformStyle: 'preserve-3d' }}
            className="relative"
          >
            {/* Glow */}
            <motion.div
              animate={{ opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-indigo-500/30 via-violet-500/20 to-pink-500/30 blur-xl"
              style={{ transform: 'translateZ(-40px)' }}
            />

            {/* Card — smaller on mobile */}
            <div className="relative w-[220px] h-[300px] sm:w-[260px] sm:h-[360px] md:w-[300px] md:h-[420px] rounded-[2rem] overflow-hidden">
              <div className="absolute inset-0 rounded-[2rem] p-[1.5px] bg-gradient-to-b from-white/30 via-indigo-500/50 to-violet-600/80">
                <div className="w-full h-full rounded-[2rem] overflow-hidden bg-[#0d0d18]">
                  <img
                    src={profileImg}
                    alt="Adarsh Kumar"
                    className="w-full h-full object-cover object-top scale-105"
                    style={{ filter: 'contrast(1.05) saturate(1.1)' }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0d0d18] via-[#0d0d18]/60 to-transparent" />
                </div>
              </div>

              {/* Shine sweep */}
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
                className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none z-10"
              />

              {/* Name tag */}
              <div className="absolute bottom-3 left-3 right-3 z-20">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2">
                  <p className="text-white font-bold text-xs">Adarsh Kumar</p>
                  <p className="text-indigo-400 text-[10px] mt-0.5">PHP Laravel Developer</p>
                </div>
              </div>
            </div>

            {/* Floating chips — tucked in on mobile */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-3 -right-3 sm:-top-4 sm:-right-5 px-2.5 py-1 bg-emerald-500/90 backdrop-blur-sm rounded-full text-white text-[10px] sm:text-xs font-bold shadow-lg shadow-emerald-500/30 whitespace-nowrap"
            >
              ✦ Open to work
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-3 -left-3 sm:-bottom-3 sm:-left-5 px-2.5 py-1 bg-indigo-600/90 backdrop-blur-sm rounded-full text-white text-[10px] sm:text-xs font-bold shadow-lg shadow-indigo-500/30 whitespace-nowrap"
            >
              ⚡ Laravel Expert
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ── Text ── */}
        <div className="flex-1 text-center lg:text-left lg:order-1">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs sm:text-sm text-gray-300 mb-6 backdrop-blur-sm"
          >
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_6px_#34d399]" />
            Available for new projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black text-white mb-4 leading-[1.05] tracking-tight"
          >
            Hi, I'm{' '}
            <span className="relative inline-block bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
              Adarsh
              <motion.span
                className="absolute -bottom-1 left-0 h-[3px] bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.8, delay: 0.9 }}
              />
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex items-center gap-2 justify-center lg:justify-start text-base sm:text-lg md:text-xl text-gray-300 mb-5 h-8"
          >
            <span className="text-indigo-400 font-semibold">{typed}</span>
            <span className="w-0.5 h-5 bg-indigo-400 animate-pulse rounded-full" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-gray-400 text-sm sm:text-base md:text-lg max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
          >
            I build robust backend systems and high-performance web applications with clean, scalable architecture—transforming ideas into reliable, production-ready products.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10"
          >
            <a
              href="#projects"
              className="group relative px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5 text-sm"
            >
              <span className="relative z-10">View Projects →</span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm text-sm"
            >
              Contact Me
            </a>
            <a
              href="/adarsh_laravel_developer.pdf"
              download="adarsh_laravel_developer.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/40 text-white font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Resume
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex gap-6 sm:gap-8 justify-center lg:justify-start"
          >
            {[['4+', 'Years Exp.'], ['6+', 'Projects'], ['10+', 'Technologies']].map(([val, label]) => (
              <div key={label} className="text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-black text-white">{val}</div>
                <div className="text-xs text-gray-500 mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue — hide on small screens */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-gray-600"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 border border-gray-700 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-gray-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
