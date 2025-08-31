import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ArrowRight, Download, CheckCircle, Users, TrendingUp, Target, Lightbulb, Rocket, Building, Trophy } from 'lucide-react'
import './App.css'

// Import das imagens
import startupConcept from './assets/startup-concept.jpg'
import rocketLaunch from './assets/rocket-launch.png'
import businessInnovation from './assets/business-innovation.png'
import digitalEntrepreneurship from './assets/digital-entrepreneurship.png'

function App() {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      id: 1,
      title: "Ideação e Concepção",
      description: "Transforme uma ideia inicial em um conceito de negócio viável",
      icon: <Lightbulb className="w-8 h-8" />,
      tasks: [
        "Definir o Problema e a Solução",
        "Pesquisa de Mercado Inicial", 
        "Segmentação de Clientes",
        "Análise de Viabilidade Básica"
      ],
      tools: ["Brainstorming (Miro, MindMeister)", "Business Model Canvas", "Lean Canvas"],
      image: startupConcept
    },
    {
      id: 2,
      title: "Validação da Ideia",
      description: "Valide se sua ideia funciona na prática e se clientes desejam sua solução",
      icon: <Target className="w-8 h-8" />,
      tasks: [
        "Entrevistas com Potenciais Clientes",
        "MVP (Produto Mínimo Viável)",
        "Testes de Uso e Feedback",
        "Métricas de Validação"
      ],
      tools: ["Landing Pages (Wix, WordPress)", "Protótipos (Figma, Adobe XD)", "No-Code (Bubble, Adalo)"],
      image: businessInnovation
    },
    {
      id: 3,
      title: "Montagem do Time",
      description: "Reúna as pessoas certas e estabeleça a cultura organizacional inicial",
      icon: <Users className="w-8 h-8" />,
      tasks: [
        "Escolha de Cofundadores",
        "Definição de Papéis",
        "Divisão Societária e Acordos",
        "Cultura e Comunicação"
      ],
      tools: ["LinkedIn, CoFoundersLab", "Slack, Microsoft Teams", "Trello, Notion, Asana"],
      image: digitalEntrepreneurship
    },
    {
      id: 4,
      title: "Crescimento e Exit",
      description: "Escale seu negócio e prepare-se para oportunidades de saída estratégica",
      icon: <Rocket className="w-8 h-8" />,
      tasks: [
        "Legalização da Empresa",
        "Captação de Investimentos",
        "Escalabilidade do Produto",
        "Estratégias de Exit"
      ],
      tools: ["Documentos Legais", "Pitch Deck", "Métricas de Crescimento"],
      image: rocketLaunch
    }
  ]

  const testimonials = [
    {
      name: "Carlos Silva",
      company: "TechStart Brasil",
      text: "Este guia foi fundamental para estruturar nossa startup desde o início. Seguimos cada etapa e conseguimos nosso primeiro investimento em 8 meses.",
      avatar: "CS"
    },
    {
      name: "Ana Costa",
      company: "InnovateLab",
      text: "A metodologia apresentada no manual nos ajudou a evitar erros comuns e acelerar nosso processo de validação. Recomendo para todos os empreendedores.",
      avatar: "AC"
    },
    {
      name: "Roberto Santos",
      company: "Digital Ventures",
      text: "Conseguimos estruturar nosso time e processos seguindo as diretrizes do guia. Hoje somos uma das startups que mais cresce no setor.",
      avatar: "RS"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Building className="w-8 h-8 text-blue-600 mr-2" />
              <span className="text-xl font-bold text-gray-900">StartupGuide</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#inicio" className="text-gray-700 hover:text-blue-600 transition-colors">Início</a>
              <a href="#etapas" className="text-gray-700 hover:text-blue-600 transition-colors">Etapas</a>
              <a href="#depoimentos" className="text-gray-700 hover:text-blue-600 transition-colors">Depoimentos</a>
              <a href="#recursos" className="text-gray-700 hover:text-blue-600 transition-colors">Recursos</a>
            </nav>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              <Download className="w-4 h-4 mr-2" />
              Baixar Guia
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
              Guia Completo para Empreendedores
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Da Ideia ao <span className="text-blue-600">Exit</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Passo a passo completo para construir uma startup de sucesso. 
              Metodologia comprovada, ferramentas práticas e estratégias testadas por empreendedores de sucesso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                Começar Agora
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="border-gray-300">
                <Download className="w-5 h-5 mr-2" />
                Download Gratuito
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section id="etapas" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              4 Etapas Fundamentais
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Metodologia estruturada para transformar sua ideia em um negócio escalável e lucrativo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {steps.map((step, index) => (
              <Card 
                key={step.id} 
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  activeStep === index ? 'ring-2 ring-blue-500 shadow-lg' : ''
                }`}
                onClick={() => setActiveStep(index)}
              >
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-blue-600">
                      {step.icon}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {step.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          {/* Active Step Details */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                    <div className="text-white">
                      {steps[activeStep].icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {steps[activeStep].title}
                    </h3>
                    <p className="text-gray-600">
                      {steps[activeStep].description}
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Tarefas Principais:</h4>
                  <ul className="space-y-2">
                    {steps[activeStep].tasks.map((task, index) => (
                      <li key={index} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Ferramentas Recomendadas:</h4>
                  <div className="flex flex-wrap gap-2">
                    {steps[activeStep].tools.map((tool, index) => (
                      <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <img 
                  src={steps[activeStep].image} 
                  alt={steps[activeStep].title}
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cases de Sucesso
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Veja como empreendedores transformaram suas ideias em negócios de sucesso seguindo nosso guia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-semibold">{testimonial.avatar}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.company}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="recursos" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto text-center">
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Pronto para Transformar sua Ideia em Realidade?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Baixe agora o guia completo com templates, checklists e ferramentas práticas para acelerar sua jornada empreendedora.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Download className="w-5 h-5 mr-2" />
              Download Gratuito do Guia
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <TrendingUp className="w-5 h-5 mr-2" />
              Ver Mais Recursos
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <Building className="w-8 h-8 text-blue-400 mr-2" />
                <span className="text-xl font-bold">StartupGuide</span>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                Guia completo para transformar sua ideia em um negócio de sucesso. 
                Metodologia comprovada por empreendedores que já passaram por toda a jornada.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Recursos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Checklists</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ferramentas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cases</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Comunidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 StartupGuide. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

