import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Wrench, Droplets, Shield, Snowflake, MessageCircle, MapPin, ChevronDown, ChevronUp, Instagram, Facebook } from "lucide-react";

const partners = [
  {
    icon: Wrench,
    name: "JC Motors",
    subtitle: "Mecánica Automotriz",
    contact: "Juan Carlos Carvajal",
    desc: "Nuestro mecánico oficial cuenta con trato transparente y trayectoria destacada en vehículos de alto rendimiento del Gran Turismo, incluyendo su participación en el GT Challenge de Las Américas. Diagnósticos certeros, mantenimiento preventivo y revisiones generales con enfoque técnico de primer nivel.",
    waze: "https://www.waze.com/en/live-map/directions/cr/san-jose/san-juan-de-dios/jcmotors?place=ChIJC8sWrfHjoI8RdrirQSLfyKo",
    whatsapp: "https://wa.me/50661274916?text=%C2%A1Hola!%20Me%20interesa%20contactar%20a%20JC%20Motors%20por%20medio%20de%20CarBuy%20Costa%20Rica.",
  },
  {
    icon: Shield,
    name: "Oficina de Seguros",
    subtitle: "Seguro Voluntario de Automóviles",
    contact: "Kevin Morales – Wilber Hernández (Cod. 110881)",
    desc: "No esperés a último momento para proteger tu inversión. Kevin Morales, asesor de la oficina de seguros del INS de Wilber Hernández, evaluará tus necesidades reales de uso para recomendarte el tipo de seguro más adecuado: cobertura total, daños a terceros y más.",
    waze: "https://www.waze.com/en/live-map/directions/cr/san-jose/desamparados/agente-de-seguros-wilber-hernandez?place=ChIJ275dUkrjoI8R_bpB7ark-nQ",
    whatsapp: "https://wa.me/50661274916?text=%C2%A1Hola!%20Me%20interesa%20contactar%20la%20Oficina%20de%20Seguros%20por%20medio%20de%20CarBuy%20Costa%20Rica.",
  },
  {
    icon: Snowflake,
    name: "Air Solutions CR",
    subtitle: "Refrigeración Motriz",
    contact: "Adrián Mora López",
    desc: "Técnico oficial especializado en refrigeración motriz y sistemas de transporte refrigerado comercial. Diagnóstico especializado en fallas del aire acondicionado, reparación y mantenimiento, y soporte técnico para flotas con necesidades de refrigeración comercial.",
    whatsapp: "https://wa.me/50661274916?text=%C2%A1Hola!%20Me%20interesa%20contactar%20a%20Air%20Solutions%20CR%20por%20medio%20de%20CarBuy%20Costa%20Rica.",
  },
  {
    icon: Droplets,
    name: "CH Lavacar",
    subtitle: "Limpieza y Cuidado Automotriz",
    contact: "CH Lavacar",
    desc: "Aliado especializado en limpieza y cuidado automotriz. Lavado completo, aspirado, limpieza de vestiduras, pulido de faros y tratamientos de estética automotriz que mantienen tu vehículo limpio, protegido y con presentación impecable.",
    waze: "https://www.waze.com/en/live-map/directions/cr/san-jose/san-jose/ch-lavacar?place=ChIJS7AHFM7joI8RyRTjv3gp7rY",
    whatsapp: "https://wa.me/50661274916?text=%C2%A1Hola!%20Me%20interesa%20contactar%20a%20CH%20Lavacar%20por%20medio%20de%20CarBuy%20Costa%20Rica.",
    facebook: "https://www.facebook.com/profile.php?id=100083239026930",
    instagram: "https://www.instagram.com/ch.lavacar/",
  },
];

const PartnersSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedPartner, setExpandedPartner] = useState<string | null>(null);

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
            Una red completa de servicios automotrices de confianza para respaldarte antes, durante y después de tu compra.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {partners.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-xl border border-border hover:border-primary/30 transition-all overflow-hidden"
            >
              <button
                onClick={() => setExpandedPartner(expandedPartner === item.name ? null : item.name)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{item.name}</h3>
                    <p className="text-muted-foreground text-sm">{item.subtitle}</p>
                  </div>
                </div>
                {expandedPartner === item.name ? (
                  <ChevronUp className="text-primary flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-muted-foreground flex-shrink-0" size={20} />
                )}
              </button>

              {expandedPartner === item.name && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-5 md:px-6 pb-5 md:pb-6 pt-0"
                >
                  <p className="text-primary font-medium text-sm mb-2">{item.contact}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.whatsapp && (
                      <a
                        href={item.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <MessageCircle size={14} />
                        WhatsApp
                      </a>
                    )}
                    {item.waze && (
                      <a
                        href={item.waze}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <MapPin size={14} />
                        Waze
                      </a>
                    )}
                    {item.facebook && (
                      <a
                        href={item.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <Facebook size={14} />
                        Facebook
                      </a>
                    )}
                    {item.instagram && (
                      <a
                        href={item.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <Instagram size={14} />
                        Instagram
                      </a>
                    )}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
