import { motion } from 'framer-motion'
import myImg from '../assets/myimg.png'

const stats = [
  { value: '4+', label: 'Years Exp.' },
  { value: '6+', label: 'Projects' },
  { value: '10+', label: 'Technologies' },
]

export default function About() {
  return (
    <section id="about" className="py-16 md:py-20 bg-[#0a0a12] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 md:mb-14"
        >
          <p className="text-indigo-400 text-xs font-bold tracking-[0.3em] uppercase mb-2">About Me</p>
          <h2 className="text-3xl md:text-5xl font-black text-white">Who I Am</h2>
        </motion.div>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center w-full"
          >
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-indigo-600/25 to-violet-600/15 rounded-2xl blur-xl" />
              <div className="relative w-56 h-64 sm:w-64 sm:h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 p-[1.5px] rounded-2xl bg-gradient-to-b from-white/20 via-indigo-500/40 to-violet-600/60">
                  <div className="w-full h-full rounded-2xl overflow-hidden bg-[#0d0d18]">
                    <img
                      src={myImg}
                      alt="Adarsh Kumar"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0d0d18]/80 to-transparent" />
                  </div>
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-2 -right-2 bg-indigo-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap"
              >
                🚀 Laravel Dev
              </motion.div>
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -top-2 -left-2 bg-[#1a1a2e] border border-white/10 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap"
              >
                💼 4+ Yrs Exp
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full"
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-3 leading-snug">
              PHP Laravel Developer
              <br />
              <span className="text-indigo-400">based in India</span>
            </h3>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-3">
              Passionate backend developer with hands-on experience building scalable web apps
              using PHP and Laravel — turning complex problems into clean, maintainable solutions.
            </p>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6">
              From RESTful APIs to full-stack apps, I focus on performance, security, and
              developer experience — always learning new technologies.
            </p>

            {/* Stats — inline row */}
            <div className="flex gap-4 mb-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex-1 bg-white/[0.03] border border-white/[0.07] rounded-xl p-3 text-center"
                >
                  <div className="text-xl sm:text-2xl font-black text-indigo-400">{stat.value}</div>
                  <div className="text-[11px] text-gray-500 mt-0.5 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Buttons — always row */}
            <div className="flex flex-row gap-3">
              <a
                href="#contact"
                className="flex-1 text-center px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 text-sm"
              >
                Let's Talk →
              </a>
              <a
                href="/adarsh_laravel_developer.pdf"
                download="adarsh_laravel_developer.pdf"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-xl transition-all duration-200 text-sm"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
