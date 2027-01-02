import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Melancia Inteira ou Cortada? Como Comprar, Lavar e Guardar";
const description = "Veja quando comprar a melancia inteira ou já cortada, por que lavar a casca antes de fatiar e como manter a fruta fria até servir.";
const url = "https://www.nutry.life/blog/melancia-inteira-ou-cortada-comprar-lavar-guardar";
const date = "2027-01-02";

export const metadata: Metadata = {
  title: title + " | Nutry.life",
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: date },
};

export default function Post() {
  return (
    <main className={styles.postContainer}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: title, description, datePublished: date, mainEntityOfPage: url, author: { "@type": "Organization", name: "Nutry.life" } }) }} />
      <Link href="/blog" className={styles.backToBlog}>← Voltar para o blog</Link>
      <article>
        <header>
          <p className={styles.postExcerpt}>Compras e cozinha · 4 min de leitura · 2 de janeiro de 2027</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Uma melancia inteira evita que você tenha de transportar a polpa já cortada, mas pode render mais do que cabe na geladeira. Uma bandeja pequena resolve o problema do espaço, desde que saia do refrigerador da loja e volte logo para o frio em casa.</p>
          <div className={styles.articleCtaTop} data-cta="top">
            <div><strong>Quer aproveitar as frutas da semana?</strong><p>Organize ideias de refeições e lanches com o que já tem em casa.</p><Link className={styles.articleCtaLink} href="/">Gerar meu plano alimentar →</Link></div>
          </div>
          <h2>O que observar na banca ou no supermercado</h2>
          <p>Para levar a fruta inteira, prefira uma peça sem rachaduras, partes apodrecidas ou danos visíveis. Se optar por fatias prontas, só compre se estiverem refrigeradas, em embalagem íntegra. Confira a validade e o prazo de consumo indicado no rótulo. Pegue a bandeja no fim da compra; se houver um trajeto demorado, use uma bolsa térmica com fontes de frio.</p>
          <h2>Por que lavar a casca se ela vai para o descarte?</h2>
          <p>A faca passa pela casca antes de chegar à polpa. Para reduzir a transferência de sujeira, lave as mãos e, antes de cortar, enxágue a fruta em água corrente potável. Esfregue a casca firme com uma escova limpa própria para alimentos e seque com papel-toalha limpo. Não use sabão ou detergente na fruta. Apoie a melancia em uma tábua limpa e não compartilhe faca ou bancada com carnes cruas sem higienizar antes.</p>
          <h2>Como guardar a metade e servir sem deixar tudo no calor</h2>
          <p>Depois de cortar, cubra a metade ou guarde os pedaços em pote limpo com tampa. Refrigere prontamente; a FDA orienta manter frutas e hortaliças perecíveis refrigeradas a cerca de 4 °C ou menos. Separe só a quantidade que vai servir e deixe a reserva no frio. Se levar ao parque, mantenha o pote fechado em uma caixa térmica com gelo reutilizável e abra só na hora de comer.</p>
          <p>Uma decisão simples ajuda a evitar desperdício: se não houver espaço para a metade que vai sobrar, compre uma peça menor ou uma porção refrigerada. Se a melancia já cortada ficou por um tempo desconhecido sem refrigeração, não prove para decidir se está segura.</p>
          <p>Leia também: <Link href="/blog/fruta-cortada-fora-geladeira-tempo-conservar-transportar">como transportar frutas cortadas</Link> e <Link href="/blog/frutas-ceia-natal-higienizar-cortar-guardar-seguranca">como higienizar frutas para servir</Link>.</p>
          <section className={styles.premiumBanner} data-cta="final">
            <div className={styles.premiumHeader}><h2>Organize as próximas refeições</h2><p>Gere uma sugestão de plano alimentar e adapte os pratos à sua rotina e aos ingredientes disponíveis.</p></div>
            <Link className={styles.premiumBtn} href="/">Gerar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog}>← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Não é diagnóstico nem prescrição individual.</p>
        <p>Fonte consultada em 02/01/2027: <a href="https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-produce-safely">FDA — seleção, higiene e conservação de frutas e hortaliças</a>.</p>
      </footer>
    </main>
  );
}
