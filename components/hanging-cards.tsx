"use client"

import { useMemo, useRef, useState, useEffect } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

export default function HangingCard() {
  const [isVisible, setIsVisible] = useState(true)
  const [state] = useState({
    nombre: "Víctor Alejandro Pabón",
    rol: "Desarrollador Full Stack",
    empresa: "Portafolio Profesional",
    colorMarca: "#1e40af", // Updated to deep blue color
    ciudad: "Bucaramanga, Colombia",
    qrTexto: "https://github.com/victor-alejandro",
  })

  const imgDataUrl = "/victor-alejandro-pabon-headshot.png"

  const rotate = useMotionValue(0)
  const springRotate = useSpring(rotate, { stiffness: 60, damping: 6, mass: 0.8 })

  const cardRef = useRef(null)

  const [mx, setMx] = useState(0)
  const [my, setMy] = useState(0)
  const parallaxX = useTransform(springRotate, () => mx * 0.02)
  const parallaxY = useTransform(springRotate, () => my * 0.02)

  const autoKeyframes = useMemo(() => ({ rotateZ: [-1.4, 1.4, -1.0, 1.0, -0.6, 0.6, 0] }), [])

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

  const onMove = (e) => {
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

  // const QRPlaceholder = () => (
  //   <div
  //     className="w-16 h-16 bg-[length:8px_8px]"
  //     style={{
  //       backgroundImage: `linear-gradient(90deg, #af1e1eff 50%, transparent 50%), linear-gradient(#1e40af 50%, transparent 50%)`, // Updated QR colors to blue
  //       backgroundSize: "8px 8px",
  //       imageRendering: "pixelated",
  //     }}
  //     title={`QR: ${state.qrTexto}`}
  //   />
  // )
  const QRPlaceholder = () => (
    <img
      src="/qr.png"
      alt="QR Code"
      className="w-23 h-23 object-cover"
      title={`QR: ${state.qrTexto}`}
    />
  )

  return (
    <motion.div
      className="fixed top-0 right-4 z-40 hidden lg:block w-[380px] h-[500px]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ paddingTop: "2rem" }}
      animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 100 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div className="pointer-events-none select-none absolute left-1/2 top-0 -translate-x-1/2 z-10" aria-hidden>
        <div className="mx-auto h-4 w-4 rounded-full bg-gradient-to-br from-slate-200 to-slate-600 shadow-xl shadow-black/60" />
        <div className="mx-auto" style={{ width: 18 }}>
          <div
            className="h-24 w-full shadow-xl"
            style={{
              background: `linear-gradient(135deg, ${state.colorMarca}, ${state.colorMarca}dd, ${state.colorMarca})`,
              boxShadow:
                "inset 2px 0 6px rgba(0,0,0,0.4), inset -2px 0 6px rgba(255,255,255,0.15), 0 0 20px rgba(30, 64, 175, 0.3)",
            }}
          />
        </div>
      </div>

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
          <rect x="8" y="4" width="24" height="28" rx="6" fill="url(#metalClip)" filter="url(#metalShadow)" />
          <circle cx="20" cy="12" r="3" fill="#475569" />
          <circle cx="20" cy="12" r="1.5" fill="#94a3b8" />
        </svg>
      </div>

      <motion.div
        ref={cardRef}
        className="pointer-events-auto absolute left-1/2 top-[110px] -translate-x-1/2 origin-top rounded-2xl border border-slate-300/50 dark:border-slate-600/50 bg-white/98 dark:bg-slate-900/95 backdrop-blur-xl p-4 w-[340px]"
        style={{
          rotateZ: springRotate,
          x: parallaxX,
          y: parallaxY,
          boxShadow:
            "0 30px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(30, 64, 175, 0.1), 0 0 40px rgba(30, 64, 175, 0.1)",
        }}
        animate={autoKeyframes}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse", ease: "easeInOut" }}
        whileHover={{ rotateZ: 0, scale: 1.02, y: -5 }}
      >
        <div
          className="h-3 w-full rounded-t-xl mb-3"
          style={{ background: `linear-gradient(135deg, ${state.colorMarca}, ${state.colorMarca}dd, #3b82f6)` }}
        />

        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
              <img
                src={imgDataUrl || "/placeholder.svg"}
                alt={`Foto de ${state.nombre}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-lg font-semibold leading-tight text-slate-900 dark:text-slate-100 truncate">
              {state.nombre}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-300">{state.rol}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {state.empresa} — {state.ciudad}
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 text-[11px] text-slate-600 dark:text-slate-300">
          <div className="col-span-2 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-2">
            <div className="font-semibold text-[12px] mb-1">Contacto</div>
            <div className="space-y-0.5">
              <div>
                <span className="font-medium">Email:</span> alejandro.pabon@example.com
              </div>
              <div>
                <span className="font-medium">Web:</span> victoralex.dev
              </div>
              <div>
                <span className="font-medium">Tel:</span> +57 300 123 4567
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center border border-slate-300 dark:border-slate-700 rounded-xl">
            <QRPlaceholder />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
          <div>
            ID: DEV-{new Date().getFullYear()}-{String(new Date().getMonth() + 1).padStart(2, "0")}
          </div>
          <div className="flex gap-1 items-center">
            <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: state.colorMarca }} />
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-400" />
          </div>
        </div>

        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-4 rounded-full bg-gradient-to-b from-slate-100 to-slate-500 shadow-inner shadow-black/30" />
      </motion.div>
    </motion.div>
  )
}
