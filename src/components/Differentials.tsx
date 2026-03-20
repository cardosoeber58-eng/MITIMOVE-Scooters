import { motion } from "framer-motion";
import { Wrench, ShieldCheck, CreditCard, HeadphonesIcon, Store, Leaf, ArrowRight } from "lucide-react";

const items = [
  { icon: Wrench, title: "Assistência Técnica Especializada", desc: "Equipe própria para manutenção e reparo de todos os modelos de scooters e veículos elétricos." },
  { icon: ShieldCheck, title: "Garantia Real", desc: "Garantia de fábrica com suporte direto e peças originais para seu veículo elétrico." },
  { icon: CreditCard, title: "Parcelamento Facilitado", desc: "Condições especiais de pagamento em até 12x sem juros para sua scooter elétrica." },
  { icon: HeadphonesIcon, title: "Atendimento Consultivo", desc: "Especialistas que ajudam você a escolher o veículo elétrico ideal para sua necessidade." },
  { icon: Store, title: "Loja Física Estruturada", desc: "Showroom completo para você ver, testar e comprar sua moto elétrica com segurança." },
  { icon: Leaf, title: "Compromisso com Sustentabilidade", desc: "Mobilidade elétrica limpa e econômica para um futuro mais sustentável." },
];

const Differentials = () => {
  return (
    <section id="diferenciais" className="py-24 md:py-32 px-4 section-alt">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Diferenciais Miti Move
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-4">
            Por que escolher a Miti Move?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Mais do que uma loja de veículos elétricos — a Miti Move é sua parceira completa em mobilidade sustentável.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-2xl p-7 border border-border card-hover flex gap-5"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-light flex items-center justify-center flex-shrink-0">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA after differentials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <a
            href="https://wa.me/5513997761597000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-heading font-bold hover:opacity-90 transition-opacity"
          >
            Solicitar Orçamento Agora <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Differentials;
