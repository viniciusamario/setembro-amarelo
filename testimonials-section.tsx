"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Quote, Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      text: "Eu sei que não é fácil, mas pedir ajuda foi o melhor que fiz. Hoje, sou mais forte.",
      author: "Maria S.",
      role: "Sobrevivente",
    },
    {
      text: "A escuridão pode parecer constante, mas a luz sempre aparece. Não tenha vergonha de procurar ajuda.",
      author: "João P.",
      role: "Em recuperação",
    },
    {
      text: "O CVV me salvou. Ter alguém para conversar fez toda a diferença na minha vida.",
      author: "Ana L.",
      role: "Voluntária",
    },
  ]

  const motivationalQuotes = [
    "Você é mais forte do que imagina.",
    "Cada dia é uma oportunidade de recomeço.",
    "Sua vida tem valor e significado.",
    "Não há vergonha em pedir ajuda.",
  ]

  return (
    <section id="depoimentos" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Histórias de Esperança</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Pessoas reais que encontraram força para continuar e querem compartilhar sua jornada.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card hover:shadow-lg transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-primary mb-4" />
                  <p className="text-foreground text-lg leading-relaxed mb-4 text-pretty">"{testimonial.text}"</p>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-primary fill-current" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Motivational Quotes */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">Palavras de Força</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {motivationalQuotes.map((quote, index) => (
              <div
                key={index}
                className="bg-primary/10 border-l-4 border-primary p-6 rounded-lg hover:bg-primary/20 transition-colors duration-300"
              >
                <p className="text-xl font-semibold text-foreground text-center text-balance">{quote}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
