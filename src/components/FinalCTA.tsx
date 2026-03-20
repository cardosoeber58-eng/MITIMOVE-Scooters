import { motion } from "framer-motion";
import { Phone, ArrowRight, ShieldCheck, Wrench, CreditCard } from "lucide-react";

const FinalCTA = () => {
  return (
    <section id="contato" className="relative py-28 md:py-36">
      <div className="absolute inset-0 cta-gradient" />
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6 max-w-3xl mx-auto leading-tight">
            Transforme sua mobilidade com tecnologia e economia
          </h2>
          <p className="text-primary-foreground/80 text-lg md:text-xl mb-6 max-w-2xl mx-auto">
            Fale com nossos especialistas e descubra a scooter elétrica ideal para você.
            Atendimento consultivo e personalizado.
          </p>

          {/* Trust badges in CTA */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {[
              { icon: ShieldCheck, text: "Garantia Real" },
              { icon: Wrench, text: "Assistência Técnica" },
              { icon: CreditCard, text: "12x sem Juros" },
            ].map((b) => (
              <div key={b.text} className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                <b.icon className="w-4 h-4 text-primary-foreground" />
                <span>{b.text}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5513997761597000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-primary-foreground text-primary px-10 py-5 rounded-xl font-heading font-bold text-lg hover:opacity-90 transition-opacity shadow-xl"
            >
              <Phone className="w-6 h-6" />
              Falar no WhatsApp Agora
            </a>
            <a
              href="mailto:contato@mitimove.com.br"
              className="inline-flex items-center justify-center gap-3 border-2 border-primary-foreground/30 text-primary-foreground px-10 py-5 rounded-xl font-heading font-bold text-lg hover:bg-primary-foreground/10 transition-colors"
            >
              Enviar E-mail
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
