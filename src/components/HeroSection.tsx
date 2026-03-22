import { motion } from "framer-motion";
import { MessageCircle, CreditCard } from "lucide-react";
import heroImage from "@/assets/hero-car.jpg";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="CarBuy Costa Rica" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsla(0,0%,0%,0.88) 0%, hsla(0,0%,0%,0.65) 50%, hsla(359,98%,52%,0.12) 100%)" }} />
      </div>

      {/* Red accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-primary origin-left"
      />

      <div className="container relative z-10 pt-24 pb-16">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-primary font-semibold text-sm md:text-base tracking-widest uppercase mb-4"
          >
            CarBuy Costa Rica
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none tracking-tight mb-6"
            style={{ color: "hsl(0 0% 98%)" }}
          >
            Comprá mejor.
            <br />
            <span className="text-gradient-red">Comprá inteligente.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
            style={{ color: "hsl(0 0% 75%)" }}
          >
            No comprés carro a ciegas.
            <br />
            Te asesoramos, revisamos y te acompañamos para que tomés una decisión segura.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="https://wa.link/ab4b8y"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold text-lg hover:bg-primary/90 transition-all animate-pulse-glow"
            >
              <MessageCircle size={20} />
              Recibir asesoría por WhatsApp
            </a>
            <a
              href="#financiamiento"
              className="inline-flex items-center justify-center gap-2 border-2 border-primary/40 px-8 py-4 rounded-md font-semibold text-lg hover:border-primary hover:bg-primary/10 transition-all"
              style={{ color: "hsl(0 0% 95%)" }}
            >
              <CreditCard size={20} />
              Ver opciones de financiamiento
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="mt-4 text-sm"
            style={{ color: "hsl(0 0% 55%)" }}
          >
            Asesoría, revisión y acompañamiento real.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
