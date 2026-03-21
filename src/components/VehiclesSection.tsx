import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Facebook, Instagram, MessageCircle } from "lucide-react";

const channels = [
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://www.facebook.com/CarBuyCR/",
    label: "Ver carros en Facebook",
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/carbuy_cr/",
    label: "Ver carros en Instagram",
  },
  {
    name: "TikTok",
    emoji: "🎵",
    url: "https://www.tiktok.com/@carbuy.cr",
    label: "Ver carros en TikTok",
  },
  {
    name: "Canal WhatsApp",
    icon: MessageCircle,
    url: "https://bit.ly/43Ve5Wv",
    label: "Canal con actualizaciones",
  },
];

const VehiclesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-surface-dark" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Inventario</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight" style={{ color: "hsl(0 0% 98%)" }}>
            Vehículos
            <br />
            <span className="text-gradient-red">disponibles</span>
          </h2>
          <p className="text-lg mt-4 max-w-2xl mx-auto leading-relaxed" style={{ color: "hsl(0 0% 65%)" }}>
            Publicamos constantemente nuevas opciones en nuestros canales.
            Podés ver carros disponibles, precios actualizados y oportunidades reales en tiempo real.
          </p>
          <p className="text-primary font-semibold text-sm mt-3">
            No dependemos de un inventario estático. Siempre hay movimiento.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-10">
          {channels.map((ch, i) => (
            <motion.a
              key={ch.name}
              href={ch.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 p-5 rounded-xl bg-surface-elevated border border-primary/10 hover:border-primary/40 transition-all group"
            >
              {ch.icon ? (
                <ch.icon className="text-primary" size={28} />
              ) : (
                <span className="text-2xl">{ch.emoji}</span>
              )}
              <span className="text-sm font-medium text-center group-hover:text-primary transition-colors" style={{ color: "hsl(0 0% 80%)" }}>
                {ch.label}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Example post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center space-y-4"
        >
          <a
            href="https://www.facebook.com/share/p/1AXMwjL4Gp/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors underline underline-offset-4"
          >
            👉 Ver ejemplo reciente en Facebook
          </a>
          <p className="text-sm max-w-lg mx-auto italic" style={{ color: "hsl(0 0% 55%)" }}>
            "Si ves algo que te interesa, escribinos y te ayudamos a analizar si realmente vale la pena."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default VehiclesSection;
