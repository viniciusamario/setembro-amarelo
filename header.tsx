"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Heart, Sun } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-yellow-50/95 via-background/95 to-yellow-50/95 backdrop-blur-sm border-b-2 border-yellow-200 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all duration-300 animate-yellow-pulse">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-300 rounded-full animate-ping opacity-75"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-foreground to-yellow-600 bg-clip-text text-transparent">
                Setembro Amarelo
              </h1>
              <p className="text-xs text-yellow-700 font-medium flex items-center gap-1">
                <Sun className="w-3 h-3" />
                Prevenção do suicídio
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            {[
              { label: "Início", id: "inicio" },
              { label: "Apoio", id: "apoio" },
              { label: "Histórias", id: "depoimentos" },
              { label: "Saúde", id: "saude-mental" },
              { label: "Contato", id: "contatos" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-muted-foreground hover:text-yellow-700 transition-all duration-300 font-semibold text-sm relative group px-3 py-2 rounded-lg hover:bg-yellow-100"
              >
                {item.label}
                <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full transition-all duration-300 group-hover:w-8"></span>
              </button>
            ))}
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-yellow-100 border border-yellow-200 rounded-lg"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5 text-yellow-700" /> : <Menu className="h-5 w-5 text-yellow-700" />}
          </Button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t-2 border-yellow-200 pt-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg mx-4 px-4">
            <div className="flex flex-col space-y-3">
              {[
                { label: "Início", id: "inicio" },
                { label: "Apoio", id: "apoio" },
                { label: "Histórias", id: "depoimentos" },
                { label: "Saúde", id: "saude-mental" },
                { label: "Contato", id: "contatos" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-yellow-800 hover:text-yellow-900 transition-colors font-semibold py-3 px-4 rounded-lg hover:bg-yellow-200 border border-transparent hover:border-yellow-300"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
