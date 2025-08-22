import { Card } from '@/components/ui/card';
import { Users, Award, Target, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const values = [
    {
      icon: <Target className="w-10 h-10 text-purple-400" />,
      title: "Foco em Resultados",
      description: "Criamos soluções digitais que geram impacto mensurável e resultados concretos para nossos clientes."
    },
    {
      icon: <Lightbulb className="w-10 h-10 text-purple-400" />,
      title: "Inovação Contínua",
      description: "Estamos sempre na vanguarda tecnológica, oferecendo soluções modernas e eficientes."
    },
    {
      icon: <Users className="w-10 h-10 text-purple-400" />,
      title: "Parceria Estratégica",
      description: "Trabalhamos lado a lado com nossos clientes, entendendo suas necessidades e garantindo sucesso conjunto."
    },
    {
      icon: <Award className="w-10 h-10 text-purple-400" />,
      title: "Excelência e Qualidade",
      description: "Priorizamos padrões elevados de desenvolvimento e entrega em cada projeto realizado."
    }
  ];

  return (
    <section id="about" className="py-28 bg-gray-900 text-white">
      <div className="container mx-auto px-6">

        {/* Header */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-block bg-gray-800/50 px-5 py-2 rounded-full text-sm font-semibold mb-4 tracking-wide uppercase text-purple-400">
            Sobre a Neurax
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Transformando o futuro através da{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400">
              tecnologia
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Na Neurax, unimos expertise técnica e visão estratégica para criar soluções digitais inovadoras, que realmente transformam negócios.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          className="bg-gray-800/50 backdrop-blur-md rounded-3xl p-10 md:p-16 mb-24 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4 text-purple-400">
            Nossa Missão
          </h3>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Democratizar o acesso à tecnologia de ponta, desenvolvendo soluções que impulsionam o crescimento dos nossos clientes e transformam a forma como negócios operam no mundo digital.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="p-8 bg-gray-800/50 border border-gray-700 backdrop-blur-md shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="mb-5">{value.icon}</div>
                <h4 className="text-lg md:text-xl font-semibold mb-3 text-purple-400">{value.title}</h4>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">{value.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Location */}
        <motion.div
          className="mt-28 text-center bg-gray-800/50 backdrop-blur-md rounded-3xl p-10 md:p-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4 text-purple-400">
            Localização
          </h3>
          <p className="text-lg mb-4 text-gray-300">📍 Chapadinha - MA, CEP: 65500-000</p>
          <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Nossa sede está estrategicamente localizada no Maranhão, atendendo clientes em todo o Brasil com soluções digitais de alta qualidade.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
