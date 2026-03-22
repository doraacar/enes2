import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, MapPin, Phone, X } from 'lucide-react';

export default function Hero() {
  const [showMap, setShowMap] = useState(false);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/905XXXXXXXXX?text=Merhaba, aracım için teklif almak istiyorum.', '_blank');
  };

  return (
    <section className="relative bg-[#1a1a1a] min-h-screen overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]"></div>

      {/* Centered Stack Layout - Both Mobile and Desktop */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center w-full max-w-2xl px-6 pt-32 pb-16 md:pt-40 lg:pt-48">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center w-full"
          >
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 lg:mb-6">
              Aracınızdaki Sanatı{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500">
                Keşfedin
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-gray-300 mb-12 leading-relaxed max-w-lg">
              İzmit'in en köklü kaporta ve boya servisi Enes 61 Oto ile aracınız ilk günkü ihtişamına döner.
            </p>

            {/* Button Stack */}
            <div className="space-y-4 w-full max-w-sm mb-12 lg:mb-16">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleWhatsAppClick}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-[#1a1a1a] transition-all duration-300 rounded-lg font-semibold text-base group"
              >
                <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                Hemen Teklif Al
              </motion.button>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowMap(!showMap)}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 border-2 border-blue-500 text-white bg-blue-500/10 hover:bg-blue-500/20 rounded-lg font-semibold text-base group shadow-lg shadow-blue-500/20 cursor-pointer"
              >
                <MapPin size={20} className="group-hover:scale-110 transition-transform" />
                Konum Bilgisi Al
              </motion.button>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.href = 'tel:+905XXXXXXXXX'}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-[#1a1a1a] transition-all duration-300 rounded-lg font-semibold text-base group"
              >
                <Phone size={20} className="group-hover:scale-110 transition-transform" />
                Ara
              </motion.button>
            </div>

            {/* Image Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="w-full flex justify-center"
            >
              <div className="relative bg-gradient-to-br from-gray-200 via-white to-gray-200 p-3 rounded-xl shadow-2xl" style={{ width: '100%', maxWidth: '440px' }}>
                <div className="relative bg-white rounded-lg overflow-hidden shadow-inner aspect-[4/3]">
                  <img
                    src="/pexels-cottonbro-4489743.jpg"
                    alt="Enes 61 Oto - Workshop"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Mobile Map Modal */}
      {showMap && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowMap(false)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="bg-white rounded-lg overflow-hidden w-full max-w-md h-96 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowMap(false)}
              className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full z-10 transition-all"
            >
              <X size={20} className="text-white" />
            </button>

            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3103.7862847658676!2d29.747913!3d40.765414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14ca3b95e5e5e5e5%3A0x8e8e8e8e8e8e8e8e!2s%C4%B0zmit%2C%20Kocaeli!5e0!3m2!1str!2str!4v1234567890"
            ></iframe>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
