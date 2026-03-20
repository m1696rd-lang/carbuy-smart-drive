import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle } from "lucide-react";

const FinalCTA = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-20 md:py-28 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsl(359 98% 42%) 0%, hsl(359 98% 52%) 50%, hsl(0 80% 35%) 100%)" }} />

      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-7xl tracking-tight text-primary-foreground mb-4">
            Tu próximo carro empieza
            <br />
            con una mejor decisión.
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-xl mx-auto">
            Escribinos y recibí asesoría para comprar mejor.
          </p>
          <a
            href="https://wa.me/50661274916?text=%C2%A1Hola!%20Me%20interesa%20cotizar%20un%20veh%C3%ADculo%20con%20CarBuy%20Costa%20Rica."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-foreground text-background px-10 py-4 rounded-md font-semibold text-lg hover:bg-foreground/90 transition-colors"
          >
            <MessageCircle size={22} />
            Hablar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
