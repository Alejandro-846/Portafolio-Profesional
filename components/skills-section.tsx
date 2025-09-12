"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts"

interface SkillCategory {
  name: string
  data: Array<{
    skill: string
    level: number
  }>
  color: string
}

const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    color: "#1e40af",
    data: [
      { skill: "JavaScript", level: 95 },
      { skill: "TypeScript", level: 90 },
      { skill: "React", level: 92 },
      { skill: "Vue", level: 85 },
      { skill: "Angular", level: 78 },
      { skill: "HTML/CSS", level: 98 },
    ],
  },
  {
    name: "Backend",
    color: "#02692aff",
    data: [
      { skill: "Node.js", level: 95 },
      { skill: "Python", level: 98 },
      { skill: "Java", level: 75 },
      { skill: "Express", level: 85 },
      { skill: "Docker", level: 75 },
      { skill: "REST API", level: 90 },
    ],
  },
  {
    name: "Mobile",
    color: "#b9071fc9",
    data: [
      { skill: "React Native", level: 85 },
      { skill: "Flutter", level: 65 },
      { skill: " Design", level: 60 },
    ],
  },
  {
    name: "Bases de Datos",
    color: "#acdb00ff",
    data: [
      { skill: "MongoDB", level: 98 },
      { skill: "PostgreSQL", level: 65 },
      { skill: "MySQL", level: 85 },
      { skill: "Oracle", level: 60 },
    ],
  },
  {
    name: "DevOps",
    color: "#8404acff",
    data: [
      { skill: "Git", level: 88 },
      { skill: "AWS", level: 82 },
      { skill: "Docker", level: 75 },
      { skill: "CI/CD", level: 80 },
      { skill: "Linux", level: 90 },
    ],
  },
]

export default function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section id="skills" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-transparent to-blue-900/10" />

      <div className="absolute inset-0 opacity-30">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-shimmer-v2">Habilidades Técnicas</h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Experiencia y dominio en tecnologías modernas de desarrollo
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {skillCategories.map((category, index) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(index)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === index
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                  : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/50"
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="relative w-96 h-96">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-blue-600/20 rounded-full blur-xl" />
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillCategories[activeCategory].data}>
                  <PolarGrid stroke="rgba(59, 130, 246, 0.3)" strokeWidth={1} />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: "#f8fafc", fontSize: 12 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "#94a3b8", fontSize: 10 }} />
                  <Radar
                    name="Nivel"
                    dataKey="level"
                    stroke={skillCategories[activeCategory].color}
                    fill={skillCategories[activeCategory].color}
                    fillOpacity={0.3}
                    strokeWidth={2}
                    dot={{ fill: skillCategories[activeCategory].color, strokeWidth: 2, r: 4 }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-blue-400 mb-6">{skillCategories[activeCategory].name}</h3>
            {skillCategories[activeCategory].data.map((skill, index) => (
              <motion.div
                key={skill.skill}
                className="bg-slate-900/30 backdrop-blur-sm border border-slate-700/30 rounded-xl p-4 hover:border-blue-500/50 transition-all duration-300"
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-slate-200">{skill.skill}</span>
                  <span className="text-sm text-blue-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-800/50 rounded-full h-2">
                  <motion.div
                    className="h-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-400"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
