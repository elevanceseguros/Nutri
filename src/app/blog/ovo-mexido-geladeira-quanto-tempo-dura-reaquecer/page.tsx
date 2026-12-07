import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Ovo Mexido na Geladeira: Quanto Tempo Dura e Como Reaquecer";
const description = "Veja quando refrigerar ovos mexidos, por quanto tempo guardar, como reaquecer e por que textura, cheiro e aparência não substituem o controle de tempo e temperatura.";
const url = "https://nutry.life/blog/ovo-mexido-geladeira-quanto-tempo-dura-reaquecer";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`, description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, publishedTime: "2026-12-07", modifiedTime: "2026-12-07" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  datePublished: "2026-12-07", dateModified: "2026-12-07", mainEntityOfPage: url,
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
          <p className={styles.postExcerpt}>🍳 Sobras e segurança · 8 min de leitura · 7 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Ovo mexido é rápido de preparar, mas a sobra precisa do mesmo controle de tempo e temperatura aplicado a outros alimentos cozidos. Deixar a frigideira sobre o fogão durante a manhã inteira e refrigerar só depois não transforma o alimento em uma sobra segura.</p>
          <p>O manejo mais previsível é cozinhar até não haver partes líquidas, servir o necessário e refrigerar o restante sem demora em recipiente limpo. A contagem começa no preparo, não no momento em que você lembra de guardar.</p>

          <div className={styles.articleCtaTop} data-cta="top"><div>
            <strong>Quer organizar cafés da manhã e refeições sem desperdício?</strong>
            <p>Gere uma sugestão de plano alimentar e adapte preparações, porções e frequência à sua rotina.</p>
            <Link href="/" className={styles.articleCtaLink}>Gerar meu plano alimentar →</Link>
          </div></div>

          <h2>Quanto tempo o ovo mexido dura na geladeira?</h2>
          <p>O USDA e a FDA orientam usar ovos cozidos e pratos com ovos refrigerados em 3 a 4 dias. Esse intervalo pressupõe geladeira a 4 °C ou menos e refrigeração dentro do prazo seguro depois do preparo.</p>
          <p>Não some quatro dias depois de cada reaquecimento. A data continua ligada ao preparo original. Se ovos, leite, queijo, carne ou legumes usados na receita tinham condição duvidosa, o prazo geral não corrige esse histórico.</p>

          <h2>Quando levar à geladeira?</h2>
          <p>A FDA orienta não deixar ovos cozidos ou pratos com ovos fora da refrigeração por mais de duas horas; quando a temperatura ambiente passa de aproximadamente 32 °C, o limite cai para uma hora. O tempo inclui mesa, transporte e espera para guardar.</p>
          <p>Coloque a sobra em recipiente raso e limpo para favorecer o resfriamento. Não é necessário esperar o alimento chegar à temperatura ambiente, e uma panela funda cheia demora mais para perder calor.</p>

          <h2>Ovo mexido pode ficar cremoso?</h2>
          <p>A FDA orienta cozinhar ovos mexidos até que não estejam líquidos. Preparações deliberadamente malpassadas exigem avaliação diferente e aumentam a preocupação, especialmente para crianças pequenas, gestantes, idosos e pessoas imunossuprimidas.</p>
          <p>Se a receita pede ovo cru ou pouco cozido, a FDA recomenda ovos ou ovoprodutos pasteurizados. Textura cremosa obtida por gordura, queijo ou umidade dos ingredientes não deve ser confundida com partes de ovo ainda cruas.</p>

          <h2>Como guardar corretamente</h2>
          <ul><li>Use recipiente limpo, fechado e adequado para alimentos.</li><li>Identifique a data e, se útil, o horário do preparo.</li><li>Mantenha na parte interna da geladeira, não na porta.</li><li>Separe de ovos crus, carnes cruas e embalagens sujas.</li><li>Retire apenas a porção que será consumida.</li><li>Não misture uma sobra nova com outra de data anterior.</li></ul>
          <p>Se o ovo mexido foi servido em bufê, levado na marmita sem fonte de frio ou ficou no carro, considere todo esse período fora de controle de temperatura.</p>

          <h2>Como reaquecer com segurança</h2>
          <p>A FDA e o USDA orientam reaquecer sobras e pratos com ovos a 74 °C no centro. Um termômetro culinário oferece uma verificação mais objetiva do que observar apenas vapor ou bordas quentes.</p>
          <ul><li><strong>Micro-ondas:</strong> cubra, mexa durante o aquecimento, distribua a porção e respeite o tempo de descanso para reduzir pontos frios.</li><li><strong>Frigideira:</strong> use fogo controlado, mexa e confirme que toda a porção aqueceu.</li><li><strong>Forno:</strong> funciona melhor para preparações maiores; verifique o centro, não apenas a superfície.</li></ul>
          <p>Reaqueça somente a quantidade que será consumida. Repetir ciclos de aquecer, deixar sobre a mesa e refrigerar aumenta manipulação e incerteza sobre o histórico.</p>

          <h2>Ovo mexido pode ser comido frio?</h2>
          <p>Pode ser usado frio em sanduíches ou saladas quando foi completamente cozido, refrigerado a tempo e mantido a 4 °C ou menos. Comer frio não estende o prazo e não recupera uma sobra que ficou tempo demais fora.</p>
          <p>Ao montar outro prato, mantenha mãos, utensílios e vegetais higienizados. A nova receita herda a data do ovo mexido mais antigo usado nela.</p>

          <h2>Pode congelar?</h2>
          <p>Ovos mexidos podem ser congelados, embora textura e umidade possam mudar. Congele porções enquanto ainda estão dentro do período seguro, retire o excesso de ar da embalagem e marque a data.</p>
          <p>Descongele na geladeira ou leve diretamente a um método de aquecimento apropriado. Evite descongelar por horas sobre a bancada. Ingredientes como creme, queijo e vegetais podem alterar a qualidade depois do congelamento.</p>

          <h2>Cheiro e aparência mostram se está seguro?</h2>
          <p>Odor desagradável, limo, mofo ou alteração incomum justificam descarte, mas a ausência desses sinais não comprova segurança. Microrganismos que causam doença podem não mudar cheiro, sabor ou aparência.</p>
          <p>Não prove uma pequena quantidade para testar. Se o tempo fora, a temperatura da geladeira ou a data forem desconhecidos, descarte.</p>

          <h2>Erros comuns</h2>
          <ul><li>Guardar a frigideira somente no fim da manhã.</li><li>Usar o cheiro como único critério.</li><li>Contar quatro dias a partir do último reaquecimento.</li><li>Aquecer a tigela toda e devolver o restante à geladeira.</li><li>Misturar ovos mexidos novos com sobras antigas.</li><li>Levar na bolsa comum por horas sem controle de temperatura.</li></ul>

          <h2>Resumo prático</h2>
          <ol><li>Cozinhe até não haver partes líquidas.</li><li>Refrigere em até duas horas, ou uma hora sob calor intenso.</li><li>Guarde em recipiente raso, limpo e fechado.</li><li>Mantenha a geladeira a 4 °C ou menos.</li><li>Consuma em 3 a 4 dias ou congele antes.</li><li>Reaqueça somente a porção necessária a 74 °C.</li><li>Descarte quando o histórico for desconhecido ou inadequado.</li></ol>

          <p>Leia também: <Link href="/blog/ovo-cozido-geladeira-tempo-conservacao-seguranca">quanto tempo dura o ovo cozido</Link> · <Link href="/blog/como-guardar-ovos-geladeira-lavagem-seguranca">como guardar ovos crus</Link> · <Link href="/blog/comida-quente-geladeira-resfriar-sobras-seguranca">como resfriar sobras</Link> · <Link href="/blog/marmita-fora-geladeira-bolsa-termica-seguranca">como transportar marmitas</Link>.</p>

          <section className={styles.premiumBanner} data-cta="final"><div className={styles.premiumHeader}>
            <h2>Planeje cafés da manhã e refeições para a sua rotina</h2>
            <p>Gere uma sugestão de plano alimentar, adapte às suas preferências e procure orientação profissional quando precisar de uma dieta individual.</p>
          </div><Link href="/" className={styles.premiumBtn}>Gerar meu plano alimentar</Link></section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Crianças pequenas, gestantes, idosos, pessoas imunossuprimidas, pessoas com alergia e quem apresenta sintomas precisam de cuidado individual.</p>
        <p>Fontes consultadas em 07/12/2026: <a href="https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-egg-safety" target="_blank" rel="noopener noreferrer">FDA — segurança, cocção e conservação de ovos</a> · <a href="https://ask.fsis.usda.gov/article/How-do-you-handle-and-store-eggs-safely" target="_blank" rel="noopener noreferrer">USDA/FSIS — armazenamento seguro de ovos</a> · <a href="https://ask.fsis.usda.gov/article/What-methods-of-reheating-food-are-safe" target="_blank" rel="noopener noreferrer">USDA/FSIS — métodos e temperatura de reaquecimento</a>.</p>
      </footer>
    </main>
  );
}
