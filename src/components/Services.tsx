import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Smartphone, 
  Globe, 
  Bot, 
  Brain, 
  Database, 
  Zap,
  Code,
  Cloud,
  Settings
} from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      icon: <Globe className="w-12 h-12 text-indigo-500" />,
      title: "Desenvolvimento Web",
      description: "Aplicações web modernas e responsivas usando as mais avançadas tecnologias do mercado.",
      features: ["React & Next.js", "Node.js", "Banco de Dados", "APIs RESTful"],
      popular: false
    },
    {
      icon: <Smartphone className="w-12 h-12 text-indigo-500" />,
      title: "Aplicativos Mobile",
      description: "Apps nativos e híbridos para iOS e Android com performance excepcional.",
      features: ["React Native", "Flutter", "App Store", "Design UX/UI"],
      popular: true
    },
    {
      icon: <Bot className="w-12 h-12 text-indigo-500" />,
      title: "Chatbots & IA",
      description: "Assistentes virtuais inteligentes que automatizam o atendimento ao cliente.",
      features: ["NLP Avançado", "Machine Learning", "Integração WhatsApp", "Analytics"],
      popular: false
    },
    {
      icon: <Cloud className="w-12 h-12 text-indigo-500" />,
      title: "SaaS & Sistemas",
      description: "Plataformas completas de software como serviço para seu negócio.",
      features: ["Arquitetura Escalável", "Multi-tenant", "Dashboard Analytics", "API Gateway"],
      popular: true
    },
    {
      icon: <Brain className="w-12 h-12 text-indigo-500" />,
      title: "Inteligência Artificial",
      description: "Soluções de IA personalizadas para otimizar processos e tomada de decisões.",
      features: ["Computer Vision", "Processamento de Texto", "Análise Preditiva", "Automação"],
      popular: false
    },
    {
      icon: <Database className="w-12 h-12 text-indigo-500" />,
      title: "Integração de APIs",
      description: "Conectamos seus sistemas com APIs externas e desenvolvemos suas próprias APIs.",
      features: ["REST & GraphQL", "Microserviços", "Documentação", "Monitoramento"],
      popular: false
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50 text-gray-900">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-block bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold mb-4 tracking-wide">
            Nossos Serviços
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Soluções completas para{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
              seu negócio digital
            </span>
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Oferecemos uma gama completa de serviços de desenvolvimento, desde aplicações web 
            até soluções de inteligência artificial, sempre focados em resultados.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
            >
              <Card className="p-8 bg-white border border-gray-200 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden rounded-2xl">
                {service.popular && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white text-xs px-3 py-1 rounded-full font-semibold tracking-wide">
                    Popular
                  </div>
                )}
                
                <div className="mb-6">{service.icon}</div>
                
                <h3 className="text-xl md:text-2xl font-bold mb-4">{service.title}</h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <Zap className="w-4 h-4 text-indigo-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant="outline" 
                  className="w-full border-indigo-500 text-indigo-600 hover:bg-indigo-50 group"
                  onClick={() => window.open('https://wa.me/5598985849423?text=Ol%C3%A1!%20Estou%20entrando%20em%20contato%20para%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Neurax.', '_blank')}
                >
                  Saiba Mais
                  <Settings className="w-4 h-4 ml-2 group-hover:rotate-90 transition-transform duration-300" />
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Custom Services Banner */}
        <motion.div
          className="mt-20 bg-indigo-50 rounded-2xl p-10 md:p-16 text-center border border-indigo-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Precisa de algo específico?
          </h3>
          <p className="text-gray-600 text-lg mb-6 max-w-2xl mx-auto">
            Desenvolvemos soluções personalizadas para atender às necessidades únicas do seu negócio. 
            Entre em contato e vamos conversar sobre seu projeto.
          </p>
          <Button 
            size="lg"
            className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:opacity-90 shadow-lg"
            onClick={() => window.open('https://wa.me/5598985849423?text=Ol%C3%A1!%20Estou%20entrando%20em%20contato%20para%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Neurax.', '_blank')}
          >
            <Code className="w-5 h-5 mr-2" />
            Solicitar Orçamento
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
