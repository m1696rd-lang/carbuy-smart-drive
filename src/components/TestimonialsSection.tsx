import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import christopherImg from "@/assets/testimonial-christopher.png";
import byronImg from "@/assets/testimonial-byron.png";
import mariaVersaImg from "@/assets/testimonial-maria-versa.png";
import mariaKicksImg from "@/assets/testimonial-maria-kicks.png";

const testimonials = [
  {
    name: "Christopher M.",
    vehicle: "Hyundai Tucson 2012",
    tag: "Compra con enfoque de inversión",
    image: christopherImg,
    quote:
      "Compré el Tucson a muy buen precio con la idea de usarlo y eventualmente revenderlo si salía la oportunidad. Antes de cerrar, el carro fue revisado con el servicio de Juan Carlos Carvajal, que es aliado de CarBuy, entonces tuve respaldo técnico real. Además, como es mi primer carro, me han seguido ayudando después de la compra con dudas y recomendaciones. No es solo vender y ya, sí hay acompañamiento.",
  },
  {
    name: "Byron B.",
    vehicle: "Hyundai Elantra 2012",
    tag: "Compra validada + recomendación",
    image: byronImg,
    quote:
      "Antes de comprar, llevamos el carro al mecánico que yo elegí y se le hicieron pruebas sin problema. Eso me dio tranquilidad para cerrar. Hasta ahora el carro ha salido bueno y por eso mismo los recomendé con un amigo. Cuando más adelante cambie de carro o busque otro, definitivamente los voy a tomar en cuenta.",
  },
  {
    name: "María C.",
    vehicle: "Nissan Versa 2012 → Nissan Kicks 2023",
    tag: "Venta + importación",
    images: [mariaVersaImg, mariaKicksImg],
    quote:
      "Con CarBuy vendí mi Nissan Versa 2012 y también importé un Nissan Kicks 2023 desde Estados Unidos. 🇺🇸➡🇨🇷 Todo el proceso fue claro, ordenado y con acompañamiento en cada paso. Desde la venta hasta la importación, sentí respaldo y seguimiento constante.",
  },
];

const MariaCarousel = ({ images }: { images: string[] }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative aspect-square overflow-hidden group">
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={i === 0 ? "Nissan Versa 2012" : "Nissan Kicks 2023"}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <button
        onClick={() => setCurrent((prev) => (prev - 1 + images.length) % images.length)}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft size={16} className="text-foreground" />
      </button>
      <button
        onClick={() => setCurrent((prev) => (prev + 1) % images.length)}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight size={16} className="text-foreground" />
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-colors ${i === current ? "bg-primary" : "bg-foreground/30"}`}
          />
        ))}
      </div>
    </div>
  );
};

const TestimonialsSection = () => {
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
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Testimonios</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground">
            Clientes que
            <br />
            <span className="text-gradient-red">compraron mejor</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-4">
            Personas reales. Procesos reales. Resultados reales.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="rounded-xl border border-border bg-card overflow-hidden hover:shadow-card-hover hover:border-primary/30 transition-all"
            >
              {t.images ? (
                <MariaCarousel images={t.images} />
              ) : (
                <div className="aspect-square overflow-hidden">
                  <img
                    src={t.image}
                    alt={`${t.name} - ${t.vehicle}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="text-primary fill-primary" size={16} />
                  ))}
                </div>

                <span className="text-xs font-semibold text-primary uppercase tracking-wider">{t.tag}</span>

                <p className="text-muted-foreground text-sm leading-relaxed mt-3 mb-4 italic">
                  "{t.quote}"
                </p>

                <div className="border-t border-border pt-4">
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs">{t.vehicle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
