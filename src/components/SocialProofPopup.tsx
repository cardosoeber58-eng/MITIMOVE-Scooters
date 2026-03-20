import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Users, TrendingUp, Star, ShoppingCart } from "lucide-react";

const notifications = [
  { icon: ShoppingCart, text: "João acabou de comprar uma X12 PLUS", time: "agora mesmo" },
  { icon: Users, text: "23 pessoas estão vendo produtos agora", time: "ao vivo" },
  { icon: Star, text: "Maria avaliou com 5 estrelas ⭐⭐⭐⭐⭐", time: "há 2 min" },
  { icon: TrendingUp, text: "MK-1000 é o mais vendido desta semana", time: "popular" },
  { icon: ShoppingCart, text: "Pedro adquiriu uma WINCA X20", time: "há 5 min" },
  { icon: ShieldCheck, text: "Todos os produtos com garantia de fábrica", time: "garantia" },
  { icon: Users, text: "17 pessoas visualizaram a XTRON hoje", time: "ao vivo" },
  { icon: Star, text: "Ana deu 5 estrelas para o TRICICLO FAMILY", time: "há 8 min" },
  { icon: ShoppingCart, text: "Carlos comprou uma LM RETRO", time: "há 12 min" },
  { icon: TrendingUp, text: "Estoque limitado da LD RETRO — restam poucas", time: "urgente" },
];

const SocialProofPopup = () => {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // First popup after 8 seconds
    const initialTimer = setTimeout(() => {
      setVisible(true);
    }, 8000);

    return () => clearTimeout(initialTimer);
  }, []);

  useEffect(() => {
    if (!visible) return;

    // Hide after 5 seconds
    const hideTimer = setTimeout(() => {
      setVisible(false);
      // Show next after 12-20 seconds
      const nextDelay = 12000 + Math.random() * 8000;
      const showTimer = setTimeout(() => {
        setCurrent((prev) => (prev + 1) % notifications.length);
        setVisible(true);
      }, nextDelay);
      return () => clearTimeout(showTimer);
    }, 5000);

    return () => clearTimeout(hideTimer);
  }, [visible, current]);

  const notification = notifications[current];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: -100, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ type: "spring", damping: 20 }}
          className="fixed bottom-24 left-4 z-40 max-w-[320px] bg-card border border-border rounded-2xl shadow-2xl p-4 flex items-start gap-3"
          onClick={() => setVisible(false)}
        >
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <notification.icon className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground leading-snug">{notification.text}</p>
            <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setVisible(false); }}
            className="text-muted-foreground hover:text-foreground text-xs mt-0.5 flex-shrink-0"
            aria-label="Fechar"
          >
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SocialProofPopup;
