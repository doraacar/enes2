import { motion } from 'framer-motion';
import { Wrench, Flame, Sparkles, Hammer } from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: 'Kaporta Onarımı',
    description: 'Profesyonel ekipman ve uzman kadromuzla aracınızdaki tüm kaporta hasarlarını orijinal haline getiriyoruz.',
  },
  {
    icon: Flame,
    title: 'Fırın Boya',
    description: 'Son teknoloji fırın boya sistemimiz ile aracınıza fabrika çıkışı kalitesinde kusursuz boya işlemi.',
  },
  {
    icon: Sparkles,
    title: 'Pasta Cila & Seramik Kaplama',
    description: 'Aracınızın boyasını koruyarak yıllarca parlak kalmasını sağlayan profesyonel detaylı bakım hizmeti.',
  },
  {
    icon: Hammer,
    title: 'Mini Onarım',
    description: 'Küçük ezikler, çizikler ve boyalar için hızlı ve ekonomik çözümler sunuyoruz.',
  },
];

export default function Services() {
  return (
    <section id="hizmetlerimiz" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
            Hizmetlerimiz
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Aracınız için ihtiyacınız olan her şey, uzman ellerinde
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
