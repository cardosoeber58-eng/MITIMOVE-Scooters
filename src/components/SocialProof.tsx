import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Users, ShoppingCart, Calendar, Star, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: Users, value: 3000, suffix: "+", label: "Clientes Atendidos" },
  { icon: ShoppingCart, value: 5000, suffix: "+", label: "Veículos Comercializados" },
  { icon: Calendar, value: 8, suffix: "+", label: "Anos de Mercado" },
  { icon: Star, value: 5, suffix: ".0", label: "Avaliação Média", isDecimal: true },
  { icon: MapPin, value: 20, suffix: "", label: "Cidades Atendidas" },
];

const AnimatedCounter = ({ value, suffix, isDecimal }: { value: number; suffix: string; isDecimal?: boolean }) => {
  const [displayed, setDisplayed] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const start = Date.now();
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayed(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
            else setDisplayed(value);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  const format = (n: number) => {
    if (isDecimal) return n.toFixed(0);
    return n >= 1000 ? `${(n / 1000).toFixed(0)}.000` : n.toString();
  };

  return (
    <div ref={ref} className="font-heading font-bold text-2xl md:text-4xl text-foreground mb-1">
      {format(displayed)}{suffix}
    </div>
  );
};

const SocialProof = () => {
  return (
    <section className="relative -mt-16 z-20 container mx-auto px-4">
      <div className="bg-card rounded-2xl shadow-2xl border border-border p-5 md:p-12 glow-green">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-5 md:gap-8 mb-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-emerald-light flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-7 h-7 text-primary" />
              </div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} isDecimal={stat.isDecimal} />
              <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
          Mais do que vender veículos elétricos, entregamos confiança, suporte e compromisso. <strong className="text-foreground">Presente em diversas cidades do Brasil.</strong>
        </p>
      </div>
    </section>
  );
};

export default SocialProof;
