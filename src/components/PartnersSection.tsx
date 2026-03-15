import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Wrench, Droplets, Package, FileText, Truck } from "lucide-react";

const partners = [
  { icon: Wrench, name: "Talleres", desc: "Mecánica y mantenimiento de confianza" },
  { icon: Droplets, name: "Lavacar", desc: "Centros de lavado y detailing" },
  { icon: Package, name: "Repuestos", desc: "Proveedores de repuestos originales y genéricos" },
  { icon: FileText, name: "Tramitadores", desc: "Gestión de trámites vehiculares" },
  { icon: Truck, name: "Logística", desc: "Transporte y traslado de vehículos" },
];

const PartnersSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="aliados" className="py-20 md:py-28 bg-background" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Ecosistema</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground">
            Aliados comerciales
            <br />
            <span className="text-gradient-red">motrices</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Una red completa de servicios automotrices para respaldarte antes, durante y después de tu compra.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {partners.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group flex flex-col items-center text-center p-6 rounded-xl border border-border hover:border-primary/30 hover:shadow-card-hover transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={26} />
              </div>
              <h3 className="font-bold text-foreground text-sm mb-1">{item.name}</h3>
              <p className="text-muted-foreground text-xs">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
