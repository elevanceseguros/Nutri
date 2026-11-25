import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Ovo com Mancha de Sangue Pode Comer? Quando Usar ou Descartar";
const description = "Entenda por que aparecem pequenos pontos de sangue no ovo, quando uma mancha isolada não indica deterioração e quais alterações exigem descarte.";
const url = "https://www.nutry.life/blog/ovo-mancha-sangue-pode-comer-descartar";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: "2026-11-25", modifiedTime: "2026-11-25" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  datePublished: "2026-11-25",
  dateModified: "2026-11-25",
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
          <p>25 de novembro de 2026 · 8 min de leitura</p>
        </header>

        <div className={styles.postContent}>
          <p>Encontrar um ponto vermelho ou marrom na gema costuma causar estranhamento, mas uma pequena mancha isolada não significa, por si só, que o ovo esteja fecundado, estragado ou impróprio. Segundo o USDA, ela pode surgir pelo rompimento de um pequeno vaso sanguíneo durante a ovulação da galinha.</p>
          <p>A avaliação precisa considerar tamanho e localização da mancha, cor e odor da clara e da gema, integridade da casca, conservação e cocção. Sangue espalhado pela clara, manchas escuras, odor anormal ou outras alterações não devem ser tratados como o mesmo achado pequeno e localizado.</p>

          <section className={styles.articleCtaTop} aria-label="Gerador de plano alimentar" data-cta="top">
            <h2>Organize refeições práticas para a semana</h2>
            <p>Use a Nutry.life para gerar uma sugestão inicial de plano alimentar e adaptar preparos às suas preferências.</p>
            <Link href="/">Gerar meu plano alimentar</Link>
          </section>

          <h2>Por que aparece sangue no ovo?</h2>
          <p>Durante a formação do ovo, um pequeno vaso do ovário ou do oviduto pode se romper. Uma quantidade mínima de sangue fica próxima da gema e pode escurecer com o tempo, passando de vermelho para marrom. Isso é uma alteração de aparência, não um indicador automático de contaminação.</p>
          <p>Os sistemas comerciais de classificação usam ovoscopia para identificar defeitos antes da venda, mas pontos muito pequenos podem não ser vistos. A presença ocasional não indica que toda a caixa esteja comprometida.</p>

          <h2>Mancha pequena e sangue espalhado não são a mesma coisa</h2>
          <div className="overflow-x-auto">
            <table>
              <thead><tr><th>Achado</th><th>Como interpretar</th><th>Conduta doméstica prudente</th></tr></thead>
              <tbody>
                <tr><td>Ponto pequeno vermelho ou marrom junto à gema</td><td>Pode resultar de pequeno vaso rompido e, isoladamente, não indica deterioração</td><td>Remover com utensílio limpo, se desejar, e cozinhar completamente</td></tr>
                <tr><td>Pequenas manchas sanguíneas pouco numerosas</td><td>A regulamentação brasileira admite essa característica em ovos de categoria B considerados inócuos</td><td>Avaliar o conjunto e usar somente com aparência e odor normais</td></tr>
                <tr><td>Sangue alcançando ou espalhado pela clara</td><td>É alteração diferente do ponto isolado e aparece entre critérios de impropriedade na inspeção</td><td>Descartar</td></tr>
                <tr><td>Clara rosada, verde ou iridescente; odor anormal; manchas escuras</td><td>Pode indicar deterioração ou alteração incompatível com consumo</td><td>Descartar sem provar</td></tr>
              </tbody>
            </table>
          </div>
          <p>Em casa não há ovoscopia nem classificação oficial do lote. Se a alteração não parece um pequeno ponto localizado ou se existe dúvida sobre conservação, a escolha mais segura é descartar.</p>

          <h2>É um embrião?</h2>
          <p>Não. Mancha de sangue não é sinônimo de embrião. Ovos destinados ao consumo geralmente vêm de sistemas sem contato com galos, mas a explicação do ponto de sangue continua sendo fisiológica: rompimento de um vaso durante a formação.</p>
          <p>Estruturas brancas em forma de cordão também costumam gerar dúvida. São as calazas, componentes normais que ajudam a manter a gema centralizada. Elas não indicam fecundação nem deterioração.</p>

          <h2>Pode retirar a mancha e usar o restante?</h2>
          <p>Quando se trata de um ponto pequeno, isolado, com clara e gema de aparência normal, casca íntegra, conservação adequada e ausência de odor estranho, a mancha pode ser retirada por preferência estética. O USDA informa que esse achado não torna o ovo inseguro por si só.</p>
          <p>Retirar a mancha não corrige problemas de conservação. Se o conteúdo apresenta sangue difuso, cor incomum, odor desagradável ou aspecto de deterioração, separar apenas a parte visível não transforma o restante em alimento seguro.</p>

          <h2>Por que quebrar cada ovo em um recipiente separado?</h2>
          <p>Quebrar o ovo primeiro em uma xícara limpa permite observar clara, gema, odor e fragmentos de casca antes de misturá-lo à receita. Se houver uma alteração importante, você descarta uma unidade sem perder todos os ingredientes.</p>
          <ol>
            <li>Separe um recipiente pequeno, limpo e seco.</li>
            <li>Quebre um ovo por vez, sem usar a borda da tigela com a receita pronta.</li>
            <li>Observe cor, cheiro e integridade da gema e da clara.</li>
            <li>Transfira somente o ovo aprovado para a preparação.</li>
            <li>Lave mãos, superfície e utensílios que tiveram contato com ovo cru.</li>
          </ol>

          <h2>Casca suja ou rachada muda a decisão</h2>
          <p>Prefira ovos de procedência identificada, dentro da validade, com casca limpa e intacta. Rachaduras facilitam a entrada de contaminantes. Um ovo trincado encontrado na embalagem não deve ser avaliado apenas pelo ponto de sangue.</p>
          <p>A Anvisa orienta que ovos não sejam lavados antes de guardar. A casca possui uma cutícula protetora; se houver necessidade de lavagem, ela deve ocorrer somente imediatamente antes do uso. Depois, evite que respingos alcancem alimentos prontos.</p>

          <h2>Cozinhar bem continua importante</h2>
          <p>A pequena mancha não é o principal risco microbiológico do ovo. O Ministério da Saúde recomenda cozinhar ou fritar bem e evitar preparações com ovos crus ou malpassados, especialmente quando não haverá etapa posterior de cocção.</p>
          <p>Para maionese, mousse, tiramisu e outras receitas sem cozimento completo, prefira ovos ou derivados pasteurizados e siga a conservação indicada pelo fabricante. Crianças pequenas, gestantes, idosos e pessoas imunocomprometidas precisam de atenção adicional à segurança, com orientação profissional quando necessário.</p>

          <h2>Quando descartar sem tentar aproveitar</h2>
          <ul>
            <li>Sangue espalhado ou alcançando a clara.</li>
            <li>Clara rosada, verde, fluorescente ou iridescente.</li>
            <li>Manchas escuras, fungos, odor azedo, podre ou anormal.</li>
            <li>Casca rachada com conteúdo vazando ou contaminado pela embalagem.</li>
            <li>Ovo ficou por tempo e temperatura desconhecidos.</li>
            <li>A alteração é extensa ou não parece um pequeno ponto isolado.</li>
          </ul>
          <p>Não prove ovo cru para testar. Se houver dúvida real, o custo de descartar uma unidade é menor que o risco de aproveitar um alimento alterado.</p>

          <h2>Resumo prático</h2>
          <ul>
            <li>Um pequeno ponto de sangue pode ocorrer naturalmente durante a formação do ovo.</li>
            <li>O achado isolado não significa embrião nem deterioração automática.</li>
            <li>Sangue difuso, cores anormais, odor ruim e manchas escuras exigem descarte.</li>
            <li>Quebre cada unidade em uma xícara antes de adicioná-la à receita.</li>
            <li>Casca íntegra, conservação e cocção completa continuam essenciais.</li>
          </ul>

          <p>Leia também: <Link href="/blog/ovo-branco-vermelho-caipira-como-escolher-preparar">como escolher e preparar ovos</Link> · <Link href="/blog/ovo-rachado-trincado-usar-descartar-seguranca">quando usar ou descartar um ovo trincado</Link> · <Link href="/blog/gema-verde-ovo-cozido-faz-mal-como-evitar">por que a gema cozida fica verde</Link> · <Link href="/blog/como-guardar-ovos-geladeira-lavagem-seguranca">como guardar e lavar ovos com segurança</Link>.</p>

          <section className={styles.premiumBanner} aria-label="Criar plano alimentar" data-cta="final">
            <div className={styles.premiumHeader}>
              <h2>Quer organizar refeições simples sem improvisar todos os dias?</h2>
              <p>Gere na Nutry.life uma sugestão de plano alimentar e adapte alimentos e preparos à sua rotina. Necessidades clínicas, alergias e restrições exigem avaliação individual.</p>
            </div>
            <Link href="/" className={styles.premiumBtn}>Criar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico ou autoridade sanitária. Não oferece diagnóstico nem prescrição individual. Necessidades, sintomas, alergias, restrições e condições individuais exigem orientação profissional.</p>
        <p>Fontes e referências: <a href="https://ask.fsis.usda.gov/article/Is-the-appearance-of-eggs-related-to-food-safety" target="_blank" rel="noopener noreferrer">USDA/FSIS — aparência e segurança dos ovos</a> · <a href="https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=7145&cod_modulo=420&nomeTitulo=codigos&numeroAto=00009013&orgao=NI&seqAto=000&tipo=DECRETO&valorAno=2017" target="_blank" rel="noopener noreferrer">Brasil — Decreto nº 9.013/2017, classificação e impropriedade</a> · <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-nao-emitiu-alerta-sobre-presenca-de-plastico-ou-petroleo-em-ovos" target="_blank" rel="noopener noreferrer">Anvisa — compra, conservação e lavagem</a> · <a href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/d/dtha/mitos-e-verdades/ovos-de-galinha-limpos-e" target="_blank" rel="noopener noreferrer">Ministério da Saúde — cocção segura</a>. Consultadas em 25/11/2026.</p>
      </footer>
    </main>
  );
}
