/* ==================================================================
   [QH4 SLOT 7] CONFIGURAÇÃO DA LP VGRAN
   Tudo que muda de cliente para cliente fica aqui.
   ================================================================== */
window.QH4_CONFIG = {
  cliente: 'M VGran Marmoraria',
  lp: 'lp-vgran-marmoraria',

  // WhatsApp que recebe os leads dos anúncios (briefing): (44) 99944-0146
  whatsapp: '5544999440146',
  mensagemPadrao: 'Olá! Vim pelo site da VGran e gostaria de um orçamento.',

  // Webhook do Google Apps Script (opcional).
  // Vazio: o formulário monta a mensagem completa e abre direto no WhatsApp.
  // Preenchido: envia os dados para a planilha, abre obrigado.html e de lá redireciona ao WhatsApp.
  webhook: '',
  mensagemPosForm: 'Olá, acabei de preencher o formulário no site. Aguardo mais informações.',

  // Rótulos de conversão (use no GTM como variáveis de dataLayer, se quiser)
  conversoes: {
    whatsapp: 'whatsapp_click',
    inicioForm: 'form_start',
    lead: 'generate_lead',
    obrigado: 'thank_you_view'
  }
};

window.dataLayer = window.dataLayer || [];
window.qh4Track = function (evento, dados) {
  try {
    window.dataLayer.push(Object.assign({ event: evento, lp: window.QH4_CONFIG.lp }, dados || {}));
  } catch (e) { /* sem rastreamento, segue o fluxo */ }
};
window.qh4WaLink = function (msg) {
  return 'https://wa.me/' + window.QH4_CONFIG.whatsapp + '?text=' + encodeURIComponent(msg || window.QH4_CONFIG.mensagemPadrao);
};
