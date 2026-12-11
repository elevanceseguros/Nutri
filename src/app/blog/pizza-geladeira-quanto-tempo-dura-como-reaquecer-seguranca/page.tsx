import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Pizza na Geladeira: Quanto Tempo Dura e Como Reaquecer com Segurança";
const description = "Veja por quanto tempo guardar pizza pronta, quando refrigerar, como congelar e por que aquecer não recupera uma sobra mantida de forma inadequada.";
const url = "https://nutry.life/blog/pizza-geladeira-quanto-tempo-dura-como-reaquecer-seguranca";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`, description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, publishedTime: "2026-12-05", modifiedTime: "2026-12-05" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  datePublished: "2026-12-05", dateModified: "2026-12-05", mainEntityOfPage: url,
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
          <p className={styles.postExcerpt}>🍕 Sobras e segurança · 8 min de leitura · 5 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Guardar as fatias que sobraram pode evitar desperdício, mas deixar a caixa sobre a mesa até o dia seguinte não é uma forma segura de conservação. Pizza combina massa, molho, queijo, carnes e outros recheios perecíveis; o histórico de tempo e temperatura importa mais que a aparência.</p>
          <p>Refrigerar rapidamente, identificar a data e retirar somente a porção que será consumida torna a decisão mais objetiva. Reaquecer melhora textura e temperatura, mas não reinicia o prazo nem corrige uma pizza que permaneceu horas fora de refrigeração.</p>

          <div className={styles.articleCtaTop} data-cta="top"><div>
            <strong>Quer planejar refeições e lanches sem acumular sobras?</strong>
            <p>Gere uma sugestão de plano alimentar e ajuste porções, frequência e preparações à sua rotina.</p>
            <Link href="/" className={styles.articleCtaLink}>Gerar meu plano alimentar →</Link>
          </div></div>

          <h2>Quanto tempo a pizza dura na geladeira?</h2>
          <p>O guia oficial FoodSafety.gov indica de 3 a 4 dias para pizza refrigerada a 4 °C ou menos. Esse intervalo começa a contar a partir do preparo e pressupõe que a sobra foi refrigerada dentro do tempo seguro, não depois de passar a noite na bancada.</p>
          <p>Use o prazo mais curto quando houver orientação específica do estabelecimento ou do rótulo. Se você não sabe quando a pizza foi preparada, quanto tempo ficou fora ou se a geladeira manteve temperatura adequada, não use o quarto dia como garantia.</p>

          <h2>Quando colocar na geladeira?</h2>
          <p>O USDA orienta refrigerar sobras em até duas horas; em ambiente acima de aproximadamente 32 °C, o limite cai para uma hora. Não é preciso esperar a pizza esfriar completamente. Separe as fatias que não serão consumidas e leve-as à geladeira sem demora.</p>
          <p>O relógio inclui entrega, tempo sobre a mesa, conversa depois da refeição e qualquer período no carro. Somar exposições curtas pode ultrapassar o intervalo seguro mesmo quando cada etapa parece pequena.</p>

          <h2>Pode guardar na caixa de papelão?</h2>
          <p>A caixa ajuda no transporte, mas ocupa espaço, não veda bem e pode receber umidade, gordura e contato externo. Para conservar, transfira as fatias para recipiente limpo e fechado ou embale-as de modo adequado para alimentos.</p>
          <p>Separe camadas com material próprio para alimentos quando necessário. Não coloque pizza nova sobre restos antigos nem use um recipiente com resíduos. A mudança de embalagem não recupera uma sobra que já ficou tempo demais fora.</p>

          <h2>Pizza de queijo, carne ou vegetal dura igual?</h2>
          <p>A referência oficial trata pizza pronta como categoria geral, mas ingredientes e manipulação mudam o risco e a qualidade. Frango, carne, embutidos, frutos do mar, queijos frescos, ovos e molhos adicionados depois do forno podem exigir cuidado especial.</p>
          <p>Não escolha o prazo olhando apenas o ingrediente “mais resistente”. Uma fatia é um conjunto: molho, queijo e recheios foram manipulados e armazenados juntos. Se um componente exige descarte, retire a fatia inteira de consumo.</p>

          <h2>Como reaquecer com segurança</h2>
          <p>O USDA orienta reaquecer sobras a 74 °C no centro. Forno, frigideira ou micro-ondas podem ser usados desde que o aquecimento seja completo e uniforme. Um termômetro culinário é a forma mais objetiva de conferir.</p>
          <ul><li><strong>Forno:</strong> aqueça até o centro e o recheio estarem bem quentes, sem depender apenas da borda crocante.</li><li><strong>Frigideira:</strong> use fogo controlado e tampa quando necessário para aquecer o recheio sem queimar a base.</li><li><strong>Micro-ondas:</strong> distribua as fatias, gire ou reorganize e respeite tempo de descanso para reduzir pontos frios.</li><li><strong>Air fryer:</strong> evite sobrepor e confirme o aquecimento do centro, especialmente em fatias grossas.</li></ul>
          <p>Não use panela elétrica lenta ou equipamento de manutenção quente para reaquecer a partir do frio, pois a sobra pode permanecer por tempo excessivo em temperatura favorável ao crescimento microbiano.</p>

          <h2>Reaquecer mata tudo?</h2>
          <p>Não é uma estratégia para salvar comida mal conservada. O aquecimento adequado reduz muitos microrganismos, mas não desfaz o tempo passado em condição insegura e algumas toxinas podem permanecer. Se a pizza ficou fora por tempo desconhecido ou ultrapassou o limite, descarte sem provar.</p>
          <p>Cheiro normal, queijo sem mofo e massa sem alteração não comprovam segurança. Microrganismos patogênicos podem não mudar aparência, aroma ou sabor.</p>

          <h2>Pode congelar pizza pronta?</h2>
          <p>O FoodSafety.gov indica 1 a 2 meses no freezer como referência de qualidade para pizza. Congele enquanto a sobra ainda está dentro do período seguro, em porções individuais e protegidas contra ar e umidade. O congelamento não reinicia a história anterior.</p>
          <p>Identifique a data e o tipo de recheio. Para descongelar, use a geladeira ou siga método de preparo que leve a pizza congelada diretamente ao aquecimento completo. Evite descongelar por horas sobre a bancada.</p>

          <h2>Quantas vezes pode reaquecer?</h2>
          <p>O melhor manejo é aquecer somente a porção que será consumida. Repetir ciclos de gelar e aquecer aumenta manipulação, perda de qualidade e incerteza sobre tempo e temperatura. Não reaqueça a caixa inteira para depois guardar novamente.</p>
          <p>Se sobrar uma fatia já reaquecida, avalie todo o histórico. Para reduzir essa dúvida, retire do recipiente apenas o necessário com utensílio limpo e mantenha o restante refrigerado.</p>

          <h2>Sinais que exigem descarte</h2>
          <ul><li>Mofo, pontos coloridos ou crescimento incomum.</li><li>Odor azedo, rançoso ou diferente do habitual.</li><li>Textura viscosa, recheio alterado ou embalagem estufada.</li><li>Tempo fora da geladeira acima do intervalo seguro.</li><li>Mais de 3 a 4 dias refrigerada, sem congelamento anterior.</li><li>Falha prolongada de energia ou temperatura desconhecida.</li></ul>
          <p>Não retire apenas o ponto com mofo para consumir o restante da fatia. Também não ofereça uma sobra duvidosa a crianças, gestantes, idosos ou pessoas com imunidade reduzida.</p>

          <h2>Resumo prático</h2>
          <ol><li>Refrigere em até duas horas, ou uma hora em calor intenso.</li><li>Guarde em recipiente limpo e fechado.</li><li>Mantenha a geladeira a 4 °C ou menos.</li><li>Consuma em 3 a 4 dias ou congele antes.</li><li>Reaqueça a porção a 74 °C no centro.</li><li>Não use aquecimento para recuperar pizza mal conservada.</li><li>Na dúvida sobre tempo ou temperatura, descarte.</li></ol>

          <p>Leia também: <Link href="/blog/lasanha-geladeira-quanto-tempo-dura-congelar-reaquecer">como guardar, congelar e reaquecer lasanha</Link> · <Link href="/blog/comida-quente-geladeira-resfriar-sobras-seguranca">como resfriar sobras com segurança</Link> · <Link href="/blog/macarrao-cozido-geladeira-tempo-guardar-reaquecer">como guardar e reaquecer macarrão</Link> · <Link href="/blog/marmita-fora-geladeira-bolsa-termica-seguranca">quanto tempo a marmita pode ficar fora</Link> · <Link href="/blog/alimento-com-mofo-cortar-ou-descartar-seguranca">quando o mofo exige descarte</Link>.</p>

          <section className={styles.premiumBanner} data-cta="final"><div className={styles.premiumHeader}>
            <h2>Planeje porções e refeições para reduzir desperdício</h2>
            <p>Gere uma sugestão de plano alimentar, adapte às suas preferências e procure orientação profissional quando precisar de uma dieta individual.</p>
          </div><Link href="/" className={styles.premiumBtn}>Gerar meu plano alimentar</Link></section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Necessidades, restrições, alergias, gestação, condições de saúde e cuidados de conservação exigem avaliação individual.</p>
        <p>Fontes consultadas em 05/12/2026: <a href="https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts" target="_blank" rel="noopener noreferrer">FoodSafety.gov — conservação refrigerada e congelada de pizza</a> · <a href="https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely" target="_blank" rel="noopener noreferrer">USDA/FSIS — resfriamento e armazenamento de sobras</a> · <a href="https://ask.fsis.usda.gov/article/What-methods-of-reheating-food-are-safe" target="_blank" rel="noopener noreferrer">USDA/FSIS — métodos e temperatura de reaquecimento</a>.</p>
      </footer>
    </main>
  );
}
