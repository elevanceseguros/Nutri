import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Vinagrete de Churrasco: Como Preparar e Conservar no Calor";
const description = "Separe o preparo do serviço à mesa e saiba por que vinagre não substitui higiene nem refrigeração.";
const url = "https://nutry.life/blog/vinagrete-churrasco-preparar-guardar-calor";
const date = "2026-12-29";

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
          <p className={styles.postExcerpt}>Cozinha e verão · 5 min de leitura · 29 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>O vinagrete do churrasco costuma chegar à mesa antes da primeira carne e ficar lá até a última rodada. No calor, o mais prático é preparar dois recipientes: uma tigela pequena para servir e um pote tampado para manter a reserva na geladeira.</p>
          <p>Tomate, cebola e ervas são ingredientes frescos cortados. O vinagre dá sabor, mas, segundo a Anvisa, não serve para sanitizar os vegetais. Também não é motivo para tratar o molho caseiro como uma conserva de prateleira.</p>
          <div className={styles.articleCtaTop} data-cta="top">
            <div><strong>Quer planejar os acompanhamentos do churrasco?</strong><p>Use o gerador para organizar as próximas refeições.</p><Link className={styles.articleCtaLink} href="/">Gerar meu plano alimentar →</Link></div>
          </div>
          <h2>O que adiantar sem deixar tudo pronto na bancada</h2>
          <ol><li>Lave as mãos e separe tábua, faca e tigela limpas. Não use utensílios que tocaram carnes cruas sem higienizá-los.</li><li>Lave os vegetais em água corrente e use sanitizante indicado para alimentos, seguindo o rótulo. Só depois corte os ingredientes.</li><li>Para manter a textura, pique tomate e cebola em cubos parecidos, guarde em potes tampados na geladeira e tempere perto do horário de servir. Adicione as ervas no final, se preferir.</li></ol>
          <p>Para uma tigela pequena, experimente dois tomates, meia cebola e cheiro-verde, com vinagre e azeite a gosto. São sugestões culinárias. Se quiser uma mistura menos aguada, escorra o líquido do corte antes de temperar; isso muda a textura, não a segurança.</p>
          <h2>Como servir quando o churrasco dura várias horas</h2>
          <p>Mantenha a reserva na geladeira e leve à mesa apenas uma porção. A Anvisa orienta manter preparações frias abaixo de 5 °C até servir. Se usar uma caixa térmica, coloque o pote fechado entre fontes de frio e deixe a caixa à sombra, abrindo só quando necessário. Não use o gelo que tocou embalagens para servir bebidas.</p>
          <p>Use uma colher exclusiva e, ao repor, prefira outro recipiente limpo. Não despeje a reserva sobre o molho que já ficou exposto. O USDA usa como referência até duas horas fora de refrigeração para perecíveis, ou uma hora quando o ambiente ultrapassa cerca de 32 °C. Conte também o tempo fora do frio durante transporte e montagem; não espere o limite para refrigerar.</p>
          <h2>O que fazer com o que sobrou?</h2>
          <p>Não devolva ao pote limpo a porção que passou pela mesa. Descarte a que ultrapassou o limite ou cujo tempo de exposição é desconhecido. Para a reserva mantida no frio, identifique a data de preparo e consuma prontamente. Não use cheiro, cor ou quantidade de vinagre como teste de segurança.</p>
          <p>Leia também: <Link href="/blog/tomate-verde-maduro-geladeira-conservar-preparar">como escolher e conservar tomates</Link>, <Link href="/blog/vinagre-alcool-maca-balsamico-como-escolher">como escolher o vinagre pelo sabor</Link> e <Link href="/blog/gelo-para-bebidas-gelo-caixa-termica-como-separar">como separar o gelo da caixa térmica</Link>.</p>
          <p>Vai preparar a carne junto? Veja <Link href="/blog/churrasco-carne-crua-assada-pratos-pegadores">como separar pratos e pegadores do churrasco</Link>.</p>
          <section className={styles.premiumBanner} data-cta="final">
            <div className={styles.premiumHeader}><h2>Organize as próximas refeições</h2><p>Gere uma sugestão de plano alimentar e adapte os pratos ao que você tem em casa e à sua rotina.</p></div>
            <Link className={styles.premiumBtn} href="/">Gerar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog}>← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Não é diagnóstico nem prescrição individual.</p>
        <p>Fontes consultadas em 29/12/2026: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/ceias-de-fim-de-ano-dicas-da-anvisa-para-evitar-problemas-com-a-comida-e-ter-uma-noite-feliz">Anvisa — higiene e temperatura nas ceias</a>; <a href="https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely">USDA — tempo de exposição de perecíveis</a>.</p>
      </footer>
    </main>
  );
}
