/**
 * ============================================================
 *  SEÇÃO: PRODUTOS
 * ============================================================
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Badge, Sparkles, Flame, TrendingUp, Fuel, ChevronDown, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";

const Products = () => {
  const [expandedProduct, setExpandedProduct] = useState<string | null>(null);

  const toggleExpand = (name: string) => {
    setExpandedProduct(prev => prev === name ? null : name);
  };

  return (
    <section id="produtos" className="py-24 md:py-32 px-4">
      <div className="container mx-auto">
        {/* === TÍTULO DA SEÇÃO DE PRODUTOS === */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">
            Nossos Veículos Elétricos
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-4">
            Portfólio de Scooters e Veículos Elétricos
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Descubra a linha completa de scooters elétricas, patinetes e triciclos da Miti Move. Mobilidade elétrica urbana com economia real.
          </p>
        </motion.div>

        {/* === BANNER DE URGÊNCIA === */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 bg-primary/10 border border-primary/20 rounded-xl px-6 py-3 mb-12 max-w-lg mx-auto"
        >
          <Flame className="w-5 h-5 text-primary animate-pulse" />
          <p className="text-sm font-semibold text-foreground">
            Alta procura — <span className="text-primary">Estoque limitado</span> em alguns modelos
          </p>
        </motion.div>

        {/* === COMPARATIVO DE ECONOMIA === */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-12 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h3 className="font-heading font-bold text-lg text-foreground">Compare e Economize</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 text-center">
            <div className="bg-destructive/10 rounded-xl p-4">
              <Fuel className="w-5 h-5 text-destructive mx-auto mb-2" />
              <p className="text-2xl font-heading font-bold text-foreground">R$600</p>
              <p className="text-xs text-muted-foreground">Gasto médio/mês com gasolina</p>
            </div>
            <div className="flex items-center justify-center">
              <span className="text-2xl font-heading font-bold text-muted-foreground">vs</span>
            </div>
            <div className="bg-emerald-light rounded-xl p-4">
              <Sparkles className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-2xl font-heading font-bold text-primary">R$25</p>
              <p className="text-xs text-muted-foreground">Gasto médio/mês com elétrico</p>
            </div>
          </div>
        </motion.div>

        {/* === GRID DE PRODUTOS === */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => {
            const isExpanded = expandedProduct === product.name;
            return (
              <motion.article
                key={product.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group bg-card border border-border rounded-2xl overflow-hidden card-hover flex flex-col"
              >
                <div className="relative aspect-square bg-secondary overflow-hidden">
                  <img
                    src={product.img}
                    alt={`${product.name} - Veículo elétrico Miti Move para mobilidade urbana sustentável`}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {product.badge && (
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-primary text-primary-foreground px-3 py-1.5 rounded-full text-xs font-bold">
                      {product.badge === "Mais Vendido" ? <Badge className="w-3.5 h-3.5" /> : product.badge === "Alta Procura" ? <Flame className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                      {product.badge}
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-heading font-bold text-xl text-foreground mb-2">{product.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">{product.shortDescription}</p>

                  {/* === HIGHLIGHTS (CNH, Capacete, etc.) === */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {product.highlights.map((highlight) => (
                      <span key={highlight} className="inline-flex items-center gap-1 text-xs bg-primary/10 text-primary font-semibold px-2.5 py-1 rounded-full">
                        <ShieldCheck className="w-3 h-3" />
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs font-semibold text-primary mb-4 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {product.economy}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.specs.map((spec) => (
                      <span key={spec} className="text-xs bg-emerald-light text-primary font-medium px-3 py-1 rounded-full">
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* === BOTÃO MAIS INFORMAÇÕES === */}
                  <button
                    onClick={() => toggleExpand(product.name)}
                    className="flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors mb-4 w-full py-2 rounded-xl border border-primary/20 hover:bg-primary/5"
                  >
                    {isExpanded ? "Menos Informações" : "Mais Informações"}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line border-t border-border pt-4 mb-4">
                          {product.fullDescription}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-auto flex flex-col gap-2">
                    <a
                      href="https://wa.me/5513997761597000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-heading font-bold text-sm px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
                    >
                      Solicitar Orçamento <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* === CTA APÓS PRODUTOS === */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-4">Não encontrou o modelo ideal?</p>
          <a
            href="https://wa.me/5513997761597000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-heading font-bold hover:opacity-90 transition-opacity"
          >
            Fale com um Especialista <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
