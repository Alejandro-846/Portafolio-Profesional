"use client"

import { Github, Linkedin, Mail, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div>
              <h3 className="text-xl font-bold font-heading text-foreground mb-4">Víctor Alejandro Pabón</h3>
              <p className="text-muted-foreground mb-4">
                Desarrollador Full Stack especializado en crear experiencias digitales excepcionales.
              </p>
              <div className="flex gap-4">
                <Button variant="outline" size="icon" asChild>
                  <a href="https://github.com/Alejandro-846" target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <a href="https://www.linkedin.com/in/victor-alejandro-pab%C3%B3n-villamizar-36294b203/" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <a href="mailto:vpabon27.a@gmail.com">
                    <Mail className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold font-heading text-foreground mb-4">Enlaces rápidos</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Inicio
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => document.getElementById("sobre-mi")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Sobre mí
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Proyectos
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Contacto
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold font-heading text-foreground mb-4">Contacto</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>Bucaramanga, Colombia</p>
                <p>vpabon27.a@gmail.com</p>
                <p>+57 320 855 8088</p>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-muted-foreground flex items-center justify-center gap-2">
              © 2025 Víctor Alejandro Pabón. Hecho con
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              en Colombia
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
