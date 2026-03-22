import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Navigation } from 'lucide-react';

export default function Footer() {
  const handleDirections = () => {
    window.open('https://maps.google.com/?q=İzmit,Kocaeli', '_blank');
  };

  const handlePhone = () => {
    window.location.href = 'tel:+905XXXXXXXXX';
  };

  return (
    <footer id="iletisim" className="bg-[#0a0a0a] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              Enes 61 <span className="text-blue-500">Oto</span>
            </h3>
            <p className="text-white/70 leading-relaxed mb-8">
              Aracınız için en iyi hizmeti almak ve detaylı bilgi için bizimle iletişime geçin.
              Uzman ekibimiz size yardımcı olmaktan mutluluk duyar.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDirections}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-lg shadow-blue-600/30"
            >
              <Navigation size={20} />
              Yol Tarifi Al
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="text-xl font-bold text-white mb-6">İletişim Bilgileri</h4>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="text-blue-400" size={20} />
              </div>
              <div>
                <p className="text-white font-medium mb-1">Adres</p>
                <p className="text-white/70">İzmit, Kocaeli</p>
              </div>
            </div>

            <button onClick={handlePhone} className="flex items-start gap-4 w-full text-left hover:bg-white/5 -mx-4 px-4 py-2 rounded-lg transition-colors">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="text-blue-400" size={20} />
              </div>
              <div>
                <p className="text-white font-medium mb-1">Telefon</p>
                <p className="text-white/70">+90 5XX XXX XX XX</p>
              </div>
            </button>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="text-blue-400" size={20} />
              </div>
              <div>
                <p className="text-white font-medium mb-1">E-posta</p>
                <p className="text-white/70">info@enes61oto.com</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/50 text-sm">
            © 2024 Enes 61 Oto. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
