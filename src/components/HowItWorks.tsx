import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, ClipboardCheck, Ship, FileText, CheckCircle2 } from "lucide-react";

const steps = [
  { icon: Search, num: "01", title: "Búsqueda del vehículo", desc: "Definimos juntos qué tipo de vehículo necesitás y buscamos las mejores opciones." },
  { icon: ClipboardCheck, num: "02", title: "Evaluación y revisión", desc: "Revisamos el historial, condiciones y documentación del vehículo." },
  { icon: Ship, num: "03", title: "Importación y logística", desc: "Si el vehículo viene del extranjero, gestionamos toda la logística de importación." },
  { icon: FileText, num: "04", title: "Tramitología completa", desc: "Nos encargamos de todo el papeleo legal, traspaso, placas y permisos." },
  { icon: CheckCircle2, num: "05", title: "Entrega del vehículo", desc: "Recibí tu vehículo listo, con todo en orden y sin complicaciones." },
];

const HowItWorks = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-surface-dark" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Proceso</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight" style={{ color: "hsl(0 0% 98%)" }}>
            Te acompañamos de la búsqueda
            <br />
            <span className="text-gradient-red">a la entrega</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-primary/20 -translate-x-1/2" />

          <div className="space-y-8 lg:space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`lg:grid lg:grid-cols-2 lg:gap-16 lg:py-8 ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}
              >
                <div className={`${i % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="flex items-start gap-5 p-6 rounded-xl bg-surface-elevated border border-primary/10 hover:border-primary/30 transition-colors">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                      <step.icon className="text-primary" size={26} />
                    </div>
                    <div>
                      <span className="text-primary font-display text-2xl">{step.num}</span>
                      <h3 className="font-bold text-lg mt-1 mb-2" style={{ color: "hsl(0 0% 95%)" }}>{step.title}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: "hsl(0 0% 60%)" }}>{step.desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
