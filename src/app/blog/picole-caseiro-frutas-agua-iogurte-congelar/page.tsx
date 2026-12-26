import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Picolé Caseiro de Frutas: Como Fazer com Água ou Iogurte";
const description = "Compare duas bases, ajuste a textura e veja como preparar e congelar picolés de fruta com cuidado.";
const url = "https://nutry.life/blog/picole-caseiro-frutas-agua-iogurte-congelar";
const date = "2026-12-26";

export const metadata: Metadata = {
  title: title + " | Nutry.life",
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: date },
};

const article = {
  "@context": "https://schema.org", "@type": "Article",
  headline: title, description, datePublished: date, mainEntityOfPage: url,
  author: { "@type": "Organization", name: "Nutry.life" },
};

export default function Post() {
  return (
    <main className={styles.postContainer}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <Link href="/blog" className={styles.backToBlog}>← Voltar para o blog</Link>
      <article>
        <header>
          <p className={styles.postExcerpt}>Cozinha e verão · 5 min de leitura · 26 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Um picolé de melancia com água fica mais leve e cristalino; manga batida com iogurte tende a ficar mais cremosa. A melhor base depende da fruta e da textura que você quer. Não precisa de equipamento especial além de um recipiente próprio para congelar.</p>
          <p>Se a ideia é aproveitar fruta da ceia, use apenas a que permaneceu bem refrigerada. Congelar não recupera uma fruta cortada que ficou tempo demais na mesa nem substitui lavar, sanitizar e manipular com utensílios limpos.</p>
          <div className={styles.articleCtaTop} data-cta="top">
            <div><strong>Quer organizar as próximas refeições?</strong><p>Use o gerador como ponto de partida para o seu cardápio.</p><Link className={styles.articleCtaLink} href="/">Gerar meu plano alimentar →</Link></div>
          </div>
          <h2>Qual base escolher?</h2>
          <ul>
            <li><strong>Fruta e água:</strong> comece com uma xícara de fruta e adicione água potável aos poucos, só o suficiente para bater. Frutas suculentas, como melancia, podem dispensar a água. Quanto mais diluída a mistura, mais firme e gelada tende a ficar a mordida.</li>
            <li><strong>Fruta e iogurte:</strong> para testar, bata uma xícara de manga com meia xícara de iogurte natural pasteurizado. Banana madura também ajuda a engrossar a mistura. Prefira ingredientes ainda dentro da validade e siga as instruções de conservação. A versão com iogurte contém leite e não serve para quem precisa evitá-lo.</li>
          </ul>
          <p>As medidas são sugestões culinárias, não porções recomendadas. Se quiser sabor mais intenso, use fruta madura e reduza o líquido na próxima leva. A diferença é de sabor e textura, não uma promessa nutricional.</p>
          <h2>Do preparo ao freezer</h2>
          <ol>
            <li>Lave as mãos, limpe as formas, os palitos reutilizáveis e o copo do liquidificador antes de começar.</li>
            <li>Lave as frutas em água corrente e siga as orientações da Anvisa para sanitização de vegetais consumidos crus, com produto indicado para alimentos e conforme o rótulo.</li>
            <li>Bata ou amasse a fruta e encha as formas, deixando espaço para a expansão. Tampe e leve prontamente ao freezer, de preferência a cerca de −18 °C.</li>
            <li>Espere firmar por completo. Retire só a unidade que vai servir. Identifique as demais com a data e mantenha-as tampadas para reduzir ressecamento e odores.</li>
          </ol>
          <h2>Quando não aproveitar a fruta ou o picolé</h2>
          <p>Não use fruta mofada, perecíveis que ficaram tempo demais fora da geladeira nem iogurte com conservação incerta. O frio pode impedir a multiplicação de microrganismos enquanto o alimento está congelado, mas não elimina todos eles. Se o picolé derreteu durante o serviço e você não sabe por quanto tempo ficou fora do frio, descarte em vez de recongelar.</p>
          <p>Leia também: <Link href="/blog/como-congelar-frutas-textura-seguranca">como congelar frutas mantendo a qualidade</Link>, <Link href="/blog/frutas-ceia-natal-higienizar-cortar-guardar-seguranca">como higienizar e guardar frutas cortadas</Link> e <Link href="/blog/agua-aromatizada-frutas-como-fazer-conservar">como preparar água aromatizada no calor</Link>.</p>
          <section className={styles.premiumBanner} data-cta="final">
            <div className={styles.premiumHeader}><h2>Planeje refeições que cabem na sua rotina</h2><p>Gere uma sugestão de plano alimentar e ajuste as refeições aos ingredientes que tem em casa e às preferências da família.</p></div>
            <Link className={styles.premiumBtn} href="/">Gerar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog}>← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Não é diagnóstico nem prescrição individual.</p>
        <p>Fontes consultadas em 26/12/2026: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/ceias-de-fim-de-ano-dicas-da-anvisa-para-evitar-problemas-com-a-comida-e-ter-uma-noite-feliz">Anvisa — higiene e conservação</a>; <a href="https://ask.fsis.usda.gov/article/What-is-the-right-temperature-for-the-freezer">USDA — temperatura do freezer</a>; <a href="https://ask.fsis.usda.gov/article/Will-E-coli-be-killed-by-freezing">USDA — sobrevivência bacteriana no congelamento</a>.</p>
      </footer>
    </main>
  );
}
