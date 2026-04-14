import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'

const categoryConfig: Record<string, { gradient: string; border: string; text: string }> = {
  Backend:    { gradient: 'from-violet-500/15 to-indigo-500/15', border: 'border-indigo-500/30', text: 'text-indigo-400' },
  Frontend:   { gradient: 'from-cyan-500/15 to-blue-500/15',     border: 'border-cyan-500/30',   text: 'text-cyan-400' },
  Database:   { gradient: 'from-green-500/15 to-emerald-500/15', border: 'border-green-500/30',  text: 'text-green-400' },
  Tools:      { gradient: 'from-orange-500/15 to-amber-500/15',  border: 'border-orange-500/30', text: 'text-orange-400' },
  'AI Tools': { gradient: 'from-pink-500/15 to-rose-500/15',     border: 'border-pink-500/30',   text: 'text-pink-400' },
}

const topRow = ['Backend', 'Frontend', 'Database']
const bottomRow = ['Tools', 'AI Tools']

export default function Skills() {
  const allSkills = skills as Record<string, { name: string; icon: string }[]>

  return (
    <section id="skills" className="py-24 bg-[#0f0f0f]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">What I Know</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Skills & Technologies</h2>
        </motion.div>

        {/* Row 1 — Backend, Frontend, Database */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
          {topRow.map((category, catIdx) => {
            const cfg = categoryConfig[category]
            const items = allSkills[category] ?? []
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                className={`bg-gradient-to-br ${cfg.gradient} border ${cfg.border} rounded-2xl p-6`}
              >
                <h3 className={`text-xs font-bold tracking-widest uppercase mb-4 ${cfg.text}`}>
                  {category}
                </h3>
                <div className="flex flex-col gap-2.5">
                  {items.map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: catIdx * 0.1 + i * 0.05 }}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-xl px-4 py-2.5 transition-colors cursor-default"
                    >
                      <span className="text-lg">{skill.icon}</span>
                      <span className="text-gray-200 font-medium text-sm">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Row 2 — Tools, AI Tools — centered */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
          {bottomRow.map((category, catIdx) => {
            const cfg = categoryConfig[category]
            const items = allSkills[category] ?? []
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (catIdx + 3) * 0.1 }}
                className={`bg-gradient-to-br ${cfg.gradient} border ${cfg.border} rounded-2xl p-6`}
              >
                <h3 className={`text-xs font-bold tracking-widest uppercase mb-4 ${cfg.text}`}>
                  {category}
                </h3>
                <div className="flex flex-col gap-2.5">
                  {items.map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (catIdx + 3) * 0.1 + i * 0.05 }}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-xl px-4 py-2.5 transition-colors cursor-default"
                    >
                      <span className="text-lg">{skill.icon}</span>
                      <span className="text-gray-200 font-medium text-sm">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
