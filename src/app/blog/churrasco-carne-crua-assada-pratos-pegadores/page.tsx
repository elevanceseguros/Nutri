import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Churrasco Seguro: Por Que Separar Pratos e Pegadores da Carne Crua e da Assada?";
const description = "Organize a bancada e a grelha para que travessas, pegadores e marinada da carne crua não contaminem os alimentos prontos.";
const url = "https://nutry.life/blog/churrasco-carne-crua-assada-pratos-pegadores";
const date = "2026-12-30";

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
          <p className={styles.postExcerpt}>Cozinha e verão · 5 min de leitura · 30 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>A carne acaba de sair da grelha e a travessa mais próxima é justamente a que trouxe a carne crua. Se você colocar o assado nela, os líquidos que ficaram no fundo podem contaminar o alimento pronto, mesmo que ele tenha sido bem cozido.</p>
          <p>Prepare dois conjuntos de utensílios antes de acender a churrasqueira: um para os crus e outro para o que vai à mesa. Uma diferença de cor ou de posição na bancada facilita quando várias pessoas ajudam.</p>
          <div className={styles.articleCtaTop} data-cta="top">
            <div><strong>Quer planejar o cardápio do encontro?</strong><p>Use o gerador para organizar as próximas refeições.</p><Link className={styles.articleCtaLink} href="/">Gerar meu plano alimentar →</Link></div>
          </div>
          <h2>Monte dois lados na bancada</h2>
          <ul><li><strong>Lado dos crus:</strong> use uma travessa com borda para conter líquidos, um pegador para colocar a carne na grelha e uma tábua para o corte. Mantenha a reserva refrigerada e retire apenas o próximo lote.</li><li><strong>Lado dos prontos:</strong> deixe uma travessa limpa e um segundo pegador só para retirar a carne já cozida. Reserve uma terceira colher para vinagrete ou outros acompanhamentos.</li><li><strong>Para quem alterna tarefas:</strong> lave as mãos com água e sabão depois de tocar na carne crua e antes de pegar pão, servir salada ou manusear o utensílio limpo.</li></ul>
          <p>Se só houver um pegador, lave-o com água e detergente antes de usá-lo nos alimentos já cozidos. Não basta passar um pano. Faça o mesmo com faca, tábua e travessa que tocaram os crus; se puder, deixe outro conjunto pronto para evitar a troca no meio do serviço.</p>
          <h2>Pode pincelar a carne pronta com a marinada?</h2>
          <p>Não use diretamente o líquido em que a carne crua ficou de molho. O caminho simples é separar uma porção limpa do tempero antes de adicionar a carne. Mantenha essa porção tampada e use um pincel limpo. Se o pincel tocou carne ainda crua e voltou ao pote, aquele tempero deixou de ser a reserva limpa.</p>
          <h2>E na caixa térmica?</h2>
          <p>Transporte carnes cruas em recipientes bem fechados, de preferência separados dos pratos prontos. Se usar uma única caixa, coloque os crus na parte inferior e os alimentos prontos em recipientes fechados acima deles, sem contato com os líquidos do fundo. Se houver vazamento direto no vinagrete ou em outro alimento pronto, descarte a porção atingida.</p>
          <p>Leia também: <Link href="/blog/vinagrete-churrasco-preparar-guardar-calor">como conservar o vinagrete no calor</Link>, <Link href="/blog/carne-marinada-geladeira-tempo-reutilizar-marinada">como lidar com a marinada</Link> e <Link href="/blog/frango-cru-lavar-ou-nao-seguranca-cozinha">por que não lavar o frango cru</Link>.</p>
          <p>Vai servir frutos do mar? Veja também <Link href="/blog/camarao-cru-pre-cozido-descongelar-ceia">como preparar camarão cru ou pré-cozido</Link>.</p>
          <section className={styles.premiumBanner} data-cta="final">
            <div className={styles.premiumHeader}><h2>Organize as próximas refeições</h2><p>Gere uma sugestão de plano alimentar e adapte os pratos à sua rotina e aos ingredientes disponíveis.</p></div>
            <Link className={styles.premiumBtn} href="/">Gerar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog}>← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Não é diagnóstico nem prescrição individual.</p>
        <p>Fontes consultadas em 30/12/2026: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/ceias-de-fim-de-ano-dicas-da-anvisa-para-evitar-problemas-com-a-comida-e-ter-uma-noite-feliz">Anvisa — higiene nas ceias</a>; <a href="https://ask.fsis.usda.gov/article/Can-bacteria-spread-from-one-surface-to-another">USDA — contaminação cruzada</a>.</p>
      </footer>
    </main>
  );
}
