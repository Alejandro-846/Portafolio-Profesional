"use client"
import { Button } from "@/components/ui/button"
import { Download, Github, Linkedin, Mail } from "lucide-react"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function HeroSection() {
  const [particles, setParticles] = useState<
    Array<{
      id: number
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
      connections: number[]
    }>
  >([])

  useEffect(() => {
    const particleCount = 30
    const particleArray = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      size: Math.random() * 2.5 + 1,
      opacity: Math.random() * 0.3 + 0.1,
      connections: [],
    }))

    setParticles(particleArray)

    const animateParticles = () => {
      setParticles((prev) =>
        prev.map((particle) => {
          const newX = particle.x + particle.vx
          const newY = particle.y + particle.vy
          let newVx = particle.vx
          let newVy = particle.vy

          if (newX <= 0 || newX >= window.innerWidth) newVx = -newVx
          if (newY <= 0 || newY >= window.innerHeight) newVy = -newVy

          return {
            ...particle,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
          }
        }),
      )
    }

    const interval = setInterval(animateParticles, 50)
    return () => clearInterval(interval)
  }, [])

  const getConnections = (particles: typeof particles) => {
    const connections: Array<{
      x1: number
      y1: number
      x2: number
      y2: number
      opacity: number
    }> = []

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 250) {
          const opacity = Math.max(0, (250 - distance) / 250) * 0.9
          connections.push({
            x1: particles[i].x,
            y1: particles[i].y,
            x2: particles[j].x,
            y2: particles[j].y,
            opacity,
          })
        }
      }
    }
    return connections
  }

  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-start relative overflow-hidden bg-black pt-20" // Cambiado justify-center por justify-start
    >
      <div className="network-particles-container">
        <svg className="absolute inset-0 w-full h-full">
          {getConnections(particles).map((connection, index) => (
            <line
              key={index}
              x1={connection.x1}
              y1={connection.y1}
              x2={connection.x2}
              y2={connection.y2}
              stroke="#1e40af"
              strokeWidth="0.9"
              opacity={connection.opacity}
              className="network-line"
            />
          ))}
        </svg>
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="network-particle"
            style={{
              left: `${particle.x}px`,
              top: `${particle.y}px`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: "#3b82f6",
              opacity: particle.opacity,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-transparent to-blue-900/10" />
      
      {/* Contenedor principal modificado para alinear a la izquierda */}
      <div className="container mx-auto px-4 text-left relative z-10"> {/* Cambiado text-center por text-left */}
        <div className="max-w-4xl"> {/* Eliminado mx-auto para quitar el centrado */}
          <motion.h1
            className="text-4xl md:text-7xl font-bold font-heading mb-6 text-shimmer-v2"
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            whileHover={{ scale: 1.05 }}
            style={{
              filter: "drop-shadow(0 0 20px rgba(30, 64, 175, 0.3))",
            }}
          >
            Hola, soy Víctor
            <br />
            Alejandro Pabón
          </motion.h1>
          <motion.h2
            className="text-xl md:text-3xl text-slate-300 mb-8 font-medium"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            Desarrollador Full Stack
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-slate-200 mb-12 max-w-2xl leading-relaxed" // Eliminado mx-auto
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          >
            Especializado en crear experiencias digitales excepcionales con tecnologías modernas. Transformo ideas en soluciones web innovadoras y escalables.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-start items-start mb-12" // Cambiado justify-center por justify-start
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
          >
            <motion.div whileHover={{ scale: 1.05, y: -5 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-600 hover:to-blue-800 text-white px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 sophisticated-glow-v2"
                asChild
              >
                <a href="/CV_Desarrollador_Victor_Pabon.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Descargar CV
                </a>
              </Button>
            </motion.div>
            <div className="flex gap-4">
              {[
                { icon: Github, href: "https://github.com/Alejandro-846", color: "blue" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/victor-alejandro-pab%C3%B3n-villamizar-36294b203/", color: "blue" },
                { icon: Mail, href: "mailto:vpabon27.a@gmail.com", color: "blue" },
              ].map((social, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                >
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-2 border-blue-700/50 hover:bg-blue-700/20 hover:border-blue-600 transition-all duration-300 bg-black/30 backdrop-blur-sm"
                    asChild
                  >
                    <a href={social.href} target="_blank" rel="noopener noreferrer">
                      <social.icon className="h-5 w-5" />
                    </a>
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl" // Eliminado mx-auto
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          >
            {[
              { number: "3+", label: "Años de experiencia", color: "from-blue-600 to-blue-800" },
              { number: "50+", label: "Proyectos completados", color: "from-blue-700 to-blue-900" },
              { number: "100%", label: "Clientes satisfechos", color: "from-blue-800 to-blue-950" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-6 rounded-xl bg-black/40 backdrop-blur-sm border border-slate-700/50 hover:border-blue-600/50 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -10, boxShadow: "0 20px 40px rgba(30, 64, 175, 0.2)" }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.2 }}
              >
                <div className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.number}
                </div>
                <div className="text-slate-300">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}