import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Eye, Handshake } from "lucide-react";

const TrustSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-background" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Transparencia</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground mb-6">
            Compra responsable
            <br />
            <span className="text-gradient-red">con información clara</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-12">
            En CarBuy Costa Rica creemos que una buena compra empieza con buena información.
            Ofrecemos asesoría, búsqueda, tramitología y acompañamiento, pero siempre fomentamos
            la evaluación transparente y las decisiones informadas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { icon: ShieldCheck, title: "Evaluación honesta", desc: "Te damos información real sobre el vehículo para que tomés la mejor decisión." },
            { icon: Eye, title: "Proceso transparente", desc: "Cada paso del proceso es visible y documentado. Sin letra pequeña." },
            { icon: Handshake, title: "Compromiso real", desc: "Nuestro éxito es que vos estés satisfecho con tu compra, no solo con la venta." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center mt-12 text-lg font-semibold text-primary"
        >
          No vendemos por presión.
          <br />
          <span className="text-foreground">Vendemos cuando tiene sentido.</span>
        </motion.p>
      </div>
    </section>
  );
};

export default TrustSection;
