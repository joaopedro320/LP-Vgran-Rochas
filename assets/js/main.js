(function () {
  'use strict';
  var C = window.QH4_CONFIG;
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Entrada do hero */
  requestAnimationFrame(function () { document.body.classList.add('is-carregado'); });

  /* Links de WhatsApp */
  $$('.js-wa').forEach(function (a) {
    a.href = window.qh4WaLink(a.getAttribute('data-wa-msg'));
    a.target = '_blank';
    a.rel = 'noopener';
    a.addEventListener('click', function () {
      window.qh4Track(C.conversoes.whatsapp, { wa_local: a.getAttribute('data-wa-local') || 'indefinido' });
    });
  });
  $$('[data-cta]').forEach(function (a) {
    a.addEventListener('click', function () { window.qh4Track('cta_click', { cta: a.getAttribute('data-cta') }); });
  });

  /* Topo sólido ao rolar */
  var topo = $('#topo');
  var aoRolar = function () { topo.classList.toggle('is-solido', window.scrollY > 60); };
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });

  /* Hero: carrossel com legenda */
  var slides = $$('.hero__slide');
  var barras = $$('.hero__barras button');
  var nomes = [
    'Ilha gourmet com iluminação embutida',
    'Revestimento de parede e bar em pedra',
    'Ilha retroiluminada em closet',
    'Cozinha integrada com ilha em pedra',
    'Bancada com banquetas em área social'
  ];
  var num = $('.hero__num'), nome = $('.hero__nome');
  var atual = 0, timer, DUR = 6500;
  function vaiPara(i) {
    slides[atual].classList.remove('is-on');
    barras.forEach(function (b, k) {
      b.setAttribute('aria-selected', k === i ? 'true' : 'false');
      b.classList.toggle('feito', k < i);
      var bar = b.querySelector('i'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
    });
    atual = i;
    var img = slides[i].querySelector('img');
    if (img.loading === 'lazy') img.loading = 'eager';
    slides[i].classList.add('is-on');
    nome.style.opacity = 0;
    setTimeout(function () { num.textContent = ('0' + (i + 1)).slice(-2); nome.textContent = nomes[i]; nome.style.opacity = 1; }, 250);
    clearTimeout(timer);
    if (!reduz) timer = setTimeout(function () { vaiPara((atual + 1) % slides.length); }, DUR);
  }
  barras.forEach(function (b) { b.addEventListener('click', function () { vaiPara(+b.getAttribute('data-i')); }); });
  // pré-carrega os demais slides depois do primeiro
  window.addEventListener('load', function () { slides.forEach(function (s) { var im = s.querySelector('img'); if (im.loading === 'lazy') im.loading = 'eager'; }); });
  if (!reduz) timer = setTimeout(function () { vaiPara(1); }, DUR);

  /* Revelação no scroll */
  var alvos = $$('.reveal, .revela-img');
  if ('IntersectionObserver' in window && !reduz) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) {
          (e.target.__alvos || [e.target]).forEach(function (a) { a.classList.add('is-visivel'); });
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
    alvos.forEach(function (el, i) {
      // pequeno escalonamento entre irmãos
      var irmaos = el.parentElement ? $$(':scope > .reveal', el.parentElement) : [];
      var idx = irmaos.indexOf(el);
      if (idx > 0) el.style.transitionDelay = Math.min(idx * 90, 450) + 'ms';
      // imagens com clip-path: observa o pai (o recorte zera a interseção do próprio elemento)
      if (el.classList.contains('revela-img')) {
        var pai = el.parentElement;
        if (!pai.__alvos) { pai.__alvos = []; io.observe(pai); }
        pai.__alvos.push(el);
      }
      else io.observe(el);
    });
  } else {
    alvos.forEach(function (el) { el.classList.add('is-visivel'); });
  }

  /* Contador */
  var cont = $('[data-conta]');
  if (cont) {
    var feito = false;
    var conta = function () {
      if (feito) return; feito = true;
      var fim = +cont.getAttribute('data-conta'), t0 = null;
      if (reduz) { cont.textContent = fim; return; }
      var passo = function (t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / 1400, 1);
        cont.textContent = Math.round(fim * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    };
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { conta(); o.disconnect(); } }, { threshold: .5 }).observe(cont);
  }

  /* Parallax leve nas imagens dos destaques */
  var parallax = $$('.dest__img img');
  /* Galeria horizontal presa ao scroll (desktop) */
  var gal = $('.galeria'), trilho = $('.galeria__trilho'), prog = $('.galeria__progresso i');
  var desk = window.matchMedia('(min-width: 761px)');
  var distancia = 0, VEL = 0.55; // VEL < 1: a galeria anda mais rápido que o scroll
  function medeGaleria() {
    if (!desk.matches || reduz) { gal.style.height = ''; trilho.style.transform = ''; distancia = 0; return; }
    distancia = Math.max(0, trilho.scrollWidth - window.innerWidth);
    gal.style.height = (window.innerHeight + distancia * VEL) + 'px';
  }
  var tick = false;
  function quadro() {
    tick = false;
    var vh = window.innerHeight;
    if (!reduz) {
      parallax.forEach(function (img) {
        var r = img.parentElement.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh;
        img.style.transform = 'translate3d(0,' + (p * -40 - 20).toFixed(1) + 'px,0)';
      });
    }
    if (distancia > 0) {
      var g = gal.getBoundingClientRect();
      var p2 = Math.min(Math.max(-g.top / (distancia * VEL), 0), 1);
      trilho.style.transform = 'translate3d(' + (-p2 * distancia).toFixed(1) + 'px,0,0)';
      if (prog) prog.style.transform = 'scaleX(' + p2.toFixed(3) + ')';
    }
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(quadro); } }, { passive: true });
  window.addEventListener('resize', function () { medeGaleria(); quadro(); });
  window.addEventListener('load', function () { medeGaleria(); quadro(); });
  medeGaleria(); quadro();

  /* Vídeo do atendimento: toca só quando visível */
  var video = $('.consult__video video');
  if (video && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      if (e[0].isIntersecting && !reduz) { video.play().catch(function () {}); } else { video.pause(); }
    }, { threshold: .35 }).observe(video);
  }

  /* Lightbox */
  var lb = $('#lightbox'), lbImg = $('#lightbox img'), ultimoFoco = null;
  function fecha() { lb.classList.remove('is-aberto'); setTimeout(function () { lb.hidden = true; }, 300); if (ultimoFoco) ultimoFoco.focus(); }
  $$('.gal[data-src]').forEach(function (b) {
    b.addEventListener('click', function () {
      ultimoFoco = b;
      var im = b.querySelector('img');
      lbImg.src = b.getAttribute('data-src'); lbImg.alt = im.alt;
      lb.hidden = false; requestAnimationFrame(function () { lb.classList.add('is-aberto'); });
      $('.lightbox__fechar').focus();
    });
  });
  lb.addEventListener('click', function (e) { if (e.target !== lbImg) fecha(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) fecha(); });

  /* FAQ: só uma aberta por vez */
  var dets = $$('.faq__lista details');
  dets.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) { dets.forEach(function (o) { if (o !== d) o.open = false; }); window.qh4Track('faq_open', { pergunta: d.querySelector('summary').textContent }); }
    });
  });

  /* Formulário */
  var form = $('#form-orcamento');
  if (form) {
    var btn = $('#f-enviar'), status = $('#f-status'), whats = $('#f-whats'), comecou = false;
    whats.addEventListener('input', function () {
      var d = whats.value.replace(/\D/g, '').slice(0, 11), v = d;
      if (d.length > 2) v = '(' + d.slice(0, 2) + ') ' + d.slice(2);
      if (d.length > 7) v = '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
      whats.value = v;
    });
    var valida = function () {
      var ok = form.checkValidity();
      btn.disabled = !ok;
      status.textContent = ok ? 'Tudo certo. Você será levado ao WhatsApp da VGran.' : 'Preencha os campos para liberar o envio.';
    };
    ['input', 'change'].forEach(function (ev) {
      form.addEventListener(ev, function (e) {
        if (!comecou) { comecou = true; window.qh4Track(C.conversoes.inicioForm, {}); }
        var campo = e.target.closest('.campo');
        if (campo && ev === 'change') campo.classList.toggle('is-erro', !e.target.checkValidity());
        valida();
      });
    });
    valida();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { valida(); return; }
      var d = {
        nome: form.nome.value.trim(), whatsapp: form.whatsapp.value, cidade: form.cidade.value,
        ambiente: form.ambiente.value, fase: form.fase.value, mensagem: form.mensagem.value.trim()
      };
      window.qh4Track(C.conversoes.lead, { cidade: d.cidade, ambiente: d.ambiente, fase: d.fase });
      btn.disabled = true; btn.textContent = 'Enviando...';

      if (C.webhook) {
        var corpo = new URLSearchParams(Object.assign({ origem: C.lp, data: new Date().toISOString() }, d));
        fetch(C.webhook, { method: 'POST', mode: 'no-cors', body: corpo })
          .catch(function () {})
          .then(function () { window.location.href = 'obrigado.html'; });
        return;
      }
      var msg = 'Olá! Vim pelo site da VGran e gostaria de um orçamento.\n\n' +
        'Nome: ' + d.nome + '\nWhatsApp: ' + d.whatsapp + '\nCidade: ' + d.cidade +
        '\nO que preciso: ' + d.ambiente + '\nMomento da obra: ' + d.fase +
        (d.mensagem ? '\nDetalhes: ' + d.mensagem : '');
      window.location.href = window.qh4WaLink(msg);
      setTimeout(function () { btn.textContent = 'Enviar e continuar no WhatsApp'; valida(); }, 2500);
    });
  }
})();
