import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

const StickyWhatsApp = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="https://wa.me/50661274916?text=%C2%A1Hola!%20Me%20interesa%20cotizar%20un%20veh%C3%ADculo%20con%20CarBuy%20Costa%20Rica."
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-lg animate-pulse-glow hover:scale-110 transition-transform"
          aria-label="WhatsApp"
        >
          <MessageCircle className="text-primary-foreground" size={26} />
        </motion.a>
      )}
    </AnimatePresence>
  );
};

export default StickyWhatsApp;
