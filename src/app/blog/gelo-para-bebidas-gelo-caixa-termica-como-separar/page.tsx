import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Gelo para Bebidas e para Caixa Térmica: Por Que Separar?";
const description = "Organize o gelo para servir no copo e para resfriar embalagens, da compra até o fim do passeio.";
const url = "https://nutry.life/blog/gelo-para-bebidas-gelo-caixa-termica-como-separar";
const date = "2026-12-27";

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
          <p className={styles.postExcerpt}>Cozinha e verão · 5 min de leitura · 27 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Na praia ou no churrasco, é comum tirar do fundo da caixa térmica algumas pedras de gelo para pôr no copo. O problema é que esse gelo pode ter tocado latas, embalagens, mãos ou líquidos acumulados no fundo. Mesmo que tenha começado como gelo potável, não foi mantido nas mesmas condições do gelo reservado para consumo.</p>
          <p>Separe antes de sair: um recipiente fechado para servir no copo e outro gelo, ou placas reutilizáveis, só para resfriar embalagens. Identificar a tampa ajuda quando várias pessoas usam a mesma caixa.</p>
          <div className={styles.articleCtaTop} data-cta="top">
            <div><strong>Quer planejar as refeições do passeio?</strong><p>Use o gerador para organizar ideias de cardápio.</p><Link className={styles.articleCtaLink} href="/">Gerar meu plano alimentar →</Link></div>
          </div>
          <h2>O que observar ao comprar ou fazer gelo</h2>
          <p>Para bebidas, escolha gelo identificado para consumo, com embalagem íntegra e procedência conhecida. Se fizer em casa, use água potável, mãos limpas e forma higienizada. Guarde os cubos em recipiente próprio para contato com alimentos e fechado, longe de itens crus que possam vazar. Congelar não torna água de procedência desconhecida própria para beber.</p>
          <p>A regra da Anvisa para serviços de alimentação exige gelo feito com água potável e protegido contra contaminação. Em casa, esse é um bom princípio para aplicar da forma de gelo até a jarra.</p>
          <h2>Como montar uma caixa sem misturar os usos</h2>
          <ol>
            <li>Coloque o gelo para consumo em pote fechado e identificado. Se for usar uma única caixa, deixe o pote bem vedado e fora da água do degelo.</li>
            <li>Use gelo separado ou placas reutilizáveis para resfriar latas e embalagens externas. Não coloque as pedras desse compartimento no copo.</li>
            <li>Use pegador limpo para servir. Não use o copo como pá nem deixe o pegador com o cabo enterrado nos cubos.</li>
            <li>Se transportar alimentos crus, mantenha-os bem vedados e em caixa separada dos itens prontos para consumo, para evitar vazamentos.</li>
          </ol>
          <h2>O que fazer com a sobra</h2>
          <p>Se o gelo entrou em contato com água do fundo da caixa, embalagens ou utensílios sujos, descarte. Não reutilize a água do degelo em bebidas ou no preparo de alimentos. Se há dúvida sobre a origem ou a manipulação do gelo, sirva a bebida sem gelo. Isso é diferente de abrir um pote limpo que permaneceu fechado e protegido durante o passeio.</p>
          <p>Quer variar o que vai servir? Veja <Link href="/blog/agua-aromatizada-frutas-como-fazer-conservar">como preparar água aromatizada</Link> e <Link href="/blog/picole-caseiro-frutas-agua-iogurte-congelar">como fazer picolé de frutas com água ou iogurte</Link>.</p>
          <p>Vai levar um acompanhamento frio? Veja <Link href="/blog/vinagrete-churrasco-preparar-guardar-calor">como preparar e conservar o vinagrete de churrasco</Link>.</p>
          <section className={styles.premiumBanner} data-cta="final">
            <div className={styles.premiumHeader}><h2>Monte um cardápio para os próximos dias</h2><p>Gere uma sugestão de plano alimentar e ajuste as refeições à sua rotina e aos ingredientes disponíveis.</p></div>
            <Link className={styles.premiumBtn} href="/">Gerar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog}>← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Não é diagnóstico nem prescrição individual.</p>
        <p>Fontes consultadas em 27/12/2026: <a href="https://bvsms.saude.gov.br/bvs/saudelegis/anvisa/2004/res0216_15_09_2004.html">Anvisa — RDC 216, item 4.4.2</a>; <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2020/anvisa-participa-de-evento-sobre-seguranca-de-alimentos/">Anvisa — água e gelo de procedência conhecida</a>.</p>
      </footer>
    </main>
  );
}
