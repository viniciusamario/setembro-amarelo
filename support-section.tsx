"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, MessageCircle, Globe, Users, Clock, Shield, Sun, Star } from "lucide-react"

export function SupportSection() {
  const supportContacts = [
    {
      title: "CVV - Centro de Valorização da Vida",
      description: "Apoio emocional e prevenção do suicídio",
      phone: "188",
      website: "https://www.cvv.org.br",
      icon: Phone,
      available: "24 horas, todos os dias",
      color: "bg-gradient-to-br from-yellow-400 to-yellow-500",
    },
    {
      title: "CAPS - Centro de Atenção Psicossocial",
      description: "Atendimento público em saúde mental",
      phone: "136",
      website: "https://www.gov.br/saude",
      icon: Users,
      available: "Horário comercial",
      color: "bg-gradient-to-br from-yellow-300 to-blue-400",
    },
    {
      title: "Mapa da Saúde Mental",
      description: "Encontre profissionais e serviços próximos",
      phone: null,
      website: "https://www.mapadasaudemental.com.br",
      icon: Globe,
      available: "Online 24h",
      color: "bg-gradient-to-br from-yellow-300 to-emerald-400",
    },
    {
      title: "Pode Falar",
      description: "Chat online para jovens",
      phone: null,
      website: "https://www.podefalar.org.br",
      icon: MessageCircle,
      available: "Seg a Sex, 8h às 24h",
      color: "bg-gradient-to-br from-yellow-300 to-violet-400",
    },
  ]

  return (
    <section id="apoio" className="py-24 bg-gradient-to-b from-yellow-50 to-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-yellow-200 opacity-30">
          <Sun className="w-40 h-40 animate-spin" style={{ animationDuration: "30s" }} />
        </div>
        <div className="absolute bottom-20 right-10 text-yellow-300 opacity-20">
          <Star className="w-32 h-32 animate-pulse" />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <h2 className="section-title text-foreground mb-2 text-balance bg-gradient-to-r from-foreground via-primary to-yellow-600 bg-clip-text text-transparent">
              Você Não Está Sozinho
            </h2>
            <div className="h-1 bg-gradient-to-r from-yellow-400 via-primary to-yellow-500 rounded-full mx-auto w-32"></div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed yellow-highlight p-6 rounded-2xl">
            Se você está passando por dificuldades, lembre-se: você não está sozinho. A ajuda está a apenas uma ligação
            de distância.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {supportContacts.map((contact, index) => {
            const IconComponent = contact.icon
            return (
              <Card key={index} className="yellow-card group relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500"></div>

                <CardHeader className="pb-4">
                  <div className="flex items-start space-x-4">
                    <div
                      className={`${contact.color} p-4 rounded-xl text-white shadow-lg transform group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
                        {contact.title}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">{contact.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-sm bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                      <Clock className="w-4 h-4 text-yellow-600" />
                      <span className="text-yellow-800 font-medium">{contact.available}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      {contact.phone && (
                        <Button
                          className="yellow-button flex-1 font-semibold"
                          onClick={() => window.open(`tel:${contact.phone}`, "_self")}
                        >
                          <Phone className="w-4 h-4 mr-2" />
                          Ligar: {contact.phone}
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        className="flex-1 bg-yellow-50 border-yellow-300 text-yellow-800 hover:bg-yellow-100 hover:border-yellow-400 font-medium"
                        onClick={() => window.open(contact.website, "_blank")}
                      >
                        <Globe className="w-4 h-4 mr-2" />
                        Acessar Site
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-red-50 via-yellow-50 to-red-50 border-2 border-red-200 p-8 rounded-2xl max-w-4xl mx-auto shadow-lg relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-400 via-yellow-400 to-red-400"></div>

          <div className="flex items-start space-x-4">
            <div className="bg-gradient-to-br from-red-100 to-yellow-100 p-3 rounded-xl shadow-md">
              <Shield className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-red-800 mb-3 flex items-center gap-2">
                Em caso de emergência
                <Star className="w-5 h-5 text-yellow-500" />
              </h3>
              <p className="text-red-700 mb-6 leading-relaxed text-lg">
                Se você ou alguém que você conhece está em risco imediato, procure ajuda imediatamente:
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3 px-6 shadow-lg transform hover:scale-105 transition-all duration-200"
                  onClick={() => window.open("tel:192", "_self")}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  SAMU: 192
                </Button>
                <Button
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-3 px-6 shadow-lg transform hover:scale-105 transition-all duration-200"
                  onClick={() => window.open("tel:190", "_self")}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Polícia: 190
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
