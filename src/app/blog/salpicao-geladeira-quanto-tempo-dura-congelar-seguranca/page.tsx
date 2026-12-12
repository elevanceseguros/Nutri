import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Salpicão na Geladeira: Quanto Tempo Dura e Pode Congelar?";
const description = "Veja quando refrigerar salpicão, por quanto tempo guardar, por que os ingredientes mudam a textura e quando é mais seguro descartar.";
const url = "https://nutry.life/blog/salpicao-geladeira-quanto-tempo-dura-congelar-seguranca";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`, description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, publishedTime: "2026-12-12", modifiedTime: "2026-12-12" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  datePublished: "2026-12-12", dateModified: "2026-12-12", mainEntityOfPage: url,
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
          <p className={styles.postExcerpt}>🥗 Ceia e segurança · 8 min de leitura · 12 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Salpicão costuma reunir frango cozido, maionese ou outro molho, legumes, frutas e ingredientes crocantes. É uma preparação servida fria e bastante manipulada, por isso o tempo fora da geladeira e o histórico de cada componente importam mais do que a aparência da travessa.</p>
          <p>Para aproveitar com responsabilidade, prepare com ingredientes seguros, mantenha frio até servir, guarde rapidamente e marque a data. Cheiro e sabor podem revelar deterioração, mas não comprovam que o alimento ficou em temperatura adequada.</p>

          <div className={styles.articleCtaTop} data-cta="top"><div>
            <strong>Quer planejar refeições práticas além da ceia?</strong>
            <p>Gere uma sugestão de plano alimentar e adapte preparações, acompanhamentos e porções à sua rotina.</p>
            <Link href="/" className={styles.articleCtaLink}>Gerar meu plano alimentar →</Link>
          </div></div>

          <h2>Quanto tempo o salpicão dura na geladeira?</h2>
          <p>A Anvisa orienta consumir sobras de ceia, em geral, em até três dias quando mantidas abaixo de 4 °C e com os cuidados adequados. O USDA usa a referência de 3 a 4 dias para sobras refrigeradas a 4 °C ou menos. Para uma preparação úmida com frango e molho, adotar o limite mais conservador de até três dias é uma escolha prática.</p>
          <p>A contagem começa no preparo dos ingredientes, não no momento em que a travessa foi aberta pela última vez. Se o frango já estava guardado havia dois dias antes de virar salpicão, misturá-lo com ingredientes frescos não reinicia o prazo.</p>

          <h2>Quando levar para a geladeira?</h2>
          <p>Alimentos perecíveis não devem permanecer em temperatura ambiente por mais de duas horas. Em ambiente muito quente, acima de aproximadamente 32 °C, o USDA reduz o limite para uma hora. Conte o período de preparo, transporte e exposição na mesa.</p>
          <p>Na ceia, mantenha a travessa principal refrigerada e leve porções menores à mesa. Repor pouco a pouco reduz o tempo em temperatura inadequada e evita devolver ao recipiente uma sobra que ficou exposta por muito tempo.</p>

          <h2>A maionese é a única preocupação?</h2>
          <p>Não. O USDA explica que, em saladas frias, frango, ovos, peixes e outros componentes perecíveis podem favorecer crescimento microbiano quando permanecem fora da refrigeração. A maionese industrializada é acidificada, mas não torna o prato inteiro estável em temperatura ambiente.</p>
          <p>Maionese caseira com ovo cru exige cuidado adicional. A Anvisa recomenda atenção redobrada a alimentos com maionese e ovos crus. Para receitas sem cozimento posterior, prefira ovos ou derivados pasteurizados e refrigere imediatamente.</p>

          <h2>Como preparar com menos risco</h2>
          <ul><li>Cozinhe o frango completamente e evite contato com utensílios usados no alimento cru.</li><li>Resfrie ingredientes cozidos em recipientes rasos antes de misturar.</li><li>Higienize vegetais conforme orientação sanitária e seque bem.</li><li>Use mãos, tábua, faca e tigela limpas.</li><li>Abra maionese e outros molhos dentro da validade e siga o rótulo.</li><li>Adicione batata palha ou castanhas apenas ao servir para preservar a textura.</li></ul>
          <p>Não misture frango ainda quente a uma grande quantidade de ingredientes frios e coloque imediatamente em uma tigela profunda. Dividir e resfriar primeiro facilita que todo o conjunto chegue rapidamente à temperatura de geladeira.</p>

          <h2>Como guardar corretamente</h2>
          <p>Transfira a sobra para recipientes limpos, rasos e com boa vedação. Identifique a data e mantenha a geladeira a 4 °C ou menos. Se a travessa ficou disponível para que várias pessoas se servissem, seja ainda mais rigoroso com o tempo de exposição e a higiene dos utensílios.</p>
          <ul><li>Guarde porções menores em vez de uma tigela muito funda.</li><li>Não complete um recipiente antigo com salpicão recém-preparado.</li><li>Use utensílio limpo a cada retirada.</li><li>Evite deixar a porta da geladeira aberta durante a organização da ceia.</li><li>Não use varanda, garagem ou caixa sem controle de temperatura como substituto da geladeira.</li></ul>

          <h2>Pode congelar salpicão?</h2>
          <p>Do ponto de vista de segurança, uma sobra ainda dentro do histórico adequado pode ser congelada. O problema costuma ser a qualidade: maionese e molhos cremosos podem separar; cenoura, maçã, uva-passa e outros vegetais ou frutas podem liberar água; batata palha perde a crocância.</p>
          <p>Se a intenção é antecipar o preparo, uma estratégia melhor é congelar apenas o frango cozido e desfiado, depois descongelá-lo na geladeira e misturar os demais ingredientes perto do consumo. Não congele para tentar recuperar uma travessa que já ficou tempo excessivo fora.</p>

          <h2>Como descongelar</h2>
          <p>Descongele na geladeira. Depois, misture bem e avalie a textura, sem usar cheiro ou aparência como prova de segurança. Se houver líquido separado, não conte com a adição de mais maionese para corrigir um histórico inadequado.</p>
          <p>Planeje porções pequenas para consumir logo após o descongelamento. Evite congelar e descongelar repetidamente, pois a manipulação e a perda de qualidade aumentam a cada ciclo.</p>

          <h2>Pode deixar na mesa durante toda a ceia?</h2>
          <p>Não é uma boa prática. A Anvisa orienta manter preparações frias abaixo de 5 °C e reduzir ao máximo o intervalo entre preparo e consumo. Uma travessa sobre a mesa aquecida por pessoas, ambiente e iluminação deixa de estar sob controle de refrigeração.</p>
          <p>Use uma tigela menor, mantenha a reserva na geladeira e faça reposições. Se precisar transportar, use recipiente fechado e caixa ou bolsa térmica com gelo suficiente, evitando abrir repetidamente.</p>

          <h2>Quando descartar</h2>
          <p>Descarte se houver mofo, cheiro desagradável, gás, viscosidade ou alteração incompatível com a receita. Descarte também quando não souber há quantos dias os ingredientes foram preparados, quanto tempo a travessa ficou fora ou se a geladeira manteve temperatura adequada.</p>
          <p>Não prove para testar. Refrigeração tardia e reaquecimento não eliminam necessariamente todos os riscos formados durante conservação inadequada. Para crianças pequenas, gestantes, idosos e pessoas imunossuprimidas, mantenha uma margem ainda mais cuidadosa.</p>

          <h2>Erros comuns</h2>
          <ul><li>Preparar com frango que já estava perto do limite de conservação.</li><li>Deixar a travessa grande horas sobre a mesa.</li><li>Acreditar que muita maionese ou limão conserva o prato.</li><li>Guardar a batata palha já misturada e esperar que permaneça crocante.</li><li>Congelar depois de exposição prolongada para “salvar” a sobra.</li><li>Contar três dias a partir da última vez que o prato foi servido.</li><li>Confiar apenas em cheiro e aparência.</li></ul>

          <h2>Resumo prático</h2>
          <ol><li>Use ingredientes dentro da validade e com histórico conhecido.</li><li>Resfrie o frango cozido e mantenha os componentes refrigerados.</li><li>Leve à mesa porções pequenas e mantenha a reserva fria.</li><li>Refrigere em até duas horas, ou uma hora sob calor intenso.</li><li>Guarde abaixo de 4 °C e consuma, de forma conservadora, em até três dias.</li><li>Congele apenas enquanto o histórico ainda for seguro, sabendo que a textura pode piorar.</li><li>Descarte quando tempo ou temperatura forem incertos.</li></ol>

          <p>Leia também: <Link href="/blog/maionese-caseira-industrializada-ovos-conservacao">maionese caseira ou industrializada</Link> · <Link href="/blog/frango-assado-geladeira-quanto-tempo-dura-reaquecer-seguranca">como guardar frango assado</Link> · <Link href="/blog/comida-quente-geladeira-resfriar-sobras-seguranca">como resfriar comida pronta</Link> · <Link href="/blog/marmita-fora-geladeira-bolsa-termica-seguranca">como transportar preparações refrigeradas</Link>.</p>

          <section className={styles.premiumBanner} data-cta="final"><div className={styles.premiumHeader}>
            <h2>Planeje refeições práticas para a sua rotina</h2>
            <p>Gere uma sugestão de plano alimentar, adapte às suas preferências e procure orientação profissional quando precisar de uma dieta individual.</p>
          </div><Link href="/" className={styles.premiumBtn}>Gerar meu plano alimentar</Link></section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Crianças pequenas, gestantes, idosos, pessoas imunossuprimidas, pessoas com alergia e quem apresenta sintomas precisam de cuidado individual.</p>
        <p>Fontes consultadas em 12/12/2026: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/vai-preparar-a-ceia-se-liga-em-nossas-dicas-e-garanta-saude-no-prato/" target="_blank" rel="noopener noreferrer">Anvisa — preparo, temperatura e sobras de ceia</a> · <a href="https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely" target="_blank" rel="noopener noreferrer">USDA/FSIS — manipulação segura de sobras</a> · <a href="https://ask.fsis.usda.gov/article/Does-mayonnaise-cause-foodborne-illness" target="_blank" rel="noopener noreferrer">USDA/FSIS — maionese e saladas frias</a>.</p>
      </footer>
    </main>
  );
}
