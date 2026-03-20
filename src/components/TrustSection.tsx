import { motion } from "framer-motion";
import { Building2, MapPin, Clock, ShieldCheck, Wrench, Award } from "lucide-react";
import storeFront from "@/assets/store-front.jpg";
import aboutTeam from "@/assets/about-team.jpg";

const trustBadges = [
  { icon: ShieldCheck, label: "Garantia Real" },
  { icon: Wrench, label: "Assistência Técnica" },
  { icon: Award, label: "Empresa Nacional" },
];

const TrustSection = () => {
  return (
    <section className="py-24 md:py-32 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Empresa Real e Estruturada
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-4">
            Conheça Nossa Estrutura
          </h2>
        </motion.div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {trustBadges.map((badge) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 bg-emerald-light px-5 py-3 rounded-full"
            >
              <badge.icon className="w-5 h-5 text-primary" />
              <span className="font-heading font-bold text-sm text-foreground">{badge.label}</span>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden aspect-video"
          >
            <img src={storeFront} alt="Fachada da Loja Miti Move - Showroom de veículos elétricos" className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl overflow-hidden aspect-video"
          >
            <img src={aboutTeam} alt="Equipe Miti Move - Especialistas em mobilidade elétrica" className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-xl p-5 flex items-center gap-4">
            <Building2 className="w-6 h-6 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">CNPJ</p>
              <p className="font-heading font-bold text-sm text-foreground">00.000.000/0001-00</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-5 flex items-center gap-4">
            <MapPin className="w-6 h-6 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Endereço</p>
              <p className="font-heading font-bold text-sm text-foreground">Praia Grande, SP</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-5 flex items-center gap-4">
            <Clock className="w-6 h-6 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Funcionamento</p>
              <p className="font-heading font-bold text-sm text-foreground">Seg–Sex 9h às 18h</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
