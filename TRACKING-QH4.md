# Rastreamento QH4 | LP M VGran Marmoraria

Os mesmos slots estão nas três páginas (index, obrigado e 404), em blocos de comentário grandes `[QH4 SLOT n]`.
É só procurar o número no arquivo e colar o código no lugar indicado.

| Slot | Onde | O que colar | Páginas |
|---|---|---|---|
| 1 | Topo do `<head>` | GTM (script) — **instalado: GTM-W5JQ4T3V** | todas |
| 2 | `<head>` | Verificações de domínio (Meta, Search Console) | todas |
| 3 | `<head>` | Meta Pixel direto, **só se não usar GTM** | todas |
| 4 | `<head>` | gtag do Google Ads / GA4 direto, **só se não usar GTM** | todas |
| 5 | Logo após `<body>` | GTM noscript — **instalado: GTM-W5JQ4T3V** | todas |
| 6 | Antes de `</body>` | Clarity, Hotjar, chat e outros | todas |
| 7 | `assets/js/tracking.js` | WhatsApp, webhook do Apps Script, rótulos de conversão | config única |
| 8 | `<head>` da obrigado.html | Evento de conversão direto (Ads/Pixel), se não usar GTM | obrigado |

## Configuração (slot 7)

```js
window.QH4_CONFIG = {
  whatsapp: '5544999440146',        // número que recebe os leads
  mensagemPadrao: 'Olá! Vim pelo site da VGran e gostaria de um orçamento.',
  webhook: '',                      // URL do Apps Script (opcional)
  mensagemPosForm: 'Olá, acabei de preencher o formulário no site. Aguardo mais informações.',
  conversoes: { whatsapp: 'whatsapp_click', inicioForm: 'form_start', lead: 'generate_lead', obrigado: 'thank_you_view' }
};
```

## Gatilhos sugeridos no GTM

- **Conversão WhatsApp**: Evento personalizado `whatsapp_click`. Variável de dataLayer `wa_local` para saber de qual botão veio.
- **Lead do formulário**: Evento personalizado `generate_lead` (dispara antes de abrir o WhatsApp, então funciona sem webhook).
- **Obrigado**: Evento personalizado `thank_you_view` (só ocorre se o webhook estiver preenchido).
- **Meta Pixel**: `Lead` em `generate_lead`, `Contact` em `whatsapp_click`.

## IVO

Já instalado antes do `</body>` da index e da obrigado (não na 404):

```html
<script src="https://app-validacao-lp-sapp-validacao-lp.vercel.app/api/t" data-lp="lp-vgran-marmoraria" defer></script>
```
