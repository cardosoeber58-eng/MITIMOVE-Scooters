import { motion } from "framer-motion";
import { Star, Quote, ArrowRight } from "lucide-react";

const testimonials = [
  {
    name: "Marcos S.",
    rating: 5,
    text: "Comprei minha scooter elétrica na Miti Move e foi a melhor decisão. Economizo muito com combustível e o atendimento da equipe é excepcional. Recomendo demais!",
    vehicle: "X20 Winca",
  },
  {
    name: "Fernanda O.",
    rating: 5,
    text: "Atendimento nota 10! Me ajudaram a escolher o modelo ideal para meu dia a dia. A assistência técnica é rápida e eficiente. Empresa séria e confiável.",
    vehicle: "LM-Retro",
  },
  {
    name: "Ricardo A.",
    rating: 5,
    text: "Já estou no meu segundo veículo comprado na Miti Move. A qualidade dos produtos e o suporte pós-venda são incomparáveis. Parceiros de verdade!",
    vehicle: "X12 Tron",
  },
];

const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-24 md:py-32 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Depoimentos Reais
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Milhares de clientes satisfeitos em todo o Brasil confiam na Miti Move.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-8 border border-border card-hover relative"
            >
              <Quote className="w-10 h-10 text-primary/10 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-4">"{t.text}"</p>
              <p className="text-xs text-primary font-semibold mb-4">Veículo: {t.vehicle}</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-light flex items-center justify-center font-heading font-bold text-primary text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">Cliente Miti Move</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA after testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <p className="text-muted-foreground mb-4">Junte-se a +3.000 clientes satisfeitos</p>
          <a
            href="https://wa.me/5513997761597000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-heading font-bold hover:opacity-90 transition-opacity"
          >
            Quero Minha Scooter Elétrica <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
