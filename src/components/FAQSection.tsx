import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "¿Ustedes venden carros o solo asesoran?",
    a: "Ambas. Podés comprar directamente con nosotros o usar nuestra asesoría para encontrar y validar un vehículo.",
  },
  {
    q: "¿Me pueden ayudar si ya tengo un carro visto?",
    a: "Sí. Revisamos el carro, te damos criterio real y te decimos si vale la pena o no.",
  },
  {
    q: "¿Puedo revisar el carro con mi mecánico?",
    a: "Sí, y lo recomendamos. Podés llevarlo donde tu mecánico de confianza sin problema.",
  },
  {
    q: "¿Ustedes acompañan a ver el carro?",
    a: "Sí, en casos necesarios. No solo trabajamos por mensajes, también damos acompañamiento físico.",
  },
  {
    q: "¿Importan carros?",
    a: "Sí. Trabajamos importaciones desde Estados Unidos, Corea y Panamá con procesos claros.",
  },
  {
    q: "¿Ayudan con financiamiento?",
    a: "Sí. Te orientamos con opciones según tu perfil (bancos, cooperativas y financieras).",
  },
  {
    q: "¿Qué pasa si el carro no es buena opción?",
    a: "Te lo decimos. Preferimos que no comprés a que hagás una mala decisión.",
  },
  {
    q: "¿Cuánto cuesta el servicio?",
    a: "Depende del caso. Podés escribirnos y evaluamos tu situación sin compromiso.",
  },
];

const FAQSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-surface-dark" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Preguntas frecuentes</p>
          <p className="text-muted-foreground text-lg mb-4">
            Si tenés dudas, es normal. Aquí te respondemos directo.
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight" style={{ color: "hsl(0 0% 98%)" }}>
            Dudas comunes,
            <br />
            <span className="text-gradient-red">respuestas claras</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="rounded-xl border border-primary/10 bg-surface-elevated px-5 md:px-6 overflow-hidden"
              >
                <AccordionTrigger className="text-left font-semibold text-sm md:text-base hover:no-underline py-5" style={{ color: "hsl(0 0% 92%)" }}>
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed pb-5" style={{ color: "hsl(0 0% 60%)" }}>
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
