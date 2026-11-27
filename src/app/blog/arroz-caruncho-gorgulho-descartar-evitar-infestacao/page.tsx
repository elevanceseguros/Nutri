import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Arroz com Caruncho: Pode Lavar e Comer ou Precisa Descartar?";
const description = "Entenda o que são carunchos e gorgulhos, por que lavar não resolve uma infestação e como descartar, limpar o armário e proteger outros alimentos secos.";
const url = "https://www.nutry.life/blog/arroz-caruncho-gorgulho-descartar-evitar-infestacao";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: "2026-11-27", modifiedTime: "2026-11-27" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  datePublished: "2026-11-27", dateModified: "2026-11-27", mainEntityOfPage: url,
  publisher: { "@type": "Organization", name: "Nutry.life", url: "https://www.nutry.life" },
};

export default function Post() {
  return (
    <main className={styles.postContainer}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <Link href="/blog" className={styles.backToBlog} data-nav="back-to-blog">← Voltar para o blog</Link>
        <header>
          <p className={styles.tag}>Conservação e despensa</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
          <p>27 de novembro de 2026 · 8 min de leitura</p>
        </header>
        <div className={styles.postContent}>
          <p>Pequenos besouros caminhando pelo arroz, grãos furados ou uma espécie de pó no fundo do pacote costumam indicar carunchos, também chamados de gorgulhos. Eles podem chegar com o alimento e se espalhar pela despensa, alcançando feijão, milho, farinha, massas, castanhas e outros produtos secos.</p>
          <p>Mesmo que esses insetos não sejam considerados vetores comuns de doenças, a orientação doméstica do Instituto Biológico de São Paulo é descartar o alimento infestado. Lavar ou peneirar remove parte dos insetos visíveis, mas não garante a retirada de ovos, larvas, fragmentos e resíduos no interior dos grãos.</p>

          <section className={styles.articleCtaTop} aria-label="Gerador de plano alimentar" data-cta="top">
            <h2>Organize compras e use melhor a despensa</h2>
            <p>Use a Nutry.life para gerar uma sugestão inicial de plano alimentar e planejar quantidades mais adequadas à sua rotina.</p>
            <Link href="/">Gerar meu plano alimentar</Link>
          </section>

          <h2>O que são os carunchos do arroz?</h2>
          <p>Carunchos dos cereais são besouros pequenos. A Embrapa identifica espécies do gênero <em>Sitophilus</em> entre as pragas importantes do arroz armazenado. As fêmeas podem colocar ovos dentro dos grãos; as larvas se desenvolvem ali e o adulto deixa um orifício ao sair.</p>
          <p>Por isso, os furos não são apenas marcas superficiais. A infestação pode incluir fases invisíveis no interior do alimento. A Embrapa também relaciona o ataque de insetos a perdas de quantidade e qualidade, além da presença de insetos mortos, ovos e excrementos.</p>

          <h2>Pode lavar, cozinhar e comer?</h2>
          <p>A conduta doméstica mais prudente é não aproveitar o lote infestado. A lavagem pode fazer insetos flutuarem e o cozimento pode matar organismos, mas nenhuma dessas etapas recupera a qualidade do produto nem remove de forma confiável todas as partes e resíduos.</p>
          <p>Não vale provar para avaliar. Feche o pacote para evitar dispersão e descarte conforme a coleta local. Se o produto estava lacrado, fotografe o lote, a validade e a infestação e procure o fabricante ou o estabelecimento antes de eliminar a embalagem.</p>

          <h2>Caruncho significa mofo?</h2>
          <p>Não necessariamente, mas as duas situações podem coexistir quando o armazenamento é inadequado. A Embrapa alerta que umidade elevada e má conservação favorecem insetos, fermentação e fungos, com alteração de sabor e inviabilização do consumo.</p>
          <p>Odor de mofo ou ranço, umidade, grãos pegajosos, teias, manchas incomuns e embalagem danificada reforçam a necessidade de descarte. Não tente separar somente a parte aparentemente afetada: insetos e resíduos podem estar distribuídos por todo o pacote.</p>

          <h2>Como saber se outros alimentos foram atingidos</h2>
          <ol>
            <li>Retire todos os alimentos secos do mesmo armário.</li>
            <li>Examine embalagens, dobras, tampas e cantos sob boa iluminação.</li>
            <li>Procure insetos, casulos, teias, pó incomum, grãos furados e pequenos orifícios.</li>
            <li>Separe itens sem sinal de infestação e verifique-os novamente nos dias seguintes.</li>
            <li>Descarte produtos infestados em saco fechado para não espalhar pragas pela casa.</li>
          </ol>
          <p>Pacotes de papel, papelão ou plástico fino podem permitir deslocamento entre produtos. Um item aparentemente intacto pode precisar de observação se ficou encostado no foco.</p>

          <h2>Como limpar o armário</h2>
          <p>Depois de retirar os produtos, aspire ou remova cuidadosamente grãos e pó de prateleiras, cantos, furos e dobradiças. Limpe as superfícies de acordo com o material e deixe secar completamente antes de reorganizar. Descarte o conteúdo do aspirador fora da área de alimentos.</p>
          <p>Não aplique inseticida doméstico diretamente sobre alimentos, utensílios ou superfícies de contato sem seguir rótulo e orientação técnica. A fumigação descrita para silos e armazéns é uma operação profissional; produtos à base de fosfina são altamente tóxicos e não devem ser improvisados em casa.</p>

          <h2>Freezer mata carunchos?</h2>
          <p>Frio pode ser usado em algumas estratégias de controle, mas não transforma um alimento já infestado em produto de qualidade aceitável. Congelar não remove fragmentos, danos nem resíduos. Para o pacote com sinais visíveis, mantenha a decisão de descarte.</p>
          <p>Se houver dúvida sobre itens próximos sem sinais, não invente um protocolo de temperatura e tempo. Consulte a orientação do fabricante ou de um serviço local de vigilância sanitária, pois embalagem, volume e espécie de praga mudam o resultado.</p>

          <h2>Como prevenir nova infestação</h2>
          <ul>
            <li>Compre quantidades compatíveis com o consumo da casa.</li>
            <li>Confira integridade, validade e presença de pó ou furos antes de guardar.</li>
            <li>Use primeiro os produtos mais antigos e identifique a data de abertura.</li>
            <li>Transfira pacotes abertos para recipientes limpos, secos e bem vedados.</li>
            <li>Não complete um pote com produto novo antes de lavar, secar e inspecionar.</li>
            <li>Mantenha a despensa seca, ventilada e livre de farelos.</li>
            <li>Faça inspeções periódicas, especialmente em períodos quentes.</li>
          </ul>

          <h2>Resumo prático</h2>
          <ul>
            <li>Grãos furados, insetos ou pó incomum podem indicar carunchos.</li>
            <li>Lavar, peneirar ou cozinhar não restaura o lote infestado.</li>
            <li>Descarte em embalagem fechada e inspecione toda a despensa.</li>
            <li>Limpe cantos e frestas sem contaminar alimentos com inseticidas.</li>
            <li>Recipientes secos, vedados e compras menores ajudam a prevenir recorrência.</li>
          </ul>

          <p>Leia também: <Link href="/blog/precisa-lavar-arroz-antes-cozinhar-amido-arsenio">precisa lavar o arroz antes de cozinhar?</Link> · <Link href="/blog/farinha-trigo-integral-aveia-amendoa-comparar-usar">como comparar e guardar farinhas</Link> · <Link href="/blog/alimento-com-mofo-cortar-ou-descartar-seguranca">quando cortar ou descartar alimento com mofo</Link> · <Link href="/blog/arroz-feijao-cozidos-guardar-congelar-reaquecer">como guardar arroz e feijão cozidos</Link>.</p>

          <section className={styles.premiumBanner} aria-label="Criar plano alimentar" data-cta="final">
            <div className={styles.premiumHeader}>
              <h2>Quer planejar melhor as compras e evitar desperdício?</h2>
              <p>Gere na Nutry.life uma sugestão de plano alimentar e adapte quantidades e preparos à sua rotina. Necessidades clínicas, alergias e restrições exigem avaliação individual.</p>
            </div>
            <Link href="/" className={styles.premiumBtn}>Criar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico ou autoridade sanitária. Não oferece diagnóstico nem prescrição individual. Necessidades, sintomas, alergias, restrições e condições individuais exigem orientação profissional.</p>
        <p>Fontes e referências: <a href="https://www.apta.sp.gov.br/noticias/secretaria-de-agricultura-d%C3%A1-dicas-de-como-evitar-a-presen%C3%A7a-de-pragas-em-alimentos-secos-armazenados-em-casa" target="_blank" rel="noopener noreferrer">Instituto Biológico/APTA — pragas em alimentos secos armazenados em casa</a> · <a href="https://www.embrapa.br/web/agencia-de-informacao-tecnologica/cultivos/arroz/pos-producao/armazenamento" target="_blank" rel="noopener noreferrer">Embrapa — armazenamento e qualidade do arroz</a> · <a href="https://www.embrapa.br/en/web/agencia-de-informacao-tecnologica/cultivos/arroz/pos-producao/armazenamento" target="_blank" rel="noopener noreferrer">Embrapa — insetos-praga do arroz armazenado</a>. Consultadas em 27/11/2026.</p>
      </footer>
    </main>
  );
}
