# LP M VGran Marmoraria

Landing page da **VGran Rochas e Superfícies** (Umuarama/PR), cliente QH4 Growth.
Produto: High Ticket Stones + Social Media Orbia Plano 1. Contrato de 25/11/2026 a 25/05/2027.

## Estrutura

```
index.html            LP principal
obrigado.html         Página de obrigado (usada quando houver webhook do Apps Script)
404.html              Página de erro personalizada
robots.txt            Libera tudo, bloqueia obrigado.html
sitemap.xml           URL principal + imagem OG
site.webmanifest      Ícones e cores
vercel.json           Cache longo em /assets e headers de segurança
apple-touch-icon.png
assets/css/style.css
assets/js/tracking.js Configuração (WhatsApp, webhook, rótulos) + dataLayer
assets/js/main.js     Animações, galeria, FAQ, formulário
assets/img/           Fotos reais do cliente (webp + jpg), logo, favicons, OG
assets/video/         Vídeo da escolha da chapa (1280px, sem áudio, 2,5 MB)
TRACKING-QH4.md       Onde colar GTM, Pixel e conversões
```

## Como publicar na Vercel

1. Descompacte o zip e suba a pasta num repositório (ou arraste a pasta em vercel.com/new).
2. Framework preset: **Other**. Sem build command, output directory = raiz.
3. Depois do deploy, adicione o domínio `vgran.com.br` em Settings > Domains e aponte o DNS no GoDaddy.

## Pendências antes de publicar

- [ ] **GTM / Pixel / Google Ads**: colar nos slots `[QH4 SLOT n]` (ver TRACKING-QH4.md).
- [ ] **Domínio**: canonical, OG, sitemap e robots já apontam para `https://vgran.com.br/`. Se mudar, trocar nesses 4 lugares.
- [ ] **WhatsApp**: está o número do briefing para leads de anúncio, **(44) 99944-0146**. Os contatos do contrato são outros (Franciellen 99915-8043, Vinícius 99942-3172). Confirmar antes de subir. Muda em uma linha no `tracking.js`.
- [ ] **Endereço**: não publiquei. O único endereço do briefing (Av. Tiradentes, 1705, Jd. Paraíso) veio nos dados de contratação do domínio, em nome do Vinícius. Confirmar se é a sede antes de colocar no rodapé e no JSON-LD.
- [ ] **Faixa de materiais**: os nomes (Taj Mahal, Panda White, Bronzite etc.) vieram da lista de buscas do briefing. Confirmar com a Franciellen que todos são trabalhados.
- [ ] **@ da QH4 no rodapé**: `instagram.com/qh4growth`. Confirmar.
- [ ] **Segurança**: o briefing tem login e senha do GoDaddy em texto aberto. Vale pedir para o cliente trocar a senha depois que a QH4 configurar o domínio.

## Fonte do conteúdo

Tudo veio do briefing (formulário + resumo do contrato), sem dados inventados:
6 anos de mercado, atendimento consultivo, rochas naturais sempre impermeabilizadas, acompanhamento até a instalação, cidades atendidas, horário, lista de serviços, destaques (bancadas de cozinha, ilhas e painéis), perguntas frequentes do atendimento, público de alto padrão e parceria com arquitetos.
Não há depoimentos escritos: a seção de prova leva ao perfil do Google (link do briefing).
Briefing pediu fundo **claro** e paleta **cinza e dourado**; sem fonte definida, então Poppins (títulos) + Inter (corpo).

## Seções

Hero com carrossel de 5 projetos (Ken Burns + legenda + barras de progresso) e veio dourado desenhado na entrada, faixa de materiais em movimento, intro com contador de 6 anos, 3 destaques com revelação lateral e parallax, atendimento consultivo com vídeo real da escolha da chapa e 4 passos, galeria horizontal presa ao scroll (no celular vira carrossel com arraste) + lightbox, detalhes de acabamento, lista de serviços, estrutura, Google + arquitetos, FAQ, formulário, rodapé, WhatsApp flutuante.

## Formulário

Botão nasce desabilitado e libera só com todos os campos obrigatórios válidos.
- Sem webhook (padrão atual): monta a mensagem com todos os campos e abre direto no WhatsApp.
- Com webhook do Apps Script (`webhook` no `tracking.js`): envia para a planilha, abre `obrigado.html`, que redireciona ao WhatsApp com "Olá, acabei de preencher o formulário no site. Aguardo mais informações."

## Eventos de rastreamento (dataLayer)

| Evento | Quando | Parâmetros |
|---|---|---|
| `whatsapp_click` | Qualquer botão de WhatsApp | `wa_local` (hero, dest_bancadas, dest_ilhas, dest_paineis, atendimento, servicos, estrutura, arquitetos, faq, rodape, flutuante, obrigado) |
| `form_start` | Primeira interação no formulário | |
| `generate_lead` | Envio do formulário | `cidade`, `ambiente`, `fase` |
| `thank_you_view` | Abertura da obrigado.html | |
| `cta_click` | CTAs de orçamento, Google e Instagram | `cta` |
| `faq_open` | Pergunta aberta | `pergunta` |

Script do IVO (Funil do LIA & IVO) instalado na index e na obrigado com `data-lp="lp-vgran-marmoraria"`.

## Checklist de SEO

- [x] Title e meta description com nicho + cidades
- [x] H1 com "Marmoraria" e "perto de você"
- [x] Open Graph completo + Twitter Card (imagem 1200x630)
- [x] Canonical
- [x] JSON-LD HomeAndConstructionBusiness (cidades, horário, CNPJ, Instagram) + FAQPage
- [x] robots.txt, sitemap.xml, site.webmanifest
- [x] width/height em todas as imagens, lazy load fora da primeira dobra, preload do hero (desktop e mobile)
- [x] Imagens em webp com fallback jpg
- [x] Página de obrigado (noindex) e 404 personalizada
- [x] vercel.json
- [x] Acessibilidade: foco visível, pular para o conteúdo, `prefers-reduced-motion` respeitado
