/**
 * ============================================================
 *  SEÇÃO: GALERIA DE CLIENTES REAIS
 *  ============================================================
 *  Para editar:
 *  - Para ADICIONAR um cliente: copie um bloco do array "customers" e cole no final
 *  - Para TROCAR FOTO: substitua o arquivo em src/assets/cliente-X.png e atualize o import
 *  - Para TROCAR NOME/COMENTÁRIO: edite os campos correspondentes
 *  - Para REMOVER: delete o bloco inteiro do cliente
 *  - NÃO colocar cidade/estado para manter imagem de rede nacional
 * ============================================================
 */

import { motion } from "framer-motion";
import { Star } from "lucide-react";

// === IMPORTS DAS FOTOS DOS CLIENTES ===
import cliente1 from "@/assets/cliente-1.png";
import cliente2 from "@/assets/cliente-2.png";
import cliente3 from "@/assets/cliente-3.png";
import cliente4 from "@/assets/cliente-4.png";
import cliente5 from "@/assets/cliente-5.png";
import cliente6 from "@/assets/cliente-6.png";
import cliente7 from "@/assets/cliente-7.png";
import cliente8 from "@/assets/cliente-8.png";
import cliente9 from "@/assets/cliente-9.png";
import cliente10 from "@/assets/cliente-10.png";
import cliente11 from "@/assets/cliente-11.png";
import cliente12 from "@/assets/cliente-12.png";
import cliente13 from "@/assets/cliente-13.png";
import cliente14 from "@/assets/cliente-14.png";
import cliente15 from "@/assets/cliente-15.png";
import cliente16 from "@/assets/cliente-16.png";
import cliente17 from "@/assets/cliente-17.png";

const customers = [
  // === CLIENTE 1 ===
  { img: cliente1, name: "Família Silva", vehicle: "MK-1000", comment: "Melhor investimento que fizemos! Economia e diversão para toda a família." },
  // === CLIENTE 2 ===
  { img: cliente2, name: "Anderson", vehicle: "X-Tron", comment: "Qualidade excepcional e atendimento nota 10. Super recomendo a Miti Move!" },
  // === CLIENTE 3 ===
  { img: cliente3, name: "Roberto", vehicle: "X12 Tron", comment: "Já é meu segundo veículo comprado aqui. Confiança total na equipe!" },
  // === CLIENTE 4 ===
  { img: cliente4, name: "Família Santos", vehicle: "X20 Winca", comment: "Atendimento incrível, nos ajudaram a escolher o modelo ideal." },
  // === CLIENTE 5 ===
  { img: cliente5, name: "Carlos e Filho", vehicle: "X12 Tron", comment: "Diversão garantida! O pequeno adora passear de scooter." },
  // === CLIENTE 6 ===
  { img: cliente6, name: "João e Maria", vehicle: "X20 Winca", comment: "Casal feliz com a nova scooter! Economia e praticidade no dia a dia." },
  // === CLIENTE 7 ===
  { img: cliente7, name: "Lucas e Bruna", vehicle: "X-Tron", comment: "Experiência de compra perfeita. A scooter superou todas as expectativas!" },
  // === CLIENTE 8 ===
  { img: cliente8, name: "Família Oliveira", vehicle: "X12 Plus", comment: "Empresa séria e comprometida. Assistência técnica excelente!" },
  // === CLIENTE 9 ===
  { img: cliente9, name: "Pedro", vehicle: "X20 Winca", comment: "Minha primeira scooter elétrica e já sou fã! Atendimento top." },
  // === CLIENTE 10 ===
  { img: cliente10, name: "Fernando", vehicle: "LM-Retro", comment: "Design incrível e muito confortável. Estou apaixonado pela minha LM-Retro!" },
  // === CLIENTE 11 ===
  { img: cliente11, name: "Casal Mendes", vehicle: "X20 Winca", comment: "Compramos juntos e adoramos! Garantia de 2 anos fez toda a diferença." },
  // === CLIENTE 12 ===
  { img: cliente12, name: "Casal Lima", vehicle: "X-Tron", comment: "Atendimento consultivo e suporte pós-venda impecável!" },
  // === CLIENTE 13 ===
  { img: cliente13, name: "Família Costa", vehicle: "X12 Tron", comment: "Toda a família aprovou! Economia real no dia a dia." },
  // === CLIENTE 14 ===
  { img: cliente14, name: "Sr. José", vehicle: "X20 Winca", comment: "Praticidade e economia. Melhor compra que já fiz!" },
  // === CLIENTE 15 ===
  { img: cliente15, name: "Família Pereira", vehicle: "X20 Winca", comment: "Compramos para toda a família. O atendimento foi excepcional!" },
  // === CLIENTE 16 ===
  { img: cliente16, name: "Dona Maria", vehicle: "Triciclo Family Tron", comment: "Estabilidade e segurança! Perfeito para o meu dia a dia." },
  // === CLIENTE 17 ===
  { img: cliente17, name: "Paulo", vehicle: "X12 Tron Preto Fosco", comment: "Visual incrível e performance surpreendente. Recomendo!" },
  // === PARA ADICIONAR NOVO CLIENTE, COPIE O BLOCO ACIMA E COLE AQUI ===
];

const CustomersGallery = () => {
  return (
    <section className="py-24 md:py-32 px-4 section-alt">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Clientes Reais
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-4">
            Clientes que já escolheram a MITI MOVE
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Veja quem já faz parte da revolução da mobilidade elétrica com a Miti Move.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {customers.map((c, i) => (
            <motion.div
              key={c.name + i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden card-hover"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={c.img}
                  alt={`Cliente Miti Move - ${c.name} com ${c.vehicle}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-3 md:p-4">
                <div className="flex gap-0.5 mb-1.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 md:w-3.5 md:h-3.5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="font-heading font-semibold text-xs md:text-sm text-foreground">{c.name}</p>
                <p className="text-xs text-primary font-medium mt-0.5">{c.vehicle}</p>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed line-clamp-2">"{c.comment}"</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomersGallery;
