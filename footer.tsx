"use client"

import { Button } from "@/components/ui/button"
import { Heart, Phone, Globe, Mail, Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  const quickContacts = [
    { name: "CVV", phone: "188", available: "24h" },
    { name: "SAMU", phone: "192", available: "Emergência" },
    { name: "Polícia", phone: "190", available: "Emergência" },
  ]

  const socialLinks = [
    { name: "Instagram", icon: Instagram, url: "#" },
    { name: "Facebook", icon: Facebook, url: "#" },
    { name: "Twitter", icon: Twitter, url: "#" },
  ]

  const resources = [
    { name: "CVV - Centro de Valorização da Vida", url: "https://www.cvv.org.br" },
    { name: "Ministério da Saúde", url: "https://www.gov.br/saude" },
    { name: "ABP - Associação Brasileira de Psiquiatria", url: "https://www.abp.org.br" },
    { name: "Conselho Federal de Psicologia", url: "https://site.cfp.org.br" },
  ]

  return (
    <footer id="contatos" className="bg-accent text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary-foreground" fill="currentColor" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Setembro Amarelo</h3>
                <p className="text-sm text-gray-300">Juntos pela Vida</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Campanha nacional de prevenção ao suicídio e promoção da saúde mental. Sua vida importa e você não está
              sozinho.
            </p>
          </div>

          {/* Quick Contacts */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contatos de Emergência</h4>
            <div className="space-y-4">
              {quickContacts.map((contact, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{contact.name}</p>
                    <p className="text-sm text-gray-300">{contact.available}</p>
                  </div>
                  <Button
                    size="sm"
                    className="bg-primary hover:bg-primary-dark text-primary-foreground"
                    onClick={() => window.open(`tel:${contact.phone}`, "_self")}
                  >
                    {contact.phone}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Recursos Úteis</h4>
            <div className="space-y-3">
              {resources.map((resource, index) => (
                <a
                  key={index}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-gray-300 hover:text-primary transition-colors duration-200"
                >
                  {resource.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Conecte-se</h4>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-700 hover:bg-primary rounded-full flex items-center justify-center transition-colors duration-200"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Mail className="w-4 h-4" />
                <span>contato@setembroamarelo.org.br</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Globe className="w-4 h-4" />
                <span>www.setembroamarelo.org.br</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-300">
              <p>© 2025 Setembro Amarelo. Todos os direitos reservados.</p>
              <p className="mt-1">
                Conteúdo desenvolvido com responsabilidade, priorizando o bem-estar de cada indivíduo.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                onClick={() => window.open("tel:188", "_self")}
              >
                <Phone className="w-4 h-4 mr-2" />
                CVV: 188
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
