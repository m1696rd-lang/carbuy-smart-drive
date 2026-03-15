import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Landmark, Wallet, ArrowRight } from "lucide-react";

const options = [
  { icon: Landmark, title: "Bancos", desc: "Financiamiento con las principales entidades bancarias del país." },
  { icon: Building2, title: "Cooperativas", desc: "Opciones accesibles con cooperativas de ahorro y crédito." },
  { icon: Wallet, title: "Financieras privadas", desc: "Alternativas flexibles para diferentes perfiles crediticios." },
];

const FinancingSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="financiamiento" className="py-20 md:py-28 bg-surface-dark" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Financiamiento</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight" style={{ color: "hsl(0 0% 98%)" }}>
            Opciones de financiamiento
            <br />
            <span className="text-gradient-red">a tu medida</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          {options.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-xl bg-surface-elevated border border-primary/10 hover:border-primary/30 transition-all text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={30} />
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ color: "hsl(0 0% 95%)" }}>{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "hsl(0 0% 60%)" }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <a
            href="https://wa.me/50688888888"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold hover:bg-primary/90 transition-colors"
          >
            Consultar financiamiento
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FinancingSection;
