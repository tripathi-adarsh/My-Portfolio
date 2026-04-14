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
          {/* PDF preview — half height with fade */}
          <div className="relative w-full h-[420px] sm:h-[520px] overflow-hidden">
            <iframe
              src="/adarsh_laravel_developer.pdf#toolbar=0&navpanes=0&scrollbar=0"
              className="w-full h-[700px] sm:h-[800px]"
              title="Adarsh Kumar Resume"
              style={{ border: 'none', marginTop: '-1px' }}
            />
            {/* Bottom fade overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#111] via-[#111]/80 to-transparent pointer-events-none" />
          </div>

          {/* Download bar */}
          <div className="px-6 py-5 bg-[#111] border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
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
