import { Button } from '@/components/ui/button';
import { 
  MessageCircle, 
  Instagram, 
  Mail, 
  MapPin,
  ArrowUp,
  Code,
  Smartphone,
  Bot,
  Brain
} from 'lucide-react';

const Footer = () => {
  const services = [
    { name: "Desenvolvimento Web", icon: <Code className="w-4 h-4" /> },
    { name: "Apps Mobile", icon: <Smartphone className="w-4 h-4" /> },
    { name: "Chatbots & IA", icon: <Bot className="w-4 h-4" /> },
    { name: "SaaS & Sistemas", icon: <Brain className="w-4 h-4" /> }
  ];

  const quickLinks = [
    { name: "Sobre Nós", href: "#about" },
    { name: "Serviços", href: "#services" },
    { name: "Depoimentos", href: "#testimonials" },
    { name: "Contato", href: "#contact" }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold"></span>
                </div>
                <span className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  NEURAX
                </span>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed max-w-md">
                Transformamos ideias em soluções digitais inovadoras. Especializados em 
                desenvolvimento de SaaS, aplicativos mobile, web e soluções de IA.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm">Chapadinha - MA, CEP: 65500-000</span>
                </div>
                <div className="flex items-center space-x-3 text-muted-foreground">
                  <Mail className="w-4 h-4 text-primary" />
                  <span className="text-sm">contato@neurax.com.br</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-bold text-foreground mb-6">Nossos Serviços</h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a 
                      href="#services"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick("#services");
                      }}
                      className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors text-sm group"
                    >
                      <span className="text-primary group-hover:scale-110 transition-transform">
                        {service.icon}
                      </span>
                      <span>{service.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links & Social */}
            <div>
              <h3 className="font-bold text-foreground mb-6">Links Rápidos</h3>
              <ul className="space-y-3 mb-8">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.href);
                      }}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div>
                <h4 className="font-semibold text-foreground mb-4 text-sm">Redes Sociais</h4>
                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary/30 text-primary hover:bg-primary/10 p-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary/30 text-primary hover:bg-primary/10 p-2"
                  >
                    <Instagram className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary/30 text-primary hover:bg-primary/10 p-2"
                  >
                    <Mail className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-12 border-t border-border">
          <div className="bg-gradient-primary rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Pronto para começar seu projeto?
            </h3>
            <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
              Entre em contato conosco hoje mesmo e vamos transformar sua ideia em uma 
              solução digital de sucesso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="secondary"
                size="lg"
                className="bg-background/20 border-0 text-primary-foreground hover:bg-background/30 backdrop-blur-sm"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
              <Button 
                variant="secondary"
                size="lg"
                className="bg-background/20 border-0 text-primary-foreground hover:bg-background/30 backdrop-blur-sm"
              >
                <Mail className="w-5 h-5 mr-2" />
                Email
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2024 Neurax. Todos os direitos reservados.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Política de Privacidade
            </a>
            <span className="text-border">|</span>
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Termos de Uso
            </a>
            <Button
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              className="border-primary/30 text-primary hover:bg-primary/10 ml-4"
            >
              <ArrowUp className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
