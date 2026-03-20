import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle } from "lucide-react";
import carbuyLogo from "@/assets/carbuy-logo.png";

const socials = [
  { name: "TikTok", url: "https://www.tiktok.com/@carbuy.cr", icon: "🎵" },
  { name: "Instagram", url: "https://www.instagram.com/carbuy_cr/", icon: "📸" },
  { name: "Facebook", url: "https://www.facebook.com/CarBuyCR/", icon: "👍" },
  { name: "Canal WhatsApp", url: "https://bit.ly/43Ve5Wv", icon: "📢" },
];

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contacto" className="py-20 md:py-28 bg-surface-dark" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Contacto</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight" style={{ color: "hsl(0 0% 98%)" }}>
            Conectá con
            <br />
            <span className="text-gradient-red">CarBuy Costa Rica</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {socials.map((s, i) => (
              <motion.a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col items-center gap-2 p-5 rounded-xl bg-surface-elevated border border-primary/10 hover:border-primary/40 transition-all group"
              >
                <span className="text-2xl">{s.icon}</span>
                <span className="text-sm font-medium group-hover:text-primary transition-colors" style={{ color: "hsl(0 0% 80%)" }}>
                  {s.name}
                </span>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-center"
          >
            <a
              href="https://wa.me/50661274916?text=%C2%A1Hola!%20Me%20interesa%20cotizar%20un%20veh%C3%ADculo%20con%20CarBuy%20Costa%20Rica."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-4 rounded-md font-semibold text-lg hover:bg-primary/90 transition-colors"
            >
              <MessageCircle size={22} />
              Escribinos por WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-primary/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <img src={carbuyLogo} alt="CarBuy Costa Rica" className="h-10 w-auto opacity-60" />
          <p className="text-xs" style={{ color: "hsl(0 0% 50%)" }}>
            © {new Date().getFullYear()} CarBuy Costa Rica. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
