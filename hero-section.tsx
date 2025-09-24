"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Phone, Heart } from "lucide-react"

export function HeroSection() {
  const scrollToSupport = () => {
    const element = document.getElementById("apoio")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-50 via-background to-yellow-100"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="yellow-particle yellow-particle-1 w-2 h-2 top-1/4 left-1/4"></div>
        <div className="yellow-particle yellow-particle-2 w-1 h-1 top-1/3 right-1/3"></div>
        <div className="yellow-particle yellow-particle-3 w-3 h-3 bottom-1/3 left-1/2"></div>
        <div className="yellow-particle yellow-particle-1 w-1 h-1 top-2/3 right-1/4"></div>
        <div className="yellow-particle yellow-particle-2 w-2 h-2 top-1/6 left-3/4"></div>
        <div className="yellow-particle yellow-particle-3 w-1.5 h-1.5 bottom-1/4 right-1/2"></div>
        <div className="yellow-particle yellow-particle-1 w-2.5 h-2.5 top-1/2 left-1/6"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-6 py-3 rounded-lg text-sm font-medium mb-8 border border-yellow-200 animate-fade-in-up">
              Setembro Amarelo 2024
            </div>

            <h1 className="hero-title mb-6 text-balance animate-fade-in-up animate-delay-200">
              <span className="block text-foreground">Sua vida</span>
              <span className="block text-primary">tem valor</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8 animate-fade-in-up animate-delay-300">
              Você não está sozinho. Sua história ainda está sendo escrita, e há pessoas prontas para ajudar.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-up animate-delay-400">
            <Button
              size="lg"
              className="yellow-button px-10 py-4 text-lg font-medium rounded-lg group"
              onClick={scrollToSupport}
            >
              <Heart className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110" />
              Encontrar Apoio
            </Button>
            <Button
              size="lg"
              className="px-10 py-4 text-lg font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 transition-all duration-300 hover:scale-105 hover:shadow-lg group"
              onClick={() => window.open("tel:188", "_self")}
            >
              <Phone className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-12" />
              Emergência: 188
            </Button>
          </div>

          <div className="opacity-60 animate-fade-in-up animate-delay-500">
            <div
              className="bg-yellow-200 p-2 rounded-full inline-block animate-gentle-bounce hover:bg-yellow-300 transition-colors duration-300 cursor-pointer"
              onClick={scrollToSupport}
            >
              <ArrowDown className="w-5 h-5 text-yellow-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
