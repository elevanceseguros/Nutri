import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Lentilha de Ano-Novo: Como Preparar na Véspera e Guardar as Sobras";
const description = "Organize a lentilha para a virada: resfrie em porções, escolha como servir e guarde as sobras com segurança.";
const url = "https://nutry.life/blog/lentilha-ano-novo-preparar-vespera-servir-sobras";
const date = "2026-12-28";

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
          <p className={styles.postExcerpt}>Cozinha e verão · 5 min de leitura · 28 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Dá para cozinhar a lentilha para a virada na véspera, liberar uma boca do fogão no dia e decidir depois se ela vai para a mesa como acompanhamento quente ou salada. O cuidado começa ao desligar o fogo: uma panela funda cheia demora a esfriar, especialmente quando há muito caldo.</p>
          <p>Separe a porção que vai servir da reserva desde o início. Assim, você pode repor aos poucos sem deixar toda a comida na mesa durante a festa.</p>
          <div className={styles.articleCtaTop} data-cta="top">
            <div><strong>Quer organizar o cardápio da virada?</strong><p>Use o gerador como ponto de partida para planejar as refeições.</p><Link className={styles.articleCtaLink} href="/">Gerar meu plano alimentar →</Link></div>
          </div>
          <h2>Na véspera: cozinhe e resfrie em porções</h2>
          <ol><li>Para salada, cozinhe até os grãos ficarem macios sem desmanchar. Para servir como caldo, deixe a mistura mais fluida e ajuste a consistência ao reaquecer.</li><li>Divida a lentilha recém-cozida em recipientes rasos e limpos. Refrigere prontamente: não espere a panela inteira esfriar na bancada.</li><li>Identifique a data de preparo. Guarde ervas, legumes crus higienizados e outros complementos separadamente se só for misturá-los no dia.</li></ol>
          <h2>No dia: salada fria ou acompanhamento quente?</h2>
          <p><strong>Salada fria.</strong> Misture os temperos numa tigela limpa, pouco antes de servir. Mantenha a reserva refrigerada e traga porções menores à mesa, com um utensílio exclusivo.</p>
          <p><strong>Acompanhamento quente.</strong> Reaqueça só o que vai servir. Mexa para aquecer por igual, seguindo o <Link href="/blog/reaquecer-sobras-ceia-forno-micro-ondas-panela">guia de reaquecimento de sobras</Link>. Para a ceia, a Anvisa orienta manter os quentes acima de 60 °C e os frios abaixo de 5 °C até servir. Se não conseguir manter essa temperatura na mesa, reduza o tempo de exposição.</p>
          <h2>Depois da meia-noite: o que pode voltar à geladeira?</h2>
          <p>Não misture o que ficou exposto com a reserva que permaneceu refrigerada. Como limite prático para perecíveis sem refrigeração, o USDA orienta até duas horas, ou uma hora se o ambiente passar de cerca de 32 °C. Conte o tempo acumulado de preparo fora do frio, transporte e serviço. Descarte quando esse limite foi excedido ou não dá para saber quanto tempo o alimento ficou exposto.</p>
          <p>A orientação da Anvisa para sobras em geral é de até três dias abaixo de 4 °C, desde que bem conservadas. Conte a partir do preparo, não da virada nem do reaquecimento. Se não pretende consumir a reserva nesse intervalo, congele em porções enquanto ainda está bem conservada.</p>
          <p>Leia também: <Link href="/blog/lentilha-seca-vs-pronta-sodio-custo-preparo">como comparar lentilha seca e pronta</Link> e <Link href="/blog/ceia-natal-fora-casa-transportar-comida-quente-fria-seguranca">como transportar pratos prontos sem perder o controle de temperatura</Link>.</p>
          <section className={styles.premiumBanner} data-cta="final">
            <div className={styles.premiumHeader}><h2>Planeje as refeições dos próximos dias</h2><p>Gere uma sugestão de plano alimentar e adapte as refeições à sua rotina e ao que tem em casa.</p></div>
            <Link className={styles.premiumBtn} href="/">Gerar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog}>← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Não é diagnóstico nem prescrição individual.</p>
        <p>Fontes consultadas em 28/12/2026: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/ceias-de-fim-de-ano-dicas-da-anvisa-para-evitar-problemas-com-a-comida-e-ter-uma-noite-feliz">Anvisa — ceias de fim de ano</a>; <a href="https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely">USDA — conservação de sobras</a>.</p>
      </footer>
    </main>
  );
}
