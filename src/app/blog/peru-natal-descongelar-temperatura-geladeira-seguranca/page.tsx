import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Peru de Natal: Como Descongelar, Assar e Guardar com Segurança";
const description = "Veja quanto tempo reservar para descongelar o peru, como medir a temperatura interna e como refrigerar as sobras da ceia.";
const url = "https://nutry.life/blog/peru-natal-descongelar-temperatura-geladeira-seguranca";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`, description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, publishedTime: "2026-12-13", modifiedTime: "2026-12-13" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  datePublished: "2026-12-13", dateModified: "2026-12-13", mainEntityOfPage: url,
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
          <p className={styles.postExcerpt}>🦃 Ceia e segurança · 9 min de leitura · 13 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Um peru inteiro exige planejamento porque descongela e assa de fora para dentro. Deixar a ave sobre a pia, confiar apenas na cor da carne ou usar um horário fixo sem considerar peso e equipamento pode criar uma falsa sensação de segurança.</p>
          <p>O caminho mais previsível é ler o rótulo, reservar espaço na geladeira, evitar contaminação cruzada e confirmar a cocção com termômetro culinário. As orientações abaixo servem para aves cruas inteiras; produtos temperados, recheados ou vendidos para assar congelados devem seguir também as instruções específicas do fabricante.</p>

          <div className={styles.articleCtaTop} data-cta="top"><div>
            <strong>Quer organizar as refeições antes e depois da ceia?</strong>
            <p>Gere uma sugestão de plano alimentar e adapte preparações e porções à sua rotina.</p>
            <Link href="/" className={styles.articleCtaLink}>Gerar meu plano alimentar →</Link>
          </div></div>

          <h2>Quanto tempo leva para descongelar o peru na geladeira?</h2>
          <p>O USDA usa como referência aproximadamente 24 horas para cada 4 a 5 libras, cerca de 1,8 a 2,3 kg, de peru inteiro na geladeira. É uma estimativa: tamanho, formato, embalagem e temperatura real do refrigerador podem mudar o tempo.</p>
          <div className="overflow-x-auto"><table><thead><tr><th>Peso aproximado</th><th>Reserva inicial na geladeira</th><th>Planejamento prudente</th></tr></thead><tbody><tr><td>Até 2,3 kg</td><td>Cerca de 24 horas</td><td>Comece com pelo menos um dia completo</td></tr><tr><td>3,5 a 4,5 kg</td><td>Cerca de 2 dias</td><td>Não deixe para a véspera à noite</td></tr><tr><td>5,5 a 7 kg</td><td>Cerca de 3 dias</td><td>Reserve prateleira e recipiente com antecedência</td></tr><tr><td>Acima de 7 kg</td><td>4 dias ou mais</td><td>Use o peso do rótulo para calcular</td></tr></tbody></table></div>
          <p>Depois de completamente descongelado na geladeira, o USDA informa que o peru cru pode permanecer refrigerado por mais um a dois dias antes do cozimento. Não use esse intervalo para compensar uma geladeira acima da temperatura adequada ou uma ave que começou a descongelar fora dela.</p>

          <h2>Como organizar o descongelamento</h2>
          <ol><li>Confira peso, data, conservação e instruções do rótulo.</li><li>Mantenha a ave na embalagem íntegra.</li><li>Coloque-a em assadeira ou recipiente que retenha líquidos.</li><li>Use a prateleira inferior, longe de alimentos prontos.</li><li>Mantenha a geladeira abaixo de 5 °C; idealmente, confira com termômetro.</li><li>Reserve tempo adicional se o centro ainda estiver congelado.</li></ol>
          <p>A Anvisa orienta descongelar sob refrigeração, abaixo de 5 °C, ou no micro-ondas quando o alimento for cozido imediatamente. A bancada da cozinha não é um método seguro: a superfície pode aquecer enquanto o centro permanece congelado.</p>

          <h2>Pode descongelar em água fria?</h2>
          <p>O USDA reconhece água fria como método seguro quando a ave fica em embalagem sem vazamento, totalmente submersa e a água é trocada regularmente para permanecer fria. Depois desse método, o cozimento deve começar imediatamente.</p>
          <p>Para aves grandes, o processo exige atenção contínua, recipiente adequado e bastante água. Se não for possível controlar essas condições, a geladeira é a opção mais simples e previsível. Água quente, tanque ao sol, varanda, garagem e porta-malas não são alternativas seguras.</p>

          <h2>E o micro-ondas?</h2>
          <p>Use somente se o aparelho comportar a ave, girar de forma adequada e o manual permitir. Algumas áreas podem começar a cozinhar durante o descongelamento; por isso, o USDA orienta levar imediatamente ao cozimento.</p>
          <p>Não descongele parcialmente no micro-ondas para terminar horas depois. Para produto grande, o próprio tamanho pode impedir aquecimento uniforme e seguro.</p>

          <h2>Precisa lavar o peru cru?</h2>
          <p>Não lave a ave na pia. Água corrente pode espalhar microrganismos por bancada, utensílios, torneira e alimentos próximos. Retire a embalagem com cuidado, descarte o líquido sem respingar e lave as mãos com água e sabão depois de tocar na ave crua.</p>
          <p>Use tábua e utensílios separados ou higienize-os antes de qualquer contato com salada, farofa pronta, sobremesa ou outros itens que não voltarão ao calor.</p>

          <h2>Como saber se o peru está assado?</h2>
          <p>Tempo de forno e aparência ajudam no planejamento, mas não substituem a medição. O USDA orienta que o peru inteiro alcance pelo menos 165 °F, aproximadamente 74 °C, em toda a ave. Meça na parte mais interna da coxa e da asa e na parte mais espessa do peito, sem encostar o sensor no osso.</p>
          <ul><li>Use termômetro culinário limpo e adequado.</li><li>Meça em mais de um ponto, especialmente nas regiões mais espessas.</li><li>Se algum ponto estiver abaixo da temperatura mínima, continue assando.</li><li>Não conclua pela cor da pele, do caldo ou da carne próxima ao osso.</li><li>Considere o manual do forno e as instruções do fabricante da ave.</li></ul>
          <p>Uma ave muito dourada pode continuar fria no centro. Cobrir partes que já escureceram e continuar o cozimento pode ajudar na qualidade, mas a decisão de segurança deve vir do termômetro.</p>

          <h2>Peru recheado exige cuidado extra</h2>
          <p>O USDA considera mais seguro preparar o recheio separadamente, pois o centro da cavidade aquece devagar. Se a receita for assada dentro da ave, o centro do recheio também precisa atingir aproximadamente 74 °C, medidos com termômetro.</p>
          <p>Não recheie o peru horas antes para deixá-lo aguardando. Misture ingredientes úmidos e secos perto do cozimento, não compacte a cavidade e leve a ave ao forno logo após rechear.</p>

          <h2>Como servir sem deixar horas sobre a mesa</h2>
          <p>A Anvisa recomenda manter preparações quentes acima de 60 °C e reduzir ao máximo o intervalo entre preparo e consumo. Se a ave ficar pronta cedo, mantenha controle de temperatura; não a deixe morna no forno desligado ou sobre a bancada durante toda a confraternização.</p>
          <p>Sirva uma parte e mantenha o restante protegido. Utensílios usados na ave crua nunca devem voltar ao alimento pronto sem higienização.</p>

          <h2>Como guardar as sobras</h2>
          <p>Refrigere rapidamente. Para uma ave grande, a Anvisa recomenda remover os ossos antes de guardar, o que facilita a circulação do ar frio e evita ocupar a geladeira com a carcaça inteira. Divida carne e acompanhamentos em recipientes rasos e identifique a data.</p>
          <ul><li>Não espere a madrugada terminar para começar a organização.</li><li>Separe porções menores para resfriar mais depressa.</li><li>Não misture sobra recém-servida com porção que permaneceu refrigerada.</li><li>Use recipientes limpos e com boa vedação.</li><li>Descarte quando o tempo fora de refrigeração ou a temperatura forem incertos.</li></ul>

          <h2>Erros comuns</h2>
          <ul><li>Comprar uma ave grande e começar a descongelar apenas na véspera.</li><li>Deixar o peru na pia durante a noite.</li><li>Lavar a ave e espalhar respingos pela cozinha.</li><li>Usar somente cor e tempo de forno para decidir se está pronta.</li><li>Medir a temperatura encostando o termômetro no osso.</li><li>Rechear com antecedência e deixar aguardando.</li><li>Guardar a carcaça inteira e quente em recipiente profundo.</li><li>Confiar no cheiro para validar um histórico de tempo e temperatura desconhecido.</li></ul>

          <h2>Resumo prático</h2>
          <ol><li>Calcule o descongelamento pelo peso e comece com antecedência.</li><li>Descongele na geladeira abaixo de 5 °C ou use método controlado com cozimento imediato.</li><li>Não lave a ave crua.</li><li>Evite contato entre líquidos crus e alimentos prontos.</li><li>Confirme cerca de 74 °C nos pontos indicados com termômetro.</li><li>Prefira preparar o recheio separadamente.</li><li>Mantenha quente acima de 60 °C até servir.</li><li>Desosse, porcione e refrigere as sobras rapidamente.</li></ol>

          <p>Leia também: <Link href="/blog/pave-natal-geladeira-quanto-tempo-dura-congelar-seguranca">como guardar pavê</Link> · <Link href="/blog/salpicao-geladeira-quanto-tempo-dura-congelar-seguranca">como guardar salpicão</Link> · <Link href="/blog/frango-cru-lavar-ou-nao-seguranca-cozinha">por que não lavar aves cruas</Link> · <Link href="/blog/comida-quente-geladeira-resfriar-sobras-seguranca">como resfriar comida pronta</Link> · <Link href="/blog/frango-assado-geladeira-quanto-tempo-dura-reaquecer-seguranca">como conservar aves assadas</Link>.</p>

          <section className={styles.premiumBanner} data-cta="final"><div className={styles.premiumHeader}>
            <h2>Planeje refeições práticas para a sua rotina</h2>
            <p>Gere uma sugestão de plano alimentar, adapte às suas preferências e procure orientação profissional quando precisar de uma dieta individual.</p>
          </div><Link href="/" className={styles.premiumBtn}>Gerar meu plano alimentar</Link></section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Crianças pequenas, gestantes, idosos, pessoas imunossuprimidas, pessoas com alergia e quem apresenta sintomas precisam de cuidado individual.</p>
        <p>Fontes consultadas em 13/12/2026: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/vai-preparar-a-ceia-se-liga-em-nossas-dicas-e-garanta-saude-no-prato/" target="_blank" rel="noopener noreferrer">Anvisa — preparo, descongelamento e sobras de ceia</a> · <a href="https://ask.fsis.usda.gov/article/How-long-can-a-thawed-turkey-remain-in-the-refrigerator-after-thawing" target="_blank" rel="noopener noreferrer">USDA/FSIS — tempo de descongelamento do peru</a> · <a href="https://ask.fsis.usda.gov/article/What-is-the-internal-temperature-and-cooking-time-for-turkey" target="_blank" rel="noopener noreferrer">USDA/FSIS — temperatura interna do peru</a> · <a href="https://ask.fsis.usda.gov/article/How-do-you-thaw-food-safely" target="_blank" rel="noopener noreferrer">USDA/FSIS — métodos seguros de descongelamento</a>.</p>
      </footer>
    </main>
  );
}
