import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Água Aromatizada com Frutas: Como Fazer e Conservar no Calor";
const description = "Monte uma jarra com frutas e ervas, mantenha a bebida gelada e saiba quando descartar o que sobrou.";
const url = "https://nutry.life/blog/agua-aromatizada-frutas-como-fazer-conservar";
const date = "2026-12-25";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: date },
};

const article = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  datePublished: date,
  mainEntityOfPage: url,
  author: { "@type": "Organization", name: "Nutry.life" },
};

export default function Post() {
  return (
    <main className={styles.postContainer}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <Link href="/blog" className={styles.backToBlog}>← Voltar para o blog</Link>
      <article>
        <header>
          <p className={styles.postExcerpt}>Bebidas e conservação · 5 min de leitura · 25 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Água com rodelas de laranja, pepino ou hortelã é uma opção para variar o sabor da bebida. Diferentemente de um suco, a ideia é deixar pedaços de fruta ou ervas em contato com água potável, sem precisar bater, espremer ou adoçar.</p>
          <p>No calor, trate a jarra como uma preparação com ingredientes frescos cortados: faça uma quantidade que caiba na geladeira e sirva aos poucos. Fruta bonita e gelo ainda visível não contam quanto tempo a bebida ficou sem refrigeração.</p>
          <div className={styles.articleCtaTop} data-cta="top">
            <div><strong>Quer organizar as refeições dos próximos dias?</strong><p>Use o gerador como ponto de partida para o seu cardápio.</p><Link className={styles.articleCtaLink} href="/">Gerar meu plano alimentar →</Link></div>
          </div>
          <h2>Como preparar a jarra</h2>
          <ol><li>Lave as mãos e limpe a jarra, a tampa, a faca e a tábua.</li><li>Lave frutas e ervas em água corrente. Siga a orientação da Anvisa para sanitizar vegetais consumidos crus, usando produto indicado para alimentos e seguindo o rótulo.</li><li>Corte os ingredientes somente após higienizá-los, mesmo quando a casca não será consumida.</li><li>Junte água potável fria e mantenha a jarra tampada na geladeira enquanto pega sabor. Use gelo feito com água potável, se desejar.</li></ol>
          <p>Para começar, experimente poucas rodelas ou folhas em uma jarra pequena. Prove depois de refrigerar e ajuste na próxima leva. A intensidade depende do corte, do ingrediente e do tempo de contato, não de uma receita com dose obrigatória.</p>
          <h2>Três combinações para testar</h2>
          <ul><li><strong>Laranja e hortelã:</strong> corte a laranja em rodelas finas e adicione algumas folhas higienizadas. Retire as rodelas se o amargor da casca ficar forte.</li><li><strong>Pepino e limão:</strong> use fatias de pepino e poucas rodelas de limão. O limão acrescenta sabor, mas não substitui higienização nem refrigeração.</li><li><strong>Abacaxi e manjericão:</strong> coloque pequenos cubos e folhas inteiras. Se quiser uma bebida com gás, faça o preparo com água sem gás e adicione a gaseificada ao servir.</li></ul>
          <h2>Quanto tempo pode ficar na mesa?</h2>
          <p>Deixe a reserva na geladeira e leve à mesa só o que será servido logo. Como referência para ingredientes frescos cortados, o USDA orienta não ultrapassar duas horas fora de refrigeração, ou uma hora quando a temperatura passa de cerca de 32 °C. Some o tempo de preparo, transporte e serviço. Não use esse limite como meta; se o tempo foi excessivo ou é desconhecido, descarte a bebida.</p>
          <p>Para facilitar, prepare o que pretende beber no dia. Não complete repetidamente a jarra antiga com água nova. Coar as frutas pode mudar o sabor e a textura, mas não apaga o tempo que a preparação passou fora do frio. Lave a jarra antes de fazer outra leva.</p>
          <h2>Água aromatizada é “detox”?</h2>
          <p>O objetivo aqui é mudar o sabor da água. Não precisa tomar em jejum, substituir uma refeição ou usar a bebida para compensar a ceia. Se você prefere água pura, não há motivo para adicionar frutas. Se existe orientação profissional sobre ingestão de líquidos, mantenha essa orientação.</p>
          <p>Leia também: <Link href="/blog/frutas-ceia-natal-higienizar-cortar-guardar-seguranca">como higienizar, cortar e guardar frutas</Link> e <Link href="/blog/agua-com-gas-faz-mal">o que muda entre água com e sem gás</Link>.</p>
          <p>Prefere uma sobremesa gelada? Veja <Link href="/blog/picole-caseiro-frutas-agua-iogurte-congelar">como fazer picolé caseiro de frutas com água ou iogurte</Link>.</p>
          <p>Vai levar a bebida para fora de casa? Confira <Link href="/blog/gelo-para-bebidas-gelo-caixa-termica-como-separar">como separar o gelo do copo do gelo da caixa térmica</Link>.</p>
          <section className={styles.premiumBanner} data-cta="final">
            <div className={styles.premiumHeader}><h2>Planeje refeições que cabem na sua rotina</h2><p>Gere uma sugestão de plano alimentar e adapte as refeições aos ingredientes que você tem em casa e às suas preferências.</p></div>
            <Link className={styles.premiumBtn} href="/">Gerar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog}>← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Não é diagnóstico nem prescrição individual.</p>
        <p>Fontes consultadas em 25/12/2026: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/ceias-de-fim-de-ano-dicas-da-anvisa-para-evitar-problemas-com-a-comida-e-ter-uma-noite-feliz">Anvisa — higiene e conservação</a>; <a href="https://dinnertonight.tamu.edu/infused-water/">Texas A&amp;M AgriLife Extension — preparo de água aromatizada</a>; <a href="https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely">USDA — referência de tempo para perecíveis</a>.</p>
      </footer>
    </main>
  );
}
