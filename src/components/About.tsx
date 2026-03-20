import { motion } from "framer-motion";
import { CheckCircle, Leaf, Eye, Target, ArrowRight } from "lucide-react";
import aboutImg from "@/assets/about-team.jpg";

const About = () => {
  return (
    <section id="sobre" className="py-24 md:py-32 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img
                src={aboutImg}
                alt="Equipe Miti Move - Especialistas em mobilidade elétrica sustentável"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-2xl p-6 shadow-xl hidden md:block">
                <p className="font-heading font-bold text-3xl">8+</p>
                <p className="text-sm font-medium opacity-90">Anos no<br />Mercado</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">
              Sobre a Miti Move
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-6">
              Mobilidade Sustentável com Tecnologia e Segurança
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A Miti Move é especializada em veículos elétricos urbanos, oferecendo soluções modernas, 
              econômicas e sustentáveis para mobilidade individual. Atuamos com scooters elétricas, patinetes elétricos, 
              triciclos e quadriciclos elétricos, sempre com foco em qualidade, inovação e suporte 
              técnico especializado.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Com presença em diversas cidades e assistência técnica própria, somos referência 
              regional no setor de mobilidade elétrica sustentável, entregando não apenas veículos, mas uma 
              experiência completa de transporte inteligente e economia urbana.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-emerald-light rounded-xl p-4 text-center">
                <Target className="w-6 h-6 text-primary mx-auto mb-2" />
                <h4 className="font-heading font-bold text-sm text-foreground">Missão</h4>
                <p className="text-xs text-muted-foreground mt-1">Democratizar a mobilidade elétrica sustentável</p>
              </div>
              <div className="bg-emerald-light rounded-xl p-4 text-center">
                <Eye className="w-6 h-6 text-primary mx-auto mb-2" />
                <h4 className="font-heading font-bold text-sm text-foreground">Visão</h4>
                <p className="text-xs text-muted-foreground mt-1">Ser a maior referência em mobilidade elétrica do Brasil</p>
              </div>
              <div className="bg-emerald-light rounded-xl p-4 text-center">
                <Leaf className="w-6 h-6 text-primary mx-auto mb-2" />
                <h4 className="font-heading font-bold text-sm text-foreground">Valores</h4>
                <p className="text-xs text-muted-foreground mt-1">Inovação, sustentabilidade e compromisso</p>
              </div>
            </div>

            {/* CTA after about */}
            <a
              href="https://wa.me/5513997761597000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-heading font-bold text-sm hover:opacity-90 transition-opacity"
            >
              Conheça Nossa Loja <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
