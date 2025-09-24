"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, MessageCircle, X, Heart } from "lucide-react"

export function FloatingHelpButton() {
  const [isOpen, setIsOpen] = useState(false)

  const quickActions = [
    {
      title: "Ligar CVV",
      subtitle: "188 - 24 horas",
      icon: Phone,
      action: () => window.open("tel:188", "_self"),
      color: "bg-red-500 hover:bg-red-600",
    },
    {
      title: "Chat Online",
      subtitle: "Pode Falar",
      icon: MessageCircle,
      action: () => window.open("https://www.podefalar.org.br", "_blank"),
      color: "bg-blue-500 hover:bg-blue-600",
    },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Quick Actions Panel */}
      {isOpen && (
        <Card className="mb-4 shadow-lg border-2 border-primary/20 animate-fade-in-up">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Precisa de Ajuda?</h3>
              <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-3">
              {quickActions.map((action, index) => {
                const IconComponent = action.icon
                return (
                  <Button
                    key={index}
                    className={`w-full justify-start ${action.color} text-white`}
                    onClick={action.action}
                  >
                    <IconComponent className="w-4 h-4 mr-3" />
                    <div className="text-left">
                      <div className="font-medium">{action.title}</div>
                      <div className="text-xs opacity-90">{action.subtitle}</div>
                    </div>
                  </Button>
                )
              })}
            </div>
            <p className="text-xs text-muted-foreground mt-4 text-center">
              Você não está sozinho. Estamos aqui para ajudar.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Main Floating Button */}
      <Button
        size="lg"
        className={`w-16 h-16 rounded-full shadow-lg ${
          isOpen ? "bg-gray-500 hover:bg-gray-600" : "bg-primary hover:bg-primary-dark animate-pulse-gentle"
        } text-primary-foreground transition-all duration-300`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Heart className="w-6 h-6" fill="currentColor" />}
      </Button>
    </div>
  )
}
