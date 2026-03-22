import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Car, Shield, Users, FileText, Search, TrendingDown } from "lucide-react";

const values = [
  { icon: Car, title: "Vehículos nacionales e importados", desc: "Accedé a opciones en Costa Rica y del extranjero con total respaldo." },
  { icon: Search, title: "Compra estratégica", desc: "Te ayudamos a encontrar el vehículo ideal según tu presupuesto y necesidades." },
  { icon: Users, title: "Acompañamiento real", desc: "No estás solo. Te guiamos paso a paso desde la búsqueda hasta la entrega." },
  { icon: FileText, title: "Tramitología completa", desc: "Nos encargamos de todo el papeleo legal: traspaso, inscripción, placas y permisos." },
  { icon: Shield, title: "Asesoría antes de comprar", desc: "Evaluamos opciones contigo antes de tomar decisiones importantes." },
  { icon: TrendingDown, title: "Ahorro y transparencia", desc: "Información clara, precios justos y sin sorpresas ocultas." },
];

const ValueProposition = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-background" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">¿Por qué CarBuy?</p>
          <p className="text-muted-foreground text-lg mb-4">Comprar carro no debería ser un salto de fe.</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground">
            Más que vender carros,
            <br />
            <span className="text-gradient-red">te ayudamos a comprar mejor</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 md:p-8 rounded-xl border border-border bg-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
