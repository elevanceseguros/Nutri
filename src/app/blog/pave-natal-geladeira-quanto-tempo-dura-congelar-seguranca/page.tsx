import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Pavê na Geladeira: Quanto Tempo Dura e Pode Congelar?";
const description = "Veja como preparar, servir e guardar pavê com segurança, por quanto tempo refrigerar e o que muda ao congelar a sobremesa.";
const url = "https://nutry.life/blog/pave-natal-geladeira-quanto-tempo-dura-congelar-seguranca";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`, description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, publishedTime: "2026-12-14", modifiedTime: "2026-12-14" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  datePublished: "2026-12-14", dateModified: "2026-12-14", mainEntityOfPage: url,
  author: { "@type": "Organization", name: "Nutry.life" },
  publisher: { "@type": "Organization", name: "Nutry.life", url: "https://nutry.life" },
};

export default function Post() {
  return (
    <main className={styles.postContainer}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/blog" className={styles.backToBlog} data-nav="back-to-blog">← Voltar para o blog</Link>
      <article>
        <header>
          <p className={styles.postExcerpt}>🍮 Ceia e segurança · 9 min de leitura · 14 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Pavê costuma combinar creme, leite, leite condensado, biscoito, frutas, chocolate ou ovos. Essa mistura úmida e pronta para consumo precisa de refrigeração contínua: aparência firme e cheiro doce não mostram se a sobremesa passou tempo demais fora da geladeira.</p>
          <p>O prazo seguro depende da receita, dos ingredientes, da temperatura real e de como o pavê foi servido. Como orientação geral para sobras de ceia, a Anvisa indica até três dias quando mantidas abaixo de 4 °C e manipuladas corretamente. Uma receita, embalagem ou ingrediente com prazo menor sempre prevalece.</p>

          <div className={styles.articleCtaTop} data-cta="top"><div>
            <strong>Quer organizar as refeições da semana sem improvisar?</strong>
            <p>Gere uma sugestão de plano alimentar e adapte preparações e porções à sua rotina.</p>
            <Link href="/" className={styles.articleCtaLink}>Gerar meu plano alimentar →</Link>
          </div></div>

          <h2>Quanto tempo o pavê dura na geladeira?</h2>
          <p>Use três dias abaixo de 4 °C como limite geral para uma sobra de ceia bem refrigerada, contado desde o preparo, e não desde o momento em que você lembra de guardar. Se a receita ou o rótulo de algum ingrediente determinar prazo menor, siga o menor prazo.</p>
          <div className="overflow-x-auto"><table><thead><tr><th>Situação</th><th>Decisão prática</th><th>Por quê</th></tr></thead><tbody><tr><td>Preparado hoje e refrigerado logo</td><td>Identifique data e mantenha abaixo de 4 °C</td><td>O histórico de tempo e temperatura está controlado</td></tr><tr><td>Ficou horas na mesa</td><td>Não “zere” o prazo ao voltar à geladeira</td><td>Refrigeração posterior não desfaz o tempo fora</td></tr><tr><td>Usa produto com prazo curto após aberto</td><td>Siga a orientação mais restritiva</td><td>O pavê não prolonga a validade do ingrediente</td></tr><tr><td>Tempo ou temperatura são desconhecidos</td><td>Prefira descartar</td><td>Cheiro e aparência não confirmam segurança</td></tr></tbody></table></div>

          <h2>Como montar sem contaminar a sobremesa</h2>
          <ol><li>Confira validade, integridade e conservação dos ingredientes.</li><li>Lave as mãos e use bancada, tigela e utensílios limpos.</li><li>Prepare cremes cozidos pelo tempo indicado na receita.</li><li>Não use a mesma colher para provar e voltar ao recipiente.</li><li>Evite contato com carnes cruas, tábuas e embalagens da ceia.</li><li>Monte em recipiente limpo que possa ser tampado.</li><li>Leve à geladeira sem esperar a cozinha esfriar ou a ceia começar.</li></ol>
          <p>Se o creme precisa perder calor antes da montagem, divida-o em recipiente limpo e raso e reduza esse intervalo. Não deixe uma panela grande durante horas sobre a bancada esperando esfriar completamente.</p>

          <h2>Pavê com ovo cru exige atenção extra</h2>
          <p>Algumas versões de pavê, tiramisu, mousse ou creme usam ovos sem cocção completa. A FDA recomenda ovos ou derivados pasteurizados nas receitas que permanecem cruas ou mal cozidas. Ovos comuns não se tornam seguros apenas por serem misturados com açúcar, chocolate ou bebida alcoólica.</p>
          <p>Crianças pequenas, gestantes, idosos e pessoas imunossuprimidas precisam de cuidado adicional. Para esses grupos, prefira receita completamente cozida ou produto pasteurizado e siga orientação profissional quando houver necessidade individual.</p>

          <h2>Precisa esperar esfriar para colocar na geladeira?</h2>
          <p>Não é necessário deixar o creme atingir a temperatura ambiente por completo. O objetivo é refrigerar com rapidez sem aquecer toda a geladeira. Recipientes rasos, porções menores e espaço para circulação de ar ajudam.</p>
          <p>Monte o pavê quando a receita permitir e tampe depois que o excesso de vapor diminuir, sem prolongar a espera. Se a preparação ainda estiver muito quente, resfrie o creme em recipiente raso antes de combinar com ingredientes frios.</p>

          <h2>Como servir na ceia sem deixar a travessa horas na mesa</h2>
          <p>O USDA orienta que alimentos perecíveis não permaneçam fora da refrigeração por mais de duas horas, ou uma hora quando o ambiente está acima de aproximadamente 32 °C. Em uma confraternização longa, servir porções menores é mais seguro que deixar toda a travessa exposta.</p>
          <ul><li>Mantenha a travessa principal refrigerada até perto da sobremesa.</li><li>Retire apenas a quantidade que será servida.</li><li>Use colher exclusiva e limpa.</li><li>Evite completar uma travessa antiga com pavê recém-retirado da geladeira.</li><li>Marque o horário em que a sobremesa saiu da refrigeração.</li><li>Descarte a porção que excedeu o limite, em vez de misturá-la ao restante.</li></ul>

          <h2>Pode congelar pavê?</h2>
          <p>O congelamento pode ser seguro quando a sobremesa foi bem manipulada, ainda está dentro do prazo e é embalada rapidamente, mas a textura pode mudar bastante. Cremes podem separar, biscoitos podem ficar mais moles e frutas com muita água podem liberar líquido.</p>
          <div className="overflow-x-auto"><table><thead><tr><th>Componente</th><th>O que pode acontecer</th><th>Como planejar</th></tr></thead><tbody><tr><td>Creme com amido</td><td>Pode separar ou ficar granulado</td><td>Teste uma porção pequena</td></tr><tr><td>Chantilly</td><td>Pode perder volume</td><td>Confira se o produto aceita congelamento</td></tr><tr><td>Biscoito</td><td>Tende a amolecer mais</td><td>Congele já porcionado</td></tr><tr><td>Frutas frescas</td><td>Podem liberar água</td><td>Considere versão sem fruta ou consumo refrigerado</td></tr></tbody></table></div>
          <p>Não congele para “salvar” um pavê que ficou tempo demais na mesa. O freezer interrompe o crescimento de muitos microrganismos, mas não corrige um histórico inadequado. Descongele na geladeira e não sobre a bancada.</p>

          <h2>Como guardar sem ocupar a geladeira inteira</h2>
          <p>Antes da ceia, abra espaço e verifique se o ar frio circula. Uma travessa muito alta ou sem tampa pode dificultar a organização e receber respingos ou odores de outros alimentos.</p>
          <ul><li>Divida em recipientes baixos e bem fechados.</li><li>Identifique nome e data de preparo.</li><li>Mantenha longe de carnes cruas e líquidos que possam pingar.</li><li>Use colher limpa em cada retirada.</li><li>Evite guardar na porta, onde a temperatura oscila mais.</li><li>Congele cedo a porção que não será consumida dentro do prazo.</li></ul>

          <h2>Pavê comprado pronto segue o mesmo prazo?</h2>
          <p>Não necessariamente. Produto industrializado, sobremesa de confeitaria e pavê caseiro podem ter formulação, embalagem e validade diferentes. Siga o rótulo e a orientação do estabelecimento enquanto a embalagem estiver íntegra.</p>
          <p>Depois de abrir ou servir, a conservação pode mudar. Registre o horário, use utensílio limpo e confirme se a data indicada vale também após a abertura. Uma etiqueta de validade não autoriza deixar a sobremesa fora da temperatura recomendada.</p>

          <h2>Sinais de descarte — e por que eles não bastam</h2>
          <p>Mofo, odor azedo inesperado, embalagem estufada, líquido anormal e mudança incomum de cor ou textura justificam descarte. Ainda assim, a ausência desses sinais não comprova segurança: microrganismos perigosos podem não alterar cheiro, sabor ou aparência.</p>
          <p>Não prove “só uma colher” para testar. Quando o prazo, o tempo fora da geladeira ou a temperatura são incertos, descarte sem provar.</p>

          <h2>Resumo prático</h2>
          <ol><li>Use ingredientes dentro da validade e utensílios limpos.</li><li>Prefira ovos pasteurizados em receitas sem cocção completa.</li><li>Refrigere sem deixar a preparação horas sobre a bancada.</li><li>Mantenha abaixo de 4 °C e identifique a data.</li><li>Use até três dias apenas quando todo o histórico foi adequado.</li><li>Sirva porções menores e controle o tempo fora da geladeira.</li><li>Congele cedo, sabendo que a textura pode mudar.</li><li>Descongele na geladeira.</li><li>Descarte quando tempo ou temperatura forem desconhecidos.</li></ol>

          <p>Leia também: <Link href="/blog/rabanada-geladeira-quanto-tempo-dura-guardar-reaquecer">como guardar e reaquecer rabanada</Link> · <Link href="/blog/peru-natal-descongelar-temperatura-geladeira-seguranca">como preparar e guardar o peru</Link> · <Link href="/blog/salpicao-geladeira-quanto-tempo-dura-congelar-seguranca">como conservar salpicão</Link> · <Link href="/blog/comida-quente-geladeira-resfriar-sobras-seguranca">como resfriar comida pronta</Link> · <Link href="/blog/leite-condensado-mistura-lactea-comparar-rotulo">como comparar leite condensado e mistura láctea</Link> · <Link href="/blog/creme-leite-nata-creme-culinario-comparar-rotulo">como escolher creme de leite, nata ou creme culinário</Link>.</p>

          <section className={styles.premiumBanner} data-cta="final"><div className={styles.premiumHeader}>
            <h2>Planeje refeições práticas para a sua rotina</h2>
            <p>Gere uma sugestão de plano alimentar, adapte às suas preferências e procure orientação profissional quando precisar de uma dieta individual.</p>
          </div><Link href="/" className={styles.premiumBtn}>Gerar meu plano alimentar</Link></section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Crianças pequenas, gestantes, idosos, pessoas imunossuprimidas, pessoas com alergia e quem apresenta sintomas precisam de cuidado individual.</p>
        <p>Fontes consultadas em 14/12/2026: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/vai-preparar-a-ceia-se-liga-em-nossas-dicas-e-garanta-saude-no-prato/" target="_blank" rel="noopener noreferrer">Anvisa — preparo e sobras de ceia</a> · <a href="https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely/" target="_blank" rel="noopener noreferrer">USDA/FSIS — conservação de sobras</a> · <a href="https://www.fda.gov/food/retail-food-industryregulatory-assistance-training/assuring-safety-eggs-and-menu-and-deli-items-made-raw-shell-eggs" target="_blank" rel="noopener noreferrer">FDA — ovos pasteurizados em preparações sem cocção completa</a>.</p>
      </footer>
    </main>
  );
}
