import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Frango Cozido Rosa ou com Líquido Rosado: Está Cru? Como Confirmar";
const description = "Entenda por que o frango pode continuar rosado mesmo cozido, por que a cor não basta e como medir a temperatura interna com segurança.";
const url = "https://www.nutry.life/blog/frango-cozido-rosa-liquido-rosado-esta-cru";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: "2026-11-28", modifiedTime: "2026-11-28" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  datePublished: "2026-11-28",
  dateModified: "2026-11-28",
  mainEntityOfPage: url,
  publisher: { "@type": "Organization", name: "Nutry.life", url: "https://www.nutry.life" },
};

export default function Post() {
  return (
    <main className={styles.postContainer}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <Link href="/blog" className={styles.backToBlog} data-nav="back-to-blog">← Voltar para o blog</Link>
        <header>
          <p className={styles.tag}>Segurança dos alimentos</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
          <p>28 de novembro de 2026 · 8 min de leitura</p>
        </header>

        <div className={styles.postContent}>
          <p>Você corta o frango e encontra uma área rosada perto do osso ou um líquido levemente colorido. Isso pode indicar cozimento insuficiente, mas a cor sozinha não dá uma resposta confiável. Aves completamente cozidas podem manter tons rosados, enquanto uma superfície branca pode esconder um centro que ainda não atingiu temperatura segura.</p>
          <p>A forma mais objetiva de confirmar é usar um termômetro culinário no ponto mais espesso. O USDA recomenda que todas as partes de aves — inteiras, em pedaços ou moídas — atinjam pelo menos 74 °C. A Anvisa orienta que todas as partes do alimento cheguem a no mínimo 70 °C. Em casa, adotar 74 °C para frango oferece um critério simples e conservador.</p>

          <section className={styles.articleCtaTop} aria-label="Gerador de plano alimentar" data-cta="top">
            <h2>Organize refeições práticas com mais segurança</h2>
            <p>Use a Nutry.life para gerar uma sugestão inicial de plano alimentar e planejar preparos adequados à sua rotina.</p>
            <Link href="/">Gerar meu plano alimentar</Link>
          </section>

          <h2>Por que o frango pode continuar rosa depois de cozido?</h2>
          <p>O USDA explica que mudanças químicas durante o cozimento podem manter a carne rosada. Gases do forno podem reagir com a hemoglobina, aves jovens têm pele mais fina e pigmentos ficam mais aparentes perto dos ossos. Nitratos e nitritos presentes na alimentação, na água ou em ingredientes também podem contribuir.</p>
          <p>Frango defumado, marinado ou preparado com ingredientes pigmentados pode conservar cor ainda mais intensa. Portanto, rosa não é prova automática de perigo — e branco também não é certificado de segurança.</p>

          <h2>Temperatura, cor e textura: qual sinal vale mais?</h2>
          <div className="overflow-x-auto">
            <table>
              <thead><tr><th>Sinal</th><th>O que informa</th><th>Limitação</th></tr></thead>
              <tbody>
                <tr><td>Termômetro culinário</td><td>Mede a temperatura no ponto testado</td><td>Precisa ser colocado corretamente e em mais de um ponto quando a peça é grande</td></tr>
                <tr><td>Cor da carne</td><td>Ajuda a perceber áreas evidentemente cruas</td><td>Pode permanecer rosa mesmo após temperatura segura</td></tr>
                <tr><td>Cor do líquido</td><td>Pode indicar necessidade de continuar o cozimento</td><td>Não substitui a medição interna</td></tr>
                <tr><td>Textura</td><td>Frango cru costuma ser translúcido e gelatinoso</td><td>Varia conforme corte, marinada e método</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Como medir corretamente</h2>
          <ol>
            <li>Use termômetro culinário limpo e próprio para alimentos.</li>
            <li>Insira a ponta na parte mais espessa, evitando encostar diretamente no osso.</li>
            <li>Em peito, coxa e sobrecoxa, confira mais de um ponto.</li>
            <li>Em frango inteiro, meça a parte interna da coxa, a asa e a região mais espessa do peito.</li>
            <li>Em carne moída de frango, verifique o centro da porção.</li>
            <li>Se algum ponto estiver abaixo de 74 °C, continue o cozimento e meça novamente.</li>
          </ol>
          <p>Lave o termômetro com água e detergente após o contato com a carne e antes de reutilizá-lo em alimento pronto. Não coloque o utensílio cru de volta no prato cozido sem higienização.</p>

          <h2>E se eu não tiver termômetro?</h2>
          <p>A Anvisa recomenda observar mudança de cor e textura e evitar partes internas cruas, vermelhas ou sucos rosados. Corte a área mais espessa e procure carne opaca, firme e sem aspecto gelatinoso. Se houver dúvida, volte o frango ao fogo.</p>
          <p>Esses sinais visuais são uma alternativa menos precisa. Para peças grandes, frango inteiro, preparos recheados ou porções com osso, um termômetro reduz a incerteza e evita tanto o frango malcozido quanto o ressecamento excessivo.</p>

          <h2>O líquido vermelho é sangue?</h2>
          <p>Em geral, o líquido rosado é água misturada a pigmentos da carne, não sangue circulante. A maior parte do sangue é removida no processamento. Mesmo assim, a aparência do líquido não informa a temperatura atingida no centro.</p>
          <p>Se o líquido é intensamente rosado e a carne está translúcida ou fria no meio, trate como cozimento incompleto. Continue até atingir a temperatura segura.</p>

          <h2>Frango com osso fica rosa com mais frequência?</h2>
          <p>Sim. Pigmentos da medula podem atravessar ossos mais porosos de aves jovens e colorir a carne próxima. Congelamento também pode favorecer essa aparência. Isso explica por que uma coxa pode estar rosada junto ao osso mesmo após atingir temperatura adequada.</p>
          <p>Meça ao lado do osso, sem encostar nele. O osso pode conduzir calor e distorcer a leitura; o objetivo é testar a carne no ponto mais espesso.</p>

          <h2>Micro-ondas, air fryer e forno</h2>
          <p>O método não muda a temperatura mínima, mas altera a distribuição do calor. Micro-ondas pode criar pontos frios; air fryer pode dourar rapidamente a superfície; forno pode cozinhar peças de tamanhos diferentes em ritmos distintos.</p>
          <ul>
            <li>No micro-ondas, gire, mexa ou reorganize as peças e respeite o tempo de descanso indicado.</li>
            <li>Na air fryer, não amontoe cortes e meça a maior peça do lote.</li>
            <li>No forno, distribua peças semelhantes e confira peito e coxa separadamente.</li>
            <li>Em preparos recheados, meça também o centro do recheio.</li>
          </ul>

          <h2>Posso cozinhar novamente?</h2>
          <p>Se você acabou de cortar o frango e percebeu que não está pronto, retorne imediatamente ao calor usando utensílios limpos. Não deixe a preparação parcialmente cozida sobre a bancada para terminar horas depois.</p>
          <p>Se o frango ficou por mais de duas horas em temperatura ambiente — ou por uma hora em calor intenso — o cozimento adicional não é uma forma segura de recuperar o alimento. Tempo e temperatura inadequados podem permitir multiplicação microbiana e produção de toxinas.</p>

          <h2>Resumo prático</h2>
          <ul>
            <li>Cor rosa pode persistir em frango totalmente cozido.</li>
            <li>Cor branca não garante que o centro atingiu temperatura segura.</li>
            <li>Meça 74 °C no ponto mais espesso, sem encostar no osso.</li>
            <li>Sem termômetro, continue o cozimento se houver área translúcida, gelatinosa ou líquido rosado.</li>
            <li>Não deixe frango parcialmente cozido esperando fora da geladeira.</li>
          </ul>

          <p>Leia também: <Link href="/blog/frango-assado-geladeira-quanto-tempo-dura-reaquecer-seguranca">como guardar e reaquecer frango assado</Link> · <Link href="/blog/frango-cru-lavar-ou-nao-seguranca-cozinha">por que não lavar frango cru</Link> · <Link href="/blog/carne-marinada-geladeira-tempo-reutilizar-marinada">como marinar carne com segurança</Link> · <Link href="/blog/como-descongelar-carne-geladeira-microondas">como descongelar carne</Link>.</p>

          <section className={styles.premiumBanner} aria-label="Criar plano alimentar" data-cta="final">
            <div className={styles.premiumHeader}>
              <h2>Quer planejar refeições práticas sem improvisar a segurança?</h2>
              <p>Gere na Nutry.life uma sugestão de plano alimentar e adapte quantidades e preparos à sua rotina. Necessidades clínicas, alergias e restrições exigem avaliação individual.</p>
            </div>
            <Link href="/" className={styles.premiumBtn}>Criar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico ou autoridade sanitária. Não oferece diagnóstico nem prescrição individual. Necessidades, sintomas, alergias, restrições e condições individuais exigem orientação profissional.</p>
        <p>Fontes e referências: <a href="https://ask.fsis.usda.gov/article/Why-is-some-cooked-poultry-pink" target="_blank" rel="noopener noreferrer">USDA/FSIS — por que aves cozidas podem permanecer rosadas</a> · <a href="https://ask.fsis.usda.gov/article/What-is-a-safe-internal-temperature-for-cooking-meat-and-poultry" target="_blank" rel="noopener noreferrer">USDA/FSIS — temperatura interna segura</a> · <a href="https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/alimentos/manuais-guias-e-orientacoes/cartilha-boas-praticas-para-servicos-de-alimentacao.pdf/@@download/file" target="_blank" rel="noopener noreferrer">Anvisa — boas práticas e cozimento completo</a> · <a href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/t/toxoplasmose/alimentos-de-origem-animal/alimentos-de-origem-animal-e-vegetal" target="_blank" rel="noopener noreferrer">Ministério da Saúde — temperatura para aves</a>. Consultadas em 28/11/2026.</p>
      </footer>
    </main>
  );
}
