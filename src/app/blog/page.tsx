import type { Metadata } from "next";
import Link from "next/link";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: "Blog — Nutrição, Dietas e Receitas Saudáveis | Nutry.life",
  description: "Artigos sobre nutrição, dietas, jejum intermitente, low carb, vegano e muito mais. Conteúdo gratuito da equipe Nutry.life.",
  keywords: "blog nutrição, artigos dieta, jejum intermitente, low carb iniciantes, alimentação saudável",
  openGraph: {
    title: "Blog Nutry.life — Nutrição e Alimentação Saudável",
    description: "Artigos completos sobre nutrição, dietas e receitas saudáveis.",
    url: "https://nutry.life/blog",
  },
};

const posts = [
  {
    "slug": "melancia-inteira-ou-cortada-comprar-lavar-guardar",
    "titulo": "Melancia Inteira ou Cortada? Como Comprar, Lavar e Guardar",
    "descricao": "Veja quando comprar a melancia inteira ou já cortada, por que lavar a casca antes de fatiar e como manter a fruta fria até servir.",
    "data": "2 de janeiro de 2027",
    "tempo": "4 min de leitura",
    "tag": "Compras e cozinha",
    "emoji": "🍉"
  },
  {
    "slug": "pessego-fresco-ou-em-calda-comparar-rotulo",
    "titulo": "Pêssego Fresco ou em Calda: Como Escolher e Comparar o Rótulo",
    "descricao": "Compare ingredientes, açúcares adicionados e peso drenado para escolher entre pêssego fresco e em calda conforme o uso na cozinha.",
    "data": "1 de janeiro de 2027",
    "tempo": "5 min de leitura",
    "tag": "Compras e cozinha",
    "emoji": "🍑"
  },
  {
    "slug": "camarao-cru-pre-cozido-descongelar-ceia",
    "titulo": "Camarão Cru ou Pré-Cozido na Ceia: Como Descongelar e Preparar",
    "descricao": "Confira o rótulo, descongele na geladeira e siga um preparo diferente para camarão cru e pré-cozido, do freezer à travessa.",
    "data": "31 de dezembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Cozinha e verão",
    "emoji": "🦐"
  },
  {
    "slug": "churrasco-carne-crua-assada-pratos-pegadores",
    "titulo": "Churrasco Seguro: Por Que Separar Pratos e Pegadores da Carne Crua e da Assada?",
    "descricao": "Organize a bancada e a grelha para que travessas, pegadores e marinada da carne crua não contaminem os alimentos prontos.",
    "data": "30 de dezembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Cozinha e verão",
    "emoji": "🍽️"
  },
  {
    "slug": "vinagrete-churrasco-preparar-guardar-calor",
    "titulo": "Vinagrete de Churrasco: Como Preparar e Conservar no Calor",
    "descricao": "Separe o preparo do serviço à mesa e saiba por que vinagre não substitui higiene nem refrigeração.",
    "data": "29 de dezembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Cozinha e verão",
    "emoji": "🍅"
  },
  {
    "slug": "lentilha-ano-novo-preparar-vespera-servir-sobras",
    "titulo": "Lentilha de Ano-Novo: Como Preparar na Véspera e Guardar as Sobras",
    "descricao": "Organize a lentilha para a virada: resfrie em porções, escolha como servir e guarde as sobras com segurança.",
    "data": "28 de dezembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🥣"
  },
  {
    "slug": "gelo-para-bebidas-gelo-caixa-termica-como-separar",
    "titulo": "Gelo para Bebidas e para Caixa Térmica: Por Que Separar?",
    "descricao": "Organize o gelo para servir no copo e para resfriar embalagens, da compra até o fim do passeio.",
    "data": "27 de dezembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Cozinha e verão",
    "emoji": "🧊"
  },
  {
    "slug": "picole-caseiro-frutas-agua-iogurte-congelar",
    "titulo": "Picolé Caseiro de Frutas: Como Fazer com Água ou Iogurte",
    "descricao": "Compare duas bases, ajuste a textura e veja como preparar e congelar picolés de fruta com cuidado.",
    "data": "26 de dezembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Cozinha e verão",
    "emoji": "🍓"
  },
  {
    "slug": "agua-aromatizada-frutas-como-fazer-conservar",
    "titulo": "Água Aromatizada com Frutas: Como Fazer e Conservar no Calor",
    "descricao": "Monte uma jarra com frutas e ervas, mantenha a bebida gelada e saiba quando descartar o que sobrou.",
    "data": "25 de dezembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Bebidas e conservação",
    "emoji": "🍋"
  },
  {
    "slug": "reaquecer-sobras-ceia-forno-micro-ondas-panela",
    "titulo": "Como Reaquecer as Sobras da Ceia: Forno, Micro-ondas ou Panela?",
    "descricao": "Escolha o método para cada prato, evite pontos frios e saiba quando o reaquecimento não resolve.",
    "data": "24 de dezembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🍽️"
  },
  {
    "slug": "ceia-natal-fora-casa-transportar-comida-quente-fria-seguranca",
    "titulo": "Ceia de Natal Fora de Casa: Como Transportar Comida Quente e Fria com Segurança",
    "descricao": "Organize recipientes, caixa térmica, gelo, tempo de viagem e chegada para transportar pratos da ceia sem perder o controle de temperatura.",
    "data": "23 de dezembro de 2026",
    "tempo": "10 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🧊"
  },
  {
    "slug": "tabua-frios-natal-montar-servir-repor-seguranca",
    "titulo": "Tábua de Frios no Natal: Como Montar, Servir e Repor com Segurança",
    "descricao": "Organize queijos, presunto, salame, patês, frutas e acompanhamentos com controle de refrigeração, utensílios e tempo na mesa.",
    "data": "22 de dezembro de 2026",
    "tempo": "10 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🧀"
  },
  {
    "slug": "frutas-ceia-natal-higienizar-cortar-guardar-seguranca",
    "titulo": "Frutas da Ceia de Natal: Como Higienizar, Cortar e Guardar com Segurança",
    "descricao": "Veja quando lavar, como sanitizar, secar, cortar e refrigerar uvas, morangos, melão e outras frutas servidas na ceia.",
    "data": "21 de dezembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🍇"
  },
  {
    "slug": "geladeira-lotada-natal-organizar-ceia-sobras-seguranca",
    "titulo": "Geladeira Lotada no Natal: Como Organizar a Ceia e as Sobras com Segurança",
    "descricao": "Veja como abrir espaço, distribuir alimentos, evitar contaminação cruzada e refrigerar a ceia sem bloquear a circulação do ar frio.",
    "data": "20 de dezembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🧊"
  },
  {
    "slug": "salada-maionese-natal-quanto-tempo-fora-geladeira-seguranca",
    "titulo": "Salada de Maionese no Natal: Quanto Tempo Pode Ficar Fora da Geladeira?",
    "descricao": "Veja como preparar, servir e guardar salada de maionese com batata sem perder o controle de tempo, temperatura e ingredientes.",
    "data": "19 de dezembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🥔"
  },
  {
    "slug": "arroz-a-grega-natal-como-guardar-reaquecer-seguranca",
    "titulo": "Arroz à Grega de Natal: Como Guardar e Reaquecer com Segurança",
    "descricao": "Veja como preparar, servir, resfriar, refrigerar, congelar e reaquecer arroz à grega sem deixar a sobra horas na mesa.",
    "data": "18 de dezembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🍚"
  },
  {
    "slug": "farofa-natal-bacon-ovos-como-guardar-reaquecer-seguranca",
    "titulo": "Farofa de Natal com Bacon e Ovos: Como Guardar e Reaquecer com Segurança",
    "descricao": "Veja como preparar, servir, refrigerar, congelar e reaquecer farofa de Natal com ingredientes perecíveis sem perder o controle de tempo e temperatura.",
    "data": "17 de dezembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🥓"
  },
  {
    "slug": "tender-natal-como-preparar-guardar-reaquecer-seguranca",
    "titulo": "Tender de Natal: Como Preparar, Guardar e Reaquecer com Segurança",
    "descricao": "Veja como interpretar o rótulo do tender, aquecer por igual, servir com segurança e conservar as sobras da ceia.",
    "data": "16 de dezembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🍖"
  },
  {
    "slug": "rabanada-geladeira-quanto-tempo-dura-guardar-reaquecer",
    "titulo": "Rabanada na Geladeira: Quanto Tempo Dura e Como Reaquecer?",
    "descricao": "Veja como preparar, servir, refrigerar e reaquecer rabanadas com segurança sem confundir textura, cheiro e prazo de conservação.",
    "data": "15 de dezembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🍞"
  },
  {
    "slug": "pave-natal-geladeira-quanto-tempo-dura-congelar-seguranca",
    "titulo": "Pavê na Geladeira: Quanto Tempo Dura e Pode Congelar?",
    "descricao": "Veja como preparar, servir e guardar pavê com segurança, por quanto tempo refrigerar e o que muda ao congelar a sobremesa.",
    "data": "14 de dezembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🍮"
  },
  {
    "slug": "peru-natal-descongelar-temperatura-geladeira-seguranca",
    "titulo": "Peru de Natal: Como Descongelar, Assar e Guardar com Segurança",
    "descricao": "Veja quanto tempo reservar para descongelar o peru, como medir a temperatura interna e como refrigerar as sobras da ceia.",
    "data": "13 de dezembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🦃"
  },
  {
    "slug": "salpicao-geladeira-quanto-tempo-dura-congelar-seguranca",
    "titulo": "Salpicão na Geladeira: Quanto Tempo Dura e Pode Congelar?",
    "descricao": "Veja quando refrigerar salpicão, por quanto tempo guardar, por que os ingredientes mudam a textura e quando é mais seguro descartar.",
    "data": "12 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Ceia e segurança",
    "emoji": "🥗"
  },
  {
    "slug": "lasanha-geladeira-quanto-tempo-dura-congelar-reaquecer",
    "titulo": "Lasanha na Geladeira: Quanto Tempo Dura, Como Congelar e Reaquecer",
    "descricao": "Veja quando refrigerar lasanha, por quanto tempo guardar, como congelar em porções e como reaquecer sem deixar o centro frio.",
    "data": "11 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Sobras e segurança",
    "emoji": "🍝"
  },
  {
    "slug": "sopa-geladeira-quanto-tempo-dura-congelar-reaquecer",
    "titulo": "Sopa na Geladeira: Quanto Tempo Dura, Como Congelar e Reaquecer",
    "descricao": "Veja quando refrigerar sopa, por quanto tempo guardar, como congelar em porções e como reaquecer sem deixar pontos frios.",
    "data": "10 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Sobras e segurança",
    "emoji": "🍲"
  },
  {
    "slug": "peixe-cozido-geladeira-quanto-tempo-dura-reaquecer",
    "titulo": "Peixe Cozido na Geladeira: Quanto Tempo Dura e Como Reaquecer",
    "descricao": "Veja quando refrigerar peixe cozido, por quanto tempo guardar, como reaquecer sem ressecar e por que cheiro e aparência não comprovam segurança.",
    "data": "9 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Sobras e segurança",
    "emoji": "🐟"
  },
  {
    "slug": "carne-assada-geladeira-quanto-tempo-dura-reaquecer",
    "titulo": "Carne Assada na Geladeira: Quanto Tempo Dura e Como Reaquecer",
    "descricao": "Veja quando refrigerar carne assada, por quanto tempo guardar, como reaquecer sem deixar o centro frio e por que cheiro e aparência não comprovam segurança.",
    "data": "8 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Sobras e segurança",
    "emoji": "🥩"
  },
  {
    "slug": "ovo-mexido-geladeira-quanto-tempo-dura-reaquecer",
    "titulo": "Ovo Mexido na Geladeira: Quanto Tempo Dura e Como Reaquecer",
    "descricao": "Veja quando refrigerar ovos mexidos, por quanto tempo guardar, como reaquecer e por que textura, cheiro e aparência não substituem o controle de tempo e temperatura.",
    "data": "7 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Sobras e segurança",
    "emoji": "🍳"
  },
  {
    "slug": "frango-assado-geladeira-quanto-tempo-dura-reaquecer-seguranca",
    "titulo": "Frango Assado na Geladeira: Quanto Tempo Dura e Como Reaquecer com Segurança",
    "descricao": "Veja quando refrigerar frango assado, por quanto tempo guardar, como congelar e por que reaquecer não torna segura uma sobra mal conservada.",
    "data": "6 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Sobras e segurança",
    "emoji": "🍗"
  },
  {
    "slug": "pizza-geladeira-quanto-tempo-dura-como-reaquecer-seguranca",
    "titulo": "Pizza na Geladeira: Quanto Tempo Dura e Como Reaquecer com Segurança",
    "descricao": "Veja por quanto tempo guardar pizza pronta, quando refrigerar, como congelar e por que aquecer não recupera uma sobra mantida de forma inadequada.",
    "data": "5 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Sobras e segurança",
    "emoji": "🍕"
  },
  {
    "slug": "frios-fatiados-geladeira-quanto-duram-conservar-seguranca",
    "titulo": "Frios Fatiados na Geladeira: Quanto Duram e Como Guardar",
    "descricao": "Veja como conservar presunto, peito de peru e mortadela fatiados, por que a data da embalagem não vale igual depois de abrir e quem precisa ter cuidado extra.",
    "data": "4 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Conservação e segurança",
    "emoji": "🥪"
  },
  {
    "slug": "manteiga-fora-geladeira-pode-deixar-conservar-seguranca",
    "titulo": "Pode Deixar Manteiga Fora da Geladeira? Pote, Calor e Conservação",
    "descricao": "Entenda por que a resposta depende do rótulo, do tipo de manteiga e da temperatura da cozinha e como separar uma porção sem contaminar o restante.",
    "data": "3 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Conservação e cozinha",
    "emoji": "🧈"
  },
  {
    "slug": "leite-pode-congelar-separou-como-descongelar",
    "titulo": "Leite Pode Ser Congelado? Por Que Separa e Como Descongelar",
    "descricao": "Veja quando congelar leite pode ajudar, por que a textura pode separar, como deixar espaço na embalagem e como descongelar com segurança.",
    "data": "2 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Conservação e cozinha",
    "emoji": "🥛"
  },
  {
    "slug": "iogurte-soro-em-cima-separou-estragou-misturar",
    "titulo": "Iogurte com Soro em Cima: Estragou? Pode Misturar e Consumir?",
    "descricao": "Entenda por que o iogurte pode separar soro, quando isso é esperado, como misturar ou escorrer e quais sinais exigem descarte.",
    "data": "1 de dezembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Conservação e cozinha",
    "emoji": "🥣"
  },
  {
    "slug": "leite-talhou-ao-ferver-estragou-pode-usar",
    "titulo": "Leite Talhou ao Ferver: Estragou? Pode Usar ou Precisa Descartar?",
    "descricao": "Entenda por que o leite pode talhar com calor ou acidez, quando a separação é esperada em uma receita e quais sinais indicam descarte.",
    "data": "30 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥛"
  },
  {
    "slug": "lata-aberta-geladeira-pode-guardar-na-lata",
    "titulo": "Lata Aberta na Geladeira: Pode Guardar o Alimento na Própria Lata?",
    "descricao": "Entenda quando uma lata aberta pode ir à geladeira, por que transferir o alimento melhora a conservação e como escolher recipiente, prazo e sinais de descarte.",
    "data": "29 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Conservação e segurança",
    "emoji": "🥫"
  },
  {
    "slug": "frango-cozido-rosa-liquido-rosado-esta-cru",
    "titulo": "Frango Cozido Rosa ou com Líquido Rosado: Está Cru? Como Confirmar",
    "descricao": "Entenda por que o frango pode continuar rosado mesmo cozido, por que a cor não basta e como medir a temperatura interna com segurança.",
    "data": "28 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🍗"
  },
  {
    "slug": "arroz-caruncho-gorgulho-descartar-evitar-infestacao",
    "titulo": "Arroz com Caruncho: Pode Lavar e Comer ou Precisa Descartar?",
    "descricao": "Entenda o que são carunchos e gorgulhos, por que lavar não resolve uma infestação e como descartar, limpar o armário e proteger outros alimentos secos.",
    "data": "27 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Conservação e despensa",
    "emoji": "🍚"
  },
  {
    "slug": "macarrao-cozido-geladeira-tempo-guardar-reaquecer",
    "titulo": "Macarrão Cozido na Geladeira: Quanto Tempo Dura e Como Reaquecer",
    "descricao": "Veja como resfriar, guardar e reaquecer macarrão com segurança, por que o molho muda a conservação e quando é melhor descartar.",
    "data": "26 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Conservação e cozinha",
    "emoji": "🍝"
  },
  {
    "slug": "ovo-mancha-sangue-pode-comer-descartar",
    "titulo": "Ovo com Mancha de Sangue Pode Comer? Quando Usar ou Descartar",
    "descricao": "Entenda por que aparecem pequenos pontos de sangue no ovo, quando uma mancha isolada não indica deterioração e quais alterações exigem descarte.",
    "data": "25 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥚"
  },
  {
    "slug": "feijao-com-espuma-molho-cozimento-estragou",
    "titulo": "Feijão com Espuma Estragou? Molho, Cozimento e Sinais de Descarte",
    "descricao": "Entenda por que o feijão pode formar espuma no molho ou no cozimento, quando isso é esperado e quais sinais indicam conservação inadequada.",
    "data": "24 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🫘"
  },
  {
    "slug": "alimento-vencido-um-dia-pode-comer-validade-seguranca",
    "titulo": "Alimento Vencido Há 1 Dia Pode Comer? Validade, Aparência e Segurança",
    "descricao": "Entenda o que o prazo de validade garante, por que cheiro e aparência não bastam e como armazenamento, embalagem aberta e tipo de alimento mudam a decisão.",
    "data": "23 de novembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "📅"
  },
  {
    "slug": "salada-pronta-folhas-higienizadas-precisa-lavar-novamente",
    "titulo": "Salada Pronta e Folhas Higienizadas: Precisa Lavar Novamente?",
    "descricao": "Entenda quando folhas embaladas podem ser consumidas sem nova lavagem, o que procurar no rótulo e como evitar contaminação cruzada ao abrir e guardar.",
    "data": "22 de novembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥗"
  },
  {
    "slug": "gema-verde-ovo-cozido-faz-mal-como-evitar",
    "titulo": "Gema Verde no Ovo Cozido Faz Mal? Por Que Acontece e Como Evitar",
    "descricao": "Entenda por que surge o anel verde ou cinza na gema, quando ele é seguro, como diferenciar alteração de cozimento e sinais de descarte e como reduzir a formação.",
    "data": "21 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Preparo e segurança",
    "emoji": "🥚"
  },
  {
    "slug": "regra-cinco-segundos-comida-chao-contaminacao",
    "titulo": "Regra dos 5 Segundos Funciona? Comida que Caiu no Chão e Contaminação",
    "descricao": "Entenda por que bactérias podem passar para o alimento em menos de um segundo e como umidade, superfície e contexto ajudam a decidir pelo descarte.",
    "data": "20 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🧹"
  },
  {
    "slug": "carne-marinada-geladeira-tempo-reutilizar-marinada",
    "titulo": "Carne Marinada: Geladeira, Tempo e Pode Reutilizar a Marinada?",
    "descricao": "Veja como marinar carnes e aves sob refrigeração, evitar contaminação cruzada e decidir o que fazer com o líquido que tocou o alimento cru.",
    "data": "19 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥩"
  },
  {
    "slug": "pode-recongelar-carne-descongelada-seguranca",
    "titulo": "Pode Recongelar Carne Descongelada? Geladeira, Micro-ondas e Segurança",
    "descricao": "Entenda por que o método de descongelamento muda a resposta, o que orientam autoridades brasileiras e como cozinhar antes de voltar ao freezer.",
    "data": "18 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥩"
  },
  {
    "slug": "precisa-lavar-arroz-antes-cozinhar-amido-arsenio",
    "titulo": "Precisa Lavar o Arroz Antes de Cozinhar? Amido, Nutrientes e Arsênio",
    "descricao": "Entenda quando lavar o arroz muda a textura, o que acontece com amido e nutrientes e por que o enxágue não elimina o arsênio do grão.",
    "data": "17 de novembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Preparo e segurança",
    "emoji": "🍚"
  },
  {
    "slug": "mel-cristalizado-estragou-armazenar-descristalizar",
    "titulo": "Mel Cristalizado Estragou? Como Armazenar e Descristalizar",
    "descricao": "Entenda por que o mel cristaliza, como armazenar, recuperar a textura com aquecimento suave e reconhecer sinais que exigem descarte.",
    "data": "16 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Conservação e cozinha",
    "emoji": "🍯"
  },
  {
    "slug": "oleo-fritura-reutilizar-guardar-quando-descartar",
    "titulo": "Óleo de Fritura: Como Reutilizar, Guardar e Saber Quando Descartar",
    "descricao": "Veja por que não existe número universal de reutilizações, como reduzir a degradação, reconhecer sinais de descarte e dar destino responsável.",
    "data": "15 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança alimentar",
    "emoji": "🍳"
  },
  {
    "slug": "pao-geladeira-freezer-como-conservar-descongelar",
    "titulo": "Pão na Geladeira ou Freezer: Como Conservar e Descongelar",
    "descricao": "Veja quando guardar pão em temperatura ambiente, geladeira ou freezer, como embalar, descongelar e reconhecer sinais de deterioração.",
    "data": "14 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Conservação",
    "emoji": "🍞"
  },
  {
    "slug": "papel-aluminio-forno-microondas-como-usar-seguranca",
    "titulo": "Papel-Alumínio no Forno e Micro-ondas: Como Usar com Segurança",
    "descricao": "Veja quando o papel-alumínio pode ir ao forno, por que exige cuidado no micro-ondas, como armazenar alimentos e quais improvisos evitar.",
    "data": "13 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança na cozinha",
    "emoji": "🧻"
  },
  {
    "slug": "pote-plastico-microondas-pode-usar-quando-trocar",
    "titulo": "Pote de Plástico no Micro-ondas: Como Saber se Pode Usar e Quando Trocar",
    "descricao": "Veja como identificar recipientes próprios para micro-ondas, quais embalagens não reutilizar, como aquecer com segurança e quando substituir o pote.",
    "data": "12 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥡"
  },
  {
    "slug": "esponja-cozinha-higienizar-quando-trocar",
    "titulo": "Esponja de Cozinha: Como Higienizar, Quando Trocar e O Que Evitar",
    "descricao": "Veja por que a esponja pode espalhar contaminação, como usar e guardar, quando trocar e quais métodos caseiros não garantem segurança.",
    "data": "11 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🧽"
  },
  {
    "slug": "tabua-madeira-plastico-higienizar-quando-trocar",
    "titulo": "Tábua de Madeira ou Plástico: Como Higienizar e Quando Trocar",
    "descricao": "Compare tábuas de madeira e plástico, veja como evitar contaminação cruzada, higienizar depois do uso e reconhecer ranhuras que exigem substituição.",
    "data": "10 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🔪"
  },
  {
    "slug": "marmita-fora-geladeira-bolsa-termica-seguranca",
    "titulo": "Marmita Fora da Geladeira: Quanto Tempo Dura e Como Transportar",
    "descricao": "Veja como transportar marmitas frias ou quentes, usar bolsa térmica e fontes de frio e decidir quando uma refeição ficou tempo demais sem controle de temperatura.",
    "data": "9 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança e rotina",
    "emoji": "🥡"
  },
  {
    "slug": "massa-crua-farinha-ovos-riscos-seguranca",
    "titulo": "Comer Massa Crua Faz Mal? Farinha, Ovos e Como Preparar com Segurança",
    "descricao": "Entenda por que farinha e ovos crus podem carregar micro-organismos, quais massas não devem ser provadas e como reduzir contaminação na cozinha.",
    "data": "8 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥣"
  },
  {
    "slug": "alimento-queimadura-freezer-faz-mal-evitar",
    "titulo": "Alimento com Queimadura de Freezer Faz Mal? Como Identificar e Evitar",
    "descricao": "Entenda o que causa manchas secas e cristais no alimento congelado, quando o problema é apenas de qualidade e quais sinais exigem descarte.",
    "data": "7 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança e conservação",
    "emoji": "❄️"
  },
  {
    "slug": "fruta-cortada-fora-geladeira-tempo-conservar-transportar",
    "titulo": "Fruta Cortada Fora da Geladeira: Quanto Tempo Pode Ficar?",
    "descricao": "Veja quando refrigerar frutas cortadas, como transportar com segurança, quais sinais exigem descarte e por que cheiro e aparência não contam toda a história.",
    "data": "6 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🍉"
  },
  {
    "slug": "carne-moida-escura-marrom-estragou-cor-conservacao",
    "titulo": "Carne Moída Escura ou Marrom: Estragou? Como Avaliar e Guardar",
    "descricao": "Entenda por que a carne moída pode ficar marrom ou acinzentada, quais sinais sugerem deterioração e como refrigerar, congelar e cozinhar com segurança.",
    "data": "5 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥩"
  },
  {
    "slug": "ovo-rachado-trincado-usar-descartar-seguranca",
    "titulo": "Ovo Rachado ou Trincado: Quando Usar e Quando Descartar?",
    "descricao": "Veja por que rachaduras facilitam a entrada de bactérias, como agir quando o ovo quebra em casa e quais situações exigem descarte.",
    "data": "4 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥚"
  },
  {
    "slug": "batata-verde-brotos-cortar-descartar-seguranca",
    "titulo": "Batata Verde ou com Brotos: Quando Cortar e Quando Descartar?",
    "descricao": "Entenda por que partes verdes e brotos exigem atenção, quando ainda é possível aproveitar uma batata firme e quais sinais indicam descarte.",
    "data": "3 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥔"
  },
  {
    "slug": "fuba-flocao-farinha-milho-diferencas-como-usar",
    "titulo": "Fubá, Flocão ou Farinha de Milho: Diferenças e Como Usar",
    "descricao": "Compare textura, preparo, ingredientes e usos de fubá, flocão e farinha de milho para escolher o produto adequado a polenta, cuscuz, bolo e farofa.",
    "data": "2 de novembro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Rótulos e cozinha",
    "emoji": "🌽"
  },
  {
    "slug": "geladeira-sem-energia-o-que-descartar-alimentos",
    "titulo": "Geladeira sem Energia: O Que Descartar e O Que Ainda Pode Ser Consumido?",
    "descricao": "Veja quanto tempo geladeira e freezer preservam o frio, como avaliar os alimentos quando a energia volta e por que cheiro e aparência não bastam.",
    "data": "1 de novembro de 2026",
    "tempo": "9 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🔌"
  },
  {
    "slug": "lata-amassada-estufada-enferrujada-quando-descartar",
    "titulo": "Lata Amassada, Estufada ou Enferrujada: Quando Descartar?",
    "descricao": "Veja quais danos comprometem a segurança de uma lata, por que estufamento e vazamento exigem descarte e como guardar sobras depois de abrir.",
    "data": "31 de outubro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥫"
  },
  {
    "slug": "alimento-com-mofo-cortar-ou-descartar-seguranca",
    "titulo": "Alimento com Mofo: Cortar a Parte Estragada ou Descartar?",
    "descricao": "Entenda por que o mofo pode avançar além da parte visível, quais alimentos devem ser descartados e como reduzir a contaminação na geladeira e na despensa.",
    "data": "30 de outubro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🔬"
  },
  {
    "slug": "iogurte-bebida-lactea-leite-fermentado-comparar-rotulo",
    "titulo": "Iogurte, Bebida Láctea ou Leite Fermentado: Como Comparar o Rótulo",
    "descricao": "Entenda o que muda na denominação, nos ingredientes e na composição de iogurtes, bebidas lácteas e leites fermentados para comparar opções pela mesma quantidade.",
    "data": "29 de outubro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Rótulos e laticínios",
    "emoji": "🥛"
  },
  {
    "slug": "presunto-peito-peru-mortadela-comparar-sodio-gordura-ingredientes",
    "titulo": "Presunto, Peito de Peru ou Mortadela: Como Comparar Sódio, Gordura e Ingredientes",
    "descricao": "Compare presunto, peito de peru e mortadela pela mesma quantidade, observando sódio, gordura saturada, proteína, ingredientes e frequência de consumo.",
    "data": "28 de outubro de 2026",
    "tempo": "8 min de leitura",
    "tag": "Rótulos e escolhas",
    "emoji": "🥪"
  },
  {
    "slug": "ketchup-mostarda-barbecue-comparar-acucar-sodio-rotulo",
    "titulo": "Ketchup, Mostarda ou Barbecue: Como Comparar Açúcar, Sódio e Ingredientes",
    "descricao": "Compare ketchup, mostarda e molho barbecue pela mesma quantidade, observando açúcares adicionados, sódio, ingredientes, porção e uso culinário.",
    "data": "27 de outubro de 2026",
    "tempo": "7 min de leitura",
    "tag": "Rótulos e cozinha",
    "emoji": "🥫"
  },
  {
    "slug": "acucar-refinado-demerara-mascavo-diferencas-como-usar",
    "titulo": "Açúcar Refinado, Demerara ou Mascavo: Diferenças e Como Usar",
    "descricao": "Compare processamento, sabor, textura, rótulo e uso culinário dos açúcares refinado, demerara e mascavo sem tratar um deles como livre de limites.",
    "data": "26 de outubro de 2026",
    "tempo": "7 min de leitura",
    "tag": "Rótulos e cozinha",
    "emoji": "🍬"
  },
  {
    "slug": "azeitona-verde-preta-comparar-sodio-conservar",
    "titulo": "Azeitona Verde ou Preta: O Que Muda e Como Comparar o Sódio",
    "descricao": "Entenda diferenças de maturação e processamento, compare sódio e porção no rótulo e veja cuidados para conservar azeitonas depois de abrir.",
    "data": "25 de outubro de 2026",
    "tempo": "7 min de leitura",
    "tag": "Rótulos e cozinha",
    "emoji": "🫒"
  },
  {
    "slug": "agua-coco-natural-caixinha-comparar-rotulo-conservar",
    "titulo": "Água de Coco Natural ou de Caixinha: Como Comparar e Conservar",
    "descricao": "Compare tipos de água de coco, ingredientes, açúcares, sódio, porção e conservação para escolher e consumir com segurança.",
    "data": "24 de outubro de 2026",
    "tempo": "7 min de leitura",
    "tag": "Rótulos e bebidas",
    "emoji": "🥥"
  },
  {
    "slug": "refrigerante-comum-zero-agua-tonica-comparar-rotulo",
    "titulo": "Refrigerante Comum, Zero ou Água Tônica: Como Comparar o Rótulo",
    "descricao": "Compare açúcares, edulcorantes, cafeína, sódio e porção para entender refrigerante comum, zero e água tônica sem confundir as bebidas.",
    "data": "23 de outubro de 2026",
    "tempo": "7 min de leitura",
    "tag": "Rótulos e bebidas",
    "emoji": "🥤"
  },
  {
    "slug": "palmito-conserva-escolher-sodio-guardar-seguranca",
    "titulo": "Palmito em Conserva: Como Escolher, Comparar o Sódio e Guardar",
    "descricao": "Veja o que conferir na embalagem do palmito, como comparar sódio na mesma quantidade e quais cuidados adotar depois de abrir o produto.",
    "data": "22 de outubro de 2026",
    "tempo": "7 min de leitura",
    "tag": "Rótulos e segurança",
    "emoji": "🌴"
  },
  {
    "slug": "ovo-branco-vermelho-caipira-como-escolher-preparar",
    "titulo": "Ovo Branco, Vermelho ou Caipira: O Que Muda na Compra e no Preparo",
    "descricao": "Entenda o que a cor da casca realmente indica, como identificar ovos caipiras pelo rótulo e quais cuidados observar na compra, conservação e cocção.",
    "data": "21 de outubro de 2026",
    "tempo": "7 min de leitura",
    "tag": "Escolha e segurança",
    "emoji": "🥚"
  },
  {
    "slug": "cafe-soluvel-puro-cappuccino-po-comparar-rotulo",
    "titulo": "Café Solúvel Puro ou Cappuccino em Pó: Como Comparar o Rótulo",
    "descricao": "Compare composição, açúcares, porção, preparo e rendimento para distinguir café solúvel puro de misturas para cappuccino, sem confundir produtos diferentes.",
    "data": "20 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Rótulos e bebidas",
    "emoji": "☕"
  },
  {
    "slug": "shoyu-tradicional-light-sodio-ingredientes-comparar",
    "titulo": "Shoyu Tradicional ou Light: Como Comparar Sódio e Ingredientes",
    "descricao": "Entenda a redução de sódio, compare a mesma quantidade de shoyu e veja como usar o molho sem somar sal automaticamente à receita.",
    "data": "19 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Rótulos e cozinha",
    "emoji": "🥢"
  },
  {
    "slug": "manga-escolher-amadurecer-cortar-conservar",
    "titulo": "Manga: Como Escolher, Amadurecer, Cortar e Conservar",
    "descricao": "Veja como avaliar a manga além da cor, organizar o amadurecimento e cortar e guardar a fruta com cuidados de higiene e refrigeração.",
    "data": "18 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🥭"
  },
  {
    "slug": "leite-coco-culinario-bebida-coco-comparar-usar",
    "titulo": "Leite de Coco Culinário ou Bebida de Coco: Como Comparar e Usar",
    "descricao": "Compare ingredientes, açúcares, gorduras, proteína, textura e conservação para escolher o produto de coco adequado à bebida ou à receita.",
    "data": "17 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Rótulos e cozinha",
    "emoji": "🥥"
  },
  {
    "slug": "brocolis-ramoso-ninja-escolher-conservar-preparar",
    "titulo": "Brócolis Ramoso ou Ninja: Como Escolher, Conservar e Preparar",
    "descricao": "Compare os tipos de brócolis, escolha maços frescos e veja como higienizar, aproveitar talos e folhas e preparar sem cozinhar demais.",
    "data": "16 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🥦"
  },
  {
    "slug": "farinha-mandioca-farofa-pronta-comparar-rotulo",
    "titulo": "Farinha de Mandioca ou Farofa Pronta: Como Comparar e Usar",
    "descricao": "Veja o que muda entre farinha de mandioca e farofa pronta: ingredientes, sódio, gordura, textura, conservação e formas práticas de servir.",
    "data": "15 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Rótulos e cozinha",
    "emoji": "🥣"
  },
  {
    "slug": "creme-leite-nata-creme-culinario-comparar-rotulo",
    "titulo": "Creme de Leite, Nata ou Creme Culinário: Como Comparar o Rótulo",
    "descricao": "Compare composição, gordura, rendimento e conservação para escolher entre creme de leite, nata e creme culinário sem confundir os produtos.",
    "data": "14 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Rótulos e escolhas",
    "emoji": "🥛"
  },
  {
    "slug": "quiabo-escolher-conservar-cortar-reduzir-baba",
    "titulo": "Quiabo: Como Escolher, Conservar, Cortar e Reduzir a Baba",
    "descricao": "Aprenda a escolher quiabos macios, conservar sem escurecer, cortar no momento certo e ajustar a baba conforme o preparo.",
    "data": "13 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🌿"
  },
  {
    "slug": "chuchu-escolher-conservar-descascar-preparar",
    "titulo": "Chuchu: Como Escolher, Conservar, Descascar e Preparar",
    "descricao": "Aprenda a escolher chuchus novos, conservar sem murchar, lidar com a seiva ao descascar e preparar sem excesso de água.",
    "data": "12 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🥒"
  },
  {
    "slug": "repolho-verde-roxo-escolher-conservar-preparar",
    "titulo": "Repolho Verde ou Roxo: Como Escolher, Conservar, Cortar e Preparar",
    "descricao": "Compare repolho verde e roxo e veja como escolher cabeças firmes, higienizar folha por folha, conservar e preparar sem desperdício.",
    "data": "11 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🥬"
  },
  {
    "slug": "pepino-japones-caipira-aodai-escolher-conservar-preparar",
    "titulo": "Pepino Japonês, Caipira ou Aodai: Como Escolher, Conservar e Preparar",
    "descricao": "Compare pepino japonês, caipira e Aodai e veja como escolher frutos firmes, higienizar, conservar sem murchar e usar sem desperdício.",
    "data": "10 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🥒"
  },
  {
    "slug": "beterraba-como-escolher-conservar-cozinhar-congelar",
    "titulo": "Beterraba: Como Escolher, Conservar, Cozinhar e Congelar",
    "descricao": "Aprenda a escolher beterrabas firmes, conservar raiz e folhas, cozinhar sem perder tanta cor e congelar em porções práticas.",
    "data": "09 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🟣"
  },
  {
    "slug": "cenoura-como-escolher-conservar-congelar-preparar",
    "titulo": "Cenoura: Como Escolher, Conservar, Congelar e Preparar",
    "descricao": "Aprenda a escolher cenouras, conservar sem ressecar, congelar com branqueamento e aproveitar casca, folhas e diferentes cortes no preparo.",
    "data": "08 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🥕"
  },
  {
    "slug": "abobrinha-como-escolher-conservar-congelar-preparar",
    "titulo": "Abobrinha: Como Escolher, Conservar, Congelar e Preparar",
    "descricao": "Veja como escolher abobrinha firme, conservar sem murchar, congelar em porções e preparar sem excesso de água ou desperdício.",
    "data": "07 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🥒"
  },
  {
    "slug": "berinjela-como-escolher-conservar-tirar-amargor-preparar",
    "titulo": "Berinjela: Como Escolher, Conservar, Tirar o Amargor e Preparar",
    "descricao": "Aprenda a escolher berinjelas, conservar sem murchar, entender quando usar sal e preparar assada, refogada ou recheada sem desperdício.",
    "data": "06 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🍆"
  },
  {
    "slug": "pimentao-verde-amarelo-vermelho-escolher-conservar-preparar",
    "titulo": "Pimentão Verde, Amarelo ou Vermelho: Como Escolher, Conservar e Preparar",
    "descricao": "Entenda o que muda entre pimentões verdes, amarelos e vermelhos e veja como escolher, higienizar, conservar e usar cada um sem desperdício.",
    "data": "05 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🫑"
  },
  {
    "slug": "tomate-verde-maduro-geladeira-conservar-preparar",
    "titulo": "Tomate Verde ou Maduro: Como Escolher, Amadurecer e Conservar",
    "descricao": "Saiba escolher tomates, quando deixar fora da geladeira, quando refrigerar, como higienizar e como aproveitar cada ponto de maturação.",
    "data": "04 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🍅"
  },
  {
    "slug": "cebola-branca-roxa-amarela-escolher-conservar-preparar",
    "titulo": "Cebola Branca, Roxa ou Amarela: Como Escolher, Conservar e Preparar",
    "descricao": "Compare cebolas branca, roxa e amarela por sabor, textura, uso culinário, escolha no mercado e conservação antes e depois do corte.",
    "data": "03 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🧅"
  },
  {
    "slug": "alho-fresco-pasta-po-comparar-rotulo-preparo",
    "titulo": "Alho Fresco, em Pasta ou em Pó: Como Comparar e Usar",
    "descricao": "Compare alho fresco, pasta pronta e alho em pó por ingredientes, sódio, rendimento, sabor, armazenamento e uso culinário.",
    "data": "02 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🧄"
  },
  {
    "slug": "ovo-cozido-geladeira-tempo-conservacao-seguranca",
    "titulo": "Ovo Cozido: Quanto Tempo Dura na Geladeira e Como Conservar",
    "descricao": "Veja quando refrigerar, por quanto tempo conservar ovo cozido com ou sem casca e como organizar o armazenamento com segurança.",
    "data": "01 de outubro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Segurança alimentar",
    "emoji": "🥚"
  },
  {
    "slug": "comida-quente-geladeira-resfriar-sobras-seguranca",
    "titulo": "Comida Quente Pode Ir à Geladeira? Como Resfriar Sobras com Segurança",
    "descricao": "Entenda por que não é preciso esperar a comida esfriar totalmente, como dividir porções e usar recipientes rasos para refrigerar sobras com segurança.",
    "data": "30 de setembro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Segurança alimentar",
    "emoji": "🧊"
  },
  {
    "slug": "fermento-quimico-biologico-diferencas-usos-conservar",
    "titulo": "Fermento Químico ou Biológico: Diferenças, Usos e Como Conservar",
    "descricao": "Entenda por que fermento químico e biológico não são substitutos diretos, como cada um faz a massa crescer e o que observar no rótulo e armazenamento.",
    "data": "29 de setembro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🍞"
  },
  {
    "slug": "polvilho-doce-azedo-diferencas-usos-rotulo",
    "titulo": "Polvilho Doce ou Azedo: Diferenças, Usos e Como Comparar o Rótulo",
    "descricao": "Entenda como o processamento muda polvilho doce e azedo, compare rótulos e escolha a versão ou mistura mais adequada para cada preparo.",
    "data": "28 de setembro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "⚪"
  },
  {
    "slug": "cogumelos-frescos-secos-conserva-comparar-preparar",
    "titulo": "Cogumelos Frescos, Secos ou em Conserva: Como Comparar e Preparar",
    "descricao": "Compare textura, ingredientes, sódio, rendimento, limpeza, hidratação, preparo e conservação de cogumelos frescos, secos e em conserva.",
    "data": "27 de setembro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🍄"
  },
  {
    "slug": "tofu-como-escolher-temperar-preparar-conservar",
    "titulo": "Tofu: Como Escolher, Temperar, Preparar e Conservar",
    "descricao": "Entenda as diferenças de textura, compare ingredientes, aprenda a prensar e temperar e organize preparo e conservação do tofu com segurança.",
    "data": "26 de setembro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "◻️"
  },
  {
    "slug": "abobora-cabotia-moranga-pescoco-como-escolher-preparar",
    "titulo": "Abóbora Cabotiá, Moranga ou de Pescoço: Como Escolher e Preparar",
    "descricao": "Compare textura, rendimento, casca, corte, métodos de preparo e conservação de diferentes tipos de abóbora sem procurar uma vencedora universal.",
    "data": "25 de setembro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🎃"
  },
  {
    "slug": "ervilha-fresca-congelada-conserva-comparar-preparar",
    "titulo": "Ervilha Fresca, Congelada ou em Conserva: Como Comparar e Preparar",
    "descricao": "Compare ervilha fresca, congelada e em conserva por ingredientes, sódio, rendimento, textura, praticidade, custo e forma de preparo.",
    "data": "24 de setembro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🟢"
  },
  {
    "slug": "leite-condensado-mistura-lactea-comparar-rotulo",
    "titulo": "Leite Condensado ou Mistura Láctea Condensada: Como Comparar o Rótulo",
    "descricao": "Compare denominação, ingredientes, açúcares, gorduras, porção, rendimento e preço de leite condensado e mistura láctea condensada.",
    "data": "23 de setembro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Leitura de rótulos",
    "emoji": "🥛"
  },
  {
    "slug": "frango-cru-lavar-ou-nao-seguranca-cozinha",
    "titulo": "Frango Cru: Lavar ou Não? Como Evitar Contaminação na Cozinha",
    "descricao": "Entenda por que lavar frango cru pode espalhar contaminação e organize utensílios, mãos, descongelamento, cocção e armazenamento com segurança.",
    "data": "22 de setembro de 2026",
    "tempo": "6 min de leitura",
    "tag": "Segurança alimentar",
    "emoji": "🍗"
  },
  {
    "slug": "requeijao-cream-cheese-ricota-cremosa-comparar-rotulo",
    "titulo": "Requeijão, Cream Cheese ou Ricota Cremosa: Como Comparar o Rótulo",
    "descricao": "Compare denominação, ingredientes, sódio, gordura, proteína, porção e conservação de requeijão, cream cheese e ricota cremosa.",
    "data": "21 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Leitura de rótulos",
    "emoji": "🧀"
  },
  {
    "slug": "batata-inglesa-doce-mandioca-comparar-preparar",
    "titulo": "Batata Inglesa, Batata-Doce ou Mandioca: Como Comparar e Preparar",
    "descricao": "Compare textura, preparo, conservação e uso culinário de batata inglesa, batata-doce e mandioca sem transformar uma raiz em solução ou vilã.",
    "data": "20 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🥔"
  },
  {
    "slug": "quinoa-como-lavar-cozinhar-guardar-usar",
    "titulo": "Quinoa: Como Lavar, Cozinhar, Guardar e Usar nas Refeições",
    "descricao": "Guia prático para escolher, lavar, cozinhar, conservar e usar quinoa em saladas, bowls, sopas e outras refeições.",
    "data": "19 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Preparo prático",
    "emoji": "🥣"
  },
  {
    "slug": "chia-vs-linhaca-fibras-preparo-como-usar",
    "titulo": "Chia vs Linhaça: Fibras, Preparo, Conservação e Como Usar",
    "descricao": "Compare chia e linhaça pela textura, forma de uso, moagem, hidratação, conservação e leitura do rótulo.",
    "data": "18 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🌱"
  },
  {
    "slug": "geleia-comum-diet-zero-acucar-como-comparar",
    "titulo": "Geleia Comum, Diet ou Zero Açúcar: Como Comparar pelo Rótulo",
    "descricao": "Compare geleias comum, diet, zero e sem adição de açúcares pelos ingredientes, açúcares, adoçantes, porção e conservação.",
    "data": "17 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Leitura de rótulos",
    "emoji": "🍓"
  },
  {
    "slug": "maionese-caseira-industrializada-ovos-conservacao",
    "titulo": "Maionese Caseira ou Industrializada: Ovos, Conservação e Como Comparar",
    "descricao": "Compare ingredientes, ovos, gorduras, sódio, validade e cuidados de conservação da maionese caseira e industrializada.",
    "data": "16 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Segurança alimentar",
    "emoji": "🥄"
  },
  {
    "slug": "vinagre-alcool-maca-balsamico-como-escolher",
    "titulo": "Vinagre de Álcool, Maçã ou Balsâmico: Diferenças e Como Escolher",
    "descricao": "Compare matéria-prima, ingredientes, acidez, açúcar, sódio, preço e usos culinários dos diferentes tipos de vinagre.",
    "data": "15 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🥗"
  },
  {
    "slug": "lentilha-seca-vs-pronta-sodio-custo-preparo",
    "titulo": "Lentilha Seca ou Pronta: Sódio, Custo, Preparo e Como Usar",
    "descricao": "Compare lentilha seca, em lata ou sachê pelo peso drenado, ingredientes, sódio, rendimento e tempo de cozinha.",
    "data": "14 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🫘"
  },
  {
    "slug": "farinha-trigo-branca-vs-integral-como-usar",
    "titulo": "Farinha de Trigo Branca ou Integral: Diferenças e Como Usar",
    "descricao": "Compare fibras, textura, absorção de água, rótulo e usos culinários para escolher sem tratar uma farinha como solução ou vilã.",
    "data": "13 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🌾"
  },
  {
    "slug": "leite-em-po-vs-liquido-composicao-preparo",
    "titulo": "Leite em Pó ou Líquido: Composição, Preparo e Como Comparar",
    "descricao": "Entenda o que muda entre leite em pó e líquido, como comparar o rótulo, reconstituir corretamente e usar cada versão na rotina.",
    "data": "12 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🥛"
  },
  {
    "slug": "feijao-de-molho-tempo-agua-cozimento",
    "titulo": "Deixar o Feijão de Molho: Tempo, Água e Cozimento Seguro",
    "descricao": "Entenda para que serve o remolho, quando trocar a água, como conservar durante o processo e por que deixar de molho não substitui o cozimento.",
    "data": "11 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Cozinha prática",
    "emoji": "🫘"
  },
  {
    "slug": "queijo-ralado-pacote-ingredientes-sodio-porcao",
    "titulo": "Queijo Ralado de Pacote: Como Comparar Ingredientes, Sódio e Porção",
    "descricao": "Veja como comparar denominação, lista de ingredientes, sódio, gordura saturada, porção, preço e conservação sem julgar o produto apenas pela frente da embalagem.",
    "data": "10 de setembro de 2026",
    "tempo": "5 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🧀"
  },
  {
    "slug": "peixe-fresco-congelado-como-escolher-descongelar",
    "titulo": "Peixe Fresco ou Congelado: Como Escolher, Descongelar e Preparar",
    "descricao": "Compare qualidade, rótulo, praticidade e segurança sem presumir que fresco é sempre superior ou que todos os congelados são iguais.",
    "data": "9 de setembro de 2026",
    "tempo": "4 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🐟"
  },
  {
    "slug": "sopa-caseira-caixinha-instantanea-comparar",
    "titulo": "Sopa Caseira, de Caixinha ou Instantânea: Como Comparar",
    "descricao": "Compare ingredientes, sódio, textura, praticidade e conservação sem presumir que toda sopa caseira é completa ou que toda versão pronta é igual.",
    "data": "8 de setembro de 2026",
    "tempo": "4 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🍲"
  },
  {
    "slug": "castanhas-naturais-torradas-salgadas-como-comparar",
    "titulo": "Castanhas Naturais, Torradas ou Salgadas: Como Comparar e Guardar",
    "descricao": "Compare ingredientes, sódio, porção, preço e conservação e entenda por que diferentes castanhas não têm composição idêntica.",
    "data": "7 de setembro de 2026",
    "tempo": "4 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🥜"
  },
  {
    "slug": "cuscuz-milho-cafe-da-manha-como-montar",
    "titulo": "Cuscuz de Milho no Café da Manhã: Como Montar a Refeição",
    "descricao": "Entenda o que o flocão oferece, como o preparo muda a composição e quais acompanhamentos ajudam a montar um café da manhã prático.",
    "data": "6 de setembro de 2026",
    "tempo": "4 min de leitura",
    "tag": "Café da manhã",
    "emoji": "🌽"
  },
  {
    "slug": "azeite-oleo-soja-canola-como-escolher",
    "titulo": "Azeite, Óleo de Soja ou Canola: Como Escolher para Cada Preparo",
    "descricao": "Compare sabor, rótulo, uso culinário, conservação e quantidade sem transformar um óleo em vilão ou solução milagrosa.",
    "data": "5 de setembro de 2026",
    "tempo": "4 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🫒"
  },
  {
    "slug": "milho-verde-espiga-lata-congelado-comparar",
    "titulo": "Milho Verde: Espiga, Lata ou Congelado — Como Comparar e Usar",
    "descricao": "Compare ingredientes, sódio, peso drenado, conservação e praticidade para escolher a versão que funciona na sua cozinha.",
    "data": "4 de setembro de 2026",
    "tempo": "4 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🌽"
  },
  {
    "slug": "como-descongelar-carne-geladeira-microondas",
    "titulo": "Como Descongelar Carne com Segurança: Geladeira ou Micro-ondas?",
    "descricao": "Entenda quando usar cada método, como evitar contato com outros alimentos e por que deixar a carne na bancada não é um bom atalho.",
    "data": "3 de setembro de 2026",
    "tempo": "4 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🍽️"
  },
  {
    "slug": "macarrao-comum-integral-com-ovos-comparar",
    "titulo": "Macarrão Comum, Integral ou com Ovos: Como Comparar e Montar o Prato",
    "descricao": "Compare ingredientes, fibras, proteína e preço, entenda o peso seco e cozido e escolha o macarrão sem transformar a refeição em uma lista de proibições.",
    "data": "2 de setembro de 2026",
    "tempo": "4 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🍝"
  },
  {
    "slug": "temperos-prontos-naturais-sodio-como-comparar",
    "titulo": "Temperos Prontos ou Naturais: Como Ganhar Sabor e Comparar o Sódio",
    "descricao": "Veja a diferença entre ervas, misturas secas, sal temperado e caldos concentrados e monte combinações simples para o dia a dia.",
    "data": "1 de setembro de 2026",
    "tempo": "3 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🌿"
  },
  {
    "slug": "legumes-vapor-agua-microondas-nutrientes",
    "titulo": "Legumes no Vapor, na Água ou no Micro-ondas: Como Escolher o Preparo",
    "descricao": "Entenda por que tempo, água e tipo de vegetal mudam a retenção de nutrientes e como cozinhar sem transformar a refeição em uma competição.",
    "data": "31 de agosto de 2026",
    "tempo": "3 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🥦"
  },
  {
    "slug": "pipoca-panela-microondas-comparar-ingredientes",
    "titulo": "Pipoca de Panela ou Micro-ondas: O Que Realmente Muda no Lanche",
    "descricao": "Compare ingredientes, coberturas, tamanho da porção e praticidade sem confundir o aparelho usado com a qualidade da receita.",
    "data": "30 de agosto de 2026",
    "tempo": "3 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🍿"
  },
  {
    "slug": "pasta-amendoim-integral-saborizada-como-escolher",
    "titulo": "Pasta de Amendoim Integral ou Saborizada: Como Comparar o Rótulo",
    "descricao": "Entenda o que observar em ingredientes, açúcar, porção, preço e conservação ao escolher pasta de amendoim.",
    "data": "29 de agosto de 2026",
    "tempo": "3 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🥜"
  },
  {
    "slug": "grao-de-bico-seco-vs-conserva-como-usar",
    "titulo": "Grão-de-Bico Seco ou em Conserva: Custo, Preparo e Como Usar",
    "descricao": "Veja como comparar grão-de-bico seco e pronto, calcular o custo pelo peso drenado e aproveitar cada versão em refeições práticas.",
    "data": "28 de agosto de 2026",
    "tempo": "3 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🫘"
  },
  {
    "slug": "leite-uht-vs-pasteurizado-conservacao-comparar",
    "titulo": "Leite UHT ou Pasteurizado: O Que Muda na Compra e na Conservação",
    "descricao": "Compare leite de caixinha e pasteurizado pelo tratamento, refrigeração, composição e tamanho da embalagem, sem confundir com teor de gordura.",
    "data": "27 de agosto de 2026",
    "tempo": "3 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🥛"
  },
  {
    "slug": "cafe-descafeinado-tem-cafeina-como-escolher",
    "titulo": "Café Descafeinado Tem Cafeína? Quanto Resta e Como Escolher",
    "descricao": "Entenda por que descafeinado não significa cafeína zero, quanto pode restar e como comparar tipo, preparo, horário e rótulo.",
    "data": "26 de agosto de 2026",
    "tempo": "10 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "☕"
  },
  {
    "slug": "como-guardar-ovos-geladeira-lavagem-seguranca",
    "titulo": "Como Guardar Ovos: Geladeira, Lavagem, Validade e Preparo Seguro",
    "descricao": "Veja onde armazenar, por que evitar a porta da geladeira e a lavagem antecipada e como comprar e preparar ovos com segurança.",
    "data": "25 de agosto de 2026",
    "tempo": "10 min de leitura",
    "tag": "Segurança dos alimentos",
    "emoji": "🥚"
  },
  {
    "slug": "suco-natural-vs-fruta-inteira",
    "titulo": "Suco Natural vs Fruta Inteira: Fibras, Saciedade e Como Escolher",
    "descricao": "Entenda o que muda em fibras, saciedade, quantidade e preparo e como diferenciar suco, néctar e refresco pelo rótulo.",
    "data": "24 de agosto de 2026",
    "tempo": "10 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🍊"
  },
  {
    "slug": "lancheira-infantil-saudavel-pratica-segura",
    "titulo": "Lancheira Infantil Saudável: Como Montar Opções Práticas e Seguras",
    "descricao": "Aprenda a combinar variedade, praticidade e segurança na lancheira, com atenção à conservação, alergias e risco de engasgo.",
    "data": "23 de agosto de 2026",
    "tempo": "11 min de leitura",
    "tag": "Alimentação infantil",
    "emoji": "🍎"
  },
  {
    "slug": "agua-com-gas-faz-mal",
    "titulo": "Água com Gás Faz Mal? Dentes, Ossos, Estômago e Hidratação",
    "descricao": "Entenda se água com gás hidrata, o que muda para dentes e estômago e como diferenciá-la de refrigerantes e bebidas saborizadas.",
    "data": "22 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Hidratação",
    "emoji": "💧"
  },
  {
    "slug": "sardinha-vs-atum-lata-como-escolher",
    "titulo": "Sardinha vs Atum em Lata: Proteína, Ômega-3, Sódio e Como Escolher",
    "descricao": "Compare proteína, ômega-3, cálcio, sódio, líquidos de cobertura e usos para escolher pelo rótulo e pela refeição.",
    "data": "21 de agosto de 2026",
    "tempo": "10 min de leitura",
    "tag": "Escolhas práticas",
    "emoji": "🐟"
  },
  {
    "slug": "legumes-congelados-nutrientes-como-preparar",
    "titulo": "Legumes Congelados Perdem Nutrientes? Como Escolher e Preparar",
    "descricao": "Entenda o que o congelamento faz com os nutrientes, como ler a embalagem e preparar legumes com praticidade e segurança.",
    "data": "20 de agosto de 2026",
    "tempo": "10 min de leitura",
    "tag": "Alimentação prática",
    "emoji": "🥦"
  },
  {
    "slug": "granola-saudavel-acucar-fibras-como-escolher",
    "titulo": "Granola é Saudável? Açúcar, Fibras e Como Escolher pelo Rótulo",
    "descricao": "Aprenda a comparar granolas pela lista de ingredientes, açúcares adicionados, fibras, gorduras e porção usada.",
    "data": "19 de agosto de 2026",
    "tempo": "10 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🥣"
  },
  {
    "slug": "molho-tomate-passata-extrato-como-escolher",
    "titulo": "Molho de Tomate, Passata ou Extrato: Diferenças e Como Escolher",
    "descricao": "Compare concentração, ingredientes, sódio, açúcar, textura e usos de molho de tomate, passata e extrato.",
    "data": "18 de agosto de 2026",
    "tempo": "10 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🍅"
  },
  {
    "slug": "arroz-feijao-cozidos-guardar-congelar-reaquecer",
    "titulo": "Arroz e Feijão Cozidos: Como Guardar, Congelar e Reaquecer",
    "descricao": "Aprenda a resfriar, porcionar, refrigerar, congelar e reaquecer arroz e feijão com mais segurança e menos desperdício.",
    "data": "17 de agosto de 2026",
    "tempo": "10 min de leitura",
    "tag": "Cozinha Prática",
    "emoji": "🍚"
  },
  {
    "slug": "como-higienizar-guardar-folhas",
    "titulo": "Como Higienizar e Guardar Folhas: Alface, Rúcula e Couve",
    "descricao": "Aprenda a selecionar, lavar, sanitizar, secar e armazenar folhas com segurança e menos desperdício.",
    "data": "16 de agosto de 2026",
    "tempo": "10 min de leitura",
    "tag": "Cozinha Prática",
    "emoji": "🥬"
  },
  {
    "slug": "como-congelar-frutas-textura-seguranca",
    "titulo": "Como Congelar Frutas: Textura, Segurança e Como Usar Depois",
    "descricao": "Aprenda a preparar, embalar, congelar e aproveitar frutas sem esperar a mesma textura da versão fresca.",
    "data": "15 de agosto de 2026",
    "tempo": "10 min de leitura",
    "tag": "Cozinha Prática",
    "emoji": "❄️"
  },
  {
    "slug": "frutas-secas-rotulo-porcao-como-escolher",
    "titulo": "Frutas Secas São Saudáveis? Rótulo, Porção e Como Escolher",
    "descricao": "Entenda secagem, açúcar adicionado, óleos e diferenças para frutas cristalizadas usando a lista de ingredientes e a tabela nutricional.",
    "data": "14 de agosto de 2026",
    "tempo": "10 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🍇"
  },
  {
    "slug": "banana-vs-maca-nutrientes-saciedade-como-escolher",
    "titulo": "Banana vs Maçã: Fibras, Nutrientes e Como Escolher",
    "descricao": "Compare fibras, micronutrientes, maturação, conservação e usos culinários sem transformar uma fruta em vencedora.",
    "data": "13 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Alimentos",
    "emoji": "🍌"
  },
  {
    "slug": "queijo-minas-frescal-vs-ricota-como-comparar",
    "titulo": "Queijo Minas Frescal vs Ricota: Proteína, Sódio e Como Comparar",
    "descricao": "Compare ingredientes, proteína, cálcio, gordura, sódio, textura e usos culinários sem escolher apenas pela cor.",
    "data": "12 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🧀"
  },
  {
    "slug": "tapioca-vs-pao-frances-como-comparar",
    "titulo": "Tapioca vs Pão Francês: Composição, Fibras e Como Comparar",
    "descricao": "Entenda como ingredientes, fibras, recheios e contexto da refeição diferenciam tapioca e pão francês.",
    "data": "11 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🫓"
  },
  {
    "slug": "aveia-flocos-farelo-farinha-diferencas",
    "titulo": "Aveia em Flocos, Farelo ou Farinha: Diferenças e Como Usar",
    "descricao": "Compare textura, fibras, preparo e usos culinários das principais formas de aveia sem procurar uma vencedora absoluta.",
    "data": "10 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🥣"
  },
  {
    "slug": "batata-doce-vs-batata-inglesa-como-escolher",
    "titulo": "Batata-Doce vs Batata Inglesa: Nutrientes, Preparo e Como Escolher",
    "descricao": "Compare fibras, micronutrientes, textura e preparo para escolher sem transformar uma das batatas em vilã.",
    "data": "09 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🍠"
  },
  {
    "slug": "feijao-preto-carioca-branco-diferencas",
    "titulo": "Feijão Preto, Carioca ou Branco: Diferenças e Como Escolher",
    "descricao": "Compare fibras, proteínas, preparo, sabor e usos culinários das principais variedades de feijão.",
    "data": "08 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Alimentos",
    "emoji": "🫘"
  },
  {
    "slug": "arroz-branco-vs-integral-como-escolher",
    "titulo": "Arroz Branco vs Integral: Fibras, Preparo e Como Escolher",
    "descricao": "Compare fibras, micronutrientes, digestão, textura e preparo sem transformar o arroz branco em vilão.",
    "data": "07 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🍚"
  },
  {
    "slug": "manteiga-vs-margarina-como-comparar",
    "titulo": "Manteiga vs Margarina: Gorduras, Rótulo e Como Comparar",
    "descricao": "Compare gorduras saturadas, gordura trans, sódio, ingredientes, porção e uso culinário sem depender de mitos.",
    "data": "06 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🧈"
  },
  {
    "slug": "iogurte-natural-vs-grego-como-comparar",
    "titulo": "Iogurte Natural vs Grego: Proteína, Açúcar e Como Comparar",
    "descricao": "Compare proteína, açúcares adicionados, gordura, ingredientes, lactose e tamanho da porção antes de escolher.",
    "data": "05 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🥣"
  },
  {
    "slug": "leite-de-vaca-vs-bebida-vegetal",
    "titulo": "Leite de Vaca vs Bebida Vegetal: Como Comparar",
    "descricao": "Compare proteínas, cálcio, vitamina D, açúcares e ingredientes de bebidas de soja, aveia, amêndoas, coco e leite.",
    "data": "04 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🥛"
  },
  {
    "slug": "pao-integral-de-verdade-como-ler-rotulo",
    "titulo": "Pão Integral de Verdade: Como Ler o Rótulo",
    "descricao": "Veja os critérios da Anvisa e aprenda a comparar percentual integral, fibras, sódio e açúcares adicionados.",
    "data": "03 de agosto de 2026",
    "tempo": "8 min de leitura",
    "tag": "Escolhas Alimentares",
    "emoji": "🍞"
  },
  {
    "slug": "acai-e-saudavel-polpa-pura-xarope",
    "titulo": "Açaí é Saudável? Polpa Pura, Xarope e Como Escolher",
    "descricao": "Entenda por que a composição do açaí varia tanto e como comparar ingredientes, açúcares adicionados e acompanhamentos.",
    "data": "02 de agosto de 2026",
    "tempo": "8 min de leitura",
    "tag": "Alimentos",
    "emoji": "🫐"
  },
  {
    "slug": "creatina-para-mulheres-beneficios-retencao-seguranca",
    "titulo": "Creatina para Mulheres: Benefícios, Retenção e Segurança",
    "descricao": "Creatina causa inchaço? Entenda os benefícios para força e desempenho, os principais mitos e como avaliar o uso com segurança.",
    "data": "01 de agosto de 2026",
    "tempo": "9 min de leitura",
    "tag": "Suplementação",
    "emoji": "💪"
  },
  {
    "slug": "whey-protein-vs-caseina-diferencas",
    "titulo": "Whey Protein vs Caseína: Diferenças e Quando Usar",
    "descricao": "Compare digestão, aminoácidos, saciedade e praticidade para entender quando whey ou caseína faz mais sentido.",
    "data": "31 de julho de 2026",
    "tempo": "8 min de leitura",
    "tag": "Suplementação",
    "emoji": "🥛"
  },
  {
    "slug": "probioticos-cepas-que-funcionam",
    "titulo": "Probióticos: Quais Cepas Funcionam e Para Que Servem?",
    "descricao": "Entenda por que o efeito depende da cepa, da indicação e da dose estudada — e aprenda a ler o rótulo.",
    "data": "30 de julho de 2026",
    "tempo": "9 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🦠"
  },
  {
    "slug": "vitamina-b12-veganos-deficiencia-suplementacao",
    "titulo": "Vitamina B12 para Veganos: Deficiência, Exames e Suplementação",
    "descricao": "Por que dietas veganas exigem uma fonte confiável de B12, quais exames ajudam e quando buscar orientação.",
    "data": "29 de julho de 2026",
    "tempo": "8 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "melatonina-dose-quando-tomar-e-e-segura",
    "titulo": "Melatonina: Dose Correta, Quando Tomar e Se É Segura Para Uso Diário",
    "descricao": "Melatonina virou o suplemento para dormir mais popular. Mas a dose que a maioria usa é muito maior do que a necessária — e isso pode atrapalhar em vez de ajudar.",
    "data": "28 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Suplementação",
    "emoji": "💊"
  },
  {
    "slug": "aveia-beneficios-tipos-e-como-consumir",
    "titulo": "Aveia: Benefícios, Tipos e Como Consumir Para Aproveitar Ao Máximo",
    "descricao": "Aveia é um dos alimentos funcionais mais estudados. Reduz colesterol, melhora saciedade e regula o intestino. Mas flocos, farinha ou farelo — qual forma funciona melhor?",
    "data": "27 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Alimentação Prática",
    "emoji": "🥗"
  },
  {
    "slug": "indice-glicemico-o-que-e-e-importa-para-emagrecer",
    "titulo": "Índice Glicêmico: O Que É e Realmente Importa Para Emagrecer?",
    "descricao": "Índice glicêmico classifica alimentos pelo impacto na glicose sanguínea. Mas para emagrecer, ele importa tanto quanto o marketing promete?",
    "data": "26 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Emagrecimento",
    "emoji": "⚖️"
  },
  {
    "slug": "colageno-hidrolisado-funciona-o-que-a-ciencia-diz",
    "titulo": "Colágeno Hidrolisado Funciona? O Que a Ciência Realmente Diz",
    "descricao": "Colágeno hidrolisado é um dos suplementos mais vendidos para pele, articulações e cabelo. Mas as evidências sustentam o hype? A resposta é mais nuançada do que sim ou não.",
    "data": "25 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Suplementação",
    "emoji": "💊"
  },
  {
    "slug": "ferritina-baixa-sintomas-e-o-que-comer",
    "titulo": "Ferritina Baixa: Sintomas, Causas e O Que Comer Para Recuperar",
    "descricao": "Ferritina baixa é o estágio anterior à anemia — e muita gente tem sem saber. Cansaço, queda de cabelo e falta de ar podem ser sinais. Saiba como identificar e o que fazer.",
    "data": "24 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "cacau-vs-chocolate-qual-e-mais-saudavel",
    "titulo": "Cacau vs Chocolate: Qual é Mais Saudável e Vale Comer Todo Dia?",
    "descricao": "Cacau puro é antioxidante, anti-inflamatório e até cardioprotegido. Mas o chocolate que compramos tem pouco cacau de verdade. Entenda o que vale comer e em qual quantidade.",
    "data": "23 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "potassio-para-que-serve-e-onde-encontrar",
    "titulo": "Potássio: Para Que Serve, Sintomas de Deficiência e Onde Encontrar",
    "descricao": "Potássio regula pressão arterial, função muscular e saúde do coração. E a maioria das pessoas consome menos do que precisa — sem saber.",
    "data": "22 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "hidratacao-quantos-litros-de-agua-por-dia",
    "titulo": "Hidratação: Os 2 Litros de Água Por Dia São Obrigatórios?",
    "descricao": "2 litros de água por dia é um dos conselhos mais repetidos. Mas de onde veio esse número? É o mesmo para todo mundo? E café e chá contam?",
    "data": "21 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "proteina-vegetal-completa-como-combinar",
    "titulo": "Proteína Vegetal Completa: Como Combinar Alimentos Para Não Faltar Aminoácido",
    "descricao": "Proteínas vegetais são geralmente incompletas — faltam um ou mais aminoácidos essenciais. Mas com as combinações certas, é possível ter proteína completa sem nenhum alimento animal.",
    "data": "20 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Alimentação Prática",
    "emoji": "🥗"
  },
  {
    "slug": "comer-de-3-em-3-horas-e-necessario",
    "titulo": "Comer de 3 em 3 Horas é Necessário? O Mito do Metabolismo",
    "descricao": "Comer de 3 em 3 horas para 'acelerar o metabolismo' foi um dos conselhos mais repetidos da nutrição. Mas a ciência revisou essa ideia — e a conclusão surpreende.",
    "data": "19 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Emagrecimento",
    "emoji": "⚖️"
  },
  {
    "slug": "inulina-e-prebiotico-o-que-e-e-para-que-serve",
    "titulo": "Inulina e Prebióticos: O Que São e Por Que Importam Para Sua Saúde?",
    "descricao": "Prebióticos são o alimento das bactérias boas do intestino. Sem eles, até o melhor probiótico perde eficiência. Entenda o que são, onde encontrar e quando suplementar.",
    "data": "18 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "como-aumentar-testosterona-naturalmente",
    "titulo": "Como Aumentar Testosterona Naturalmente: O Que Funciona de Verdade?",
    "descricao": "Testosterona baixa afeta humor, disposição, libido e massa muscular. Mas o que realmente funciona para aumentá-la naturalmente — sem suplementos caros ou hormônios?",
    "data": "17 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "sal-de-erva-doce-vs-sal-rosa-himalaia-vale-a-pena",
    "titulo": "Sal Rosa do Himalaia Vale Mais que Sal Comum? A Verdade",
    "descricao": "Sal rosa do Himalaia é vendido como mais saudável e cheio de minerais. Mas a ciência sustenta essas afirmações? Comparação honesta com o sal comum.",
    "data": "16 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "albumina-vale-a-pena-como-suplemento",
    "titulo": "Albumina Vale a Pena Como Suplemento? Comparação com Whey",
    "descricao": "Albumina é proteína de clara de ovo e custa menos que o whey. Mas ela entrega o mesmo resultado? Comparação honesta de absorção, aminoácidos e custo-benefício.",
    "data": "15 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Suplementação",
    "emoji": "💊"
  },
  {
    "slug": "vitamina-d-sol-suplemento-ou-alimento",
    "titulo": "Vitamina D: Sol, Suplemento ou Alimento — O Que Funciona Melhor?",
    "descricao": "Vitamina D é deficiente em mais de 70% dos brasileiros apesar de morarmos em país tropical. Por que isso acontece e como corrigir de forma eficiente?",
    "data": "14 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "fibra-alimentar-para-que-serve",
    "titulo": "Fibra Alimentar: Para Que Serve e Por Que a Maioria Come Pouco?",
    "descricao": "Fibra alimentar regula o intestino, controla o colesterol e melhora a saciedade. Mas o brasileiro consome em média metade do recomendado. Saiba como corrigir isso.",
    "data": "13 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "carboidrato-a-noite-engorda",
    "titulo": "Carboidrato à Noite Engorda? O Que a Ciência Diz",
    "descricao": "Cortar carboidrato à noite é um dos conselhos mais populares para emagrecer. Mas quando os estudos testam isso de forma controlada, o resultado surpreende.",
    "data": "12 de julho de 2026",
    "tempo": "5 min de leitura",
    "tag": "Emagrecimento",
    "emoji": "⚖️"
  },
  {
    "slug": "vitamina-c-dose-suplemento-ou-fruta",
    "titulo": "Vitamina C: Dose Diária, Suplemento ou Fruta Resolve?",
    "descricao": "Vitamina C virou sinônimo de imunidade — mas megadoses resolvem gripas? E a famosa laranja dá conta sozinha? O que a ciência realmente mostra.",
    "data": "11 de julho de 2026",
    "tempo": "5 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "proteina-carne-vs-frango-qual-mais-completa",
    "titulo": "Proteína da Carne vs Frango: Qual é Mais Completa?",
    "descricao": "Frango lidera a marmita fit. Mas a carne vermelha tem nutrientes que o frango não entrega. Qual realmente é mais completa para quem treina?",
    "data": "10 de julho de 2026",
    "tempo": "5 min de leitura",
    "tag": "Alimentação Prática",
    "emoji": "🥗"
  },
  {
    "slug": "omega-3-para-que-serve",
    "titulo": "Ômega-3: Para Que Serve, Qual Dose e Qual Marca Comprar",
    "descricao": "Ômega-3 é um dos suplementos mais estudados do mundo — com benefícios reais para coração, cérebro e inflamação. Mas a dose e a qualidade importam muito mais do que a maioria imagina.",
    "data": "09 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Suplementação",
    "emoji": "💊"
  },
  {
    "slug": "magnesio-para-que-serve",
    "titulo": "Magnésio: Para Que Serve, Quem Precisa e Qual Tipo Comprar",
    "descricao": "O magnésio participa de mais de 300 reações enzimáticas no corpo. Estudos mostram que mais de 70% dos brasileiros não consomem o suficiente. Saiba o que isso significa na prática.",
    "data": "08 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "bcaa-vale-a-pena-ou-e-dinheiro-jogado-fora",
    "titulo": "BCAA Vale a Pena ou É Dinheiro Jogado Fora?",
    "descricao": "BCAA foi o suplemento mais vendido por décadas. Mas com o que sabemos hoje sobre proteína e síntese muscular, ainda faz sentido comprar? A resposta pode te surpreender.",
    "data": "07 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Suplementação",
    "emoji": "💊"
  },
  {
    "slug": "proteina-no-cafe-da-manha-importa",
    "titulo": "Proteína no Café da Manhã: Realmente Faz Diferença?",
    "descricao": "Incluir proteína no café da manhã está em alta — promete saciedade, perda de peso e mais energia. Mas a ciência sustenta essa recomendação?",
    "data": "06 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Alimentação Prática",
    "emoji": "🥗"
  },
  {
    "slug": "pre-treino-vale-a-pena-ou-e-perigoso",
    "titulo": "Pré-Treino Vale a Pena ou É Perigoso? Guia Honesto",
    "descricao": "Pré-treino promete mais energia, foco e performance. Mas formulas com doses altas de cafeína e outros estimulantes preocupam. Vale o risco?",
    "data": "05 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Suplementação",
    "emoji": "💊"
  },
  {
    "slug": "ovos-todos-os-dias-faz-mal",
    "titulo": "Comer Ovos Todo Dia Faz Mal? O Que a Ciência Diz em 2026",
    "descricao": "Durante décadas, o ovo foi vilão da dieta por causa do colesterol. Mas a ciência revisou essa posição. Quantos ovos por dia são seguros e para quem?",
    "data": "04 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "jejum-intermitente-vs-restricao-calorica",
    "titulo": "Jejum Intermitente vs Restrição Calórica: O Que Funciona Melhor?",
    "descricao": "Jejum intermitente promete resultados além do emagrecimento: autofagia, longevidade, saúde metabólica. Mas comparado à restrição calórica tradicional, o que as pesquisas mostram?",
    "data": "03 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Emagrecimento",
    "emoji": "⚖️"
  },
  {
    "slug": "whey-concentrado-vs-isolado",
    "titulo": "Whey Concentrado vs Isolado: Qual Vale Mais a Pena?",
    "descricao": "Whey isolado custa até o dobro do concentrado. Mas essa diferença de preço se justifica em ganho muscular real? A resposta depende do seu perfil.",
    "data": "02 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Suplementação",
    "emoji": "💊"
  },
  {
    "slug": "dieta-low-carb-vs-dieta-equilibrada",
    "titulo": "Dieta Low Carb vs Dieta Equilibrada: Qual Emagrece Mais?",
    "descricao": "Low carb virou moda e promete resultados rápidos. Mas a dieta equilibrada com déficit calórico entrega menos? O que as pesquisas mostram quando comparam as duas.",
    "data": "01 de julho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Emagrecimento",
    "emoji": "⚖️"
  },
  {
    "slug": "acucar-vs-adocante-qual-e-pior",
    "titulo": "Açúcar vs Adoçante: Qual é Pior Para a Saúde?",
    "descricao": "Trocar açúcar por adoçante parece a escolha óbvia para quem quer emagrecer. Mas a ciência tem respostas mais complexas sobre qual realmente prejudica mais.",
    "data": "30 de junho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "creatina-monohidratada-vs-creapure",
    "titulo": "Creatina Monohidratada vs Creapure: Vale Pagar Mais Caro?",
    "descricao": "Creapure é apresentada como a creatina mais pura do mercado. Mas a creatina monohidratada comum entrega o mesmo resultado? A resposta vai te surpreender.",
    "data": "29 de junho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Suplementação",
    "emoji": "💊"
  },
  {
    "slug": "glutamina-vale-a-pena",
    "titulo": "Glutamina Vale a Pena? O Que a Ciência Realmente Diz",
    "descricao": "Glutamina é um dos suplementos mais vendidos nas academias. Mas os estudos mostram que para a maioria das pessoas, ela não faz o que promete. Entenda quando ela de fato ajuda.",
    "data": "28 de junho de 2026",
    "tempo": "5 min de leitura",
    "tag": "Suplementação",
    "emoji": "💊"
  },
  {
    "slug": "deficit-calorico-como-calcular",
    "titulo": "Déficit Calórico: Como Calcular o Seu e Emagrecer Sem Passar Fome",
    "descricao": "Todo emagrecimento depende de um déficit calórico. Mas quanto déficit é seguro? E como fazer isso sem passar fome ou perder músculo?",
    "data": "27 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Emagrecimento",
    "emoji": "⚖️"
  },
  {
    "slug": "como-montar-marmita-saudavel",
    "titulo": "Como Montar uma Marmita Saudável e Barata Para o Trabalho",
    "descricao": "Comer bem no trabalho não precisa ser complicado nem caro. Com uma estrutura simples e um pouco de organização, você come melhor gastando menos do que no restaurante.",
    "data": "26 de junho de 2026",
    "tempo": "5 min de leitura",
    "tag": "Alimentação Prática",
    "emoji": "🥗"
  },
  {
    "slug": "colesterol-alto-o-que-comer",
    "titulo": "Colesterol Alto: O Que Comer e Evitar Para Controlar",
    "descricao": "Colesterol alto não é sentença de cortar toda gordura. A ciência atual mostra que o problema é mais específico — e a solução também.",
    "data": "25 de junho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde e Nutrição",
    "emoji": "🧬"
  },
  {
    "slug": "creatina-para-que-serve",
    "titulo": "Creatina: Para Que Serve, Quem Pode Tomar e Como Usar",
    "descricao": "A creatina é o suplemento mais estudado da ciência do esporte — e também um dos mais mal compreendidos. Saiba o que ela faz de verdade, quem se beneficia e como usar corretamente.",
    "data": "24 de junho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Suplementação",
    "emoji": "💊"
  },
  {
    "slug": "whey-protein-vs-proteina-vegetal",
    "titulo": "Whey Protein vs Proteína Vegetal: Qual Vale Mais a Pena em 2026?",
    "descricao": "Whey é mais completo e absorvido mais rápido. Proteína vegetal é mais acessível e funciona para veganos e intolerantes à lactose. Mas qual realmente faz diferença no resultado?",
    "data": "23 de junho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Suplementação",
    "emoji": "💊"
  },
  {
    "slug": "como-organizar-feira-semanal",
    "titulo": "Como Organizar a Feira Semanal de Forma Saudável e Sem Desperdício",
    "descricao": "Como Organizar a Feira Semanal de Forma Saudável e Sem Desperdício",
    "data": "22 de junho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Planejamento",
    "emoji": "🛒"
  },
  {
    "slug": "zinco-na-alimentacao",
    "titulo": "Zinco na Alimentação: Para Que Serve e Quais Alimentos São Boas Fontes",
    "descricao": "Zinco na Alimentação: Para Que Serve e Quais Alimentos São Boas Fontes",
    "data": "21 de junho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Nutrição",
    "emoji": "🦪"
  },
  {
    "slug": "dieta-cetogenica-funciona",
    "titulo": "Dieta Cetogênica Funciona Mesmo? O Que a Ciência Diz",
    "descricao": "Dieta Cetogênica Funciona Mesmo? O Que a Ciência Diz",
    "data": "20 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Dietas",
    "emoji": "🥑"
  },
  {
    "slug": "alimentos-ricos-em-ferro",
    "titulo": "Alimentos Ricos em Ferro: Quais Funcionam de Verdade",
    "descricao": "Alimentos Ricos em Ferro: Quais Funcionam de Verdade",
    "data": "19 de junho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Nutrição",
    "emoji": "🥩"
  },
  {
    "slug": "intolerancia-a-lactose-alimentacao",
    "titulo": "Intolerância à Lactose: O Que Comer e Como Não Perder Nutrientes",
    "descricao": "Intolerância à Lactose: O Que Comer e Como Não Perder Nutrientes",
    "data": "18 de junho de 2026",
    "tempo": "6 min de leitura",
    "tag": "Saúde",
    "emoji": "🥛"
  },
  {
    "slug": "dieta-mediterranea-guia",
    "titulo": "Dieta Mediterrânea: Guia Completo Para Começar Sem Complicação",
    "descricao": "Dieta Mediterrânea: Guia Completo Para Começar Sem Complicação",
    "data": "17 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Dietas",
    "emoji": "🫒"
  },
  {
    "slug": "omega-3-beneficios-e-fontes",
    "titulo": "Ômega-3: Benefícios Reais e as Melhores Fontes Além do Peixe",
    "descricao": "Ômega-3: Benefícios Reais e as Melhores Fontes Além do Peixe",
    "data": "16 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🐟"
  },
  {
    "slug": "vitaminas-para-imunidade",
    "titulo": "Vitaminas Para Imunidade: O Que Realmente Funciona",
    "descricao": "Vitaminas Para Imunidade: O Que Realmente Funciona",
    "data": "15 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🛡️"
  },
  {
    "slug": "o-que-comer-no-cafe-da-manha-para-emagrecer",
    "titulo": "O Que Comer no Café da Manhã Para Emagrecer",
    "descricao": "O Que Comer no Café da Manhã Para Emagrecer",
    "data": "14 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🌅"
  },
  {
    "slug": "alimentos-que-dao-saciedade",
    "titulo": "Alimentos Que Dão Mais Saciedade: Como Comer Menos Sem Passar Fome",
    "descricao": "Alimentos Que Dão Mais Saciedade: Como Comer Menos Sem Passar Fome",
    "data": "13 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🥗"
  },
  {
    "slug": "como-ganhar-massa-sem-suplemento",
    "titulo": "Como Ganhar Massa Muscular Sem Suplemento",
    "descricao": "Como Ganhar Massa Muscular Sem Suplemento",
    "data": "12 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "💪"
  },
  {
    "slug": "diabetes-tipo-2-alimentacao",
    "titulo": "Alimentação Para Diabetes Tipo 2: Controle a Glicose Pelo Prato",
    "descricao": "Alimentação Para Diabetes Tipo 2: Controle a Glicose Pelo Prato",
    "data": "11 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🩺"
  },
  {
    "slug": "proteina-para-vegetarianos",
    "titulo": "Proteína Para Vegetarianos: As Melhores Fontes",
    "descricao": "Proteína Para Vegetarianos: As Melhores Fontes",
    "data": "10 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🌱"
  },
  {
    "slug": "como-comer-bem-com-pouco-dinheiro",
    "titulo": "Como Comer Bem Com Pouco Dinheiro",
    "descricao": "Como Comer Bem Com Pouco Dinheiro",
    "data": "9 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "💰"
  },
  {
    "slug": "alimentacao-anti-envelhecimento",
    "titulo": "Alimentação Anti-Envelhecimento: Nutrientes Que Protegem Suas Células",
    "descricao": "Alimentação Anti-Envelhecimento: Nutrientes Que Protegem Suas Células",
    "data": "8 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "⏳"
  },
  {
    "slug": "como-perder-gordura-abdominal",
    "titulo": "Como Perder Gordura Abdominal: O Que a Ciência Diz",
    "descricao": "Como Perder Gordura Abdominal: O Que a Ciência Diz",
    "data": "7 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🎯"
  },
  {
    "slug": "dieta-vegetariana-proteina",
    "titulo": "Dieta Vegetariana: Como Garantir Proteína Suficiente",
    "descricao": "Dieta Vegetariana: Como Garantir Proteína Suficiente",
    "data": "6 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🥦"
  },
  {
    "slug": "alimentacao-pre-treino",
    "titulo": "Alimentação Pré-Treino: O Que Comer Para Mais Energia",
    "descricao": "Alimentação Pré-Treino: O Que Comer Para Mais Energia",
    "data": "5 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "💪"
  },
  {
    "slug": "como-ler-rotulo-de-alimentos",
    "titulo": "Como Ler Rótulo de Alimentos: O Guia Definitivo",
    "descricao": "Como Ler Rótulo de Alimentos: O Guia Definitivo",
    "data": "4 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🏷️"
  },
  {
    "slug": "dieta-para-tireoide",
    "titulo": "Dieta Para Tireoide: O Que Comer e Evitar",
    "descricao": "Dieta Para Tireoide: O Que Comer e Evitar",
    "data": "3 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🦋"
  },
  {
    "slug": "planejamento-alimentar-semanal",
    "titulo": "Planejamento Alimentar Semanal: Como Planejar Refeições e Poupar Tempo",
    "descricao": "Planejar as refeições da semana economiza tempo, reduz desperdício e facilita manter uma alimentação saudável.",
    "data": "2 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Organização",
    "emoji": "📋"
  },
  {
    "slug": "carboidratos-bons-e-ruins",
    "titulo": "Carboidratos Bons e Ruins: Guia Para Não Ter Medo de Carbs",
    "descricao": "Aprenda a diferença entre carboidratos simples e complexos, índice glicêmico e como incluir carbs de forma inteligente.",
    "data": "1 de junho de 2026",
    "tempo": "7 min de leitura",
    "tag": "Carboidratos",
    "emoji": "🌾"
  },
  {
    "slug": "magnesio-na-alimentacao",
    "titulo": "Magnésio: Por Que Você Provavelmente Está com Deficiência",
    "descricao": "Câimbras, insônia, ansiedade, fadiga — muitos desses sintomas são de deficiência de magnésio.",
    "data": "31 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Minerais",
    "emoji": "💊"
  },
  {
    "slug": "jejum-intermitente-24-horas",
    "titulo": "Jejum de 24 Horas: Como Fazer, Benefícios e Quem Deve Evitar",
    "descricao": "O jejum de 24h tem benefícios potentes mas exige preparo. Veja como fazer corretamente e quem não deve tentar.",
    "data": "30 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Jejum Intermitente",
    "emoji": "⏱️"
  },
  {
    "slug": "alimentos-anti-inflamatorios",
    "titulo": "Alimentos Anti-inflamatórios: Lista Completa e Como Usar",
    "descricao": "A inflamação crônica está por trás de diabetes, doenças cardíacas e obesidade. Veja a lista completa de alimentos que combatem a inflamação.",
    "data": "29 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Anti-inflamatório",
    "emoji": "🫚"
  },
  {
    "slug": "como-montar-prato-equilibrado",
    "titulo": "Como Montar um Prato Equilibrado Pelo Método do Prato",
    "descricao": "O método do prato divide a refeição em proporções simples sem precisar contar calorias.",
    "data": "28 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🍽️"
  },
  {
    "slug": "vitamina-d-deficiencia",
    "titulo": "Vitamina D: Por Que Quase Todo Brasileiro Tem Deficiência",
    "descricao": "Mais de 77% dos brasileiros têm deficiência de vitamina D. Veja sintomas, fontes alimentares e quando suplementar.",
    "data": "27 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Vitaminas",
    "emoji": "☀️"
  },
  {
    "slug": "como-comer-fora-e-manter-dieta",
    "titulo": "Como Comer Fora de Casa e Manter a Dieta",
    "descricao": "Restaurante, lanchonete, happy hour: manter a dieta fora de casa tem estratégias simples e eficazes.",
    "data": "26 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Alimentação Saudável",
    "emoji": "🍴"
  },
  {
    "slug": "colageno-na-alimentacao",
    "titulo": "Colágeno na Alimentação: O Que Realmente Funciona Para a Pele",
    "descricao": "Suplementar colágeno ou comer os alimentos certos? Veja o que a ciência diz sobre colágeno na dieta.",
    "data": "25 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Pele e Nutrição",
    "emoji": "✨"
  },
  {
    "slug": "dieta-para-hipertensao",
    "titulo": "Dieta para Hipertensão: O Que Comer e O Que Evitar",
    "descricao": "Pressão alta afeta 36% dos brasileiros. Veja a dieta DASH, alimentos que reduzem a pressão e os que devem ser evitados.",
    "data": "24 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Saúde",
    "emoji": "❤️"
  },
  {
    "slug": "prebioticos-e-probioticos",
    "titulo": "Prebióticos e Probióticos: Diferença, Benefícios e Onde Encontrar",
    "descricao": "Seu intestino contém mais neurônios que sua medula espinhal. Entenda como prebióticos e probióticos cuidam do seu microbioma.",
    "data": "23 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Saúde Intestinal",
    "emoji": "🦠"
  },
  {
    "slug": "como-reduzir-o-acucar-da-dieta",
    "titulo": "Como Reduzir o Açúcar da Dieta Sem Sofrimento",
    "descricao": "O açúcar adicionado está em tudo. Veja como identificá-lo nos rótulos, substituições práticas e como reduzir sem abrir mão do sabor.",
    "data": "22 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Alimentação Saudável",
    "emoji": "🍬"
  },
  {
    "slug": "gorduras-boas-e-ruins",
    "titulo": "Gorduras Boas e Ruins: Qual a Diferença e Quais Comer",
    "descricao": "Nem toda gordura engorda. Aprenda a diferença entre gorduras boas (insaturadas) e ruins (trans e saturadas).",
    "data": "21 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🥑"
  },
  {
    "slug": "hidratacao-e-saude",
    "titulo": "Hidratação e Saúde: Quanto Água Beber Por Dia de Verdade",
    "descricao": "Beber 2 litros por dia é genérico. Veja como calcular sua necessidade real e por que a hidratação impacta o emagrecimento.",
    "data": "20 de maio de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "💧"
  },
  {
    "slug": "alimentos-ricos-em-fibras",
    "titulo": "Alimentos ricos em fibras: lista completa e benefícios",
    "descricao": "Ranking dos alimentos com mais fibra por 100g, diferença entre fibra solúvel e insolúvel e como atingir sua meta diária de 25–30g.",
    "data": "19 de maio de 2026",
    "tempo": "8 min de leitura",
    "tag": "Nutrição",
    "emoji": "🌾"
  },
  {
    "slug": "como-acelerar-o-metabolismo",
    "titulo": "Como acelerar o metabolismo: 10 estratégias que funcionam de verdade",
    "descricao": "10 estratégias comprovadas para acelerar o metabolismo naturalmente — com o impacto calórico estimado de cada uma. Sem suplementos caros.",
    "data": "18 de maio de 2026",
    "tempo": "9 min de leitura",
    "tag": "Metabolismo",
    "emoji": "🔥"
  },
  {
    "slug": "cafe-da-manha-saudavel",
    "titulo": "Café da manhã saudável: 10 opções rápidas e nutritivas",
    "descricao": "10 opções de café da manhã saudável com tempo de preparo, calorias, proteínas e dicas práticas para cada uma.",
    "data": "17 de maio de 2026",
    "tempo": "8 min de leitura",
    "tag": "Alimentação Saudável",
    "emoji": "☀️"
  },
  {
    "slug": "alimentacao-para-ansiedade",
    "titulo": "Alimentação para ansiedade: o que comer para acalmar",
    "descricao": "Como o eixo intestino-cérebro funciona, os nutrientes que reduzem a ansiedade e o que evitar para não piorar os sintomas.",
    "data": "16 de maio de 2026",
    "tempo": "9 min de leitura",
    "tag": "Saúde Mental & Nutrição",
    "emoji": "🧠"
  },
  {
    "slug": "como-ganhar-massa-muscular-sendo-magro",
    "titulo": "Como ganhar massa muscular sendo magro: guia completo",
    "descricao": "Por que ectomorfos têm dificuldade de ganhar massa, quantas calorias comer, melhores alimentos hipercalóricos e cardápio de 3.200 kcal de exemplo.",
    "data": "14 de maio de 2026",
    "tempo": "9 min de leitura",
    "tag": "Hipertrofia",
    "emoji": "🦴"
  },
  {
    "slug": "dieta-low-carb",
    "titulo": "Dieta low carb: o que é, como funciona e cardápio completo",
    "descricao": "Guia completo de low carb: níveis de restrição, como o corpo muda, benefícios, alimentos permitidos, cardápio de exemplo e como evitar a gripe low carb.",
    "data": "13 de maio de 2026",
    "tempo": "10 min de leitura",
    "tag": "Low Carb",
    "emoji": "🥑"
  },
  {
    "slug": "alimentos-que-fortalecem-o-sistema-imunologico",
    "titulo": "Alimentos que fortalecem o sistema imunológico: lista completa",
    "descricao": "15 alimentos que aumentam a imunidade com o mecanismo científico de cada um, o que evitar e cardápio de 1 dia focado em imunidade.",
    "data": "12 de maio de 2026",
    "tempo": "9 min de leitura",
    "tag": "Imunidade",
    "emoji": "🛡️"
  },
  {
    "slug": "vitaminas-e-minerais-essenciais",
    "titulo": "Vitaminas e minerais essenciais: para que serve cada um",
    "descricao": "Guia completo com funções, sintomas de deficiência e fontes alimentares de todas as vitaminas e minerais — incluindo os 4 mais deficientes no Brasil.",
    "data": "11 de maio de 2026",
    "tempo": "10 min de leitura",
    "tag": "Nutrição",
    "emoji": "💊"
  },
  {
    "slug": "como-perder-peso-sem-fazer-dieta",
    "titulo": "Como perder peso sem fazer dieta: 10 mudanças que funcionam",
    "descricao": "10 hábitos simples e sustentáveis que criam déficit calórico sem restrições radicais — com o impacto em kcal estimado para cada mudança.",
    "data": "10 de maio de 2026",
    "tempo": "9 min de leitura",
    "tag": "Emagrecimento",
    "emoji": "🏃"
  },
  {
    "slug": "alimentos-que-ajudam-a-dormir",
    "titulo": "Alimentos que ajudam a dormir melhor: lista completa",
    "descricao": "12 alimentos que melhoram o sono, o que evitar antes de dormir, o papel do triptofano e 3 opções de jantar para uma noite tranquila.",
    "data": "9 de maio de 2026",
    "tempo": "8 min de leitura",
    "tag": "Sono & Saúde",
    "emoji": "😴"
  },
  {
    "slug": "dieta-para-diabeticos",
    "titulo": "Dieta para diabéticos: o que comer e o que evitar",
    "descricao": "Guia completo de alimentação para diabetes tipo 2: alimentos permitidos, proibidos, estratégias para controle glicêmico e cardápio de exemplo.",
    "data": "8 de maio de 2026",
    "tempo": "10 min de leitura",
    "tag": "Saúde Metabólica",
    "emoji": "🩸"
  },
  {
    "slug": "o-que-comer-para-ter-mais-energia",
    "titulo": "O que comer para ter mais energia no dia a dia",
    "descricao": "Os 12 alimentos que aumentam energia de verdade, o que evitar e como manter glicose estável do café da manhã ao jantar.",
    "data": "7 de maio de 2026",
    "tempo": "8 min de leitura",
    "tag": "Nutrição",
    "emoji": "⚡"
  },
  {
    "slug": "como-diminuir-o-colesterol",
    "titulo": "Como diminuir o colesterol com alimentação: guia completo",
    "descricao": "O que é LDL, HDL e triglicerídeos, quais alimentos pioram e quais melhoram o perfil lipídico, e um cardápio anti-colesterol de exemplo.",
    "data": "6 de maio de 2026",
    "tempo": "9 min de leitura",
    "tag": "Saúde Metabólica",
    "emoji": "❤️"
  },
  {
    "slug": "alimentos-ricos-em-proteina",
    "titulo": "Alimentos ricos em proteína: lista completa com quantidade",
    "descricao": "Ranking completo dos alimentos com mais proteína por 100g — animais e vegetais — com dicas de uso e como bater sua meta diária.",
    "data": "5 de maio de 2026",
    "tempo": "8 min de leitura",
    "tag": "Nutrição",
    "emoji": "🥩"
  },
  {
    "slug": "dieta-para-ganhar-massa-muscular",
    "titulo": "Dieta para ganhar massa muscular: o que comer e como montar",
    "descricao": "Calorias, proteína, macros e cardápio completo para hipertrofia. O guia definitivo de nutrição para quem quer ganhar massa de verdade.",
    "data": "4 de maio de 2026",
    "tempo": "10 min de leitura",
    "tag": "Hipertrofia",
    "emoji": "💪"
  },
  {
    "slug": "como-perder-barriga",
    "titulo": "Como perder barriga: o que funciona de verdade (e o que não funciona)",
    "descricao": "A ciência da gordura abdominal, os mitos que não funcionam e as 6 estratégias comprovadas para eliminar a barriga de forma duradoura.",
    "data": "3 de maio de 2026",
    "tempo": "10 min de leitura",
    "tag": "Emagrecimento",
    "emoji": "🎯"
  },
  {
    "slug": "o-que-comer-antes-e-depois-do-treino",
    "titulo": "O que comer antes e depois do treino: guia completo",
    "descricao": "Timing ideal, melhores alimentos, combinações prontas e dicas para quem treina em jejum. Tudo que você precisa saber sobre nutrição peri-treino.",
    "data": "2 de maio de 2026",
    "tempo": "9 min de leitura",
    "tag": "Treino & Nutrição",
    "emoji": "💪"
  },
  {
    "slug": "alimentos-que-inflamam-o-corpo",
    "titulo": "Alimentos que inflamam o corpo: lista completa e o que comer no lugar",
    "descricao": "Os 10 principais alimentos inflamatórios, por que causam inflamação crônica e o que comer no lugar de cada um para recuperar sua saúde.",
    "data": "29 de abril de 2026",
    "tempo": "9 min de leitura",
    "tag": "Saúde & Inflamação",
    "emoji": "🔥"
  },
  {
    "slug": "quantas-calorias-preciso-por-dia",
    "titulo": "Quantas calorias eu preciso por dia?",
    "descricao": "Aprenda a calcular sua TMB e TDEE com a fórmula Mifflin-St Jeor e descubra quantas calorias comer para emagrecer, manter ou ganhar peso.",
    "data": "28 de abril de 2026",
    "tempo": "9 min de leitura",
    "tag": "Nutrição",
    "emoji": "🔢"
  },
  {
    "slug": "proteina-no-cafe-da-manha",
    "titulo": "Proteína no café da manhã: por que é tão importante e o que comer",
    "descricao": "A ciência por trás do café da manhã proteico e 10 opções práticas com alimentos brasileiros para começar hoje.",
    "data": "26 de abril de 2026",
    "tempo": "7 min de leitura",
    "tag": "Nutrição",
    "emoji": "🍳"
  },
  {
    "slug": "cardapio-saudavel-para-semana",
    "titulo": "Cardápio saudável para a semana: 5 dias de refeições prontas",
    "descricao": "Planejamento alimentar completo de segunda a sexta com café da manhã, almoço, lanche e jantar. Inclui lista de compras.",
    "data": "25 de abril de 2026",
    "tempo": "10 min de leitura",
    "tag": "Alimentação Saudável",
    "emoji": "🥗"
  },
  {
    "slug": "quanto-tempo-para-ver-resultado-no-jejum-intermitente",
    "titulo": "Quanto tempo leva para ver resultado no jejum intermitente?",
    "descricao": "A linha do tempo real do que acontece no seu corpo — da 1ª semana até 3 meses de jejum intermitente, sem enrolação.",
    "data": "24 de abril de 2026",
    "tempo": "8 min de leitura",
    "tag": "Jejum Intermitente",
    "emoji": "⏱️"
  },
  {
    "slug": "como-emagrecer-sem-passar-fome",
    "titulo": "Como emagrecer sem passar fome — 7 estratégias que funcionam",
    "descricao": "Esqueça as dietas radicais. Veja 7 estratégias comprovadas para emagrecer sem sofrimento.",
    "data": "20 de abril de 2026",
    "tempo": "10 min de leitura",
    "tag": "Emagrecimento",
    "emoji": "🔥"
  },
  {
    "slug": "quantas-gramas-de-proteina-por-dia",
    "titulo": "Quantas Gramas de Proteína Por Dia? Guia por Peso e Objetivo",
    "descricao": "Entenda como peso, rotina e objetivo entram na avaliação das necessidades de proteína e quando buscar orientação individual.",
    "data": "19 de abril de 2026",
    "tempo": "9 min de leitura",
    "tag": "Proteína",
    "emoji": "🥚"
  },
  {
    "slug": "jejum-intermitente-16-8-para-iniciantes",
    "titulo": "Jejum intermitente 16:8 para iniciantes: guia completo para começar hoje",
    "descricao": "Entenda como funciona o jejum 16:8, qual o melhor horário para começar, o que comer na janela alimentar e os erros mais comuns de quem está começando.",
    "data": "24 de abril de 2025",
    "tempo": "9 min de leitura",
    "tag": "Jejum Intermitente",
    "emoji": "⏳"
  },
  {
    "slug": "o-que-comer-no-jejum-intermitente-16-8",
    "titulo": "O que comer no jejum intermitente 16:8 — guia completo",
    "descricao": "Descubra o que comer, quando comer e o que evitar no jejum intermitente 16:8 para maximizar seus resultados.",
    "data": "18 de abril de 2025",
    "tempo": "8 min de leitura",
    "tag": "Jejum Intermitente",
    "emoji": "⏰"
  },
  {
    "slug": "low-carb-para-iniciantes",
    "titulo": "Low carb para iniciantes: o que é, como começar e cardápio de exemplo",
    "descricao": "Guia completo para quem quer começar a dieta low carb do zero. O que comer, o que evitar e um cardápio de exemplo para a primeira semana.",
    "data": "17 de abril de 2025",
    "tempo": "10 min de leitura",
    "tag": "Low Carb",
    "emoji": "🥑"
  }
];

