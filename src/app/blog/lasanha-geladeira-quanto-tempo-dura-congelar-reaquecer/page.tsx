import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Lasanha na Geladeira: Quanto Tempo Dura, Como Congelar e Reaquecer";
const description = "Veja quando refrigerar lasanha, por quanto tempo guardar, como congelar em porções e como reaquecer sem deixar o centro frio.";
const url = "https://nutry.life/blog/lasanha-geladeira-quanto-tempo-dura-congelar-reaquecer";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`, description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, publishedTime: "2026-12-11", modifiedTime: "2026-12-11" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  datePublished: "2026-12-11", dateModified: "2026-12-11", mainEntityOfPage: url,
  author: { "@type": "Organization", name: "Nutry.life" },
  publisher: { "@type": "Organization", name: "Nutry.life", url: "https://nutry.life" },
};

export default function Post() {
  return (
    <main className={styles.postContainer}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/blog" className={styles.backToBlog} data-nav="back-to-blog">← Voltar para o blog</Link>
      <article>
        <header>
          <p className={styles.postExcerpt}>🍝 Sobras e segurança · 8 min de leitura · 11 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Lasanha reúne massa, molho, queijo e, muitas vezes, carne, frango ou creme em camadas densas. Essa estrutura retém calor no preparo, mas também pode dificultar o resfriamento rápido e deixar o centro frio durante o reaquecimento.</p>
          <p>Para aproveitar as sobras com responsabilidade, controle o tempo fora da geladeira, divida em porções, marque a data e aqueça até o centro. Aparência e cheiro podem revelar deterioração, mas não confirmam que um alimento foi conservado com segurança.</p>

          <div className={styles.articleCtaTop} data-cta="top"><div>
            <strong>Quer organizar refeições práticas para a semana?</strong>
            <p>Gere uma sugestão de plano alimentar e adapte preparações, acompanhamentos e porções à sua rotina.</p>
            <Link href="/" className={styles.articleCtaLink}>Gerar meu plano alimentar →</Link>
          </div></div>

          <h2>Quanto tempo a lasanha dura na geladeira?</h2>
          <p>O USDA orienta consumir sobras refrigeradas em 3 a 4 dias. A contagem começa no dia do preparo ou da compra, não no último reaquecimento. Essa referência pressupõe refrigeração rápida e geladeira mantida a 4 °C ou menos.</p>
          <p>Uma lasanha preparada no domingo, por exemplo, não ganha mais quatro dias porque foi aquecida na terça-feira. Se você não pretende consumi-la dentro do período, congele porções enquanto o histórico ainda é seguro.</p>

          <h2>Quando levar para a geladeira?</h2>
          <p>A FDA orienta refrigerar alimentos perecíveis e sobras em até duas horas. Em ambiente acima de aproximadamente 32 °C, o limite cai para uma hora. Conte também o tempo em que a travessa ficou sobre a mesa, no transporte ou esperando para ser guardada.</p>
          <p>Não deixe a assadeira inteira esfriar por horas. Corte a lasanha em porções e transfira para recipientes rasos, limpos e próprios para alimentos. Isso reduz a distância que o calor precisa percorrer até o centro esfriar.</p>

          <h2>Pode guardar na própria travessa?</h2>
          <p>Pode, desde que a travessa seja adequada à refrigeração, esteja bem protegida e o volume não impeça o resfriamento. Uma lasanha alta e grande tende a esfriar mais lentamente do que porções separadas.</p>
          <p>Para uma sobra volumosa, prefira dividir. Evite empilhar recipientes ainda quentes e deixe espaço para o ar frio circular. Não coloque vidro quente sobre superfície fria ou no freezer sem verificar se o material suporta a mudança de temperatura.</p>

          <h2>Como guardar corretamente</h2>
          <ul><li>Use recipientes rasos, limpos e com boa vedação.</li><li>Faça porções compatíveis com uma refeição.</li><li>Identifique a data do preparo ou da compra.</li><li>Mantenha a geladeira a 4 °C ou menos.</li><li>Use utensílio limpo ao retirar uma porção.</li><li>Não devolva ao recipiente o que ficou muito tempo servido.</li></ul>
          <p>Molho branco, carne, frango, presunto e queijo não ampliam o prazo. Considere o histórico do prato inteiro e seja mais conservador quando houver dúvida.</p>

          <h2>Como reaquecer sem deixar o centro frio</h2>
          <p>A FDA indica 74 °C para sobras e 74 °C também para preparações do tipo casserole. O termômetro deve chegar ao centro e às áreas mais espessas, sem tocar apenas a borda quente do recipiente.</p>
          <ul><li><strong>Forno:</strong> cubra para reduzir o ressecamento e dê tempo para o calor alcançar o centro; retire a cobertura no final se quiser dourar.</li><li><strong>Micro-ondas:</strong> aqueça uma porção por vez, cubra de forma ventilada, gire o prato e respeite o tempo de descanso.</li><li><strong>Frigideira:</strong> use fogo baixo, tampa e pequena quantidade de água ou molho, quando necessário, verificando o centro.</li></ul>
          <p>O queijo borbulhando na superfície não prova que o interior atingiu a temperatura adequada. Meça ou abra cuidadosamente a parte central para confirmar que não restaram pontos frios.</p>

          <h2>Quantas vezes pode reaquecer?</h2>
          <p>A orientação mais prática é aquecer apenas a porção que será consumida. Cada ciclo acrescenta manipulação e exposição, piora a textura e não reinicia o prazo de 3 a 4 dias.</p>
          <p>Se sobrar parte da porção já aquecida, avalie quanto tempo ficou fora e evite criar uma rotina de aquecer, esfriar e guardar repetidamente. Planejar porções reduz esse problema.</p>

          <h2>Pode congelar lasanha?</h2>
          <p>Pode. Congele enquanto ela ainda estiver dentro do período seguro, de preferência em porções bem protegidas contra ar e perda de umidade. Identifique nome e data e deixe espaço adequado no recipiente quando houver bastante molho.</p>
          <p>O congelamento preserva a segurança microbiológica ao interromper o crescimento, mas não corrige tempo excessivo fora da refrigeração. Massa, ricota, molho branco e vegetais podem mudar de textura depois de descongelados.</p>

          <h2>Congelar assada ou antes de assar?</h2>
          <p>As duas opções podem funcionar. Lasanha já assada facilita o uso de porções prontas; a montada e ainda não assada pode preservar melhor algumas texturas. Em ambos os casos, use ingredientes dentro da validade, mantenha higiene e resfrie rapidamente quando houver componentes previamente cozidos.</p>
          <p>Se a receita contém carne ou frango crus, o preparo posterior precisa atingir a temperatura segura específica desses ingredientes. Este artigo trata principalmente da conservação de lasanha pronta.</p>

          <h2>Como descongelar e aquecer</h2>
          <p>Descongele na geladeira ou use o micro-ondas seguido de aquecimento imediato. Algumas porções podem ir congeladas ao forno, desde que o recipiente seja apropriado e haja tempo suficiente para que o centro alcance 74 °C.</p>
          <p>Não descongele por horas sobre a pia. Se usar água fria, mantenha a embalagem protegida, troque a água regularmente e siga imediatamente para o aquecimento.</p>

          <h2>Quando descartar</h2>
          <p>Descarte se houver mofo, odor desagradável, textura viscosa, gás ou alteração incompatível com a receita. Descarte também quando não souber há quantos dias a lasanha foi feita, quanto tempo ficou fora ou se a geladeira manteve temperatura adequada.</p>
          <p>Não prove para testar. Reaquecer não neutraliza todos os riscos produzidos por uma conservação inadequada, e um alimento contaminado pode não apresentar sinais visíveis.</p>

          <h2>Erros comuns</h2>
          <ul><li>Deixar a travessa grande esfriar completamente na bancada.</li><li>Guardar sem marcar a data.</li><li>Contar quatro dias a partir do último reaquecimento.</li><li>Aquecer somente até o queijo da superfície derreter.</li><li>Reaquecer a travessa inteira várias vezes.</li><li>Descongelar em temperatura ambiente.</li><li>Confiar apenas em cheiro e aparência.</li></ul>

          <h2>Resumo prático</h2>
          <ol><li>Refrigere em até duas horas, ou uma hora sob calor intenso.</li><li>Divida a lasanha em recipientes rasos e porções menores.</li><li>Mantenha a geladeira a 4 °C ou menos.</li><li>Consuma em 3 a 4 dias ou congele antes.</li><li>Reaqueça apenas a porção necessária.</li><li>Confirme 74 °C no centro e nas camadas mais espessas.</li><li>Descarte quando o histórico for inadequado ou incerto.</li></ol>

          <p>Leia também: <Link href="/blog/pizza-geladeira-quanto-tempo-dura-como-reaquecer-seguranca">como guardar e reaquecer pizza</Link> · <Link href="/blog/macarrao-cozido-geladeira-tempo-guardar-reaquecer">como conservar macarrão cozido</Link> · <Link href="/blog/comida-quente-geladeira-resfriar-sobras-seguranca">como resfriar comida quente</Link> · <Link href="/blog/marmita-fora-geladeira-bolsa-termica-seguranca">como transportar marmitas</Link>.</p>

          <section className={styles.premiumBanner} data-cta="final"><div className={styles.premiumHeader}>
            <h2>Planeje refeições práticas para a sua rotina</h2>
            <p>Gere uma sugestão de plano alimentar, adapte às suas preferências e procure orientação profissional quando precisar de uma dieta individual.</p>
          </div><Link href="/" className={styles.premiumBtn}>Gerar meu plano alimentar</Link></section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Crianças pequenas, gestantes, idosos, pessoas imunossuprimidas, pessoas com alergia e quem apresenta sintomas precisam de cuidado individual.</p>
        <p>Fontes consultadas em 11/12/2026: <a href="https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely" target="_blank" rel="noopener noreferrer">USDA/FSIS — manipulação segura de sobras</a> · <a href="https://www.fda.gov/food/buy-store-serve-safe-food/safe-food-handling" target="_blank" rel="noopener noreferrer">FDA — refrigeração e temperatura de sobras e casseroles</a> · <a href="https://www.fda.gov/food/people-risk-foodborne-illness/cooking-food-safety-moms-be" target="_blank" rel="noopener noreferrer">FDA — regra das duas horas e reaquecimento</a>.</p>
      </footer>
    </main>
  );
}
