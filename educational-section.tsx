"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Brain, Heart, Users, Activity, BookOpen, Lightbulb } from "lucide-react"

export function EducationalSection() {
  const mentalHealthTips = [
    {
      title: "Sinais de Alerta",
      description: "Aprenda a identificar quando você ou alguém próximo pode estar precisando de ajuda.",
      icon: Brain,
      tips: [
        "Mudanças súbitas de humor",
        "Isolamento social prolongado",
        "Perda de interesse em atividades",
        "Alterações no sono ou apetite",
      ],
      color: "bg-red-100 text-red-600",
    },
    {
      title: "Cuidados Diários",
      description: "Estratégias simples para manter sua saúde mental em dia.",
      icon: Heart,
      tips: [
        "Pratique exercícios regularmente",
        "Mantenha uma rotina de sono",
        "Alimente-se de forma equilibrada",
        "Reserve tempo para relaxar",
      ],
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Rede de Apoio",
      description: "A importância de manter conexões sociais saudáveis.",
      icon: Users,
      tips: [
        "Converse com amigos e família",
        "Participe de grupos de interesse",
        "Não hesite em pedir ajuda",
        "Ofereça apoio a outros também",
      ],
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Atividades Terapêuticas",
      description: "Práticas que podem ajudar no bem-estar emocional.",
      icon: Activity,
      tips: ["Meditação e mindfulness", "Atividades criativas", "Contato com a natureza", "Exercícios de respiração"],
      color: "bg-purple-100 text-purple-600",
    },
  ]

  const resources = [
    {
      title: "Cartilha de Prevenção",
      description: "Guia completo sobre prevenção ao suicídio",
      icon: BookOpen,
      link: "#",
    },
    {
      title: "Primeiros Socorros Psicológicos",
      description: "Como ajudar alguém em crise emocional",
      icon: Lightbulb,
      link: "#",
    },
  ]

  return (
    <section id="saude-mental" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Como Cuidar da Sua Saúde Mental</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Informações importantes para manter seu bem-estar emocional e reconhecer quando é hora de buscar ajuda
            profissional.
          </p>
        </div>

        {/* Mental Health Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {mentalHealthTips.map((tip, index) => {
            const IconComponent = tip.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-full ${tip.color} flex items-center justify-center mb-4`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl mb-2">{tip.title}</CardTitle>
                  <CardDescription>{tip.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tip.tips.map((item, tipIndex) => (
                      <li key={tipIndex} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Educational Resources */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">Recursos Educativos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resources.map((resource, index) => {
              const IconComponent = resource.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{resource.title}</CardTitle>
                        <CardDescription>{resource.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      onClick={() => window.open(resource.link, "_blank")}
                    >
                      Acessar Recurso
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Important Notice */}
        <div className="mt-16 bg-primary/5 border border-primary/20 rounded-lg p-8 max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">Lembre-se: Buscar Ajuda é um Ato de Coragem</h3>
          <p className="text-lg text-muted-foreground mb-6 text-pretty">
            Se você está enfrentando pensamentos suicidas ou passando por uma crise emocional, não hesite em procurar
            ajuda profissional. Psicólogos, psiquiatras e outros profissionais de saúde mental estão preparados para
            oferecer o suporte que você precisa.
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold rounded-full"
            onClick={() => document.getElementById("apoio")?.scrollIntoView({ behavior: "smooth" })}
          >
            Encontrar Ajuda Profissional
          </Button>
        </div>
      </div>
    </section>
  )
}
