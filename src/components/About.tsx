import { motion } from 'framer-motion';
import { Award, Users, Clock } from 'lucide-react';

const stats = [
  { icon: Clock, value: '15+', label: 'Yıllık Tecrübe' },
  { icon: Users, value: '5000+', label: 'Mutlu Müşteri' },
  { icon: Award, value: '100%', label: 'Müşteri Memnuniyeti' },
];

export default function About() {
  return (
    <section id="hakkimizda" className="py-24 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              İzmit'in Güvenilir{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                Kaporta Uzmanı
              </span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Enes 61 Oto olarak, 15 yılı aşkın deneyimimizle İzmit ve Kocaeli bölgesinde
              araç sahiplerine en kaliteli kaporta ve boya hizmetini sunuyoruz. Modern
              ekipmanlarımız ve uzman kadromuzla her türlü araç onarımını titizlikle gerçekleştiriyoruz.
            </p>
            <p className="text-white/70 text-lg leading-relaxed">
              Müşteri memnuniyeti odaklı çalışma prensiplerimiz ve kalite standartlarımızdan
              asla ödün vermeden, aracınızın en iyi ellerde olduğundan emin olabilirsiniz.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-white" size={28} />
                </div>
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white/60 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
