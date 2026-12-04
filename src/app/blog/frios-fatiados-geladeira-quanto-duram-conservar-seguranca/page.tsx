import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Frios Fatiados na Geladeira: Quanto Duram e Como Guardar";
const description = "Veja como conservar presunto, peito de peru e mortadela fatiados, por que a data da embalagem não vale igual depois de abrir e quem precisa ter cuidado extra.";
const url = "https://nutry.life/blog/frios-fatiados-geladeira-quanto-duram-conservar-seguranca";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`, description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, publishedTime: "2026-12-04", modifiedTime: "2026-12-04" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  datePublished: "2026-12-04", dateModified: "2026-12-04", mainEntityOfPage: url,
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
          <p className={styles.postExcerpt}>🥪 Conservação e segurança · 8 min de leitura · 4 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Presunto, peito de peru, mortadela e outros frios fatiados são práticos, mas a conservação muda assim que a embalagem é aberta ou o produto é cortado no balcão. A data impressa no pacote fechado não deve ser aplicada automaticamente às fatias já manipuladas.</p>
          <p>Temperatura, higiene do fatiador, tempo fora da geladeira, umidade e contato com mãos e utensílios influenciam a segurança. Planejar uma quantidade compatível com o consumo é mais confiável do que tentar recuperar um produto mantido por tempo desconhecido.</p>
          <div className={styles.articleCtaTop} data-cta="top"><div>
            <strong>Quer organizar lanches e compras sem deixar sobras esquecidas?</strong>
            <p>Gere uma sugestão de plano alimentar e ajuste porções, frequência e opções à sua rotina.</p>
            <Link href="/" className={styles.articleCtaLink}>Gerar meu plano alimentar →</Link>
          </div></div>

          <h2>Quanto tempo os frios fatiados duram?</h2>
          <p>O guia oficial FoodSafety.gov orienta conservar carnes frias de pacote aberto ou fatiadas no balcão por 3 a 5 dias em geladeira a 4 °C ou menos. Esse intervalo é uma referência doméstica conservadora, não uma extensão da validade comercial do pacote fechado.</p>
          <p>Quando o rótulo ou o fabricante estabelecer prazo menor depois de aberto, siga o menor prazo. Se o produto ficou fora de refrigeração adequada, chegou morno, perdeu a identificação ou tem histórico desconhecido, não use o limite máximo como garantia.</p>

          <h2>Pacote fechado, aberto e fatiado no balcão</h2>
          <div><table><thead><tr><th>Situação</th><th>O que muda</th><th>Como decidir</th></tr></thead><tbody>
            <tr><td>Pacote industrial fechado</td><td>Menos manipulação e atmosfera definida pelo fabricante</td><td>Siga validade, integridade e temperatura do rótulo</td></tr>
            <tr><td>Pacote aberto</td><td>Entrada de ar e contato com utensílios</td><td>Anote a abertura e siga o prazo pós-abertura</td></tr>
            <tr><td>Fatiado no balcão</td><td>Contato com fatiador, papel, mãos e ambiente</td><td>Refrigere logo e use a referência curta</td></tr>
            <tr><td>Servido à mesa</td><td>Maior exposição a temperatura e manipulação</td><td>Não misture sobras com a porção limpa</td></tr>
          </tbody></table></div>

          <h2>Como guardar depois da compra</h2>
          <ol>
            <li>Leve para casa sem demora, de preferência em bolsa térmica quando o trajeto for longo.</li>
            <li>Mantenha a geladeira a 4 °C ou menos e evite a porta, onde a temperatura oscila mais.</li>
            <li>Guarde em recipiente limpo e fechado ou mantenha a embalagem bem vedada.</li>
            <li>Anote a data de abertura ou de fatiamento.</li>
            <li>Retire somente a quantidade da refeição com utensílio limpo e seco.</li>
            <li>Não devolva ao recipiente as fatias que ficaram na mesa.</li>
            <li>Consuma primeiro o produto mais antigo e compre porções menores quando necessário.</li>
          </ol>

          <h2>Papel da delicatessen ou pote?</h2>
          <p>O papel usado no balcão ajuda no transporte, mas pode não vedar bem para vários dias. Um recipiente próprio para alimentos reduz contato com outros itens, ressecamento e vazamento. A troca de embalagem não reinicia o prazo nem elimina contaminação anterior.</p>
          <p>Se houver líquido acumulado, não basta enxugar e guardar novamente. Observe o histórico, o prazo e os sinais de alteração. Lave o recipiente antes de receber uma porção nova; não complete sobre resíduos antigos.</p>

          <h2>Pode congelar?</h2>
          <p>O FoodSafety.gov indica que frios podem ser congelados por 1 a 2 meses como referência de qualidade. Congele enquanto o produto ainda está em boas condições, em porções pequenas e embaladas contra ar. O freezer não recupera alimento deteriorado.</p>
          <p>Depois de descongelar na geladeira, a textura pode ficar mais úmida ou quebradiça. Use em preparações aquecidas se a qualidade para sanduíches não agradar. Evite ciclos repetidos de descongelamento e recongelamento.</p>

          <h2>Cheiro e aparência não são testes suficientes</h2>
          <p>Odor azedo, superfície pegajosa, cor incomum, embalagem estufada, vazamento ou mofo indicam descarte. Porém, ausência de alteração visível não prova segurança. Alguns microrganismos não mudam cheiro, cor ou sabor.</p>
          <p>Não prove um frio suspeito e não lave as fatias. Aquecer pode reduzir determinados riscos, mas não corrige conservação desconhecida nem transforma produto deteriorado em alimento adequado.</p>

          <h2>Quem precisa de cuidado extra com Listeria?</h2>
          <p>O CDC destaca maior risco de doença grave para gestantes, pessoas com 65 anos ou mais e pessoas com imunidade enfraquecida. Para esses grupos, orienta evitar frios e carnes fatiadas não aquecidos ou aquecê-los a 74 °C, ou até estarem fumegantes, imediatamente antes de servir.</p>
          <p>Essa orientação não é diagnóstico nem prescrição individual. Quem tem condição de saúde, usa imunossupressor ou está grávida deve alinhar escolhas com o profissional responsável e seguir recomendações sanitárias atualizadas.</p>

          <h2>Contaminação cruzada na geladeira</h2>
          <ul><li>Mantenha frios fechados e separados de carnes cruas.</li><li>Limpe prateleiras, potes e superfícies que receberam vazamentos.</li><li>Use utensílio diferente do empregado em alimentos crus.</li><li>Lave as mãos antes e depois de montar os lanches.</li><li>Não encoste o pacote em tábuas ou bancadas sujas.</li></ul>

          <h2>Resumo prático</h2>
          <ul><li>Pacote aberto ou produto fatiado: referência de 3 a 5 dias sob refrigeração adequada.</li><li>O rótulo pode exigir prazo menor e deve prevalecer.</li><li>Data do pacote fechado não reinicia depois do fatiamento.</li><li>Compre quantidade compatível com o consumo próximo.</li><li>Grupos vulneráveis precisam de cuidado específico com frios não aquecidos.</li><li>Tempo ou temperatura desconhecidos justificam descarte.</li></ul>

          <p>Leia também: <Link href="/blog/presunto-peito-peru-mortadela-comparar-sodio-gordura-ingredientes">como comparar presunto, peito de peru e mortadela</Link> · <Link href="/blog/marmita-fora-geladeira-bolsa-termica-seguranca">como transportar alimentos em bolsa térmica</Link> · <Link href="/blog/alimento-com-mofo-cortar-ou-descartar-seguranca">quando o mofo exige descarte</Link> · <Link href="/blog/geladeira-sem-energia-o-que-descartar-alimentos">o que fazer quando falta energia</Link>.</p>

          <section className={styles.premiumBanner} data-cta="final"><div className={styles.premiumHeader}>
            <h2>Planeje lanches e porções para comprar na medida</h2>
            <p>Gere uma sugestão de plano alimentar, adapte às suas preferências e procure orientação profissional quando precisar de uma dieta individual.</p>
          </div><Link href="/" className={styles.premiumBtn}>Gerar meu plano alimentar</Link></section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Necessidades, restrições, alergias, gestação, condições de saúde e cuidados de conservação exigem avaliação individual.</p>
        <p>Fontes consultadas em 04/12/2026: <a href="https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts" target="_blank" rel="noopener noreferrer">FoodSafety.gov — conservação refrigerada de frios</a> · <a href="https://www.cdc.gov/listeria/prevention/" target="_blank" rel="noopener noreferrer">CDC — prevenção de listeriose e grupos de maior risco</a> · <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2024/ceias-de-fim-de-ano-com-seguranca-sanitaria-e-saude-no-prato" target="_blank" rel="noopener noreferrer">Anvisa — conservação conforme rótulo e fabricante</a>.</p>
      </footer>
    </main>
  );
}
