import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Macarrão Cozido na Geladeira: Quanto Tempo Dura e Como Reaquecer";
const description = "Veja como resfriar, guardar e reaquecer macarrão com segurança, por que o molho muda a conservação e quando é melhor descartar.";
const url = "https://www.nutry.life/blog/macarrao-cozido-geladeira-tempo-guardar-reaquecer";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: "2026-11-26", modifiedTime: "2026-11-26" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  datePublished: "2026-11-26",
  dateModified: "2026-11-26",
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
          <p className={styles.tag}>Conservação e cozinha</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
          <p>26 de novembro de 2026 · 8 min de leitura</p>
        </header>

        <div className={styles.postContent}>
          <p>Macarrão cozido pode virar almoço do dia seguinte, marmita ou base de outra receita, mas a segurança depende do que acontece logo depois do preparo. Deixar a panela por horas sobre o fogão e colocá-la na geladeira apenas quando estiver completamente fria aumenta o tempo em temperatura favorável à multiplicação de microrganismos.</p>
          <p>O prazo também não depende só da massa. Molho com carne, frango, creme, queijo, frutos do mar ou ovos pode trazer ingredientes mais perecíveis. Para decidir quando consumir, vale sempre o componente de menor duração e a forma como o prato foi resfriado e armazenado.</p>

          <section className={styles.articleCtaTop} aria-label="Gerador de plano alimentar" data-cta="top">
            <h2>Planeje refeições e aproveite melhor os preparos</h2>
            <p>Use a Nutry.life para gerar uma sugestão inicial de plano alimentar e organizar opções práticas para a semana.</p>
            <Link href="/">Gerar meu plano alimentar</Link>
          </section>

          <h2>Quanto tempo o macarrão cozido dura na geladeira?</h2>
          <p>A orientação doméstica mais conservadora e recente da Anvisa é consumir sobras em até três dias quando foram refrigeradas rapidamente e mantidas abaixo de 4 °C. O USDA trabalha com três a quatro dias para muitas sobras refrigeradas. Esses prazos não recuperam um alimento que ficou tempo demais fora da geladeira.</p>
          <p>Use três dias como referência simples e considere prazo menor quando a temperatura da geladeira é incerta, o prato passou tempo prolongado na mesa, foi manipulado várias vezes ou contém ingredientes mais sensíveis. Identifique o pote com a data; confiar apenas na memória costuma prolongar o armazenamento sem perceber.</p>

          <h2>Relógio prático: do preparo ao consumo</h2>
          <div className="overflow-x-auto">
            <table>
              <thead><tr><th>Situação</th><th>Conduta prudente</th><th>Por quê</th></tr></thead>
              <tbody>
                <tr><td>Acabou de cozinhar</td><td>Separe a porção que será guardada e transfira para recipiente raso</td><td>Pequenos volumes perdem calor de forma mais uniforme</td></tr>
                <tr><td>Até duas horas após o preparo ou serviço</td><td>Leve à geladeira; em calor intenso, reduza ainda mais o intervalo</td><td>Microrganismos se multiplicam mais rápido em temperatura ambiente</td></tr>
                <tr><td>Geladeira abaixo de 4 °C</td><td>Consuma preferencialmente em até três dias</td><td>O frio desacelera, mas não elimina a multiplicação microbiana</td></tr>
                <tr><td>Tempo ou temperatura desconhecidos</td><td>Descarte</td><td>Cheiro e aparência não demonstram segurança</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Precisa esperar esfriar completamente?</h2>
          <p>Não. O objetivo é evitar tanto horas sobre a bancada quanto uma panela grande e muito quente dentro da geladeira. Divida o macarrão em porções menores e recipientes rasos, sem empilhar potes quentes de forma que impeça a circulação de ar.</p>
          <p>Uma pequena porção pode ser refrigerada sem chegar à temperatura ambiente. Se houver grande quantidade, distribua em recipientes, proteja contra contaminação e refrigere o quanto antes. Não deixe a panela até o dia seguinte sob a justificativa de “esperar esfriar”.</p>

          <h2>Guardar com molho ou separado?</h2>
          <p>Para segurança, os dois formatos exigem resfriamento e refrigeração rápidos. Para qualidade, massa e molho separados permitem ajustar a quantidade, evitar que o macarrão absorva líquido em excesso e reaquecer cada parte de maneira uniforme.</p>
          <p>Molhos à base de carne, frango, creme, leite, queijo ou frutos do mar devem ser tratados como preparações perecíveis. Não use o prazo da massa simples para estender a vida de um molho mais sensível. Se um componente já estava armazenado antes de ser misturado, conte a partir do preparo mais antigo.</p>

          <h2>Óleo impede que o macarrão estrague?</h2>
          <p>Não. Um pouco de óleo pode alterar a textura e reduzir a aderência entre os fios, mas não substitui controle de tempo e temperatura. O mesmo vale para sal, queijo ralado ou molho de tomate: nenhum deles transforma o prato em alimento estável fora da geladeira.</p>
          <p>Evite guardar a massa mergulhada em água do cozimento. Escorra, porcione e use recipiente próprio para alimentos, limpo, íntegro e com boa vedação.</p>

          <h2>Como reaquecer com segurança</h2>
          <p>Reaqueça apenas a porção que será consumida. O USDA orienta que sobras atinjam 74 °C no centro. Sem termômetro, procure aquecimento uniforme e vapor em toda a preparação, mexendo o macarrão e o molho para eliminar pontos frios.</p>
          <ol>
            <li>No fogão, adicione pequena quantidade de água ou molho e mexa até aquecer por completo.</li>
            <li>No micro-ondas, use recipiente adequado, cubra sem vedar totalmente e interrompa para misturar.</li>
            <li>Em preparações assadas, distribua a porção para que o centro também aqueça.</li>
            <li>Sirva imediatamente depois de reaquecer.</li>
          </ol>
          <p>Evite aquecer, resfriar e guardar o pote inteiro repetidas vezes. Cada ciclo adiciona manipulação e tempo fora da refrigeração. Retirar porções com utensílio limpo preserva melhor o restante.</p>

          <h2>Pode congelar?</h2>
          <p>Sim, desde que o prato tenha sido resfriado e armazenado com segurança. Congele em porções, retire excesso de ar quando possível, identifique nome e data e mantenha o freezer em funcionamento adequado. Molhos costumam proteger melhor a textura do que massa seca já cozida.</p>
          <p>Descongele na geladeira ou use o micro-ondas quando o alimento for aquecido logo em seguida. Não descongele sobre a pia. Massa com molho cremoso pode separar ou ficar granulosa depois do congelamento; isso é uma questão de qualidade, mas sinais de deterioração continuam exigindo descarte.</p>

          <h2>Cheiro e aparência bastam?</h2>
          <p>Não. Mofo, viscosidade, odor azedo ou mudança incomum de cor são razões claras para descartar, mas a ausência desses sinais não comprova segurança. Microrganismos causadores de doença podem estar presentes sem alterar cheiro ou sabor.</p>
          <p>Não prove uma pequena quantidade para “testar”. Descarte se o macarrão ficou mais de duas horas em temperatura ambiente, passou a noite fora, foi armazenado sem data ou dependeu de uma geladeira que não manteve temperatura segura.</p>

          <h2>Erros comuns</h2>
          <ul>
            <li>Guardar a panela grande apenas quando estiver totalmente fria.</li>
            <li>Contar o prazo da massa e ignorar a idade do molho.</li>
            <li>Deixar a travessa na mesa por toda a refeição e só depois iniciar a contagem.</li>
            <li>Reaquecer o mesmo pote várias vezes.</li>
            <li>Misturar sobra antiga com macarrão recém-preparado.</li>
            <li>Confiar em óleo, molho, cheiro ou aparência como garantia de segurança.</li>
          </ul>

          <h2>Resumo prático</h2>
          <ul>
            <li>Refrigere a sobra rapidamente, de preferência em recipientes rasos.</li>
            <li>Mantenha a geladeira abaixo de 4 °C e consuma preferencialmente em até três dias.</li>
            <li>Use o prazo do ingrediente mais perecível ou mais antigo.</li>
            <li>Reaqueça apenas a porção necessária, até ficar uniforme e bem quente.</li>
            <li>Tempo ou temperatura desconhecidos são motivo para descartar.</li>
          </ul>

          <p>Leia também: <Link href="/blog/comida-quente-geladeira-resfriar-sobras-seguranca">como resfriar comida quente com segurança</Link> · <Link href="/blog/arroz-feijao-cozidos-guardar-congelar-reaquecer">como guardar arroz e feijão cozidos</Link> · <Link href="/blog/marmita-fora-geladeira-bolsa-termica-seguranca">quanto tempo a marmita pode ficar fora da geladeira</Link> · <Link href="/blog/macarrao-comum-integral-ovos-comparar-prato">como comparar tipos de macarrão</Link>.</p>

          <section className={styles.premiumBanner} aria-label="Criar plano alimentar" data-cta="final">
            <div className={styles.premiumHeader}>
              <h2>Quer organizar refeições práticas e reduzir desperdício?</h2>
              <p>Gere na Nutry.life uma sugestão de plano alimentar e adapte quantidades e preparos à sua rotina. Necessidades clínicas, alergias e restrições exigem avaliação individual.</p>
            </div>
            <Link href="/" className={styles.premiumBtn}>Criar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico ou autoridade sanitária. Não oferece diagnóstico nem prescrição individual. Necessidades, sintomas, alergias, restrições e condições individuais exigem orientação profissional.</p>
        <p>Fontes e referências: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/vai-preparar-a-ceia-se-liga-em-nossas-dicas-e-garanta-saude-no-prato" target="_blank" rel="noopener noreferrer">Anvisa — conservação de sobras e controle de temperatura</a> · <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2024/ceias-de-fim-de-ano-com-seguranca-sanitaria-e-saude-no-prato" target="_blank" rel="noopener noreferrer">Anvisa — alimentos preparados sob refrigeração</a> · <a href="https://ask.fsis.usda.gov/article/How-long-are-my-take-out-leftovers-safe" target="_blank" rel="noopener noreferrer">USDA/FSIS — prazo de sobras refrigeradas</a> · <a href="https://ask.fsis.usda.gov/article/How-do-I-reheat-leftovers-safely" target="_blank" rel="noopener noreferrer">USDA/FSIS — reaquecimento seguro</a>. Consultadas em 26/11/2026.</p>
      </footer>
    </main>
  );
}
