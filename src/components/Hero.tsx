import { motion } from "framer-motion";
import { Phone, FileText, ShieldCheck, Store, BadgeCheck } from "lucide-react";
import heroBg from "@/assets/store-front.jpg";

const trustBadges = [
  { icon: ShieldCheck, text: "Assistência Técnica Própria" },
  { icon: Store, text: "Loja Física" },
  { icon: BadgeCheck, text: "Garantia Real" },
];

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Showroom Miti Move - Loja de scooters e veículos elétricos"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      <div className="relative z-10 container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary-foreground/90">
              Miti Move — Mobilidade Elétrica
            </span>
          </motion.div>

          <h1 className="font-heading font-bold text-3xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-4 text-primary-foreground">
            Sua Jornada de{" "}
            <span className="text-primary">Mobilidade Elétrica</span>{" "}
            Começa Aqui
          </h1>

          <p className="text-base md:text-xl text-primary-foreground/75 mb-3 max-w-2xl leading-relaxed">
            Tecnologia, economia e inovação para transformar a forma como você se locomove. 
            Scooters, patinetes, triciclos e quadriciclos elétricos.
          </p>

          {/* Economy highlight */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-primary font-heading font-bold text-base md:text-lg mb-8"
          >
            💰 Economize até R$350/mês comparado à gasolina
          </motion.p>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-3 mb-8">
            {trustBadges.map((badge) => (
              <div key={badge.text} className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                <badge.icon className="w-4 h-4 text-primary" />
                <span>{badge.text}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contato"
              className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-heading font-bold text-base md:text-lg hover:opacity-90 transition-opacity shadow-lg"
            >
              <FileText className="w-5 h-5" />
              Solicitar Orçamento
            </a>
            <a
              href="https://wa.me/5513997761597000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/25 text-primary-foreground px-8 py-4 rounded-xl font-heading font-bold text-base md:text-lg hover:bg-primary-foreground/20 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Falar com Especialista
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
