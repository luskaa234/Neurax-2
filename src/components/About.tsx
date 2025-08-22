import { Card } from '@/components/ui/card';
import { Users, Award, Target, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8 text-purple-400" />,
      title: "Foco em Resultados",
      description: "Desenvolvemos soluções que geram impacto real no seu negócio."
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-purple-400" />,
      title: "Inovação Constante",
      description: "Sempre na vanguarda das tecnologias mais avançadas do mercado."
    },
    {
      icon: <Users className="w-8 h-8 text-purple-400" />,
      title: "Parceria Verdadeira",
      description: "Trabalhamos lado a lado com nossos clientes para o sucesso mútuo."
    },
    {
      icon: <Award className="w-8 h-8 text-purple-400" />,
      title: "Qualidade Superior",
      description: "Padrões elevados de desenvolvimento e entrega em todos os projetos."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-purple-900 via-purple-800 to-indigo-800 text-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-block bg-white/10 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 tracking-wide">
            Sobre a Neurax
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Transformando o futuro através da{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400">
              tecnologia
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            A Neurax é especializada em desenvolvimento de soluções digitais inovadoras. 
            Combinamos expertise técnica com visão de negócios para criar produtos que realmente fazem a diferença.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div 
          className="bg-white/10 backdrop-blur-md rounded-2xl p-10 md:p-16 mb-20 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Nossa Missão
          </h3>
          <p className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto">
            Democratizar o acesso à tecnologia de ponta, desenvolvendo soluções que 
            impulsionam o crescimento dos nossos clientes e transformam a forma como 
            os negócios operam no mundo digital.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="p-6 bg-white/10 border border-purple-700 backdrop-blur-md shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="mb-4">{value.icon}</div>
                <h4 className="text-lg font-semibold mb-3">{value.title}</h4>
                <p className="text-white/80 text-sm leading-relaxed">{value.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Team / Location */}
        <motion.div 
          className="mt-20 text-center bg-white/10 backdrop-blur-md rounded-2xl p-10 md:p-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Localização
          </h3>
          <p className="text-lg mb-4">📍 Chapadinha - MA, CEP: 65500-000</p>
          <p className="text-white/80 max-w-2xl mx-auto">
            Estamos estrategicamente localizados no Maranhão, atendendo clientes 
            em todo o Brasil com soluções digitais de alta qualidade.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
