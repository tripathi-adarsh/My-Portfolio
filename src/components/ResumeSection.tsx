import { motion } from 'framer-motion'

export default function ResumeSection() {
  return (
    <section id="resume" className="py-16 md:py-20 bg-[#0a0a12]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="text-indigo-400 text-xs font-bold tracking-[0.3em] uppercase mb-2">My Resume</p>
          <h2 className="text-3xl md:text-5xl font-black text-white">Resume</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#111] shadow-2xl shadow-indigo-500/10"
        >
          {/* PDF preview — desktop only via iframe, mobile gets fallback card */}
          <div className="relative w-full overflow-hidden">

            {/* Desktop: iframe preview */}
            <div className="hidden md:block relative h-[520px]">
              <iframe
                src="/adarsh_laravel_developer.pdf#toolbar=0&navpanes=0&scrollbar=0"
                className="w-full h-[800px]"
                title="Adarsh Kumar Resume"
                style={{ border: 'none', marginTop: '-1px' }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#111] via-[#111]/80 to-transparent pointer-events-none" />
            </div>

            {/* Mobile: clean preview card */}
            <div className="md:hidden flex flex-col items-center justify-center gap-6 px-6 py-10">
              {/* PDF icon */}
              <div className="w-20 h-20 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
                <svg className="w-10 h-10 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-lg">Adarsh Kumar</p>
                <p className="text-indigo-400 text-sm mt-1">Senior Laravel Developer</p>
                <p className="text-gray-500 text-xs mt-2">adarsh_laravel_developer.pdf</p>
              </div>
              {/* Quick highlights */}
              <div className="w-full grid grid-cols-3 gap-3 text-center">
                {[['4+', 'Years Exp'], ['40+', 'REST APIs'], ['10+', 'Technologies']].map(([val, label]) => (
                  <div key={label} className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3">
                    <div className="text-indigo-400 font-black text-lg">{val}</div>
                    <div className="text-gray-500 text-[10px] mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col w-full gap-3">
                <a
                  href="/adarsh_laravel_developer.pdf"
                  download="adarsh_laravel_developer.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 text-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download PDF
                </a>
                <a
                  href="/adarsh_laravel_developer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-xl transition-all duration-200 text-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  View in Browser
                </a>
              </div>
            </div>
          </div>

          {/* Download bar — desktop only */}
          <div className="hidden md:flex px-6 py-5 bg-[#111] border-t border-white/5 flex-row items-center justify-between gap-4">
            <div>
              <p className="text-white font-semibold text-sm">Adarsh Kumar — Laravel Developer</p>
              <p className="text-gray-500 text-xs mt-0.5">PDF • Ready to download</p>
            </div>
            <a
              href="/adarsh_laravel_developer.pdf"
              download="adarsh_laravel_developer.pdf"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 text-sm whitespace-nowrap"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PDF
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
