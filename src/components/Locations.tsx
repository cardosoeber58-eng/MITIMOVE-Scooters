/**
 * ============================================================
 *  SEÇÃO: UNIDADES / LOCALIZAÇÃO
 *  ============================================================
 *  Para editar:
 *  - Texto institucional: altere o conteúdo dentro do <p> abaixo
 *  - Horário de funcionamento: altere na linha com <Clock>
 *  - Telefone: altere na linha com <Phone>
 *  - Imagem da loja: substitua o arquivo src/assets/store-front.jpg
 * ============================================================
 */

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Store } from "lucide-react";
import storeFront from "@/assets/store-front.jpg";

const Locations = () => {
  return (
    <section id="unidades" className="py-24 md:py-32 px-4 section-alt">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Nossas Unidades
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-4">
            Presente em Todo o Brasil
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Temos lojas e afiliados por todo o Brasil, com forte presença em São Paulo e na Baixada Santista.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={storeFront}
              alt="Loja Miti Move - Showroom de scooters e veículos elétricos"
              className="rounded-2xl shadow-xl w-full object-cover aspect-video"
              loading="lazy"
            />
            <div className="mt-6 grid grid-cols-2 gap-4">
              {/* === HORÁRIO DE FUNCIONAMENTO === */}
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Clock className="w-4 h-4 text-primary" />
                Atendimento de Seg a Sáb
              </div>
              {/* === TELEFONE === */}
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                Consulte a unidade mais próxima
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-light flex items-center justify-center">
                  <Store className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground">Lojas e Afiliados</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Temos lojas e afiliados por todo o Brasil, com forte presença em São Paulo e na Baixada Santista.
                Nossa rede de atendimento garante suporte técnico especializado onde você estiver.
              </p>

              <h4 className="font-heading font-semibold text-sm text-foreground mb-3">Baixada Santista</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Santos", "São Vicente", "Praia Grande", "Guarujá", "Cubatão", "Mongaguá", "Itanhaém", "Peruíbe", "Bertioga", "Registro"].map((city) => (
                  <span key={city} className="text-xs bg-emerald-light text-primary font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" />
                    {city}
                  </span>
                ))}
              </div>

              <h4 className="font-heading font-semibold text-sm text-foreground mb-3">São Paulo</h4>
              <div className="flex flex-wrap gap-2">
                {["São Paulo Capital", "Campinas", "Sorocaba", "Osasco", "Guarulhos", "São Bernardo", "Santo André", "Mauá", "Diadema", "Ribeirão Preto"].map((city) => (
                  <span key={city} className="text-xs bg-emerald-light text-primary font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" />
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Locations;
