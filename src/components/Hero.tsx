import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Cloud, Zap } from 'lucide-react';

const Hero = () => {
  const bubbles = [
    { size: 80, top: 20, left: 10, duration: 12, x: 20, y: 25, color: 'bg-purple-300/20' },
    { size: 100, bottom: 32, right: 20, duration: 15, x: -20, y: -30, color: 'bg-indigo-300/20' },
    { size: 60, top: '40%', left: '30%', duration: 10, x: -15, y: 20, color: 'bg-purple-400/15' },
    { size: 90, top: 10, right: 40, duration: 14, x: 15, y: 20, color: 'bg-blue-300/15' },
    { size: 120, bottom: 10, left: 20, duration: 18, x: -20, y: 25, color: 'bg-indigo-400/15' },
    { size: 50, top: '65%', right: 10, duration: 13, x: -12, y: 15, color: 'bg-purple-300/20' },
  ];

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-white via-gray-50 to-purple-50 overflow-hidden px-6" id="hero">
      {/* Bolhas animadas */}
      {bubbles.map((bubble, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full ${bubble.color}`}
          style={{
            width: bubble.size,
            height: bubble.size,
            top: bubble.top,
            bottom: bubble.bottom,
            left: bubble.left,
            right: bubble.right,
          }}
          animate={{ x: [0, bubble.x, 0], y: [0, bubble.y, 0] }}
          transition={{ duration: bubble.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Partículas digitais */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-purple-400/20 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{ y: [0, Math.random() * 15 - 8, 0] }}
          transition={{ duration: Math.random() * 6 + 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Conteúdo principal */}
      <div className="relative z-10 container mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Texto */}
        <motion.div
          className="flex-1 text-center md:text-left space-y-6"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight">Neurax</h1>
          <p className="text-lg md:text-2xl text-gray-600 max-w-xl">
            SaaS inteligente para transformar ideias em soluções digitais escaláveis e inovadoras.
          </p>

          {/* Ícones animados */}
          <div className="flex gap-8 mt-8 justify-center md:justify-start">
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <Cpu size={40} className="text-purple-500" />
            </motion.div>
            <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
              <Cloud size={40} className="text-indigo-500" />
            </motion.div>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <Zap size={40} className="text-blue-500" />
            </motion.div>
          </div>
        </motion.div>

        {/* Imagem do design */}
        <motion.div
          className="flex-1 flex justify-center md:justify-end"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <img
            src="/Apresentação roxa futurista empresa tecnologia.png"
            alt="Neurax Hero"
            className="w-full max-w-xl object-contain drop-shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
