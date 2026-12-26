import { CREDITS_PER_USD, PADDLE_BUYER_TERMS_URL, creditPacks, mailto, type Href, type LegalKey } from "@/lib/legal";
import type { PageContent, Block } from "@/lib/pages";
import { privacyPtBr } from "@/lib/privacy.pt-br";
import { withLocale } from "@/lib/site";

const p = (html: string): Block => ({ type: "p", html });
const list = (...items: string[]): Block => ({ type: "list", items });

export function legalPtBr(href: Href): Record<LegalKey, PageContent> {
  const updated = "Última atualização: 30 de novembro de 2026";
  const link = (route: string, label: string) => `<a href="${href(route)}">${label}</a>`;
  const notice = (route: string) => `Esta página é uma tradução. Em caso de divergência, prevalece a <a href="${withLocale("en", route)}" hreflang="en">versão em inglês</a>.`;
  const buyerTerms = `<a href="${PADDLE_BUYER_TERMS_URL}" rel="noopener" target="_blank">Termos do Comprador do Paddle</a>`;
  const terms = link("/terms", "Termos de Serviço");
  const privacy = link("/privacy", "Política de Privacidade");
  const refund = link("/refund", "Política de Reembolso");
  return {
    pricing: {
      title: "Preços do DeTars | Grátis com suas chaves, créditos opcionais",
      description: `O DeTars é grátis com suas próprias chaves de API. Se quiser, compre créditos para os modelos oficiais: 1 USD = ${CREDITS_PER_USD} créditos, com impostos incluídos.`,
      kicker: "Preços", h1: "Grátis com suas chaves. <span class='o'>Créditos se quiser.</span>",
      updated, notice: notice("/pricing"),
      answer: `O DeTars não cobra nada se você usar suas próprias chaves de API de mais de 20 provedores de modelos. Se preferir não gerenciar chaves, compre créditos DeTars para usar os modelos oficiais no aplicativo. 1 USD = ${CREDITS_PER_USD} créditos, com impostos incluídos.`,
      sections: [
        { h2: "Pacotes de créditos", id: "packs", blocks: [
          { type: "table", caption: "Pacotes de créditos DeTars", head: ["Preço (USD, com impostos)", "Créditos"], rows: creditPacks.map(({ usd, credits }) => [`US$ ${usd}`, credits.toLocaleString("pt-BR")]) },
          list(
            `<b>1 USD = ${CREDITS_PER_USD} créditos.</b> A proporção é a mesma em todos os pacotes.`,
            "<b>Impostos incluídos.</b> Os preços em dólares americanos já incluem o imposto sobre vendas ou o IVA aplicável, calculado pelo Paddle na hora do pagamento.",
            "<b>Validade dos créditos.</b> Se houver prazo de validade, ele será informado na compra. Podemos alterar as regras dos créditos de tempos em tempos.",
            "<b>Pacotes e preços podem mudar.</b> A tabela mostra os pacotes à venda no momento."
          )
        ] },
        { h2: "Com suas próprias chaves, é sempre grátis", blocks: [p("Use sua chave de API de qualquer um dos mais de 20 provedores de modelos compatíveis. O DeTars não cobra por isso. Você paga diretamente ao provedor, conforme seu contrato com ele. Os créditos são para quem prefere usar os modelos oficiais do DeTars sem configurar chaves.")] },
        { h2: "Como os créditos são usados", blocks: [list(
          "Cada solicitação a um modelo oficial consome créditos de acordo com os tokens do conteúdo enviado e da resposta do modelo. As tarifas variam de um modelo para outro.",
          "O aplicativo mostra quanto custou cada solicitação para você acompanhar o consumo de créditos.",
          "A lista de modelos oficiais e suas tarifas podem mudar. As alterações nunca se aplicam a solicitações já concluídas.",
          "Os créditos só podem ser usados no DeTars, nos modelos oficiais e em outros recursos com preço em créditos. Não são dinheiro: não têm valor em espécie e não podem ser sacados, transferidos ou revendidos."
        )] },
        { h2: "Como comprar", blocks: [p("Não temos loja virtual. A compra de créditos começa no aplicativo DeTars, que abre a página de pagamento do Paddle. Como vendedor responsável pela transação (Merchant of Record), o Paddle processa o pagamento, cuida dos impostos e envia o recibo. Nunca vemos o número do seu cartão.")] },
        { h2: "Reembolsos e termos", blocks: [p(`Em geral, as compras são definitivas e não reembolsáveis. Veja os detalhes na nossa ${refund}. Os créditos estão sujeitos aos nossos ${terms}.`)] }
      ],
      cta: { label: "Baixe o aplicativo para comprar créditos →", route: "/download" }
    },
    terms: {
      title: "Termos de Serviço | DeTars",
      description: "Termos que regem o uso do aplicativo, das contas e dos créditos DeTars, do serviço de modelos oficiais e deste site.",
      kicker: "Informações legais", h1: "Termos de Serviço", doc: true, updated, notice: notice("/terms"),
      answer: "Estes termos regem seu uso do DeTars. Os créditos dão direito ao uso pré-pago dos modelos oficiais e de outros recursos com preço em créditos no aplicativo. Não têm valor em espécie e, se houver prazo de validade, ele será informado na compra. Em geral, as compras são definitivas. O Paddle processa os pagamentos como vendedor responsável pela transação. Os Serviços e os resultados da IA são fornecidos no estado em que se encontram. Estes termos são regidos pelas leis de Singapura e os litígios são resolvidos por arbitragem em Singapura.",
      sections: [
        { h2: "1. Contrato", id: "agreement", blocks: [
          p("Estes Termos de Serviço (“Termos”) constituem um contrato entre você e o DeTars (“DeTars” ou “nós”). Regem seu acesso e uso do aplicativo, das contas e dos créditos DeTars, do serviço de modelos oficiais e deste site (em conjunto, os “Serviços”)."),
          p("Ao acessar ou usar os Serviços, você aceita estes Termos. Se não concordar, não acesse nem use os Serviços.")
        ] },
        { h2: "2. Os Serviços", blocks: [
          p("O DeTars é um assistente de IA para desktop que roda no seu computador. Você pode usar suas próprias chaves de API de mais de 20 provedores de modelos sem pagar nada a nós. O uso desses provedores é regido pelo seu contrato com cada um deles. Se preferir, compre créditos DeTars para usar os modelos oficiais no aplicativo sem gerenciar suas próprias chaves."),
          p("O uso do aplicativo DeTars por uma organização ou em nome dela exige uma licença comercial paga do DeTars se, em conjunto com suas afiliadas, a organização tiver mais de 28 funcionários ou tiver registrado receita superior a US$ 880.000 no exercício fiscal mais recente. O DeTars determina com critérios razoáveis se a organização supera esses limites, inclusive o que conta como receita. Em caso de dúvida, fale conosco. Essas organizações podem usar o aplicativo gratuitamente até que o DeTars anuncie formalmente neste site ou no aplicativo que a licença comercial está à venda. A partir da data do anúncio, poderão continuar a usá-lo gratuitamente por um período de transição de 188 dias. Depois disso, precisarão da licença comercial para continuar usando o aplicativo. Organizações que ultrapassarem um desses limites pela primeira vez após o anúncio, inclusive em razão de uma aquisição, terão prazo razoável para obter a licença. Isso não afeta o uso por pessoas físicas para fins não profissionais. Nestes Termos, o uso gratuito se refere apenas à licença de uso do aplicativo DeTars. Créditos DeTars, serviços de modelos oficiais, Packs pagos, recursos pagos e outros serviços pagos são cobrados à parte, conforme seus próprios preços e condições. O aplicativo também está sujeito ao contrato de licença que o acompanha."),
          p("Alguns Packs e recursos podem ser pagos por assinatura, compra única ou créditos. Antes da compra, você verá o que está incluído, o preço e as condições de renovação aplicáveis. As assinaturas se renovam automaticamente até o cancelamento, que entra em vigor no fim do período de cobrança em curso. Podemos alterar ou descontinuar Packs e recursos pagos a nosso critério. A compra única dá direito a usar o Pack enquanto continuarmos a oferecê-lo.")
        ] },
        { h2: "3. Requisitos e contas", id: "account", blocks: [list(
          "Você precisa ter pelo menos 16 anos para usar os Serviços. Os Serviços não se destinam a crianças.",
          "Você entra com o Google por meio do nosso provedor de identidade, Auth0 (Okta). É preciso ter uma conta para comprar ou usar créditos.",
          "Você deve nos fornecer informações corretas, inclusive ao criar uma conta ou entrar em contato conosco.",
          "Você é responsável por todas as atividades na sua conta DeTars e pela segurança da sua conta do Google."
        )] },
        { h2: "4. Créditos DeTars", id: "credits", blocks: [list(
          `Os créditos são vendidos em pacotes. 1 USD = ${CREDITS_PER_USD} créditos. Consulte os pacotes disponíveis na ${link("/pricing", "página de preços")}.`,
          "Há duas formas de usar créditos: (a) nos modelos oficiais do DeTars, com cobrança por solicitação conforme os tokens consumidos pelo modelo e custo de cada solicitação exibido no aplicativo; e (b) em outros recursos e serviços pagos com preço em créditos, como tarefas de preço fixo ou pacotes de entregas, quando disponíveis.",
          "Os recursos com preço em créditos são cobrados conforme a tarifa indicada para cada recurso no aplicativo. O preço pode ser fixo ou depender do trabalho realizado. Neste último caso, o valor final talvez só seja conhecido ao término da tarefa.",
          "Em geral, os créditos usados não são devolvidos, mesmo que o resultado não atenda às suas expectativas ou você mude o escopo da tarefa. Podemos devolver créditos a nosso critério, por exemplo, se a tarefa falhar por um problema nosso.",
          "Podemos alterar a qualquer momento e a nosso critério os pacotes de créditos, os preços, os modelos oficiais e suas tarifas, bem como os recursos com preço em créditos e seus valores. As mudanças nunca se aplicam a solicitações ou tarefas já concluídas.",
          "Os créditos só podem ser usados nos Serviços.",
          "Os créditos não são dinheiro. Não têm valor em espécie e não podem ser sacados, transferidos, revendidos ou trocados. São vinculados à sua conta DeTars.",
          "Se houver prazo de validade, ele será informado na compra. Podemos alterar as regras dos créditos a nosso critério, sem reduzir a validade dos créditos já comprados."
        )] },
        { h2: "5. Pagamentos", id: "payments", blocks: [list(
          "O Paddle.com é o vendedor responsável pela transação (Merchant of Record) e revendedor em todas as compras. O Paddle processa o pagamento e cuida dos impostos sobre vendas, do IVA, das faturas e dos reembolsos.",
          `Além destes Termos, aplicam-se a cada compra os ${buyerTerms}.`,
          "Os preços são em dólares americanos e incluem o imposto sobre vendas ou o IVA aplicável, calculado pelo Paddle na hora do pagamento.",
          "As compras começam no aplicativo DeTars, que abre a página de pagamento do Paddle. Nunca vemos nem armazenamos o número completo do seu cartão.",
          "Podemos limitar as compras, por exemplo, em contas novas ou para prevenir fraudes.",
          "Podemos recusar ou cancelar qualquer pedido a nosso critério, por exemplo, se houver suspeita de fraude. Se cancelarmos um pedido antes de entregar o que você comprou, o pagamento será reembolsado."
        )] },
        { h2: "6. Reembolsos e estornos", id: "refunds", blocks: [
          p(`Todas as compras são definitivas e não reembolsáveis, salvo quando a lei ou os ${buyerTerms} exigirem o contrário. Podemos conceder reembolsos a nosso critério. Consulte nossa ${refund}.`),
          p("Se um pagamento for estornado ou revertido de outra forma, removeremos os créditos correspondentes da sua conta e poderemos suspender a conta e contestar o estorno.")
        ] },
        { h2: "7. Uso aceitável", id: "acceptable-use", intro: "Você não pode realizar nem tentar realizar nenhuma das seguintes ações:", blocks: [list(
          "usar os Serviços para criar, armazenar ou compartilhar conteúdo ilegal ou praticar qualquer atividade ilícita;",
          "gravar, transcrever ou analisar conversas de outras pessoas sem o aviso ou consentimento exigido por lei;",
          "clonar ou imitar a voz de alguém sem permissão ou apresentar uma fala sintética como algo que a pessoa realmente disse;",
          "revender ou compartilhar o acesso aos modelos oficiais, à nossa API ou à sua conta (usar os Resultados no seu trabalho ou para clientes não constitui revenda de acesso);",
          "burlar limites de frequência, de compras ou quaisquer outros limites dos Serviços;",
          "atacar, sondar, sobrecarregar ou interromper os Serviços ou interferir no uso por outras pessoas;",
          "fazer engenharia reversa do serviço de modelos oficiais ou burlar suas medidas de segurança ou autenticação;",
          "usar o serviço de modelos oficiais para desenvolver modelos de IA que concorram com os oficiais;",
          "usar os Serviços em violação das políticas de uso dos provedores dos modelos oficiais."
        )] },
        { h2: "8. Entradas e Resultados", id: "content", blocks: [
          p("Nestes Termos, “Entradas” são os prompts e demais conteúdos que você envia pelos Serviços, e “Resultados” são os conteúdos gerados em resposta."),
          list(
            "Você mantém os direitos que tiver sobre suas Entradas. Você nos autoriza a tratá-las e transmiti-las conforme necessário para prestar os Serviços, por exemplo, encaminhando-as ao provedor do modelo que gera a resposta.",
            "Na relação entre você e o DeTars, cedemos a você todos os direitos, títulos e interesses que possamos ter sobre os Resultados.",
            "Você é responsável por ter todos os direitos necessários sobre as Entradas e pelo uso que fizer dos Resultados.",
            "Os Resultados podem não ser exclusivos. Outros usuários podem receber Resultados semelhantes ou idênticos, aos quais seus direitos não se estendem."
          )
        ] },
        { h2: "9. Comentários", blocks: [p("Se você nos enviar comentários ou sugestões sobre os Serviços, poderemos usá-los livremente para qualquer finalidade, sem obrigação de qualquer espécie nem pagamento de remuneração a você.")] },
        { h2: "10. Serviços de terceiros", blocks: [p("Os Serviços interagem com serviços de terceiros, como o OpenRouter e os provedores dos modelos oficiais, aplicativos de mensagens como o Telegram e os provedores que você usa com suas próprias chaves de API. O uso desses serviços é regido pelos termos e políticas de cada um. Não nos responsabilizamos por serviços de terceiros, sua disponibilidade ou seu conteúdo.")] },
        { h2: "11. Resultados da IA e ações do agente", blocks: [
          p("Modelos de IA cometem erros. Os Resultados podem ser imprecisos, incompletos ou desatualizados. O uso que você faz deles é de sua exclusiva responsabilidade. Verifique por conta própria as informações importantes antes de se basear nelas."),
          p("O DeTars pode agir no seu computador. Conforme as permissões concedidas, pode ler, criar, alterar ou excluir arquivos, executar comandos e enviar mensagens ou dados a outros aplicativos e serviços. Você decide o que ele pode acessar e é responsável por revisar ações importantes e manter cópias de segurança dos dados relevantes para você. Na medida permitida por lei, o DeTars não responde por perdas ou danos decorrentes de ações realizadas dentro das permissões concedidas."),
          p("O Pack de ações fornece apenas informações e registros e não constitui aconselhamento de investimento. O Pack de animais de estimação não faz diagnósticos nem substitui um médico-veterinário habilitado.")
        ] },
        { h2: "12. Privacidade", blocks: [p(`Nossa ${privacy} explica como coletamos, usamos e compartilhamos dados pessoais em relação aos Serviços.`)] },
        { h2: "13. Alterações nos Serviços", blocks: [p("Podemos modificar, suspender ou descontinuar qualquer parte dos Serviços, incluindo recursos, Packs, modelos oficiais e suas tarifas, a qualquer momento e a nosso critério.")] },
        { h2: "14. Suspensão e encerramento", id: "suspension", blocks: [
          p("Podemos suspender ou encerrar seu acesso a todos ou parte dos Serviços a qualquer momento, com ou sem aviso prévio, se entendermos que você violou estes Termos ou as políticas de uso dos provedores dos modelos oficiais; em casos de fraude, abuso ou estorno; quando necessário para cumprir a lei; ou para proteger os Serviços ou outros usuários."),
          p("Se encerrarmos sua conta por violação destes Termos, você perderá os créditos não usados, na medida permitida por lei."),
          p(`Você pode parar de usar os Serviços a qualquer momento. Para excluir sua conta, envie um e-mail para ${mailto}.`),
          p("As disposições que, por natureza, devam continuar em vigor após o encerramento permanecerão vigentes, inclusive as relativas a reembolsos, Entradas e Resultados, exclusão de garantias, limitação de responsabilidade, indenização e lei aplicável.")
        ] },
        { h2: "15. Exclusão de garantias", id: "disclaimer", blocks: [p("<b>Na máxima medida permitida por lei, os Serviços e todos os Resultados são fornecidos no estado em que se encontram e conforme a disponibilidade, sem garantias de qualquer tipo, expressas, implícitas ou legais. O DeTars exclui todas as garantias, inclusive as de comercialização, adequação a uma finalidade específica, não violação de direitos e exatidão, e não garante que os Serviços funcionarão sem interrupções ou erros.</b>")] },
        { h2: "16. Limitação de responsabilidade", id: "liability", blocks: [
          p("<b>Na máxima medida permitida por lei, em nenhuma hipótese o DeTars responderá por danos indiretos, incidentais, especiais, consequenciais ou punitivos, nem por perda de lucros, dados ou fundo de comércio, decorrentes dos Serviços ou destes Termos ou relacionados a eles, independentemente da causa ou do fundamento da responsabilidade, mesmo que o DeTars tenha sido avisado da possibilidade desses danos.</b>"),
          p("<b>Na máxima medida permitida por lei, a responsabilidade total acumulada do DeTars por todas as reclamações decorrentes dos Serviços ou destes Termos ou relacionadas a eles não excederá o maior entre (A) os valores que você pagou pelos Serviços, inclusive por meio do Paddle, nos seis meses anteriores ao fato que deu origem à reclamação e (B) US$ 100.</b>"),
          p("Nada nestes Termos exclui ou limita responsabilidades que a lei não permita excluir ou limitar, nem priva você dos direitos de consumidor previstos na legislação do seu país de residência.")
        ] },
        { h2: "17. Indenização", blocks: [p("Na medida permitida por lei, você indenizará e manterá o DeTars isento de quaisquer reclamações, perdas, responsabilidades, danos, custos e despesas (incluindo honorários advocatícios razoáveis) decorrentes de ou relacionados ao seu descumprimento destes Termos, ao uso indevido dos Serviços, às suas Entradas ou à violação de leis ou direitos de terceiros por você.")] },
        { h2: "18. Lei aplicável e litígios", id: "governing-law", blocks: [
          p("Estes Termos e quaisquer litígios ou reclamações decorrentes deles ou dos Serviços ou relacionados a eles são regidos pelas leis de Singapura, sem considerar suas normas de conflito de leis. Esses litígios ou reclamações serão resolvidos por arbitragem em Singapura, administrada pelo Centro Internacional de Arbitragem de Singapura (SIAC) de acordo com o regulamento em vigor no início da arbitragem. O idioma será o inglês e a sentença arbitral será definitiva. O DeTars ainda poderá requerer medidas liminares ou outras tutelas provisórias perante qualquer tribunal competente para impedir violações de sua propriedade intelectual."),
          p(`Antes de apresentar uma reclamação, você concorda em entrar em contato pelo e-mail ${mailto} e tentar resolver o litígio informalmente durante 30 dias.`),
          p("Se você for consumidor, esta seção não retira a proteção das normas obrigatórias do seu país de residência nem o direito de recorrer aos tribunais desse país quando a lei lhe conceder esse direito.")
        ] },
        { h2: "19. Força maior", blocks: [p("Não respondemos por atrasos ou descumprimentos causados por eventos fora do nosso controle razoável, incluindo desastres naturais, epidemias, guerras, terrorismo, distúrbios civis, conflitos trabalhistas, atos governamentais, ataques cibernéticos e falhas da internet, de serviços públicos ou de provedores de hospedagem ou modelos.")] },
        { h2: "20. Disposições gerais", blocks: [list(
          `<b>Acordo integral.</b> Estes Termos, nossa ${privacy}, nossa ${refund}, o contrato de licença incluído no aplicativo e, para compras, os ${buyerTerms} constituem a totalidade do acordo entre você e o DeTars sobre os Serviços.`,
          "<b>Independência das disposições.</b> Se alguma disposição for considerada inválida ou inexequível, será aplicada na máxima medida permitida e as demais permanecerão em pleno vigor e efeito.",
          "<b>Não renúncia.</b> Deixar de exigir o cumprimento de uma disposição não implica renunciar ao direito de exigi-lo depois.",
          "<b>Cessão.</b> Podemos ceder ou transferir estes Termos, no todo ou em parte, sem seu consentimento. Você não pode cedê-los ou transferi-los sem nosso consentimento prévio por escrito.",
          "<b>Idioma.</b> Estes Termos foram redigidos em inglês. Em caso de divergência entre uma tradução e a versão em inglês, prevalece a versão em inglês."
        )] },
        { h2: "21. Alterações nestes Termos", blocks: [p("Podemos revisar estes Termos periodicamente, a nosso critério. Publicaremos a versão revisada nesta página e atualizaremos a data no topo. Se a alteração for significativa, avisaremos você por meios razoáveis, como e-mail ou notificação no aplicativo. Ao continuar usando os Serviços após a entrada em vigor dos Termos revisados, você os aceita.")] },
        { h2: "22. Contato", blocks: [p(`Envie suas dúvidas sobre estes Termos para ${mailto}.`)] }
      ]
    },
    privacy: privacyPtBr(href),
    refund: {
      title: "Política de Reembolso | DeTars",
      description: "As compras no DeTars são definitivas e não reembolsáveis, salvo quando a lei ou os Termos do Comprador do Paddle exigirem o contrário. Podemos conceder reembolsos a nosso critério.",
      kicker: "Informações legais", h1: "Política de Reembolso", doc: true, updated, notice: notice("/refund"),
      answer: `Todas as compras são definitivas e não reembolsáveis, salvo quando a lei ou os Termos do Comprador do Paddle exigirem o contrário. Se algo deu errado, escreva para ${mailto} com o e-mail da conta e o ID do pedido. Podemos conceder um reembolso a nosso critério.`,
      sections: [
        { h2: "1. Regra geral", blocks: [p(`Todas as compras, incluindo pacotes de créditos, assinaturas de Packs e compras únicas, são definitivas e não reembolsáveis, salvo quando a lei ou os ${buyerTerms} exigirem o contrário. Cancelar uma assinatura impede novas renovações, mas não dá direito a reembolso do período de cobrança em curso.`)] },
        { h2: "2. Reembolsos a nosso critério", blocks: [p("Em outros casos, podemos conceder reembolsos ou devolver créditos a nosso critério. Isso não nos obriga a agir da mesma forma em nenhum outro caso.")] },
        { h2: "3. Como solicitar um reembolso", blocks: [p(`Escreva para ${mailto} e informe o e-mail da sua conta DeTars e o ID do pedido ou envie o recibo do Paddle. Você também pode falar diretamente com o Paddle pelo link no e-mail do recibo.`)] },
        { h2: "4. Como funciona o reembolso", blocks: [p("O Paddle, vendedor responsável pela transação, processa os reembolsos aprovados pelo método de pagamento original. Os créditos ou a compra reembolsada são removidos da sua conta. O prazo para receber o dinheiro depende do banco ou do emissor do cartão.")] },
        { h2: "5. Estornos", blocks: [p("Se tiver algum problema com uma compra, fale conosco antes de contestar o pagamento no banco ou com o emissor do cartão. Se um pagamento for estornado ou revertido de outra forma, removeremos da sua conta os créditos ou a compra correspondente e poderemos suspender a conta e contestar o estorno.")] },
        { h2: "6. Seus direitos legais", blocks: [p(`Esta política não afeta seus direitos de consumidor previstos na legislação do país onde você mora. Nossos ${terms} regem suas compras de modo geral.`)] },
        { h2: "7. Contato", blocks: [p(`Envie suas dúvidas sobre esta política para ${mailto}. Inclua o ID do pedido para localizarmos a compra.`)] }
      ]
    }
  };
}
