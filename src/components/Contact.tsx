import { useState } from "react";
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  MessageCircle, 
  Instagram, 
  MapPin, 
  Send
} from 'lucide-react';
import { motion } from "framer-motion";

const Contact = () => {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const contactInfo = [
    {
      icon: <MessageCircle className="w-6 h-6 text-primary" />,
      title: "WhatsApp",
      content: "+55 (98) 98584-9423",
      description: "Resposta rápida via WhatsApp",
      action: "Chamar no WhatsApp",
      link: "https://wa.me/5598985849423"
    },
    {
      icon: <Instagram className="w-6 h-6 text-primary" />,
      title: "Instagram",
      content: "@suaneurax",
      description: "Siga nossos projetos e novidades",
      action: "Seguir no Instagram",
      link: "https://www.instagram.com/suaneurax"
    },
    {
      icon: <MapPin className="w-6 h-6 text-primary" />,
      title: "Localização",
      content: "Chapadinha - MA",
      description: "CEP: 65500-000",
      action: "Ver no Mapa",
      link: null
    }
  ];

  const handleWhatsAppClick = () => {
    const baseUrl = "https://wa.me/5598985849423";
    let text = "Olá! Gostaria de mais informações.";

    if (name || service || message) {
      text = `Olá, meu nome é ${name || "[Seu Nome]"} e estou interessado no serviço de ${service || "[Serviço]"}.\nMensagem: ${message || "[Sua mensagem]"}`;
    }

    const url = `${baseUrl}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4 tracking-wide">
            Entre em Contato
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Vamos transformar sua{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-indigo-500">
              ideia em realidade
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Estamos prontos para discutir seu próximo projeto. Entre em contato conosco 
            e vamos construir algo incrível juntos.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <Card className="p-10 border border-gray-200 shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Envie sua mensagem
              </h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Nome
                    </label>
                    <Input 
                      placeholder="Seu nome completo"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-white border-gray-300 text-gray-900 focus:ring-primary focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Email
                    </label>
                    <Input 
                      type="email"
                      placeholder="seu@email.com"
                      className="bg-white border-gray-300 text-gray-900 focus:ring-primary focus:border-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Telefone
                  </label>
                  <Input 
                    placeholder="(00) 00000-0000"
                    className="bg-white border-gray-300 text-gray-900 focus:ring-primary focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Tipo de Projeto
                  </label>
                  <select 
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-gray-900 focus:ring-primary focus:border-primary"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <option value="">Selecione o tipo de projeto</option>
                    <option value="Desenvolvimento Web">Desenvolvimento Web</option>
                    <option value="Aplicativo Mobile">Aplicativo Mobile</option>
                    <option value="SaaS / Sistema">SaaS / Sistema</option>
                    <option value="Chatbot / IA">Chatbot / IA</option>
                    <option value="Integração de APIs">Integração de APIs</option>
                    <option value="Outros">Outros</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Mensagem
                  </label>
                  <Textarea 
                    placeholder="Conte-nos sobre seu projeto e objetivos..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="bg-white border-gray-300 text-gray-900 min-h-[140px] focus:ring-primary focus:border-primary"
                  />
                </div>
                <Button 
                  className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 hover:opacity-90 shadow-md text-white transition-transform transform hover:-translate-y-1"
                  size="lg"
                  onClick={handleWhatsAppClick}
                >
                  <Send className="w-5 h-5 mr-2" />
                  Fale Conosco no WhatsApp
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <Card 
                  key={index}
                  className="p-6 border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {info.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {info.title}
                      </h4>
                      <p className="text-gray-800 font-medium mb-1">
                        {info.content}
                      </p>
                      <p className="text-gray-500 text-sm mb-3">
                        {info.description}
                      </p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="border-gray-300 text-gray-700 hover:bg-gray-100"
                        onClick={() => {
                          if (info.title === "Localização") {
                            const mapsLink = "https://www.google.com/maps/search/?api=1&query=Chapadinha+MA";
                            window.open(mapsLink, "_blank");
                          } else if (info.link) {
                            window.open(info.link, "_blank");
                          }
                        }}
                      >
                        {info.action}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
