import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Building2, Landmark, ArrowRight, Mail, Phone, MessageCircle, ChevronDown, ChevronUp, Globe, Wallet } from "lucide-react";

const financingPartners = [
  {
    category: "Financiamiento Propio",
    icon: Wallet,
    partners: [
      {
        name: "CarBuy Costa Rica",
        contact: "Financiamiento Directo",
        role: "Sujeto a aprobación",
        desc: "Contamos con financiamiento propio para tu vehículo. Consultá con nosotros para conocer los requisitos y condiciones. Sujeto a evaluación y aprobación.",
        email: null,
        whatsapp: "https://wa.me/50661274916?text=%C2%A1Hola!%20Me%20interesa%20consultar%20sobre%20el%20financiamiento%20propio%20de%20CarBuy%20Costa%20Rica.%20%C2%BFCu%C3%A1les%20son%20los%20requisitos%3F",
      },
    ],
  },
  {
    category: "Cooperativas",
    icon: Building2,
    partners: [
      {
        name: "Coopealianza",
        contact: "Jordan Rueda",
        desc: "Comunicáte directamente con el Asesor Jordan Rueda de Coopealianza por medio del correo, WhatsApp o por el formulario web.",
        email: "mailto:centrodeventas@coopealianza.fi.cr?subject=Consulta%20de%20cr%C3%A9dito%20personal%20a%20CarBuy%20Costa%20Rica&body=%C2%A1Hola!%20Jordan%20Rueda%2C%20me%20refirieron%20de%20CarBuy%20Costa%20Rica%20para%20consultar%20informaci%C3%B3n%20sobre%20opciones%20de%20cr%C3%A9dito%20personal.",
        whatsapp: "https://wa.me/50661274916?text=%C2%A1Hola!%20Jordan%20Rueda%2C%20me%20refirieron%20de%20CarBuy%20Costa%20Rica%20para%20consultar%20sobre%20cr%C3%A9dito%20personal.",
        website: "https://coopealianza.fi.cr/solicitud-de-servicio-asesor/?prod=Credito&ori=Formulario_Electronico&tipo=NEW&ase=jrueda",
      },
      {
        name: "Coopenae",
        contact: "Cristian Herrera Campos",
        role: "Ejecutivo de Fuerza de Ventas",
        desc: "Cristian Herrera te puede ayudar con opciones de financiamiento personal. Si sos asalariado con al menos 1 año de laborar y salario bruto desde ₡450,000, podés aplicar.",
        email: "mailto:cherrera@coopenae.fi.cr?subject=Consulta%20de%20cr%C3%A9dito%20personal%20a%20CarBuy%20Costa%20Rica&body=%C2%A1Hola!%20Cristian%20Herrera%2C%20me%20refirieron%20de%20CarBuy%20Costa%20Rica%20para%20consultar%20informaci%C3%B3n%20sobre%20opciones%20de%20cr%C3%A9dito%20personal.",
        whatsapp: "https://wa.me/50622579060?text=%C2%A1Hola!%20Cristian%20Herrera%2C%20me%20refirieron%20de%20CarBuy%20Costa%20Rica%20para%20consultar%20sobre%20cr%C3%A9dito%20personal.",
        phone: "+506 2257-9060 ext. 6140",
      },
    ],
  },
  {
    category: "Bancos",
    icon: Landmark,
    partners: [
      {
        name: "Banco Nacional",
        contact: "Weiner Spence",
        role: "Asesor Bancario",
        desc: "Hablá directamente con el Asesor Weiner Spence del Banco Nacional por medio del correo o WhatsApp y consultá por las opciones de crédito disponibles.",
        email: "mailto:wspencer@bncr.fi.cr?subject=Consulta%20de%20cr%C3%A9dito%20personal%20a%20CarBuy%20Costa%20Rica&body=%C2%A1Hola!%20Weiner%20Spence%2C%20me%20refirieron%20de%20CarBuy%20Costa%20Rica%20para%20consultar%20informaci%C3%B3n%20sobre%20opciones%20de%20cr%C3%A9dito%20personal.",
        whatsapp: "https://wa.me/50661274916?text=%C2%A1Hola!%20Weiner%20Spence%2C%20me%20refirieron%20de%20CarBuy%20Costa%20Rica%20para%20consultar%20sobre%20cr%C3%A9dito%20personal.",
      },
      {
        name: "Banco Nacional",
        contact: "Minor Espinoza",
        desc: "Consultá directamente con el Asesor Minor Espinoza del Banco Nacional por medio del correo y solicitá información sobre los préstamos disponibles.",
        email: "mailto:mespinozac@bncr.fi.cr?subject=Consulta%20de%20cr%C3%A9dito%20personal%20a%20CarBuy%20Costa%20Rica&body=%C2%A1Hola!%20Minor%20Espinoza%2C%20me%20refirieron%20de%20CarBuy%20Costa%20Rica%20para%20consultar%20informaci%C3%B3n%20sobre%20opciones%20de%20cr%C3%A9dito%20personal.",
        whatsapp: null,
      },
      {
        name: "Banco Popular",
        contact: "Jose Pablo Morales",
        desc: "Contactá por WhatsApp al asesor del Banco Popular Jose Pablo Morales y pedí información sobre los créditos disponibles.",
        email: null,
        whatsapp: "https://wa.me/50661274916?text=%C2%A1Hola!%20Jose%20Pablo%20Morales%2C%20me%20refirieron%20de%20CarBuy%20Costa%20Rica%20para%20consultar%20sobre%20cr%C3%A9dito%20disponible.",
      },
    ],
  },
];

const FinancingSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  return (
    <section id="financiamiento" className="py-20 md:py-28 bg-surface-dark" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Opciones de Financiamiento</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight" style={{ color: "hsl(0 0% 98%)" }}>
            Opciones de financiamiento
            <br />
            <span className="text-gradient-red">a tu medida</span>
          </h2>
          <p className="text-lg mt-4 max-w-2xl mx-auto" style={{ color: "hsl(0 0% 60%)" }}>
            Trabajamos con asesores de confianza en cooperativas y bancos para que encontrés el crédito ideal según tu perfil.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {financingPartners.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.15 }}
            >
              <button
                onClick={() => setExpandedCategory(expandedCategory === group.category ? null : group.category)}
                className="w-full flex items-center justify-between p-6 rounded-xl bg-surface-elevated border border-primary/10 hover:border-primary/30 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <group.icon className="text-primary" size={28} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-lg" style={{ color: "hsl(0 0% 95%)" }}>{group.category}</h3>
                    <p className="text-sm" style={{ color: "hsl(0 0% 60%)" }}>{group.partners.length} asesores disponibles</p>
                  </div>
                </div>
                {expandedCategory === group.category ? (
                  <ChevronUp className="text-primary" size={24} />
                ) : (
                  <ChevronDown size={24} style={{ color: "hsl(0 0% 50%)" }} />
                )}
              </button>

              {expandedCategory === group.category && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-2 space-y-3 pl-4 md:pl-8"
                >
                  {group.partners.map((partner, pi) => (
                    <motion.div
                      key={`${partner.name}-${partner.contact}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: pi * 0.1 }}
                      className="p-5 rounded-xl bg-surface-elevated/50 border border-border/50"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <h4 className="font-bold" style={{ color: "hsl(0 0% 95%)" }}>{partner.name}</h4>
                          <p className="text-primary font-medium text-sm">{partner.contact}</p>
                          {partner.role && (
                            <p className="text-xs mt-0.5" style={{ color: "hsl(0 0% 50%)" }}>{partner.role}</p>
                          )}
                          <p className="text-sm mt-2 leading-relaxed" style={{ color: "hsl(0 0% 60%)" }}>{partner.desc}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {partner.email && (
                            <a
                              href={partner.email}
                              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            >
                              <Mail size={14} />
                              Correo
                            </a>
                          )}
                          {partner.whatsapp && (
                            <a
                              href={partner.whatsapp}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            >
                              <MessageCircle size={14} />
                              WhatsApp
                            </a>
                          )}
                          {partner.phone && (
                            <a
                              href={`tel:${partner.phone}`}
                              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            >
                              <Phone size={14} />
                              Llamar
                            </a>
                          )}
                          {partner.website && (
                            <a
                              href={partner.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            >
                              <Globe size={14} />
                              Formulario Web
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/50661274916?text=%C2%A1Hola!%20Me%20interesa%20consultar%20opciones%20de%20financiamiento%20con%20CarBuy%20Costa%20Rica."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold hover:bg-primary/90 transition-colors"
          >
            <MessageCircle size={18} />
            Consultar opciones de financiamiento
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FinancingSection;
