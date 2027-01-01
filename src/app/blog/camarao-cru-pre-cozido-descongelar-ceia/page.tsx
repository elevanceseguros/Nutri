import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Camarão Cru ou Pré-Cozido na Ceia: Como Descongelar e Preparar";
const description = "Confira o rótulo, descongele na geladeira e siga um preparo diferente para camarão cru e pré-cozido, do freezer à travessa.";
const url = "https://nutry.life/blog/camarao-cru-pre-cozido-descongelar-ceia";
const date = "2026-12-31";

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
          <p className={styles.postExcerpt}>Cozinha e verão · 5 min de leitura · 31 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Dois pacotes de camarão congelado podem parecer iguais na hora da compra, mas um pode conter camarão cru e o outro, pré-cozido. Procure essa informação no rótulo antes de decidir se vai servir uma entrada fria ou terminar o preparo na frigideira. A aparência não substitui as instruções da embalagem.</p>
          <div className={styles.articleCtaTop} data-cta="top">
            <div><strong>Quer organizar as refeições ao redor da ceia?</strong><p>Planeje o restante do cardápio com os ingredientes que já tem.</p><Link className={styles.articleCtaLink} href="/">Gerar meu plano alimentar →</Link></div>
          </div>
          <h2>Como descongelar sem deixar na bancada</h2>
          <p>Passe a quantidade que vai usar para a geladeira, em um recipiente que retenha o líquido, na prateleira de baixo. A Anvisa orienta descongelar sob refrigeração abaixo de 5 °C. Deixar de véspera é um bom ponto de partida, mas o tempo varia com o tamanho do pacote e com o camarão estar solto ou em bloco. Siga o rótulo se ele indicar outro preparo seguro, como cozinhar diretamente do congelado.</p>
          <p>Se esquecer de tirar o camarão cru, a Anvisa admite usar o descongelamento do micro-ondas quando o cozimento começar imediatamente depois. Não use essa opção para uma entrada que vai direto à mesa e não deixe o pacote na pia para ganhar tempo.</p>
          <h2>O que muda entre cru e pré-cozido?</h2>
          <ul><li><strong>Cru:</strong> cozinhe conforme o rótulo. A FDA orienta cerca de 63 °C no centro para a maioria dos pescados. No camarão, a carne fica firme, opaca e de aspecto perolado. Em uma frigideira cheia, cozinhe em levas para facilitar o preparo uniforme e confira as peças maiores.</li><li><strong>Pré-cozido:</strong> veja se o rótulo indica que está pronto para consumo ou se exige cozimento adicional. Se for pronto para consumo, mantenha no frio até servir e use utensílios que não tocaram o cru. Se a embalagem indicar cozinhar, siga as instruções, mesmo que ele já esteja rosado.</li></ul>
          <h2>Como servir sem perder o controle do tempo</h2>
          <p>Para uma entrada fria, leve uma travessa pequena à mesa e deixe a reserva na geladeira. Para servir quente, cozinhe perto da refeição; a Anvisa recomenda manter preparações quentes acima de 60 °C até servir. Use utensílios limpos e não reponha a reserva sobre o que já ficou exposto.</p>
          <p>A FDA orienta não deixar pescados e outros perecíveis sem controle de temperatura por mais de duas horas, ou uma hora se o ambiente passar de aproximadamente 32 °C. Conte também o tempo de montagem e transporte fora do frio. Se não souber quanto tempo a porção ficou exposta, descarte-a em vez de provar para decidir.</p>
          <p>Leia também: <Link href="/blog/peixe-fresco-congelado-como-escolher-descongelar">como escolher e descongelar peixe</Link> e <Link href="/blog/churrasco-carne-crua-assada-pratos-pegadores">como separar utensílios de alimentos crus e prontos</Link>.</p>
          <p>Para a sobremesa, veja também <Link href="/blog/pessego-fresco-ou-em-calda-comparar-rotulo">como comparar pêssego fresco e em calda</Link>.</p>
          <section className={styles.premiumBanner} data-cta="final">
            <div className={styles.premiumHeader}><h2>Organize as próximas refeições</h2><p>Gere uma sugestão de plano alimentar e adapte os pratos à sua rotina e aos ingredientes disponíveis.</p></div>
            <Link className={styles.premiumBtn} href="/">Gerar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog}>← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Não é diagnóstico nem prescrição individual.</p>
        <p>Fontes consultadas em 31/12/2026: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2024/ceias-de-fim-de-ano-com-seguranca-sanitaria-e-saude-no-prato">Anvisa — segurança nas ceias</a>; <a href="https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-fresh-and-frozen-seafood-safely">FDA — seleção, preparo e serviço de pescados</a>.</p>
      </footer>
    </main>
  );
}
