import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Como Reaquecer as Sobras da Ceia: Forno, Micro-ondas ou Panela?";
const description = "Escolha o método para cada prato, evite pontos frios e saiba quando o reaquecimento não resolve.";
const url = "https://nutry.life/blog/reaquecer-sobras-ceia-forno-micro-ondas-panela";
const date = "2026-12-24";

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
          <p className={styles.postExcerpt}>Ceia e segurança · 5 min de leitura · 24 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>O arroz já está quente nas bordas, mas o meio ainda está frio. A carne parece pronta porque saiu vapor da travessa, mas a fatia mais grossa não esquentou por igual. Na hora de aproveitar as sobras da ceia, o método importa menos do que duas coisas: a conservação antes de reaquecer e a temperatura no centro do alimento.</p>
          <p>Comece separando o que vai voltar quente à mesa do que precisa continuar refrigerado. Tire da geladeira só as porções que serão usadas nessa refeição.</p>
          <div className={styles.articleCtaTop} data-cta="top">
            <div><strong>Quer organizar as refeições depois da ceia?</strong><p>Use o gerador como ponto de partida para o seu cardápio.</p><Link href="/" className={styles.articleCtaLink}>Gerar meu plano alimentar →</Link></div>
          </div>
          <h2>Antes de reaquecer, confira como a sobra foi guardada</h2>
          <p>Reaquecer não corrige horas na bancada nem recupera comida com histórico desconhecido. Descarte perecíveis que passaram tempo demais fora de controle de temperatura, mesmo se o cheiro estiver normal. Como referência doméstica, o USDA orienta refrigerar perecíveis em até duas horas fora de refrigeração, ou uma hora quando o ambiente passa de aproximadamente 32 °C. Não espere completar esse tempo para guardar.</p>
          <p>A Anvisa orienta que sobras bem conservadas, em geral, podem ser consumidas em até três dias quando mantidas abaixo de 4 °C. Isso não vale como garantia para qualquer prato: leve em conta os ingredientes, o rótulo e o histórico do alimento. Para evitar que uma peça grande esfrie devagar, divida em porções rasas antes de refrigerar.</p>
          <h2>Qual método funciona melhor para cada prato?</h2>
          <div className="overflow-x-auto"><table>
            <thead><tr><th scope="col">Método</th><th scope="col">Quando é prático</th><th scope="col">Como evitar o centro frio</th></tr></thead>
            <tbody>
              <tr><td>Micro-ondas</td><td>Porção de arroz, farofa úmida ou pedaços pequenos</td><td>Use recipiente próprio, espalhe a comida, cubra com tampa ventilada e mexa ou gire durante o aquecimento.</td></tr>
              <tr><td>Forno</td><td>Assados fatiados e travessas que precisam preservar a textura</td><td>Evite empilhar fatias. Divida travessas muito altas e meça a parte mais espessa.</td></tr>
              <tr><td>Panela</td><td>Molhos, caldos e carnes já desfiadas</td><td>Mexa do fundo às bordas. Para sopas e molhos, o USDA recomenda levar à fervura.</td></tr>
            </tbody>
          </table></div>
          <p>Para sobras cozidas, o USDA usa como referência cerca de <strong>74 °C no interior</strong>. Meça com termômetro culinário em mais de um ponto, sobretudo no centro e nas partes mais grossas. No micro-ondas, deixe a porção repousar brevemente após aquecer, conforme as instruções do aparelho, e confira se ficaram pontos frios. Segundos ou minutos fixos não substituem a medição: quantidade, potência e formato da porção mudam o resultado.</p>
          <h2>Um exemplo: peru, arroz e salpicão</h2>
          <p>Se a sobra foi bem refrigerada, aqueça as fatias de peru separadas do arroz. Assim dá para medir cada prato e voltar ao forno ou ao micro-ondas só com o que ainda estiver frio no centro. Mantenha o salpicão refrigerado até a hora de servir; não tente recuperar uma salada que ficou horas sobre a mesa aquecendo-a. Sirva uma porção menor e mantenha a reserva na geladeira.</p>
          <h2>Evite aquecer a travessa inteira a cada refeição</h2>
          <p>Porcione com utensílio limpo, mantenha o restante refrigerado e não devolva ao pote a comida que já passou pelo prato. Reaquecer não reinicia o prazo de conservação. Se não for usar uma porção em breve, congele-a enquanto continua bem conservada e identifique a data. Não use panela elétrica de cozimento lento ou réchaud para partir de uma sobra gelada: esses equipamentos podem aquecer devagar demais.</p>
          <p>Leia também: <Link href="/blog/geladeira-lotada-natal-organizar-ceia-sobras-seguranca">como organizar a geladeira para as sobras</Link>, <Link href="/blog/ceia-natal-fora-casa-transportar-comida-quente-fria-seguranca">como transportar os pratos da ceia</Link> e <Link href="/blog/arroz-a-grega-natal-como-guardar-reaquecer-seguranca">como guardar e reaquecer o arroz à grega</Link>.</p>
          <section className={styles.premiumBanner} data-cta="final">
            <div className={styles.premiumHeader}><h2>Planeje as próximas refeições</h2><p>Gere uma sugestão de plano alimentar e adapte as refeições à rotina, às preferências e aos ingredientes que você tem em casa.</p></div>
            <Link href="/" className={styles.premiumBtn}>Gerar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog}>← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Não é diagnóstico nem prescrição individual.</p>
        <p>Fontes consultadas em 24/12/2026: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/ceias-de-fim-de-ano-dicas-da-anvisa-para-evitar-problemas-com-a-comida-e-ter-uma-noite-feliz">Anvisa — ceias de fim de ano</a>; <a href="https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely">USDA — conservação de sobras</a>; <a href="https://ask.fsis.usda.gov/article/What-methods-of-reheating-food-are-safe">USDA — métodos de reaquecimento</a>.</p>
      </footer>
    </main>
  );
}
