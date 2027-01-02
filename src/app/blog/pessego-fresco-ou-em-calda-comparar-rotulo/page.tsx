import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Pêssego Fresco ou em Calda: Como Escolher e Comparar o Rótulo";
const description = "Compare ingredientes, açúcares adicionados e peso drenado para escolher entre pêssego fresco e em calda conforme o uso na cozinha.";
const url = "https://www.nutry.life/blog/pessego-fresco-ou-em-calda-comparar-rotulo";
const date = "2027-01-01";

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
          <p className={styles.postExcerpt}>Compras e cozinha · 5 min de leitura · 1 de janeiro de 2027</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>O pêssego fresco funciona bem quando você quer morder a fruta ou cortá-la na hora. O pêssego em calda já vem macio e costuma manter um formato regular, útil para montar uma sobremesa. Na compra, compare o que vai para o prato: a quantidade de fruta, o líquido da conserva e a presença de açúcar adicionado.</p>
          <div className={styles.articleCtaTop} data-cta="top">
            <div><strong>Quer aproveitar as frutas que já tem?</strong><p>Organize ideias de refeições e lanches para a semana.</p><Link className={styles.articleCtaLink} href="/">Gerar meu plano alimentar →</Link></div>
          </div>
          <h2>O que muda entre a fruta fresca e a conserva?</h2>
          <p>O pêssego fresco traz os açúcares que já fazem parte da fruta. Na conserva, a composição depende do líquido e da receita. O Guia Alimentar do Ministério da Saúde orienta priorizar frutas inteiras in natura no cotidiano e trata frutas em calda com adição de açúcar como uma opção ocasional, por exemplo, em sobremesas.</p>
          <h2>Como comparar duas embalagens sem confundir os números</h2>
          <ol><li><strong>Comece pelos ingredientes.</strong> Confira como o líquido foi preparado. Não conclua que a calda tem pouco açúcar só por ser clara ou parecer leve.</li><li><strong>Separe açúcares totais de adicionados.</strong> Os totais incluem os naturalmente presentes na fruta. Para comparar o açúcar acrescentado, procure a linha de açúcares adicionados e use a mesma base, como 100 g, quando disponível.</li><li><strong>Confira se a tabela descreve o produto drenado.</strong> Só compare diretamente valores que usem a mesma base. Se você vai usar apenas as metades, compare também o peso drenado, que indica o rendimento sem contar o líquido da conserva.</li></ol>
          <h2>Escorrer a calda deixa o pêssego igual ao fresco?</h2>
          <p>Escorrer tira o líquido que você serviria junto, mas não informa quanto açúcar ficou na fruta. Não use a tabela da embalagem para estimar uma redução que ela não mede. Para iogurte natural ou uma salada de frutas, experimente usar a fruta fresca cortada na hora; se a receita pede metades macias para decorar, a versão em calda pode facilitar a montagem.</p>
          <p>Antes de comprar, faça uma conta simples: se a receita só usa as metades, compare o preço pelo peso drenado, não pelo peso total da lata. Depois de abrir, siga as instruções de refrigeração e prazo de consumo do rótulo.</p>
          <p>Leia também: <Link href="/blog/como-ler-rotulo-de-alimentos">como ler rótulos de alimentos</Link> e <Link href="/blog/frutas-ceia-natal-higienizar-cortar-guardar-seguranca">como higienizar e guardar frutas cortadas</Link>.</p>
          <p>Na mesma compra, veja <Link href="/blog/melancia-inteira-ou-cortada-comprar-lavar-guardar">quando escolher melancia inteira ou já cortada</Link>.</p>
          <section className={styles.premiumBanner} data-cta="final">
            <div className={styles.premiumHeader}><h2>Organize as próximas refeições</h2><p>Gere uma sugestão de plano alimentar e adapte os pratos à sua rotina e aos ingredientes disponíveis.</p></div>
            <Link className={styles.premiumBtn} href="/">Gerar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog}>← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Não é diagnóstico nem prescrição individual.</p>
        <p>Fontes consultadas em 01/01/2027: <a href="https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed.pdf#page=78">Ministério da Saúde — Guia Alimentar para a População Brasileira</a>; <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/rotulagem-nutricional-novas-regras-entram-em-vigor-em-75-dias">Anvisa — rotulagem nutricional</a>.</p>
      </footer>
    </main>
  );
}
