"use client"

import { useMemo, useRef, useState, useEffect } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

export default function HangingCard() {
  const [isVisible, setIsVisible] = useState(true)

  const rotate = useMotionValue(0)
  const springRotate = useSpring(rotate, { stiffness: 60, damping: 6, mass: 0.8 })

  const cardRef = useRef(null)

  const [mx, setMx] = useState(0)
  const [my, setMy] = useState(0)
  const parallaxX = useTransform(springRotate, () => mx * 0.02)
  const parallaxY = useTransform(springRotate, () => my * 0.02)

  // animación de balanceo
  const autoKeyframes = useMemo(() => ({
    rotateZ: [-1.4, 1.4, -1.0, 1.0, -0.6, 0.6, 0],
    y: [0, -6, 0, 6, 0], // efecto flotante extra
  }), [])

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById("sobre-mi")
      if (aboutSection) {
        const rect = aboutSection.getBoundingClientRect()
        const isAboutVisible = rect.top <= window.innerHeight * 0.5
        setIsVisible(!isAboutVisible)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const onMove = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window
    const x = (e.clientX - innerWidth / 2) / (innerWidth / 2)
    const y = (e.clientY - innerHeight / 2) / (innerHeight / 2)
    setMx(x * 100)
    setMy(y * 100)
    rotate.set(x * 2)
  }

  const onLeave = () => {
    setMx(0)
    setMy(0)
    rotate.set(0)
  }

  return (
    <motion.div
      className="fixed top-0 right-8 z-40 hidden lg:block w-[620px] h-[800px]" // Cambiado de right-4 a right-8
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ paddingTop: "2rem" }}
      animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 100 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {/* cuerda */}
      <div
        className="pointer-events-none select-none absolute left-1/2 top-0 -translate-x-1/2 z-10"
        aria-hidden
      >
        <div className="mx-auto h-4 w-4 rounded-full bg-gradient-to-br from-slate-200 to-slate-600 shadow-xl shadow-black/60" />
        <div className="mx-auto" style={{ width: 18 }}>
          <div
            className="h-24 w-full shadow-xl"
            style={{
              background: `linear-gradient(135deg, #1e40af, #1e40afdd, #1e40af)`,
              boxShadow:
                "inset 2px 0 6px rgba(0,0,0,0.4), inset -2px 0 6px rgba(255,255,255,0.15), 0 0 20px rgba(30, 64, 175, 0.3)",
            }}
          />
        </div>
      </div>

      {/* clip metálico */}
      <div className="absolute left-1/2 top-[88px] -translate-x-1/2 z-10" aria-hidden>
        <svg width="40" height="40" viewBox="0 0 40 40" className="drop-shadow-xl">
          <defs>
            <linearGradient id="metalClip" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="25%" stopColor="#e2e8f0" />
              <stop offset="50%" stopColor="#cbd5e1" />
              <stop offset="75%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
            <filter id="metalShadow">
              <feDropShadow dx="3" dy="3" stdDeviation="3" floodOpacity="0.4" />
            </filter>
          </defs>
          <rect
            x="8"
            y="4"
            width="24"
            height="28"
            rx="6"
            fill="url(#metalClip)"
            filter="url(#metalShadow)"
          />
          <circle cx="20" cy="12" r="3" fill="#475569" />
          <circle cx="20" cy="12" r="1.5" fill="#94a3b8" />
        </svg>
      </div>

      {/* carnet como imagen completa */}
      <motion.div
        ref={cardRef}
        className="pointer-events-auto absolute left-1/2 top-[110px] -translate-x-1/2 origin-top rounded-2xl overflow-hidden"
        style={{
          rotateZ: springRotate,
          x: parallaxX,
          y: parallaxY,
          boxShadow:
            "0 30px 60px rgba(0, 0, 0, 0.3), 0 0 20px rgba(30, 64, 175, 0.4), inset 0 0 25px rgba(255,255,255,0.08)",
        }}
        animate={autoKeyframes}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        whileHover={{ rotateZ: 0, scale: 1.04, y: -10 }}
      >
        <img
          src="/ID-Card.png"
          alt="Carnet Víctor Alejandro Pabón"
          className="w-full h-auto object-cover"
        />

        {/* Glow dinámico extra */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none animate-pulse"
          style={{
            boxShadow: "0 0 40px rgba(30,64,175,0.4), 0 0 80px rgba(59,130,246,0.3)"
          }}
        />
      </motion.div>
    </motion.div>
  )
}
