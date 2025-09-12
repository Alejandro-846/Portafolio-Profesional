"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, Globe, Smartphone } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const skills = [
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Frontend Development",
      description: "React, Angular, TypeScript, Tailwind CSS",
    },
    {
      icon: <Database className="h-8 w-8 text-accent" />,
      title: "Backend Development",
      description: "Node.js, Python, Express, PostgreSQL, MongoDB",
    },
    {
      icon: <Globe className="h-8 w-8 text-secondary" />,
      title: "Web Technologies",
      description: "REST APIs, GraphQL, WebSockets, AWS S3, Git",
    },
    {
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      title: "Mobile Development",
      description: "React Native, Flutter, Responsive Design",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="sobre-mi"
      className="py-20 bg-gradient-to-br from-card/30 via-muted/20 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-accent/20" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 ${isVisible ? "fade-in-up" : "opacity-0"}`}>
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Sobre mí
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8 glow-effect"></div>
          </div>

          <div
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16 ${isVisible ? "slide-in-left animate-delay-200" : "opacity-0"}`}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-xl transform rotate-6"></div>
              <img
                src="/placeholder-8378f.png"
                alt="Víctor Alejandro Pabón"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl relative z-10 border-2 border-primary/20 hover:border-accent/40 transition-all duration-500 hover:scale-105"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold font-heading bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                Desarrollador Web Full Stack Junior | Ingeniero en Telecomunicaciones              </h3>
              <p className="text-lg text-foreground/90 leading-relaxed">
                Con más de 3 años de experiencia en el sector TI, me especializo en el desarrollo de aplicaciones web modernas y 
                en la implementación de soluciones tecnológicas integrales. Mi perfil combina competencias en programación full stack 
                (JavaScript, Python, Node.js, Express, HTML, CSS, MySQL, MongoDB) 
                con conocimientos en infraestructura TI, seguridad informática y administración de redes, 
                lo que fortalece la calidad y seguridad de los proyectos que desarrollo.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed">
                Me destaco por mi capacidad de análisis, resolución de problemas y optimización de procesos, así como por mi enfoque en
                la aplicación de buenas prácticas de desarrollo y la adaptabilidad a nuevas tecnologías.
                Cuento con experiencia en integración de APIs, gestión de bases de datos y despliegues en la nube (AWS S3),
                lo que me permite diseñar e implementar soluciones digitales escalables, seguras y de alto impacto.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed">
                Residente de la ciudad de Bucaramanga, Colombia, participo en proyectos de alcance global,
                aportando compromiso, innovación y orientación a resultados.
              </p>
            </div>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${isVisible ? "fade-in-up animate-delay-400" : "opacity-0"}`}
          >
            {skills.map((skill, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 border-border/50 hover:border-primary/30 bg-card/50 backdrop-blur-sm hover:scale-105 hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="mb-4 flex justify-center relative z-10 transform group-hover:scale-110 transition-transform duration-300">
                    {skill.icon}
                  </div>
                  <h4 className="text-lg font-semibold font-heading mb-3 text-foreground relative z-10">
                    {skill.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed relative z-10">{skill.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
