import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Feijão com Espuma Estragou? Molho, Cozimento e Sinais de Descarte";
const description = "Entenda por que o feijão pode formar espuma no molho ou no cozimento, quando isso é esperado e quais sinais indicam conservação inadequada.";
const url = "https://www.nutry.life/blog/feijao-com-espuma-molho-cozimento-estragou";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article" },
};

export default function Post() {
  return (
    <main className={styles.postContainer}>
      <article>
        <Link href="/blog" className={styles.backToBlog} data-nav="back-to-blog">← Voltar para o blog</Link>
        <header>
          <p className={styles.tag}>Cozinha prática</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
          <p>24 de novembro de 2026 · 8 min de leitura</p>
        </header>

        <div className={styles.postContent}>
          <p>Uma camada de bolhas pode aparecer quando o feijão fica de molho ou quando começa a ferver. A espuma, sozinha, não prova que o grão estragou. A água do cozimento de leguminosas contém proteínas, carboidratos e outros sólidos solúveis capazes de incorporar ar; estudos com feijão-comum mostram que esse líquido tem propriedades de formação de espuma.</p>
          <p>A decisão segura depende do contexto: tempo, temperatura, cheiro, aparência, condição dos grãos e higiene. Espuma formada durante uma fervura normal é diferente de bolhas acompanhadas de odor azedo, viscosidade incomum ou molho prolongado fora de refrigeração.</p>

          <section className={styles.articleCtaTop} aria-label="Gerador de plano alimentar">
            <h2>Planeje refeições com feijão sem complicar a rotina</h2>
            <p>Use a Nutry.life para gerar uma sugestão inicial e organizar preparos, porções e acompanhamentos.</p>
            <Link href="/">Gerar meu plano alimentar</Link>
          </section>

          <h2>Por que o feijão faz espuma ao cozinhar?</h2>
          <p>O calor e a movimentação liberam componentes do grão na água. Proteínas e carboidratos solúveis ajudam a estabilizar bolhas na superfície, principalmente quando há fervura intensa, pouco espaço na panela ou maior concentração do caldo. Esse comportamento também explica por que águas de cozimento de leguminosas são estudadas como aquafaba.</p>
          <p>A quantidade varia conforme variedade, tempo de molho, proporção de água, tempo de cozimento e intensidade da fervura. Mais espuma não significa automaticamente mais sujeira, fermentação ou risco.</p>

          <h2>Espuma no molho é sempre normal?</h2>
          <p>Algumas bolhas podem surgir com a movimentação dos grãos e a liberação de sólidos. Porém, deixar feijão hidratado por muitas horas em ambiente quente favorece alterações indesejáveis. O histórico é mais importante que observar somente a superfície.</p>
          <p>O Guia Alimentar recomenda lavar os grãos, deixá-los de molho por algumas horas, descartar essa água e usar água nova no cozimento. Quando o remolho for prolongado ou o ambiente estiver quente, prefira recipiente coberto na geladeira.</p>

          <h2>Como diferenciar espuma de cozimento e sinais de descarte?</h2>
          <div className="overflow-x-auto">
            <table>
              <thead><tr><th>Situação</th><th>O que observar</th><th>Conduta prática</th></tr></thead>
              <tbody>
                <tr><td>Fervura recente</td><td>Espuma clara, odor habitual e grãos com aparência normal</td><td>Ajustar o fogo e continuar o cozimento</td></tr>
                <tr><td>Molho refrigerado e dentro do tempo planejado</td><td>Algumas bolhas, sem odor ou viscosidade anormal</td><td>Descartar a água, enxaguar e cozinhar em água nova</td></tr>
                <tr><td>Molho esquecido no calor</td><td>Odor azedo, líquido viscoso, gás persistente ou aparência alterada</td><td>Descartar sem provar</td></tr>
                <tr><td>Feijão cozido mal armazenado</td><td>Cheiro alterado, mofo, viscosidade ou tempo/temperatura incertos</td><td>Descartar; ferver novamente não recupera segurança</td></tr>
              </tbody>
            </table>
          </div>
          <p>Cheiro e aparência não detectam todos os perigos, mas alterações claras são motivo de descarte. Se o tempo fora da refrigeração é desconhecido, não use a espuma como “teste” para liberar o alimento.</p>

          <h2>Precisa retirar a espuma da panela?</h2>
          <p>Retirar é opcional para textura e controle da fervura; não é uma etapa de descontaminação. Reduzir o fogo e manter espaço livre na panela costuma evitar que o líquido transborde. Em panela de pressão, respeite a capacidade indicada pelo fabricante e mantenha válvula e sistemas de segurança limpos.</p>
          <p>Não abra a panela sob pressão para remover espuma. Siga o manual do equipamento, desligue e aguarde a liberação completa da pressão pelo método recomendado.</p>

          <h2>Descartar a água do molho elimina todos os desconfortos?</h2>
          <p>O remolho pode reduzir o tempo de cozimento e parte de compostos solúveis. O Ministério da Saúde recomenda descartar a água e cozinhar em água nova. Isso não garante que todas as pessoas terão a mesma tolerância nem transforma o feijão em alimento individualmente indicado para qualquer condição.</p>
          <p>A adaptação intestinal, o tamanho da porção e o restante da refeição também influenciam o conforto. Sintomas persistentes ou importantes exigem avaliação profissional, sem retirar grupos alimentares por conta própria.</p>

          <h2>E a espuma de feijão enlatado?</h2>
          <p>O líquido da conserva também contém componentes do grão e pode formar espuma ao enxaguar ou bater. Confira validade, integridade da embalagem, ingredientes e orientação do fabricante. Lata estufada, vazando ou muito enferrujada deve ser descartada.</p>
          <p>Para reduzir sódio quando isso fizer sentido para a refeição, escorrer e enxaguar o feijão pode ajudar. A composição varia; compare o rótulo por porção e por 100 gramas.</p>

          <h2>Passo a passo para molho e cozimento</h2>
          <ol>
            <li>Selecione os grãos e retire pedras, resíduos e unidades danificadas.</li>
            <li>Lave em água corrente.</li>
            <li>Cubra com água suficiente, pois os grãos aumentam de volume.</li>
            <li>Use recipiente limpo e coberto; para períodos longos ou dias quentes, refrigere.</li>
            <li>Descarte a água do molho e enxágue.</li>
            <li>Cozinhe em água nova até os grãos ficarem macios.</li>
            <li>Depois do preparo, não deixe a panela por longos períodos em temperatura ambiente.</li>
            <li>Porcione, refrigere ou congele e identifique a data.</li>
          </ol>

          <h2>Quando descartar sem hesitar</h2>
          <ul>
            <li>Molho ficou por tempo prolongado em ambiente quente ou por período desconhecido.</li>
            <li>Há odor azedo ou desagradável, mofo, viscosidade ou cor incomum.</li>
            <li>Feijão cozido passou muito tempo fora da refrigeração.</li>
            <li>O recipiente estava sujo, houve contaminação cruzada ou a origem é incerta.</li>
            <li>A embalagem industrial está estufada, vazando, perfurada ou comprometida.</li>
          </ul>
          <p>Não prove para testar e não tente “salvar” alimento suspeito com fervura, tempero ou congelamento.</p>

          <p>Leia também: <Link href="/blog/feijao-de-molho-tempo-agua-cozimento">tempo, água e segurança no remolho</Link> · <Link href="/blog/arroz-feijao-cozidos-guardar-congelar-reaquecer">como guardar e reaquecer arroz e feijão</Link> · <Link href="/blog/feijao-preto-carioca-branco-diferencas">diferenças entre tipos de feijão</Link> · <Link href="/blog/lata-amassada-estufada-enferrujada-quando-descartar">quando descartar uma lata danificada</Link>.</p>

          <section className={styles.premiumBanner} aria-label="Criar plano alimentar">
            <h2>Quer encaixar feijão e outras leguminosas na semana?</h2>
            <p>Gere na Nutry.life uma sugestão prática de plano alimentar e adapte preparos e porções às suas preferências. Necessidades clínicas e sintomas exigem avaliação individual.</p>
            <Link href="/">Criar meu plano alimentar</Link>
          </section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico ou autoridade sanitária. Não oferece diagnóstico nem prescrição individual. Necessidades, sintomas, alergias, restrições e condições individuais exigem orientação profissional. Quando tempo, temperatura ou conservação forem incertos, descarte.</p>
        <p>Fontes e referências: <a href="https://www.gov.br/saude/pt-br/assuntos/saude-brasil/publicacoes-para-promocao-a-saude/guia_alimentar_populacao_brasileira_2ed.pdf" target="_blank" rel="noopener noreferrer">Ministério da Saúde — Guia Alimentar</a> · <a href="https://academic.oup.com/ijfst/article/58/10/5398/7808333" target="_blank" rel="noopener noreferrer">Golzi et al. — aquafaba de lentilha e feijão-comum</a> · <a href="https://agris.fao.org/search/en/providers/122535/records/65dfd5574c5aef494fe5d399" target="_blank" rel="noopener noreferrer">Stantiall et al. — água de cozimento de leguminosas e espuma</a>. Consultadas em 24/11/2026.</p>
      </footer>
    </main>
  );
}
