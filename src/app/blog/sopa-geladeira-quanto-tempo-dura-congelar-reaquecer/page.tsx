import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Sopa na Geladeira: Quanto Tempo Dura, Como Congelar e Reaquecer";
const description = "Veja quando refrigerar sopa, por quanto tempo guardar, como congelar em porções e como reaquecer sem deixar pontos frios.";
const url = "https://nutry.life/blog/sopa-geladeira-quanto-tempo-dura-congelar-reaquecer";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`, description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, publishedTime: "2026-12-10", modifiedTime: "2026-12-10" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  datePublished: "2026-12-10", dateModified: "2026-12-10", mainEntityOfPage: url,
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
          <p className={styles.postExcerpt}>🍲 Sobras e segurança · 8 min de leitura · 10 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Sopa é prática para cozinhar em quantidade, mas uma panela grande demora a perder calor e pode permanecer tempo demais em uma faixa favorável ao crescimento de microrganismos. O cuidado começa antes de colocá-la na geladeira.</p>
          <p>Para aproveitar com responsabilidade, controle o tempo fora da refrigeração, divida em recipientes rasos, marque a data e aqueça somente a porção necessária. Cheiro e aparência ajudam a identificar deterioração, mas não comprovam segurança.</p>

          <div className={styles.articleCtaTop} data-cta="top"><div>
            <strong>Quer planejar refeições práticas para a semana?</strong>
            <p>Gere uma sugestão de plano alimentar e adapte sopas, acompanhamentos e porções à sua rotina.</p>
            <Link href="/" className={styles.articleCtaLink}>Gerar meu plano alimentar →</Link>
          </div></div>

          <h2>Quanto tempo a sopa dura na geladeira?</h2>
          <p>A FDA orienta conservar sopas e ensopados por 3 a 4 dias sob refrigeração adequada. A contagem começa no dia do preparo; ferver ou reaquecer novamente não reinicia o prazo.</p>
          <p>Esse intervalo pressupõe que a sopa foi preparada corretamente, resfriada sem demora e mantida em geladeira a 4 °C ou menos. Quando o histórico for incerto, use o cenário mais conservador.</p>

          <h2>Quando levar para a geladeira?</h2>
          <p>O USDA recomenda refrigerar as sobras em até duas horas. Se o ambiente estiver acima de aproximadamente 32 °C, o limite cai para uma hora. Some o tempo de serviço, transporte e organização da cozinha.</p>
          <p>Não espere a panela inteira esfriar por horas sobre o fogão. Distribua a sopa em recipientes rasos e menores para acelerar a perda de calor. Um banho de água fria ou gelo ao redor do recipiente, com agitação limpa e cuidadosa, também pode ajudar antes da refrigeração.</p>

          <h2>Pode colocar sopa quente na geladeira?</h2>
          <p>O objetivo não é manter a sopa em temperatura ambiente até esfriar completamente. Porções menores e recipientes rasos podem ir para a geladeira sem demora indevida. Evite colocar uma panela muito grande e muito quente que dificulte o resfriamento do centro e eleve a temperatura ao redor.</p>
          <p>Deixe espaço para circulação de ar, mantenha os recipientes protegidos e não os empilhe ainda quentes. Siga também as orientações do fabricante da geladeira e do recipiente utilizado.</p>

          <h2>Como guardar corretamente</h2>
          <ul><li>Use recipientes limpos, rasos e próprios para alimentos.</li><li>Divida em porções compatíveis com uma refeição.</li><li>Identifique nome e data do preparo.</li><li>Mantenha a geladeira a 4 °C ou menos.</li><li>Use colher limpa para retirar cada porção.</li><li>Evite devolver à geladeira o que ficou muito tempo servido.</li></ul>
          <p>Se a sopa contém carne, frango, leite, creme ou massa, isso não amplia o prazo. Considere o ingrediente mais perecível e o histórico de todo o prato.</p>

          <h2>Como reaquecer sopa com segurança</h2>
          <p>A FDA orienta levar sopas, molhos e caldos que são sobras à fervura. Para sobras em geral, a referência é atingir 74 °C, mexendo para distribuir o calor e eliminar pontos frios.</p>
          <ul><li><strong>Panela:</strong> aqueça em fogo adequado, mexendo o fundo e as laterais até ferver por completo.</li><li><strong>Micro-ondas:</strong> cubra de forma ventilada, interrompa para mexer e confira diferentes pontos.</li><li><strong>Porções densas:</strong> adicione pequena quantidade de água ou caldo quando necessário e dê tempo para o centro aquecer.</li></ul>
          <p>Retire apenas o que será consumido. Reaquecer a panela inteira repetidas vezes reduz qualidade e aumenta o número de manipulações sem renovar o prazo original.</p>

          <h2>Pode congelar sopa?</h2>
          <p>Pode. A tabela da FDA indica 2 a 3 meses no freezer como referência de qualidade para sopas e ensopados. Congele enquanto o alimento ainda está dentro do período seguro, em porções, com pouco ar e espaço para expansão do líquido.</p>
          <p>Batata, massa, arroz, creme e alguns vegetais podem mudar de textura após o congelamento. Isso é uma questão de qualidade, não necessariamente de segurança, desde que o preparo e a conservação tenham sido adequados.</p>

          <h2>Como descongelar</h2>
          <p>Descongele na geladeira ou use o micro-ondas seguido de aquecimento imediato. Também é possível aquecer diretamente na panela, quando o recipiente e o formato da porção permitirem, mexendo para desfazer o bloco e distribuir o calor.</p>
          <p>Evite deixar a sopa descongelando por horas sobre a pia. Se usar banho de água fria, mantenha a embalagem protegida e siga imediatamente para o aquecimento.</p>

          <h2>Cheiro azedo ou bolhas significam que estragou?</h2>
          <p>Cheiro desagradável, espuma ou gás inesperados, mofo, textura viscosa e embalagem estufada justificam descarte. Porém, uma sopa pode conter microrganismos capazes de causar doença sem apresentar alteração evidente.</p>
          <p>Não prove para testar. Descarte quando não souber há quantos dias foi preparada, quanto tempo ficou fora ou se a geladeira manteve temperatura adequada.</p>

          <h2>Sopa deixada a noite toda fora pode ser recuperada fervendo?</h2>
          <p>Não é uma prática segura. Ferver novamente não corrige o tempo prolongado fora da refrigeração nem garante a eliminação de todos os riscos associados à conservação inadequada. A decisão responsável é descartar.</p>

          <h2>Erros comuns</h2>
          <ul><li>Esperar a panela grande esfriar completamente no fogão.</li><li>Guardar grande volume em recipiente fundo.</li><li>Contar quatro dias a partir do último reaquecimento.</li><li>Aquecer sem mexer e deixar o centro frio.</li><li>Reaquecer toda a panela diariamente.</li><li>Confiar apenas em cheiro e aparência.</li></ul>

          <h2>Resumo prático</h2>
          <ol><li>Refrigere em até duas horas, ou uma hora sob calor intenso.</li><li>Divida a sopa em recipientes rasos e porções menores.</li><li>Mantenha a geladeira a 4 °C ou menos.</li><li>Consuma em 3 a 4 dias ou congele antes.</li><li>Reaqueça a porção até ferver e atingir 74 °C.</li><li>Mexa e confira pontos diferentes.</li><li>Descarte quando o histórico for inadequado ou incerto.</li></ol>

          <p>Leia também: <Link href="/blog/sopa-caseira-caixinha-instantanea-comparar">sopa caseira, pronta e instantânea</Link> · <Link href="/blog/comida-quente-geladeira-resfriar-sobras-seguranca">como resfriar comida quente</Link> · <Link href="/blog/arroz-feijao-cozidos-guardar-congelar-reaquecer">como guardar arroz e feijão</Link> · <Link href="/blog/marmita-fora-geladeira-bolsa-termica-seguranca">como transportar marmitas</Link>.</p>

          <section className={styles.premiumBanner} data-cta="final"><div className={styles.premiumHeader}>
            <h2>Planeje refeições práticas para a sua rotina</h2>
            <p>Gere uma sugestão de plano alimentar, adapte às suas preferências e procure orientação profissional quando precisar de uma dieta individual.</p>
          </div><Link href="/" className={styles.premiumBtn}>Gerar meu plano alimentar</Link></section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Crianças pequenas, gestantes, idosos, pessoas imunossuprimidas, pessoas com alergia e quem apresenta sintomas precisam de cuidado individual.</p>
        <p>Fontes consultadas em 10/12/2026: <a href="https://www.fda.gov/media/114863/download" target="_blank" rel="noopener noreferrer">FDA — armazenamento seguro de sopas e ensopados</a> · <a href="https://www.fda.gov/food/people-risk-foodborne-illness/cooking-food-safety-moms-be" target="_blank" rel="noopener noreferrer">FDA — reaquecimento de sopas e sobras</a> · <a href="https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely" target="_blank" rel="noopener noreferrer">USDA/FSIS — manipulação segura de sobras</a>.</p>
      </footer>
    </main>
  );
}
