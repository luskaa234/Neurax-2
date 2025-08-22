import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Carlos Silva",
    role: "CEO, TechStart",
    content: "A Neurax transformou nossa visão em realidade. O app que desenvolveram superou todas as expectativas e aumentou nossa receita em 300%.",
    rating: 5,
    avatar: "CS"
  },
  {
    name: "Marina Santos",
    role: "Diretora de Marketing, InnovaCorp",
    content: "Profissionalismo excepcional! O chatbot que criaram revolucionou nosso atendimento ao cliente. Reduzimos o tempo de resposta em 80%.",
    rating: 5,
    avatar: "MS"
  },
  {
    name: "Roberto Oliveira",
    role: "Fundador, EcomPlus",
    content: "A plataforma SaaS desenvolvida pela Neurax é simplesmente incrível. Interface intuitiva e performance excepcional.",
    rating: 5,
    avatar: "RO"
  },
  {
    name: "Ana Paula Costa",
    role: "CTO, FinanceFlow",
    content: "Código limpo, documentação perfeita e entrega no prazo. A Neurax é nossa parceira de confiança para todos os projetos de IA.",
    rating: 5,
    avatar: "AC"
  },
  {
    name: "José Fernandes",
    role: "Diretor Comercial, LogiSmart",
    content: "O sistema de automação que desenvolveram otimizou nossos processos de forma extraordinária. ROI de 400% em apenas 6 meses.",
    rating: 5,
    avatar: "JF"
  },
  {
    name: "Luciana Rodrigues",
    role: "Gerente de TI, HealthTech",
    content: "Parceria excepcional! A integração de APIs que fizeram conectou todos os nossos sistemas perfeitamente.",
    rating: 5,
    avatar: "LR"
  }
  // adicione mais depoimentos se quiser
];

const TestimonialsMarquee = () => {
  const speed = 50; // px por segundo, ajuste a velocidade

  return (
    <footer className="bg-background py-12 overflow-hidden">
      <div className="container mx-auto px-4">
        <h3 className="text-xl font-bold text-center text-foreground mb-6">
          O que nossos clientes dizem
        </h3>

        <div className="relative w-full overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: testimonials.length * (100 / speed),
              ease: "linear",
            }}
          >
            {testimonials.concat(testimonials).map((t, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-card-border min-w-[300px] flex-shrink-0 shadow-lg"
              >
                <div className="flex items-center mb-2">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-primary/30 mb-2" />
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  "{t.content}"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold text-sm mr-3">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-card-foreground text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default TestimonialsMarquee;
