/* ============================================================
   Natal Encantado — páginas legais
   ============================================================ */
"use strict";

const LEGAL_UPDATED = "12 de dezembro de 2026";

const LEGAL_CONTACT = (() => {
  const c = typeof CONFIG !== "undefined" ? CONFIG : {};
  const digits = String(c.whatsapp || "").replace(/\D/g, "");
  const local = digits.startsWith("55") ? digits.slice(2) : digits;
  const wa = local.length >= 10
    ? `(${local.slice(0, 2)}) ${local.length > 10 ? local.slice(2, 7) + "-" + local.slice(7) : local.slice(2, 6) + "-" + local.slice(6)}`
    : digits;
  return {
    email: c.email || "contato@natalencantado.com.br",
    whatsapp: wa,
    legalName: String(c.legalName || "").trim(),
    cnpj: String(c.cnpj || "").trim(),
    address: String(c.companyAddress || "").trim(),
  };
})();

const LEGAL_PAGES = {
  /* ---------------- privacidade ---------------- */
  privacidade: {
    title: "Política de Privacidade",
    kicker: "Privacidade e LGPD",
    body: () => `
      <p>Esta política explica como o Natal Encantado trata os dados pessoais de quem visita ou compra na loja, conforme a Lei nº 13.709/2018 (LGPD).</p>

      <h2>1. Quem é o controlador</h2>
      <p>O Natal Encantado é o controlador dos dados tratados neste site. Para assuntos de privacidade, fale com a gente em <a href="mailto:${LEGAL_CONTACT.email}">${LEGAL_CONTACT.email}</a> ou pelo WhatsApp ${LEGAL_CONTACT.whatsapp}.</p>

      <h2>2. Quais dados tratamos</h2>
      <ul>
        <li><b>Dados de pedido:</b> nome, e-mail, telefone, endereço e itens escolhidos, informados por você no checkout.</li>
        <li><b>Mensagens:</b> conteúdo enviado por WhatsApp ou e-mail para atendimento.</li>
        <li><b>Preferências no navegador:</b> sacola, favoritos, produtos vistos e escolha do aviso de cookies.</li>
        <li><b>Dados técnicos:</b> endereço IP e registros de acesso do servidor de hospedagem, tratados pelo provedor do serviço.</li>
      </ul>
      <p>Não pedimos CPF no site, não criamos conta e não armazenamos dados completos de cartão de crédito.</p>

      <h2>3. Para que usamos</h2>
      <ul>
        <li>Processar e entregar pedidos, emitir comprovantes e prestar atendimento.</li>
        <li>Responder dúvidas, trocas e pedidos de reembolso.</li>
        <li>Cumprir obrigações legais, fiscais e regulatórias.</li>
        <li>Prevenir fraudes e manter a segurança da loja.</li>
      </ul>

      <h2>4. Bases legais</h2>
      <p>Tratamos dados com base na execução do contrato ou procedimentos preliminares (art. 7º, V), no cumprimento de obrigação legal (art. 7º, II), no consentimento quando necessário (art. 7º, I) e no legítimo interesse para segurança e prevenção de fraudes (art. 7º, IX).</p>

      <h2>5. Com quem compartilhamos</h2>
      <ul>
        <li><b>WhatsApp / Meta:</b> quando você envia o pedido ou fala com a loja pelo aplicativo.</li>
        <li><b>Instituições de pagamento:</b> processam o PIX ou o cartão habilitado pela loja.</li>
        <li><b>Transportadoras e Correios:</b> para entregar o pedido.</li>
        <li><b>Hospedagem (GitHub Pages):</b> serve o site e registra acessos técnicos.</li>
        <li><b>ViaCEP:</b> consulta o endereço quando você digita um CEP no checkout.</li>
      </ul>
      <p>Não vendemos dados pessoais e não usamos os dados para publicidade de terceiros.</p>

      <h2>6. Armazenamento no seu navegador</h2>
      <p>A sacola, os favoritos, os produtos vistos e a escolha do aviso de cookies ficam no <code>localStorage</code> do seu navegador. Você pode apagar esses dados a qualquer momento nas configurações do navegador. Detalhes na <a href="#/cookies">Política de Cookies</a>.</p>

      <h2>7. Transferência internacional</h2>
      <p>Alguns prestadores (como Meta/WhatsApp e a hospedagem) podem processar dados fora do Brasil. Nesses casos, buscamos contratos e salvaguardas adequadas conforme a LGPD.</p>

      <h2>8. Por quanto tempo guardamos</h2>
      <p>Dados de pedidos ficam guardados pelo prazo necessário ao atendimento, à troca e às obrigações fiscais. Mensagens de atendimento são mantidas enquanto forem úteis e depois excluídas ou anonimizadas.</p>

      <h2>9. Seus direitos</h2>
      <p>Você pode pedir confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade quando aplicável, informação sobre compartilhamento e revogação de consentimento. Escreva para <a href="mailto:${LEGAL_CONTACT.email}">${LEGAL_CONTACT.email}</a>. Responderemos nos prazos da LGPD.</p>

      <h2>10. Segurança</h2>
      <p>Adotamos medidas técnicas e organizacionais razoáveis para proteger os dados. Nenhum sistema é totalmente imune a incidentes; havendo incidente relevante, comunicaremos você e a ANPD conforme a lei.</p>

      <h2>11. Crianças e adolescentes</h2>
      <p>A loja não é direcionada a menores de 18 anos. Compras devem ser feitas por adultos ou com responsável.</p>

      <h2>12. Alterações</h2>
      <p>Podemos atualizar esta política. A versão vigente fica sempre nesta página, com a data de atualização no topo.</p>

      <h2>13. Contato</h2>
      <p>Encarregado de dados (DPO): atendimento pelo e-mail <a href="mailto:${LEGAL_CONTACT.email}">${LEGAL_CONTACT.email}</a>, com o assunto "Privacidade".</p>
    `,
  },

  /* ---------------- termos ---------------- */
  termos: {
    title: "Termos de Uso",
    kicker: "Regras da loja",
    body: () => `
      <p>Ao navegar ou comprar no Natal Encantado, você concorda com estes termos. Leia com atenção.</p>

      <h2>1. Sobre a loja</h2>
      <p>O Natal Encantado é uma loja virtual de decoração e presentes de Natal. O atendimento é feito pelo WhatsApp ${LEGAL_CONTACT.whatsapp} e pelo e-mail <a href="mailto:${LEGAL_CONTACT.email}">${LEGAL_CONTACT.email}</a>.</p>

      <h2>2. Produtos e preços</h2>
      <ul>
        <li>As imagens são ilustrativas e podem variar em tom, embalagem ou detalhes do lote.</li>
        <li>Preços em reais (BRL), com impostos inclusos. Frete e descontos aparecem no resumo antes da finalização.</li>
        <li>Preços e estoque podem mudar sem aviso; o pedido vale após a confirmação da loja.</li>
        <li>Promoções têm prazo e podem acabar antes do previsto, conforme disponibilidade.</li>
      </ul>

      <h2>3. Pedido e pagamento</h2>
      <ul>
        <li>O pedido é montado no site e finalizado pelo WhatsApp ou pelo PIX exibido no checkout.</li>
        <li>Pagamentos no cartão dependem do gateway habilitado pela loja.</li>
        <li>O pedido só é separado para envio após a confirmação do pagamento.</li>
        <li>O código PIX é gerado para o valor do carrinho e deve ser pago dentro do prazo informado.</li>
      </ul>

      <h2>4. Entrega</h2>
      <p>Enviamos para todo o Brasil por Correios ou transportadora. O prazo começa após a confirmação do pagamento e é informado no atendimento, podendo variar por região, feriados e greves. O frete é grátis em compras acima de R$ 199.</p>

      <h2>5. Trocas, devoluções e reembolso</h2>
      <p>Veja a <a href="#/reembolso">Política de Reembolso e Trocas</a>. O direito de arrependimento de 7 dias é garantido pelo Código de Defesa do Consumidor.</p>

      <h2>6. Uso do site</h2>
      <ul>
        <li>Não use o site para fraude, spam, scraping abusivo, tentativa de invasão ou violação de direitos.</li>
        <li>Você é responsável pela veracidade dos dados informados no pedido.</li>
        <li>O site pode ficar indisponível para manutenção; faremos o possível para avisar.</li>
      </ul>

      <h2>7. Propriedade intelectual</h2>
      <p>Marca, textos, layout, fotos e código são protegidos. É permitido compartilhar o link da loja; não é permitido copiar o conteúdo para uso comercial sem autorização.</p>

      <h2>8. Responsabilidade</h2>
      <p>Respondemos por vícios e danos conforme o CDC. Não respondemos por uso indevido dos produtos, como instalação elétrica inadequada de pisca-piscas. Em compras de consumidor, aplicam-se as regras de responsabilidade da lei brasileira.</p>

      <h2>9. Privacidade</h2>
      <p>O tratamento de dados segue a <a href="#/privacidade">Política de Privacidade</a> e a <a href="#/cookies">Política de Cookies</a>.</p>

      <h2>10. Lei aplicável e foro</h2>
      <p>Aplicam-se as leis brasileiras. Para consumidores, fica eleito o foro do domicílio do consumidor, conforme o CDC.</p>

      <h2>11. Contato</h2>
      <p>Dúvidas sobre estes termos: <a href="mailto:${LEGAL_CONTACT.email}">${LEGAL_CONTACT.email}</a> ou WhatsApp ${LEGAL_CONTACT.whatsapp}.</p>
    `,
  },

  /* ---------------- cookies ---------------- */
  cookies: {
    title: "Política de Cookies",
    kicker: "O que fica no seu navegador",
    body: () => `
      <p>O Natal Encantado não usa cookies de publicidade, rastreamento ou análise. O que guardamos é armazenamento local essencial para a loja funcionar.</p>

      <h2>1. O que guardamos</h2>
      <table class="legal-table">
        <tr><th>Chave</th><th>Para que serve</th><th>Duração</th></tr>
        <tr><td><code>natal-cart</code></td><td>Sua sacola de compras</td><td>Até você apagar</td></tr>
        <tr><td><code>natal-wish</code></td><td>Seus favoritos</td><td>Até você apagar</td></tr>
        <tr><td><code>natal-viewed</code></td><td>Produtos vistos recentemente</td><td>Até você apagar</td></tr>
        <tr><td><code>natal-cookie-consent</code></td><td>Sua escolha no aviso de cookies</td><td>Até você apagar</td></tr>
      </table>
      <p>Esses dados ficam no seu aparelho e não são enviados para servidores da loja.</p>

      <h2>2. Recursos de terceiros</h2>
      <ul>
        <li><b>ViaCEP:</b> consulta o endereço quando você digita o CEP no checkout.</li>
        <li><b>WhatsApp / Meta:</b> abre o aplicativo ou site quando você clica em um botão de atendimento ou envio de pedido.</li>
        <li><b>GitHub Pages:</b> hospeda o site e registra acessos técnicos do servidor.</li>
      </ul>
      <p>As fontes tipográficas são servidas pelo próprio site, sem conexão com o Google Fonts.</p>

      <h2>3. Como gerenciar</h2>
      <p>Você pode limpar cookies e armazenamento local nas configurações do navegador (Chrome, Safari, Firefox, Edge). Limpar a sacola remove os itens salvos.</p>
      <p><button class="link-clear" type="button" data-cookie-reset>Reabrir o aviso de cookies</button></p>

      <h2>4. Aviso de cookies</h2>
      <p>O aviso aparece na primeira visita e registra sua escolha no navegador. Como não há cookies opcionais, "Entendi" e "Só o essencial" mantêm apenas o armazenamento necessário.</p>

      <h2>5. Contato</h2>
      <p>Dúvidas: <a href="mailto:${LEGAL_CONTACT.email}">${LEGAL_CONTACT.email}</a>.</p>
    `,
  },

  /* ---------------- reembolso ---------------- */
  reembolso: {
    title: "Política de Reembolso e Trocas",
    kicker: "Compra com tranquilidade",
    body: () => `
      <p>Queremos que você receba o Natal em ordem. Esta política segue o Código de Defesa do Consumidor (CDC).</p>

      <h2>1. Direito de arrependimento (7 dias)</h2>
      <p>Em compras feitas fora do estabelecimento (site, WhatsApp), você pode desistir em até <b>7 dias corridos</b> a contar do recebimento, sem justificar o motivo (art. 49 do CDC). Devolvemos o valor pago, incluindo o frete, pelo mesmo meio de pagamento.</p>

      <h2>2. Troca ou devolução por defeito (30 dias)</h2>
      <p>Produto com defeito de fabricação pode ser trocado ou devolvido em até <b>30 dias</b> após o recebimento. Nesse caso, a loja custeia o envio da devolução.</p>

      <h2>3. Troca por tamanho ou erro na escolha</h2>
      <p>Com a peça sem uso, na embalagem original e dentro de 30 dias, podemos trocar por outro item do catálogo, conforme estoque. O custo de postagem fica por conta do cliente.</p>

      <h2>4. Como pedir</h2>
      <ol>
        <li>Fale pelo WhatsApp ${LEGAL_CONTACT.whatsapp} ou pelo e-mail <a href="mailto:${LEGAL_CONTACT.email}">${LEGAL_CONTACT.email}</a>.</li>
        <li>Informe o número do pedido e o motivo.</li>
        <li>Envie fotos do produto e da embalagem, se for defeito ou avaria.</li>
        <li>Combinamos a forma de postagem e o endereço de retorno.</li>
      </ol>

      <h2>5. Prazos de estorno</h2>
      <ul>
        <li><b>PIX:</b> em até 10 dias úteis após o recebimento e a conferência do produto, na chave informada por você.</li>
        <li><b>Cartão:</b> o estorno aparece na fatura conforme o prazo da operadora, quando o gateway estiver habilitado.</li>
      </ul>

      <h2>6. O que não aceitamos</h2>
      <ul>
        <li>Produto usado, danificado por mau uso ou sem embalagem, salvo defeito de fabricação.</li>
        <li>Pedido sem número ou sem identificação do comprador.</li>
        <li>Itens personalizados, quando houver, salvo defeito.</li>
      </ul>

      <h2>7. Pedido extraviado ou avariado</h2>
      <p>Avise a loja. Rastreamos com a transportadora e, confirmado o extravio ou a avaria, enviamos outro produto ou reembolsamos integralmente.</p>

      <h2>8. Contato</h2>
      <p>WhatsApp ${LEGAL_CONTACT.whatsapp} · <a href="mailto:${LEGAL_CONTACT.email}">${LEGAL_CONTACT.email}</a></p>
    `,
  },

  /* ---------------- acessibilidade ---------------- */
  acessibilidade: {
    title: "Acessibilidade",
    kicker: "Loja para todo mundo",
    body: () => `
      <p>O Natal Encantado busca seguir as diretrizes WCAG 2.1 nível AA para que a loja funcione com leitor de tela, teclado e diferentes níveis de contraste.</p>

      <h2>O que já está implementado</h2>
      <ul>
        <li>Estrutura semântica com marcos, títulos e listas.</li>
        <li>Navegação por teclado, foco visível e link "Pular para o conteúdo".</li>
        <li>Textos alternativos nas imagens de produto e rótulos ARIA nos botões de ícone.</li>
        <li>Contraste de cor revisado para textos e botões principais.</li>
        <li>Respeito a "reduzir movimento": neve e animações desligam com a preferência do sistema.</li>
        <li>Formulários com rótulos, mensagens de erro e máscaras.</li>
        <li>Layout responsivo para celular, tablet e computador.</li>
      </ul>

      <h2>Limitações conhecidas</h2>
      <p>É uma loja em evolução. Algumas telas (sacola e checkout) são painéis sobrepostos e ainda podem ter arestas de foco em leitores antigos. Se algo travar para você, avise que corrigimos.</p>

      <h2>Contraste de cor</h2>
      <p>Ajustamos os tons de dourado, texto secundário e botões verdes para ficarem legíveis sobre o fundo claro. Se você usar alto contraste do sistema, o layout continua funcional.</p>

      <h2>Encontrou uma barreira?</h2>
      <p>Fale com a gente: WhatsApp ${LEGAL_CONTACT.whatsapp} ou <a href="mailto:${LEGAL_CONTACT.email}">${LEGAL_CONTACT.email}</a>, com o assunto "Acessibilidade". Responderemos o mais rápido possível.</p>
    `,
  },

  /* ---------------- empresa ---------------- */
  empresa: {
    title: "Dados da Empresa",
    kicker: "Quem está por trás da loja",
    body: () => `
      <p>O Natal Encantado é uma loja virtual de decoração e presentes de Natal, com atendimento para todo o Brasil.</p>
      <table class="legal-table">
        <tr><th>Nome da loja</th><td>Natal Encantado</td></tr>
        <tr><th>Razão social</th><td>${LEGAL_CONTACT.legalName || "<em>a informar</em>"}</td></tr>
        <tr><th>CNPJ</th><td>${LEGAL_CONTACT.cnpj || "<em>a informar</em>"}</td></tr>
        <tr><th>Endereço</th><td>${LEGAL_CONTACT.address || "<em>a informar</em>"}</td></tr>
        <tr><th>E-mail</th><td><a href="mailto:${LEGAL_CONTACT.email}">${LEGAL_CONTACT.email}</a></td></tr>
        <tr><th>WhatsApp</th><td>${LEGAL_CONTACT.whatsapp}</td></tr>
        <tr><th>Atendimento</th><td>Segunda a sexta, 9h às 18h</td></tr>
        <tr><th>Pagamentos</th><td>PIX e combinação pelo WhatsApp</td></tr>
        <tr><th>Site</th><td>https://wzultrax.github.io/Natal-encantado/</td></tr>
      </table>
      <p>Para assuntos de privacidade, use o assunto "Privacidade". Para acessibilidade, "Acessibilidade".</p>
    `,
  },
};
