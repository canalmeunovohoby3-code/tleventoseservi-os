/* =========================================================
   TL EVENTOS E SERVIÇOS — Interações do site
   ========================================================= */
(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/5512982239490';
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Links de WhatsApp com mensagem pré-preenchida ---------- */
  $$('[data-wa-text]').forEach((link) => {
    link.href = `${WA_BASE}?text=${encodeURIComponent(link.dataset.waText)}`;
  });

  /* ---------- Ano no rodapé ---------- */
  const yearEl = $('#ano');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Cabeçalho, barra de progresso e parallax do hero ---------- */
  const header = $('#topo');
  const progressBar = $('#scroll-progress');
  const heroEl = $('.hero');
  const heroRings = $('.hero__rings');
  const heroMedia = $('.media--hero');
  let scrollTicking = false;

  const updateScrollEffects = () => {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset || 0;

    if (header) header.classList.toggle('is-scrolled', y > 12);

    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (heroEl && y < heroEl.offsetHeight) {
      if (heroRings) heroRings.style.transform = `translate3d(0, ${(y * 0.16).toFixed(1)}px, 0)`;
      if (heroMedia) heroMedia.style.transform = `translate3d(0, ${(y * -0.05).toFixed(1)}px, 0)`;
    }
  };

  const requestScrollEffects = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollEffects);
  };

  updateScrollEffects();
  window.addEventListener('scroll', requestScrollEffects, { passive: true });
  window.addEventListener('resize', requestScrollEffects);

  /* ---------- Menu mobile ---------- */
  const menuBtn = $('.nav-toggle');
  const mobileNav = $('#menu-mobile');
  const pageRegions = [$('#conteudo'), $('.site-footer')].filter(Boolean);

  if (menuBtn && mobileNav) {
    const isMenuOpen = () => menuBtn.getAttribute('aria-expanded') === 'true';

    const setMenu = (open, restoreFocus = false) => {
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      mobileNav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      pageRegions.forEach((el) => {
        if (open) el.setAttribute('inert', '');
        else el.removeAttribute('inert');
      });

      if (open) {
        const firstLink = mobileNav.querySelector('a');
        if (firstLink) window.setTimeout(() => firstLink.focus(), 80);
      } else if (restoreFocus) {
        menuBtn.focus();
      }
    };

    menuBtn.addEventListener('click', () => setMenu(!isMenuOpen()));

    $$('a', mobileNav).forEach((link) => {
      link.addEventListener('click', () => {
        if (isMenuOpen()) setMenu(false);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (!isMenuOpen()) return;

      if (event.key === 'Escape') {
        setMenu(false, true);
        return;
      }

      if (event.key === 'Tab') {
        const focusables = [menuBtn, ...$$('a, button', mobileNav)];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && isMenuOpen()) setMenu(false);
    });
  }

  /* ---------- Destaque do link ativo na navegação ---------- */
  const navLinks = $$('.nav__link');
  const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && navSections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeHash = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === activeHash);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

    navSections.forEach((section) => spy.observe(section));
  }

  /* ---------- Revelação suave ao rolar ---------- */
  const revealEls = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Formulário de orçamento ---------- */
  const form = $('#form-orcamento');

  if (form) {
    const status = $('#form-status');
    const fallback = $('#form-fallback');
    const submitBtn = $('.quote-form__submit');

    const fields = {
      nome: $('#nome'),
      empresa: $('#empresa'),
      whatsapp: $('#whatsapp'),
      cidade: $('#cidade'),
      servico: $('#servico'),
      data: $('#data-evento'),
      descricao: $('#descricao'),
    };

    const errorEls = {
      nome: $('#erro-nome'),
      whatsapp: $('#erro-whatsapp'),
      cidade: $('#erro-cidade'),
      servico: $('#erro-servico'),
      data: $('#erro-data'),
      descricao: $('#erro-descricao'),
    };

    const today = new Date();
    const todayISO = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    if (fields.data) fields.data.min = todayISO;

    const setError = (key, message) => {
      const field = fields[key];
      const errorEl = errorEls[key];
      if (field) field.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.hidden = false;
      }
    };

    const clearError = (key) => {
      const field = fields[key];
      const errorEl = errorEls[key];
      if (field) field.removeAttribute('aria-invalid');
      if (errorEl) {
        errorEl.hidden = true;
        errorEl.textContent = '';
      }
    };

    /* Máscara de telefone: (12) 98223-9490 / (12) 9822-3949 */
    if (fields.whatsapp) {
      fields.whatsapp.addEventListener('input', () => {
        const digits = fields.whatsapp.value.replace(/\D/g, '').slice(0, 11);
        let masked = digits;

        if (digits.length > 0 && digits.length <= 2) {
          masked = `(${digits}`;
        } else if (digits.length > 2 && digits.length <= 6) {
          masked = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
        } else if (digits.length > 6 && digits.length <= 10) {
          masked = `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
        } else if (digits.length > 10) {
          masked = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
        }

        fields.whatsapp.value = masked;
        clearError('whatsapp');
      });
    }

    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      if (!field) return;
      const handler = () => clearError(key);
      field.addEventListener('input', handler);
      field.addEventListener('change', handler);
    });

    const validate = () => {
      let firstInvalid = null;

      const check = (key, isValid, message) => {
        if (isValid) {
          clearError(key);
        } else {
          setError(key, message);
          if (!firstInvalid) firstInvalid = fields[key];
        }
      };

      if (fields.nome) {
        check('nome', fields.nome.value.trim().length >= 2, 'Informe seu nome.');
      }

      if (fields.whatsapp) {
        const digits = fields.whatsapp.value.replace(/\D/g, '');
        check(
          'whatsapp',
          digits.length === 10 || digits.length === 11,
          'Informe um WhatsApp válido com DDD.'
        );
      }

      if (fields.cidade) {
        check('cidade', fields.cidade.value.trim().length >= 2, 'Informe a cidade do evento.');
      }

      if (fields.servico) {
        check('servico', fields.servico.value !== '', 'Selecione o tipo de serviço desejado.');
      }

      if (fields.data && fields.data.value && fields.data.value < todayISO) {
        check('data', false, 'Informe uma data a partir de hoje.');
      } else if (fields.data) {
        clearError('data');
      }

      if (fields.descricao) {
        check(
          'descricao',
          fields.descricao.value.trim().length >= 5,
          'Descreva brevemente a sua necessidade.'
        );
      }

      return firstInvalid;
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (status) status.hidden = true;

      const firstInvalid = validate();

      if (firstInvalid) {
        firstInvalid.focus({ preventScroll: true });
        firstInvalid.scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
      }

      const nome = fields.nome.value.trim();
      const empresa = fields.empresa ? fields.empresa.value.trim() : '';
      const whatsapp = fields.whatsapp.value.trim();
      const cidade = fields.cidade.value.trim();
      const servico = fields.servico.options[fields.servico.selectedIndex].text;
      const descricao = fields.descricao.value.trim();

      const lines = [
        'Olá, Thiago! Vim pelo site da TL Eventos e Serviços e gostaria de solicitar um orçamento.',
        '',
        `*Nome:* ${nome}`,
      ];

      if (empresa) lines.push(`*Empresa:* ${empresa}`);
      lines.push(`*WhatsApp:* ${whatsapp}`);
      lines.push(`*Cidade do evento:* ${cidade}`);
      lines.push(`*Serviço desejado:* ${servico}`);

      if (fields.data && fields.data.value) {
        const [y, m, d] = fields.data.value.split('-');
        lines.push(`*Data do evento:* ${d}/${m}/${y}`);
      }

      lines.push(`*Descrição:* ${descricao}`);

      const url = `${WA_BASE}?text=${encodeURIComponent(lines.join('\n'))}`;

      if (fallback) fallback.href = url;
      if (status) {
        status.hidden = false;
        status.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }

      window.open(url, '_blank', 'noopener,noreferrer');

      if (submitBtn) submitBtn.blur();
    });
  }
})();
