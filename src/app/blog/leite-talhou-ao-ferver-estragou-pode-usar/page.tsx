import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Leite Talhou ao Ferver: Estragou? Pode Usar ou Precisa Descartar?";
const description = "Entenda por que o leite pode talhar com calor ou acidez, quando a separação é esperada em uma receita e quais sinais indicam descarte.";
const url = "https://www.nutry.life/blog/leite-talhou-ao-ferver-estragou-pode-usar";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: "2026-11-30", modifiedTime: "2026-11-30" },
};

const jsonLd = { "@context": "https://schema.org", "@type": "Article", headline: title, description, datePublished: "2026-11-30", dateModified: "2026-11-30", mainEntityOfPage: url, publisher: { "@type": "Organization", name: "Nutry.life", url: "https://www.nutry.life" } };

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
          <p>30 de novembro de 2026 · 8 min de leitura</p>
        </header>
        <div className={styles.postContent}>
          <p>Você aqueceu leite puro para o café ou uma receita e ele se separou em grumos e líquido. Talhar é a coagulação das proteínas do leite. Pode acontecer porque o produto ficou mais ácido durante a deterioração, porque entrou em contato com limão, vinagre ou fruta ácida, ou porque a combinação de ingredientes e calor desestabilizou a mistura.</p>
          <p>A aparência, sozinha, não responde se é seguro consumir. Se leite puro, dentro de uma preparação que não deveria coagular, talha inesperadamente, a conduta doméstica prudente é descartar. Ferver não recupera um produto deteriorado nem permite medir em casa quais micro-organismos cresceram antes do aquecimento.</p>

          <section className={styles.articleCtaTop} aria-label="Gerador de plano alimentar" data-cta="top">
            <h2>Planeje porções e use os alimentos dentro do prazo</h2>
            <p>Gere na Nutry.life uma sugestão inicial de plano alimentar para organizar compras, preparos e quantidades para a sua rotina.</p>
            <Link href="/">Gerar meu plano alimentar</Link>
          </section>

          <h2>O que significa o leite talhar?</h2>
          <p>O leite é uma mistura de água, gordura, açúcares, sais e proteínas. As caseínas permanecem dispersas enquanto o equilíbrio de acidez e minerais é estável. Quando a acidez aumenta ou certos ingredientes são adicionados, essas proteínas podem se agrupar, formando a parte sólida, enquanto o soro fica mais visível.</p>
          <p>A Embrapa usa testes de acidez e estabilidade térmica para avaliar a qualidade da matéria-prima. A Anvisa informa que a acidez do leite fluido integra os padrões de identidade e qualidade e tem relação com a contagem bacteriana. Em casa, porém, não há medição confiável apenas olhando a panela.</p>

          <h2>Talhou: usar ou descartar?</h2>
          <div className="overflow-x-auto"><table><thead><tr><th>Situação</th><th>Interpretação prática</th><th>Conduta</th></tr></thead><tbody>
            <tr><td>Leite puro talha ao aquecer</td><td>Pode haver acidez elevada ou instabilidade</td><td>Descartar; não usar em outra receita</td></tr>
            <tr><td>Leite já tinha odor azedo, grumos ou embalagem estufada</td><td>Sinal de deterioração</td><td>Descartar sem provar</td></tr>
            <tr><td>Receita adiciona limão ou vinagre de propósito</td><td>Coagulação esperada</td><td>Seguir receita e higiene, usando leite dentro do prazo</td></tr>
            <tr><td>Molho separa após calor forte</td><td>Pode ser falha culinária, mas não prova segurança</td><td>Avaliar ingredientes, tempo e temperatura; não aproveitar se houver dúvida</td></tr>
            <tr><td>Leite ficou horas fora da geladeira</td><td>Tempo inadequado não é corrigido pela fervura</td><td>Descartar</td></tr>
          </tbody></table></div>

          <h2>Por que leite azedo costuma talhar com o calor?</h2>
          <p>Bactérias de deterioração podem consumir lactose e produzir compostos ácidos. Com acidez maior, as caseínas ficam menos estáveis e o aquecimento evidencia a separação. O leite pode parecer líquido ainda frio e formar grumos quando chega à panela.</p>
          <p>Não transforme esse resultado em coalhada caseira. Produtos fermentados seguros usam matéria-prima adequada, cultura definida e controle de processo. Deterioração espontânea na geladeira ou na bancada não é o mesmo que fermentação planejada.</p>

          <h2>Limão, vinagre e tomate também podem separar o leite</h2>
          <p>Ingredientes ácidos podem coagular leite fresco. É o princípio usado em algumas receitas de queijo fresco, paneer e leitelho acidificado. Nesse contexto, a separação foi provocada deliberadamente com leite seguro e utensílios limpos.</p>
          <p>Em molhos com tomate, frutas cítricas ou vinho, a acidez combinada com calor alto favorece separação. Isso pode ser um problema de textura, não necessariamente deterioração. Ainda assim, todos os ingredientes precisam estar dentro do prazo e ter sido mantidos em condições adequadas.</p>

          <h2>Calor sozinho pode separar?</h2>
          <p>Leite fresco costuma tolerar aquecimento culinário normal, mas calor excessivo, evaporação prolongada e desequilíbrio de sais podem desestabilizar a mistura. A Embrapa explica que a estabilidade térmica também depende do equilíbrio mineral, não apenas da acidez.</p>
          <p>Em preparações cremosas, ferver vigorosamente pode romper emulsões e separar gordura e água. Esse aspecto é diferente dos grumos firmes de leite deteriorado, mas a aparência não substitui a avaliação de validade, conservação e ingredientes usados.</p>

          <h2>Ferver mata tudo e torna o leite seguro?</h2>
          <p>Não use essa lógica para recuperar leite suspeito. O Ministério da Agricultura informa que o leite favorece o desenvolvimento de bactérias capazes de alterar aroma, sabor e textura e, quando patogênicas, causar doença. A pasteurização é um processo controlado; ferver um produto já deteriorado em casa não apaga o histórico de armazenamento.</p>
          <p>Alguns micro-organismos podem ter produzido substâncias resistentes ao calor, e contaminação posterior também é possível. Segurança depende de matéria-prima, cadeia de frio, prazo, embalagem e manuseio, não apenas da temperatura final.</p>

          <h2>Sinais que exigem descarte</h2>
          <ul><li>Odor azedo, rançoso ou diferente do normal.</li><li>Grumos antes de aquecer ou textura viscosa.</li><li>Embalagem estufada, vazando, danificada ou com lacre rompido.</li><li>Cor incomum, mofo ou partículas sem explicação.</li><li>Leite fora do prazo indicado no rótulo.</li><li>Produto aberto sem data conhecida.</li><li>Tempo prolongado fora de refrigeração.</li><li>Talhamento inesperado do leite puro ao aquecer.</li></ul>
          <p>Não prove para confirmar. A FDA lembra que alimentos podem causar doença mesmo sem cheiro ou aparência alterados; quando já existem sinais claros de deterioração, o descarte é ainda mais indicado.</p>

          <h2>Como conservar melhor</h2>
          <ol><li>Siga a temperatura e o prazo após abertura informados no rótulo.</li><li>Leve o leite refrigerado para casa sem demora e guarde-o imediatamente.</li><li>Evite deixá-lo na porta, onde há mais oscilação de temperatura.</li><li>Sirva a porção necessária e devolva a embalagem à geladeira.</li><li>Não beba diretamente da embalagem nem devolva sobra do copo.</li><li>Use utensílios limpos e mantenha a tampa fechada.</li><li>Marque a data de abertura quando a embalagem não permitir acompanhar.</li></ol>

          <h2>Resumo prático</h2>
          <ul><li>Talhar é a coagulação das proteínas, geralmente favorecida por acidez.</li><li>Leite puro que talha inesperadamente ao aquecer deve ser descartado.</li><li>Coagulação intencional com ácido em receita é uma situação diferente.</li><li>Fervura não recupera leite deteriorado.</li><li>Prazo, refrigeração, embalagem e histórico de manuseio valem mais do que um teste caseiro.</li></ul>

          <p>Leia também: <Link href="/blog/leite-uht-vs-pasteurizado-conservacao-comparar">leite UHT ou pasteurizado: conservação e diferenças</Link> · <Link href="/blog/leite-em-po-vs-liquido-composicao-preparo">leite em pó e leite líquido</Link> · <Link href="/blog/creme-leite-nata-creme-culinario-comparar-rotulo">creme de leite, nata e creme culinário</Link> · <Link href="/blog/alimento-vencido-um-dia-pode-comer-validade-seguranca">como interpretar validade e sinais de segurança</Link>.</p>

          <section className={styles.premiumBanner} aria-label="Criar plano alimentar" data-cta="final">
            <div className={styles.premiumHeader}><h2>Quer organizar refeições, compras e porções?</h2><p>Gere na Nutry.life uma sugestão inicial de plano alimentar e adapte ingredientes e quantidades à sua rotina. Alergias, sintomas, restrições e necessidades clínicas exigem avaliação individual.</p></div>
            <Link href="/" className={styles.premiumBtn}>Criar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico ou autoridade sanitária. Não oferece diagnóstico nem prescrição individual. Sintomas após o consumo, alergias, restrições e condições individuais exigem orientação profissional.</p>
        <p>Fontes e referências: <a href="https://www.gov.br/anvisa/pt-br/assuntos/alimentos/informes/copy_of_33de2007" target="_blank" rel="noopener noreferrer">Anvisa — acidez e qualidade do leite</a> · <a href="https://www.embrapa.br/en/web/agencia-de-informacao-tecnologica/criacoes/gado_de_leite/pre-producao/qualidade-e-seguranca/qualidade/testes-de-qualidade/estabilidade-ao-alizarol" target="_blank" rel="noopener noreferrer">Embrapa — estabilidade do leite</a> · <a href="https://www.gov.br/agricultura/pt-br/assuntos/noticias/2022/ministerio-alerta-para-perigos-do-consumo-de-leite-cru/" target="_blank" rel="noopener noreferrer">Mapa — leite e segurança alimentar</a> · <a href="https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely" target="_blank" rel="noopener noreferrer">FDA — conservação segura</a>. Consultadas em 30/11/2026.</p>
      </footer>
    </main>
  );
}