export default function Blog() {
  return (
    <>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>Nutry<span className={styles.logoAccent}>.life</span></Link>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <Link href="/login" className={styles.btnEntrar}>Entrar</Link>
          <div className={styles.badge}>Beta</div>
        </div>
      </header>

      <main className={styles.main}>
        <div className="fade-up">

          <div className={styles.heroEyebrow}>
            <div className={styles.heroLine} />
            <span className={styles.heroEyebrowText}>Conteúdo gratuito</span>
          </div>
          <h1 className={styles.heroTitle}>
            Blog <em className={styles.heroEm}>Nutry.life</em>
          </h1>
          <p className={styles.heroSub}>
            Artigos completos sobre nutrição, dietas e alimentação saudável escritos pela nossa equipe para te ajudar a tomar as melhores decisões alimentares.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{ textDecoration: 'none' }}
              >
                <div className={styles.mealCard} style={{ padding: 0, cursor: 'pointer', transition: 'all 0.2s' }}>
                  <div style={{ padding: '1.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                      <span className={styles.tag}>{post.tag}</span>
                      <span style={{ fontSize: '0.82rem', color: '#9ca3af', fontWeight: 600 }}>{post.data}</span>
                      <span style={{ fontSize: '0.82rem', color: '#9ca3af', fontWeight: 600 }}>· {post.tempo}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{ fontSize: '2.5rem', flexShrink: 0 }}>{post.emoji}</div>
                      <div>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#111827', marginBottom: '0.5rem', letterSpacing: '-0.3px', lineHeight: 1.3 }}>
                          {post.titulo}
                        </h2>
                        <p style={{ fontSize: '0.92rem', color: '#6b7280', lineHeight: 1.6, fontWeight: 500 }}>
                          {post.descricao}
                        </p>
                      </div>
                    </div>
                    <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '6px', color: '#16a34a', fontWeight: 700, fontSize: '0.9rem' }}>
                      Ler artigo completo →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className={styles.tipCard}>
            <div className={styles.tipIcon}>📬</div>
            <div>
              <div className={styles.tipTitle}>Novos artigos toda semana</div>
              <div className={styles.tipText}>
                Nossa equipe publica conteúdo novo toda semana sobre nutrição, dietas e alimentação saudável. Volte sempre!
              </div>
            </div>
          </div>

          <div className={styles.premiumBanner} style={{ marginTop: '2rem' }}>
            <div className={styles.premiumBadgeTop}>✦ GRÁTIS PARA COMEÇAR</div>
            <div className={styles.premiumHeader}>
              <h2>Pronto para colocar em prática?</h2>
              <p>Gere seu plano alimentar personalizado com IA agora mesmo.</p>
            </div>
            <Link href="/" className={styles.premiumBtn} style={{ textDecoration: 'none', display: 'block' }}>
              Gerar meu plano grátis →
            </Link>
            <p className={styles.premiumFootnote}>Sem cadastro. Sem cartão. 100% grátis.</p>
          </div>

        </div>
      </main>
    </>
  );
}
