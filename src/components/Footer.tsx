/**
 * ============================================================
 *  SEÇÃO: RODAPÉ
 *  ============================================================
 *  Para editar:
 *  - Nome da loja: altere "Miti Move" abaixo
 *  - Logo: substitua o arquivo src/assets/logo.jpg
 *  - Instagram: altere o link e @MITIMOVE abaixo
 *  - Telefone/Email: altere nas linhas marcadas
 *  - CNPJ: altere na linha do copyright
 *  - Redes sociais: altere os href dos links
 * ============================================================
 */

import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            {/* === LOGO E NOME DA LOJA === */}
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Miti Move" className="h-10 w-auto rounded-lg" />
              <div>
                <span className="font-heading font-bold text-xl">Miti Move</span>
                <p className="text-[10px] text-primary-foreground/50 -mt-0.5">Mobilidade Elétrica</p>
              </div>
            </div>
            <p className="text-primary-foreground/50 text-sm leading-relaxed mb-4">
              Especialistas em veículos elétricos urbanos. Scooters, patinetes, triciclos e quadriciclos 
              com assistência técnica própria e garantia real.
            </p>
            {/* === REDES SOCIAIS === */}
            <div className="flex gap-3">
              {/* === INSTAGRAM: trocar href para o link do perfil === */}
              <a href="https://instagram.com/MITIMOVE" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-primary/30 transition-colors" aria-label="Instagram @MITIMOVE">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-primary/30 transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-primary/30 transition-colors" aria-label="Youtube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-base mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/50">
              <li><a href="#inicio" className="hover:text-primary-foreground transition-colors">Início</a></li>
              <li><a href="#produtos" className="hover:text-primary-foreground transition-colors">Produtos</a></li>
              <li><a href="#sobre" className="hover:text-primary-foreground transition-colors">Sobre</a></li>
              <li><a href="#diferenciais" className="hover:text-primary-foreground transition-colors">Diferenciais</a></li>
              <li><a href="#depoimentos" className="hover:text-primary-foreground transition-colors">Depoimentos</a></li>
              <li><a href="#unidades" className="hover:text-primary-foreground transition-colors">Unidades</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-base mb-4">Produtos</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/50">
              <li>Scooters Elétricas</li>
              <li>Patinetes Elétricos</li>
              <li>Triciclos Elétricos</li>
              <li>Quadriciclos Elétricos</li>
              <li>Acessórios</li>
              <li>Peças de Reposição</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-base mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/50">
              {/* === TELEFONE === */}
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                (00) 00000-0000
              </li>
              {/* === E-MAIL === */}
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                contato@mitimove.com.br
              </li>
              {/* === INSTAGRAM === */}
              <li className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-primary" />
                <a href="https://instagram.com/MITIMOVE" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">
                  @MITIMOVE
                </a>
              </li>
              {/* === LOCALIZAÇÃO === */}
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                São Paulo e Baixada Santista
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* === COPYRIGHT E CNPJ === */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/35">
          <p>© 2025 Miti Move Mobilidade Elétrica. Todos os direitos reservados. CNPJ: 00.000.000/0001-00</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-foreground/60 transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-primary-foreground/60 transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
