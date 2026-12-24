import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../page.module.css";

const title = "Ceia de Natal Fora de Casa: Como Transportar Comida Quente e Fria com Segurança";
const description = "Organize recipientes, caixa térmica, gelo, tempo de viagem e chegada para transportar pratos da ceia sem perder o controle de temperatura.";
const url = "https://nutry.life/blog/ceia-natal-fora-casa-transportar-comida-quente-fria-seguranca";

export const metadata: Metadata = {
  title: `${title} | Nutry.life`, description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, publishedTime: "2026-12-23", modifiedTime: "2026-12-23" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "Article", headline: title, description,
  datePublished: "2026-12-23", dateModified: "2026-12-23", mainEntityOfPage: url,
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
          <p className={styles.postExcerpt}>🧊 Ceia e segurança · 10 min de leitura · 23 de dezembro de 2026</p>
          <h1 className={styles.postTitle}>{title}</h1>
          <p className={styles.postExcerpt}>{description}</p>
        </header>
        <div className={styles.postContent}>
          <p>Levar peru, salpicão, farofa, sobremesa ou uma tábua de frios para a casa de outra pessoa exige mais do que fechar bem a travessa. O trajeto faz parte da conservação: alimentos frios precisam continuar frios e alimentos quentes precisam permanecer quentes ou ser resfriados antes da viagem.</p>
          <p>A regra prática é planejar antes de cozinhar. A Anvisa orienta manter preparações frias abaixo de 5 °C, quentes acima de 60 °C e reduzir ao máximo o tempo entre preparo e consumo. Bolsa ou caixa térmica ajuda, mas precisa estar condicionada, fechada e dimensionada para a quantidade transportada.</p>

          <div className={styles.articleCtaTop} data-cta="top"><div>
            <strong>Quer organizar as refeições dos dias seguintes?</strong>
            <p>Gere uma sugestão de plano alimentar e adapte ingredientes, porções e horários à sua rotina.</p>
            <Link href="/" className={styles.articleCtaLink}>Gerar meu plano alimentar →</Link>
          </div></div>

          <h2>Primeiro decida: transportar frio ou quente?</h2>
          <div className="overflow-x-auto"><table><thead><tr><th>Estratégia</th><th>Quando funciona melhor</th><th>Controle principal</th></tr></thead><tbody><tr><td>Levar refrigerado</td><td>Prato preparado antes, sobremesas, saladas e frios</td><td>Manter abaixo de 5 °C com fontes de frio</td></tr><tr><td>Levar quente</td><td>Trajeto curto e estrutura para manter calor</td><td>Manter acima de 60 °C e medir</td></tr><tr><td>Levar componentes separados</td><td>Montagem ou finalização no destino</td><td>Separar crus, prontos, secos e perecíveis</td></tr><tr><td>Cozinhar no destino</td><td>Viagem longa ou estrutura térmica insuficiente</td><td>Transportar ingredientes na temperatura indicada</td></tr></tbody></table></div>
          <p>Não use o porta-malas aquecido como estufa. Também não suponha que uma panela embrulhada ficará segura por horas. Se não for possível manter o prato quente acima de 60 °C, resfrie-o com antecedência, transporte-o frio e reaqueça completamente no destino.</p>

          <h2>Como preparar a caixa térmica</h2>
          <ol><li>Escolha uma caixa limpa, íntegra e do tamanho necessário.</li><li>Resfrie a caixa previamente com gelo reutilizável ou garrafas congeladas.</li><li>Retire os alimentos da geladeira somente na hora de sair.</li><li>Distribua fontes de frio embaixo, nas laterais e por cima.</li><li>Preencha espaços vazios para reduzir a entrada de ar quente.</li><li>Separe bebidas em outra caixa, pois ela será aberta com frequência.</li><li>Mantenha a caixa na cabine climatizada quando possível, fora do sol.</li><li>Abra apenas no destino e leve os alimentos imediatamente à geladeira.</li></ol>
          <p>Gelo solto não deve entrar em contato com alimentos ou embalagens que possam vazar. Use recipientes fechados e resistentes. Um termômetro de alimentos ou de caixa térmica reduz a dependência de sensação ao toque.</p>

          <h2>Recipientes e embalagem</h2>
          <ul><li>Use potes próprios para alimentos, limpos e com tampa firme.</li><li>Não encha líquidos até a borda.</li><li>Embale travessas para impedir abertura durante curvas e frenagens.</li><li>Coloque recipientes pesados embaixo e itens frágeis por cima.</li><li>Separe molhos, folhas, crocantes e guarnições para preservar textura.</li><li>Identifique prato, data, alergênicos e instrução de aquecimento.</li><li>Evite transportar alimentos quentes em recipientes não próprios para calor.</li></ul>
          <p>Quando houver pessoas com alergias, apenas identificar o pote não elimina risco de contato cruzado. Utensílios, superfícies e caixas também precisam permanecer separados e limpos.</p>

          <h2>O relógio começa antes de entrar no carro</h2>
          <p>O tempo fora de controle inclui montagem, espera, trânsito, descarga e o período até refrigerar ou servir. O USDA usa como referência máxima duas horas para alimentos perecíveis fora de refrigeração, reduzidas a uma hora quando a temperatura ambiente ultrapassa 32 °C. A orientação mais segura é não usar esse limite como meta.</p>
          <p>Se houver atraso, congestionamento ou parada, não compense deixando a comida mais tempo na mesa. Sem temperatura medida e histórico confiável, aparência e cheiro não comprovam segurança.</p>

          <h2>Como transportar pratos comuns da ceia</h2>
          <div className="overflow-x-auto"><table><thead><tr><th>Prato</th><th>Estratégia prática</th></tr></thead><tbody><tr><td>Peru, tender e carnes assadas</td><td>Transportar bem quentes em equipamento adequado ou refrigerados para reaquecer</td></tr><tr><td>Salpicão e maionese</td><td>Levar frios em caixa térmica e refrigerar ao chegar</td></tr><tr><td>Arroz e farofa com carnes ou ovos</td><td>Manter quentes ou resfriar e transportar frios</td></tr><tr><td>Pavê, mousses e sobremesas lácteas</td><td>Transportar frias, niveladas e bem fechadas</td></tr><tr><td>Frios e queijos</td><td>Manter na embalagem refrigerada e montar no destino</td></tr><tr><td>Frutas cortadas</td><td>Levar em pote fechado sob refrigeração</td></tr></tbody></table></div>
          <p>Preparações diferentes não devem compartilhar o mesmo histórico apenas porque vão para a mesma mesa. Trate cada prato conforme o ingrediente mais perecível e siga o rótulo dos produtos usados.</p>

          <h2>Ao chegar ao destino</h2>
          <ol><li>Não deixe caixas fechadas no carro enquanto cumprimenta os convidados.</li><li>Leve alimentos frios diretamente à geladeira.</li><li>Confirme espaço antes de sair de casa.</li><li>Coloque alimentos quentes no equipamento de manutenção ou reaqueça.</li><li>Use termômetro para verificar temperatura, não apenas vapor.</li><li>Sirva porções menores e faça reposições.</li><li>Registre mentalmente ou no celular o horário de serviço.</li></ol>
          <p>Reaquecer corrige a temperatura de um alimento que foi conservado corretamente; não torna segura uma preparação que passou tempo excessivo na zona entre 5 °C e 60 °C.</p>

          <h2>E na volta para casa?</h2>
          <p>Se a comida voltou sob refrigeração adequada, veja <Link href="/blog/reaquecer-sobras-ceia-forno-micro-ondas-panela">como reaquecer as sobras da ceia sem deixar o centro frio</Link>.</p>
          <p>O tempo da ceia, somado ao transporte de ida e de volta, conta no mesmo histórico. Não leve embora perecíveis que permaneceram por tempo excessivo na mesa ou cujo tempo seja desconhecido. Separe sobras ainda seguras em recipientes rasos, resfrie prontamente e transporte novamente sob controle de temperatura.</p>
          <ul><li>Não misture sobra servida com alimento que permaneceu refrigerado.</li><li>Não use o frio da madrugada como substituto de geladeira.</li><li>Não deixe a caixa térmica para descarregar no dia seguinte.</li><li>Ao chegar, refrigere ou congele conforme a preparação e o histórico.</li><li>Reaqueça apenas a porção que será consumida.</li></ul>

          <h2>Checklist antes de sair</h2>
          <ul><li>Destino confirmou espaço na geladeira?</li><li>Caixa térmica foi resfriada previamente?</li><li>Há fontes de frio suficientes?</li><li>Recipientes estão fechados e identificados?</li><li>Pratos crus e prontos estão separados?</li><li>Tempo de viagem e eventual trânsito foram considerados?</li><li>Há termômetro disponível?</li><li>O destino possui forno, micro-ondas ou equipamento para manter calor?</li></ul>

          <h2>Erros comuns</h2>
          <ul><li>Colocar comida morna na caixa e esperar que ela esfrie.</li><li>Usar uma única caixa para alimentos e bebidas.</li><li>Transportar salpicão no porta-malas sem gelo.</li><li>Levar panela quente por um trajeto longo sem medir temperatura.</li><li>Deixar a comida no carro durante uma parada.</li><li>Confiar em cheiro e aparência após atraso.</li><li>Levar de volta toda sobra sem avaliar o tempo total.</li></ul>

          <p>Leia também: <Link href="/blog/geladeira-lotada-natal-organizar-ceia-sobras-seguranca">como organizar a geladeira para a ceia</Link> · <Link href="/blog/tabua-frios-natal-montar-servir-repor-seguranca">como montar e repor a tábua de frios</Link> · <Link href="/blog/marmita-fora-geladeira-bolsa-termica-seguranca">como usar bolsa térmica para marmita</Link> · <Link href="/blog/comida-quente-geladeira-resfriar-sobras-seguranca">como resfriar comida quente com segurança</Link>.</p>

          <section className={styles.premiumBanner} data-cta="final"><div className={styles.premiumHeader}>
            <h2>Planeje refeições práticas para depois das festas</h2>
            <p>Gere uma sugestão de plano alimentar, adapte às suas preferências e procure orientação profissional quando precisar de uma dieta individual.</p>
          </div><Link href="/" className={styles.premiumBtn}>Gerar meu plano alimentar</Link></section>
          <Link href="/blog" className={styles.backToBlog} data-nav="back-to-all-articles">← Voltar para todos os artigos</Link>
        </div>
      </article>
      <footer className={styles.footer}>
        <p>Este conteúdo é educativo e não substitui avaliação de nutricionista, médico, autoridade sanitária ou orientação do fabricante. Gestantes, crianças pequenas, idosos, pessoas imunossuprimidas, pessoas com alergias e quem apresenta sintomas precisam de cuidado individual.</p>
        <p>Fontes consultadas em 23/12/2026: <a href="https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/vai-preparar-a-ceia-se-liga-em-nossas-dicas-e-garanta-saude-no-prato" target="_blank" rel="noopener noreferrer">Anvisa — segurança na ceia</a> · <a href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/d/dtha" target="_blank" rel="noopener noreferrer">Ministério da Saúde — prevenção de DTHA</a> · <a href="https://coleta.prefeitura.sp.gov.br/web/saude/w/calor-e-festas-de-fim-de-ano-exigem-aten%C3%A7%C3%A3o-%C3%A0-preven%C3%A7%C3%A3o-de-infec%C3%A7%C3%B5es-gastrointestinais" target="_blank" rel="noopener noreferrer">Secretaria Municipal da Saúde de São Paulo — transporte em caixa térmica</a> · <a href="https://ask.fsis.usda.gov/article/What-is-the-Danger-Zone" target="_blank" rel="noopener noreferrer">USDA — temperatura e limite de exposição</a> · <a href="https://ask.fsis.usda.gov/article/Will-meat-remain-safe-in-my-trunk" target="_blank" rel="noopener noreferrer">USDA — alimentos no porta-malas</a>.</p>
      </footer>
    </main>
  );
}
