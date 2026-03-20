/**
 * ============================================================
 *  ARQUIVO DE DADOS: PRODUTOS
 * ============================================================
 */

import productScooter from "@/assets/product-scooter.jpg";
import productScooter2 from "@/assets/product-scooter-2.jpg";
import productScooter3 from "@/assets/product-scooter-3.jpg";
import productScooter4 from "@/assets/product-scooter-4.jpg";
import productScooter5 from "@/assets/product-scooter-5.jpg";
import productScooter6 from "@/assets/product-scooter-6.jpg";
import productTriciclco from "@/assets/product-triciclo.jpg";

export interface Product {
  img: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  specs: string[];
  highlights: string[];
  badge: string | null;
  economy: string;
}

export const products: Product[] = [
  {
    img: productScooter,
    name: "MK-1000",
    shortDescription: "Bicicleta elétrica potente com motor de 1000W, ideal para mobilidade urbana com economia e praticidade. Velocidade máxima de 32 km/h e autonomia de até 30 km.",
    fullDescription: `A MK1000 é uma bicicleta elétrica potente, moderna e ideal para mobilidade urbana com economia e praticidade. Equipada com motor de 1000W, atinge velocidade máxima de até 32 km/h, oferecendo desempenho eficiente para deslocamentos diários.

Conta com bateria de chumbo 60V 15A de ciclo profundo, garantindo autonomia de até 30 km por carga, com tempo médio de recarga de aproximadamente 6 horas. Robusta e resistente, suporta até 200 kg (peso estrutural máximo), proporcionando estabilidade e segurança.

Seu conjunto tecnológico oferece:
• Acelerador de punho
• 3 modos de velocidade
• Painel digital com marcador de velocidade
• Faróis de LED e setas dianteiras e traseiras
• Alarme com partida remota
• Descanso lateral e traseiro

Aro 10 com calibragem recomendada de 35 PSI, garantindo melhor aderência e conforto na condução.

Especificações Técnicas:
• Marca: MKK | Modelo: MK1000
• Motor: 1000W
• Velocidade máxima: até 32 km/h
• Bateria: Chumbo 60V 15A (ciclo profundo)
• Autonomia: até 30 km por carga
• Tempo de recarga: aproximadamente 6 horas
• Peso do produto: 85 kg (com bateria)
• Peso máximo suportado: até 200 kg

Itens Inclusos:
• 1x E-Bike MK 1000
• 1x Carregador bivolt
• 1x Kit de chaves
• 1x Kit alarme
• 1x Par de retrovisores`,
    specs: ["Motor 1000W", "Até 32 km/h", "Autonomia: 30 km", "Carga: 200 kg"],
    highlights: ["Não exige CNH", "Sem emplacamento", "Capacete recomendado"],
    badge: "Mais Vendido",
    economy: "Economia de R$350/mês vs gasolina",
  },
  {
    img: productScooter2,
    name: "LM RETRO",
    shortDescription: "Combinação perfeita de potência, autonomia e economia. Motor 1000W, bateria de lítio 60V 20AH e autonomia de até 75 km por carga.",
    fullDescription: `A Bicicleta Elétrica Cavalletta C12 é a combinação perfeita de potência, autonomia e economia para quem busca mobilidade elétrica urbana com alto desempenho. Equipada com motor de 1000W e bateria de lítio 60V 20AH, oferece velocidade máxima de 32 km/h e autonomia de até 75 km por carga, garantindo liberdade para deslocamentos diários com baixo custo de manutenção e recarga.

Projetada para encarar subidas de até 20°, a C12 conta com amortecimento hidráulico dianteiro e traseiro, proporcionando mais conforto e estabilidade mesmo em terrenos irregulares. Seus pneus a vácuo 3.0-10 oferecem excelente aderência, enquanto os freios a disco garantem frenagens seguras e precisas. Com capacidade de carga de até 150 kg, é ideal para trabalho, lazer e uso diário.

Especificações Técnicas:
• Motor: 1000W
• Bateria: Lítio 60V 20AH
• Velocidade máxima: 32 km/h
• Autonomia: até 75 km por carga
• Capacidade de subida: 20°
• Amortecimento: Hidráulico dianteiro e traseiro
• Pneus: 3.0-10 a vácuo
• Freios: A disco
• Carga máxima: 150 kg
• Tempo de recarga: 7 a 8 horas

Itens Inclusos:
• 01 Bicicleta Elétrica Cavalletta C12
• 01 Bateria 60V 20AH
• 01 Fonte para carregamento
• 01 Manual do usuário`,
    specs: ["Motor 1000W", "Até 32 km/h", "Autonomia: 75 km", "Carga: 150 kg"],
    highlights: ["Não exige CNH", "Sem emplacamento", "Capacete recomendado"],
    badge: "Lançamento",
    economy: "Economia de R$280/mês vs gasolina",
  },
  {
    img: productScooter3,
    name: "WINCA X20",
    shortDescription: "Scooter elétrica com motor 1000W, bateria de lítio 60V 48Ah e autonomia de até 70 km. Estrutura reforçada para até 180 kg.",
    fullDescription: `A Scooter Elétrica X20 1000W – Winca do Brasil foi desenvolvida para quem busca mobilidade urbana com potência, autonomia e conforto. Equipada com motor de 1000W, oferece desempenho eficiente para o dia a dia, alcançando velocidade máxima de até 32 km/h com condução estável e segura.

Sua bateria de lítio 60V 48Ah garante excelente autonomia de até 70 km por carga, proporcionando mais liberdade para deslocamentos urbanos com baixo custo por quilômetro rodado. O tempo médio de recarga é de aproximadamente 6 horas, permitindo praticidade na rotina.

Com rodas aro 10, estrutura reforçada e capacidade para suportar até 180 kg, a X20 combina resistência e conforto. O sistema de freios a disco proporciona frenagens precisas e seguras, enquanto a iluminação em LED aumenta a visibilidade e segurança durante o uso noturno.

Especificações Técnicas:
• Marca: Winca do Brasil | Modelo: X20
• Motor: 1000W
• Velocidade máxima: até 32 km/h
• Bateria: Lítio 60V 48Ah
• Autonomia: até 70 km por carga
• Tempo de recarga: aproximadamente 6 horas
• Rodas: Aro 10
• Freios: A disco
• Capacidade máxima: até 180 kg`,
    specs: ["Motor 1000W", "Até 32 km/h", "Autonomia: 70 km", "Carga: 180 kg"],
    highlights: ["Não exige CNH", "Sem emplacamento", "Capacete recomendado"],
    badge: null,
    economy: "Economia de R$320/mês vs gasolina",
  },
  {
    img: productScooter4,
    name: "X12 PLUS",
    shortDescription: "Scooter elétrica Citycoco com motor 1000W, bateria de lítio 60V removível e autonomia de 45 a 60 km. Suporta até 200 kg.",
    fullDescription: `A X12 Plus 1000W (Citycoco) é uma scooter elétrica robusta, moderna e ideal para mobilidade urbana. Desenvolvida para quem busca conforto, economia e praticidade no dia a dia, oferece excelente desempenho com funcionamento silencioso e baixa necessidade de manutenção.

Equipada com motor elétrico de 1000W, atinge velocidade média de até 35 km/h, proporcionando condução estável e segura. Seu conjunto estrutural reforçado suporta até 200 kg, garantindo resistência e durabilidade.

Conta com bateria de lítio 60V removível, oferecendo autonomia média entre 45 km e 60 km por carga, dependendo do peso do condutor e condições de uso. O tempo de recarga é de aproximadamente 4 a 6 horas, podendo ser carregada em tomada comum.

Destaques:
• Painel digital completo (velocidade, bateria e indicadores)
• Farol dianteiro em LED
• Setas em LED
• Banco duplo com encosto para garupa
• Freios a disco hidráulicos
• Duplo amortecedor (dianteiro e traseiro)
• Rodas aro 12 em liga leve
• Alarme antifurto
• Trava de motor
• Descanso para os pés

Especificações Técnicas:
• Modelo: X12 Plus (Citycoco)
• Motor: 1000W
• Velocidade máxima: até 35 km/h
• Bateria: Lítio 60V (removível)
• Autonomia: 45 a 60 km
• Tempo de recarga: 4 a 6 horas
• Freios: Disco hidráulico
• Rodas: Aro 12
• Capacidade máxima: 200 kg`,
    specs: ["Motor 1000W", "Até 35 km/h", "Autonomia: 45-60 km", "Carga: 200 kg"],
    highlights: ["Não exige CNH", "Sem emplacamento", "Capacete recomendado"],
    badge: "Alta Procura",
    economy: "Economia de R$380/mês vs gasolina",
  },
  {
    img: productScooter5,
    name: "XTRON",
    shortDescription: "Scooter elétrica completa com motor brushless 1000W, bateria de lítio removível 60V 20Ah, autonomia de até 50 km e som Bluetooth integrado.",
    fullDescription: `A Yiwu X-Tron 1000W é uma scooter elétrica robusta, moderna e completa, desenvolvida para quem busca potência, autonomia e conforto na mobilidade urbana. Equipada com motor brushless de 1000W (60V), oferece desempenho eficiente, funcionamento silencioso e baixa necessidade de manutenção, alcançando velocidade máxima de até 32 km/h.

Conta com bateria de lítio 60V 20Ah, proporcionando autonomia de até 50 km por carga, ideal para uso diário. O tempo de recarga varia entre 4 a 6 horas, e a bateria é removível e portátil, permitindo carregamento prático em qualquer tomada. Possui maior durabilidade (até 3x mais que baterias de chumbo-ácido), não sofre efeito memória e conta com certificações CE, ROHS e UN3803.

Sua estrutura reforçada suporta até 240 kg, garantindo estabilidade e segurança. O sistema de freios a disco dianteiro e traseiro proporciona frenagens mais precisas, enquanto os amortecedores dianteiro e traseiro aumentam o conforto na condução.

Destaques:
• Painel digital completo (velocidade, km rodado, nível de bateria, setas e buzina)
• Farol e setas em LED
• Banco para 2 lugares com encosto para garupa
• Sistema de alarme com controle remoto
• Sistema de ignição com 2 cartões NFC e 2 chaves
• Trava eletrônica antifurto
• Som Bluetooth integrado
• Espelhos retrovisores
• Pneus tubeless

Especificações Técnicas:
• Marca: Yiwu | Modelo: X-Tron
• Motor: 1000W (brushless)
• Tensão nominal: 60V
• Velocidade máxima: até 32 km/h
• Bateria: Lítio 60V 20Ah (removível)
• Autonomia: até 50 km
• Tempo de recarga: 4 a 6 horas
• Freios: Disco dianteiro e traseiro
• Rodas: Aro 10
• Capacidade máxima: 240 kg
• Carregador: Bivolt 110V/220V`,
    specs: ["Motor 1000W", "Até 32 km/h", "Autonomia: 50 km", "Carga: 240 kg"],
    highlights: ["Não exige CNH", "Sem emplacamento", "Capacete recomendado", "Bluetooth"],
    badge: null,
    economy: "Economia de R$250/mês vs gasolina",
  },
  {
    img: productScooter6,
    name: "LD RETRO",
    shortDescription: "Combinação perfeita de potência, autonomia e economia. Motor 1000W, bateria de lítio 60V 20AH e autonomia de até 75 km por carga.",
    fullDescription: `A Bicicleta Elétrica Cavalletta C12 é a combinação perfeita de potência, autonomia e economia para quem busca mobilidade elétrica urbana com alto desempenho. Equipada com motor de 1000W e bateria de lítio 60V 20AH, oferece velocidade máxima de 32 km/h e autonomia de até 75 km por carga, garantindo liberdade para deslocamentos diários com baixo custo de manutenção e recarga.

Projetada para encarar subidas de até 20°, a C12 conta com amortecimento hidráulico dianteiro e traseiro, proporcionando mais conforto e estabilidade mesmo em terrenos irregulares. Seus pneus a vácuo 3.0-10 oferecem excelente aderência, enquanto os freios a disco garantem frenagens seguras e precisas. Com capacidade de carga de até 150 kg, é ideal para trabalho, lazer e uso diário.

Especificações Técnicas:
• Motor: 1000W
• Bateria: Lítio 60V 20AH
• Velocidade máxima: 32 km/h
• Autonomia: até 75 km por carga
• Capacidade de subida: 20°
• Amortecimento: Hidráulico dianteiro e traseiro
• Pneus: 3.0-10 a vácuo
• Freios: A disco
• Carga máxima: 150 kg
• Tempo de recarga: 7 a 8 horas

Itens Inclusos:
• 01 Bicicleta Elétrica Cavalletta C12
• 01 Bateria 60V 20AH
• 01 Fonte para carregamento
• 01 Manual do usuário`,
    specs: ["Motor 1000W", "Até 32 km/h", "Autonomia: 75 km", "Carga: 150 kg"],
    highlights: ["Não exige CNH", "Sem emplacamento", "Capacete recomendado"],
    badge: "Novidade",
    economy: "Economia de R$300/mês vs gasolina",
  },
  {
    img: productTriciclco,
    name: "TRICICLO FAMILY",
    shortDescription: "Triciclo elétrico com motor 1000W, bateria de lítio 48V 20AH, velocidade máxima de 45 km/h e capacidade para 3 lugares.",
    fullDescription: `Modelo elétrico equipado com motor de 1000 watts, ideal para quem busca potência, conforto e economia no dia a dia. Com desempenho eficiente para uso urbano, oferece velocidade máxima de 45 km/h e autonomia média de 40 a 50 km por carga, graças à sua bateria de lítio 48V 20AH.

Conta com freio dianteiro hidráulico e freio traseiro a tambor, garantindo segurança e estabilidade na condução. A suspensão hidráulica proporciona mais conforto mesmo em ruas irregulares.

Destaques:
• Alarme com controle remoto
• Cartão NFC (ligação por aproximação)
• Suporte para celular
• Carregador USB
• Painel digital com indicador de carga
• Marcha ré
• Setas de sinalização
• Compartimento frontal
• Baú traseiro com trava

Possui capacidade para 3 lugares, suporta até 180 kg e é ideal tanto para uso pessoal quanto familiar.

Especificações Técnicas:
• Motor: 1000W
• Bateria: Lítio 48V 20AH
• Velocidade máxima: 45 km/h
• Autonomia: 40 a 50 km por carga
• Capacidade de carga: até 180 kg
• Peso: 120 kg

Dimensões:
• Altura: 1,00 m
• Comprimento: 1,55 m
• Largura: 0,80 m

Cores Disponíveis: Preto, Branco, Vermelho`,
    specs: ["Motor 1000W", "Até 45 km/h", "Autonomia: 40-50 km", "3 lugares"],
    highlights: ["Não exige CNH", "Sem emplacamento", "Capacete recomendado", "Marcha ré"],
    badge: null,
    economy: "Economia de R$400/mês vs gasolina",
  },
];
