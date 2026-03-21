import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Wrench, Droplets, Shield, Snowflake, MessageCircle, MapPin, ChevronDown, ChevronUp, Instagram, Facebook, Paintbrush } from "lucide-react";

const partners = [
  {
    icon: Wrench,
    name: "JC Motors",
    subtitle: "Mecánica Automotriz",
    contact: "Juan Carlos Carvajal",
    desc: "Nuestro mecánico oficial cuenta con trato transparente y trayectoria destacada en vehículos de alto rendimiento del Gran Turismo, incluyendo su participación en el GT Challenge de Las Américas. Diagnósticos certeros, mantenimiento preventivo y revisiones generales con enfoque técnico de primer nivel.",
    waze: "https://www.waze.com/en/live-map/directions/cr/san-jose/san-juan-de-dios/jcmotors?place=ChIJC8sWrfHjoI8RdrirQSLfyKo",
    whatsapp: "https://api.whatsapp.com/send?phone=50672332316&text=%20%C2%A1Hola%20Juan%20Carlos!%20%F0%9F%91%A8%E2%80%8D%F0%9F%94%A7%0A%0AVengo%20de%20parte%20de%20CarBuy%20Costa%20Rica.%0AMe%20gustar%C3%ADa%20recibir%20soporte%2C%20una%20revisi%C3%B3n%20mec%C3%A1nica%2C%20%20un%20arreglo%20o%20cotizar%20un%20repuesto%20de%20un%20veh%C3%ADculo.%0A%C2%BFPod%C3%A9s%20ayudarme%20con%20eso%3F",
  },
  {
    icon: Shield,
    name: "Oficina de Seguros",
    subtitle: "Seguro Voluntario de Automóviles",
    contact: "Kevin Morales – Wilber Hernández (Cod. 110881)",
    desc: "No esperés a último momento para proteger tu inversión. Kevin Morales, asesor de la oficina de seguros del INS de Wilber Hernández, evaluará tus necesidades reales de uso para recomendarte el tipo de seguro más adecuado: cobertura total, daños a terceros y más.",
    waze: "https://www.waze.com/en/live-map/directions/cr/san-jose/desamparados/agente-de-seguros-wilber-hernandez?place=ChIJ275dUkrjoI8R_bpB7ark-nQ",
    whatsapp: "https://api.whatsapp.com/send?phone=50683665357&text=%C2%A1Hola%20Kevin!%20%F0%9F%91%8B%20Me%20refirieron%20desde%20CarBuy%20Costa%20Rica%0A%0A%F0%9F%9A%97.%20Estoy%20buscando%20asesor%C3%ADa%20para%20asegurar%20mi%20veh%C3%ADculo%20%F0%9F%93%91%F0%9F%94%92.%20%C2%BFMe%20pod%C3%A9s%20ayudar%3F",
  },
  {
    icon: Snowflake,
    name: "Air Solutions CR",
    subtitle: "Refrigeración Motriz",
    contact: "Adrián Mora López",
    desc: "Técnico oficial especializado en refrigeración motriz y sistemas de transporte refrigerado comercial. Diagnóstico especializado en fallas del aire acondicionado, reparación y mantenimiento, y soporte técnico para flotas con necesidades de refrigeración comercial.",
    whatsapp: "https://api.whatsapp.com/send?phone=50671168562&text=%F0%9F%91%8B%20%C2%A1Hola%20Adri%C3%A1n!%0A%0AVi%20tu%20contacto%20en%20CarBuy%20Costa%20Rica%20y%20me%20interesa%20una%20consulta%20sobre%20el%20servicio%20en%20refrigeraci%C3%B3n%20y%20aire%20acondicionado.%0A%0A%C2%BFPod%C3%A9s%20ayudarme%20con%20una%20revisi%C3%B3n%2C%20cotizaci%C3%B3n%2C%20repuesto%20o%20reparaci%C3%B3n%3F",
    facebook: "https://www.facebook.com/p/Air-Solutions-28-61556461706678/",
    instagram: "https://www.instagram.com/airsolutions28/",
  },
  {
    icon: Droplets,
    name: "CH Lavacar",
    subtitle: "Limpieza y Cuidado Automotriz",
    contact: "CH Lavacar",
    desc: "Aliado especializado en limpieza y cuidado automotriz. Lavado completo, aspirado, limpieza de vestiduras, pulido de faros y tratamientos de estética automotriz que mantienen tu vehículo limpio, protegido y con presentación impecable.",
    waze: "https://www.waze.com/en/live-map/directions/cr/san-jose/san-jose/ch-lavacar?place=ChIJS7AHFM7joI8RyRTjv3gp7rY",
    whatsapp: "https://api.whatsapp.com/send?phone=50687359393&text=Hola%F0%9F%91%8B%0AMe%20recomendaron%20CH%20Lavacar%20%F0%9F%A7%BC%20desde%20%F0%9F%9A%97%20CarBuy%20Costa%20Rica.%0A%0AMe%20gustar%C3%ADa%20consultar%20por%20los%20servicios%20de%20lavado%20y%20cuidado%20del%20veh%C3%ADculo.%20%E2%9C%A8%F0%9F%92%8E",
    facebook: "https://www.facebook.com/profile.php?id=100083239026930",
    instagram: "https://www.instagram.com/ch.lavacar/",
  },
  {
    icon: Paintbrush,
    name: "Jorge Montero",
    subtitle: "Taller de Pintura",
    contact: "Jorge Montero",
    desc: "Aliado especializado en pintura automotriz. Contactá a Jorge Montero para cotizaciones de pintura, retoques y acabados profesionales para tu vehículo.",
    whatsapp: "https://api.whatsapp.com/send?phone=50689255136&text=%C2%A1Hola%20Jorge!%20%F0%9F%91%8B%20Me%20refirieron%20desde%20CarBuy%20Costa%20Rica.%20Me%20gustar%C3%ADa%20consultar%20sobre%20servicios%20de%20pintura%20automotriz.",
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
