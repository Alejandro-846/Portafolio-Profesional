"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

export default function ProjectsSection() {
  const [filter, setFilter] = useState("all")
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description:
        "Plataforma de comercio electrónico completa con panel de administración, gestión de inventario y pasarela de pagos integrada.",
      image: "/modern-ecommerce-interface.png",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
      category: "fullstack",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 2,
      title: "GameCampus",
      description:
        "El frontend de la Plataforma Avanzada de Creación de Héroes de Fantasía está diseñado con un enfoque interactivo, responsivo y temático, priorizando la experiencia del usuario y la inmersión en el mundo de Dungeons & Dragons.",
      image: "/DYD.png",
      technologies: ["HTML", "CSS", "JavaScript", ],
      category: "frontend",
      demoUrl: "https://alejandro-846.github.io/DYD/",
      githubUrl: "https://github.com/Alejandro-846/DYD",
    },
    {
      id: 3,
      title: "API REST Microservices",
      description:
        "Arquitectura de microservicios escalable con autenticación JWT, documentación automática y monitoreo en tiempo real.",
      image: "/placeholder-vinej.png",
      technologies: ["Python", "FastAPI", "Docker", "Redis"],
      category: "backend",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 4,
      title: "Mobile Banking App",
      description:
        "Aplicación móvil de banca digital con biometría, transferencias instantáneas y análisis de gastos personalizados.",
      image: "/mobile-banking-app.png",
      technologies: ["React Native", "Firebase", "Biometrics", "Charts"],
      category: "mobile",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 5,
      title: "Real Estate Platform",
      description:
        "Plataforma inmobiliaria con búsqueda avanzada, tours virtuales 360° y sistema de citas automatizado.",
      image: "/real-estate-platform.png",
      technologies: ["Vue.js", "Laravel", "MySQL", "Maps API"],
      category: "fullstack",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 6,
      title: "Analytics Dashboard",
      description:
        "Dashboard de análisis de datos en tiempo real con visualizaciones interactivas y reportes automatizados.",
      image: "/analytics-dashboard.png",
      technologies: ["React", "D3.js", "Python", "MongoDB"],
      category: "frontend",
      demoUrl: "#",
      githubUrl: "#",
    },
  ]

  const categories = [
    { id: "all", label: "Todos" },
    { id: "fullstack", label: "Full Stack" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "mobile", label: "Mobile" },
  ]

  const filteredProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter)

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
      id="proyectos"
      className="py-20 bg-gradient-to-br from-background via-muted/10 to-card/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 ${isVisible ? "fade-in-up" : "opacity-0"}`}>
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Proyectos Destacados
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8 glow-effect"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Una selección de mis trabajos más recientes que demuestran mi experiencia en diferentes tecnologías y
              sectores.
            </p>
          </div>

          <div
            className={`flex flex-wrap justify-center gap-4 mb-12 ${isVisible ? "slide-in-left animate-delay-200" : "opacity-0"}`}
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={filter === category.id ? "default" : "outline"}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-2 transition-all duration-300 ${
                  filter === category.id
                    ? "bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary glow-effect"
                    : "border-2 pulse-border hover:bg-primary/10 hover:scale-105"
                }`}
              >
                {category.label}
              </Button>
            ))}
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${isVisible ? "fade-in-up animate-delay-400" : "opacity-0"}`}
          >
            {filteredProjects.map((project, index) => (
              <Card
                key={project.id}
                className="group hover:shadow-2xl transition-all duration-500 border-border/50 hover:border-primary/30 overflow-hidden bg-card/50 backdrop-blur-sm hover:scale-105 hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={
                      project.image || "/placeholder.svg?height=200&width=400&query=modern web application interface"
                    }
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/80 to-secondary/90 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100 glow-effect"
                      asChild
                    >
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-200 glow-effect"
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Código
                      </a>
                    </Button>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl font-heading text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="text-xs hover:bg-primary/20 transition-colors duration-300"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
