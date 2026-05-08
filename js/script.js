/* =============================================
   CRISÁLIDA — script.js
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* --- HEADER: sombra ao rolar --- */
  const topo = document.querySelector('.topo');
  if (topo) {
    window.addEventListener('scroll', () => {
      topo.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  /* --- MENU HAMBÚRGUER (.menu-toggle) --- */
  const toggle = document.getElementById('menuToggle');
  const menu   = document.getElementById('menu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const aberto = !toggle.classList.contains('ativo');
      toggle.classList.toggle('ativo');
      menu.classList.toggle('aberto');
      toggle.setAttribute('aria-expanded', String(aberto));
    });

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('ativo');
        menu.classList.remove('aberto');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --- SCROLL SUAVE com offset do header --- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href === '#' || href === '#0') return;

    link.addEventListener('click', e => {
      const alvo = document.querySelector(href);
      if (alvo) {
        e.preventDefault();
        const topo = alvo.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: topo, behavior: 'smooth' });
      }
    });
  });

  /* --- SLIDER HERO --- */
  const slides = document.querySelectorAll('.slide');
  let indice = 0;

  if (slides.length > 0) {
    function avancarSlide() {
      slides[indice].classList.remove('ativo');
      indice = (indice + 1) % slides.length;
      slides[indice].classList.add('ativo');
    }
    setInterval(avancarSlide, 5000);
  }

  /* =============================================
     LIGHTBOX POR PROJETO
     ============================================= */

  // ─── EDITE AQUI as fotos de cada projeto ───
  const galerias = {
    itapevi: {
      titulo: 'Itapevi 60+',
      fotos: [
        { src: 'img/60+/Projeto1.jpg', legenda: 'Atividades de convivência' },
        { src: 'img/60+/Projeto2.jpg', legenda: 'Celebração em grupo' },
        { src: 'img/60+/Projeto3.jpg', legenda: 'Oficina socioeducativa' },
      ]
    },
    talentos: {
      titulo: 'Certificando Talentos',
      fotos: [
        { src: 'img/Certificando/Certificando (1).jpeg', legenda: 'Cerimônia de certificação' },
        { src: 'img/Certificando/Certificando (2).jpeg', legenda: 'Profissionais certificados' },
        { src: 'img/Certificando/Certificando (3).jpeg', legenda: 'Parceria com Jacques Janine' },
      ]
    },
    comunidade: {
      titulo: 'Ações Comunitárias',
      fotos: [
        { src: 'img/AcaoSocial/AcaoSocial (1).jpeg', legenda: 'Ação 1' },
        { src: 'img/AcaoSocial/AcaoSocial (2).jpeg', legenda: 'Ação 2' },
        { src: 'img/AcaoSocial/AcaoSocial (3).jpeg', legenda: 'Ação 3' },
        { src: 'img/AcaoSocial/AcaoSocial (4).jpeg', legenda: 'Ação 4' },
        { src: 'img/AcaoSocial/AcaoSocial (5).jpeg', legenda: 'Ação 5' },
        { src: 'img/AcaoSocial/AcaoSocial (6).jpeg', legenda: 'Ação 6' },
        { src: 'img/AcaoSocial/AcaoSocial (7).jpeg', legenda: 'Ação 7' },
        { src: 'img/AcaoSocial/AcaoSocial (8).jpeg', legenda: 'Ação 8' },
      ]
    }
  };
  // ────────────────────────────────────────────

  const lightbox   = document.getElementById('lightbox');
  const lbImg      = document.getElementById('lightboxImg');
  const lbTitulo   = document.getElementById('lightboxTitulo');
  const lbLegenda  = document.getElementById('lightboxLegenda');
  const lbContador = document.getElementById('lightboxContador');
  const lbThumbs   = document.getElementById('lightboxThumbs');
  const lbPrev     = document.getElementById('lbPrev');
  const lbNext     = document.getElementById('lbNext');

  if (!lightbox) return; // segurança se o HTML não tiver o lightbox

  let fotoAtual   = 0;
  let fotosAtivas = [];

  window.abrirLightbox = function (projeto) {
    const dados = galerias[projeto];
    if (!dados) return;

    fotosAtivas = dados.fotos;
    fotoAtual   = 0;
    lbTitulo.textContent = dados.titulo;

    // Monta miniaturas
    lbThumbs.innerHTML = '';
    fotosAtivas.forEach((f, i) => {
      const btn = document.createElement('button');
      btn.className = 'lightbox-thumb' + (i === 0 ? ' ativa' : '');
      btn.setAttribute('aria-label', `Foto ${i + 1}`);
      btn.innerHTML = `<img src="${f.src}" alt="${f.legenda}">`;
      btn.addEventListener('click', () => mostrarFoto(i));
      lbThumbs.appendChild(btn);
    });

    mostrarFoto(0);
    lightbox.classList.add('aberto');
    document.body.style.overflow = 'hidden';
  };

  window.fecharLightbox = function () {
    lightbox.classList.remove('aberto');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.btn-fotos[data-projeto]').forEach(btn => {
    btn.addEventListener('click', () => {
      abrirLightbox(btn.dataset.projeto);
    });
  });

  document.querySelectorAll('.card-img[data-projeto]').forEach(img => {
    img.addEventListener('click', () => {
      abrirLightbox(img.dataset.projeto);
    });
  });

  const closeLightbox = document.querySelector('.lightbox-fechar');
  if (closeLightbox) {
    closeLightbox.addEventListener('click', window.fecharLightbox);
  }

  function mostrarFoto(n) {
    fotoAtual = (n + fotosAtivas.length) % fotosAtivas.length;
    const foto = fotosAtivas[fotoAtual];

    lbImg.classList.add('trocando');
    setTimeout(() => {
      lbImg.src     = foto.src;
      lbImg.alt     = foto.legenda;
      lbLegenda.textContent  = foto.legenda;
      lbContador.textContent = `${fotoAtual + 1} / ${fotosAtivas.length}`;
      lbImg.classList.remove('trocando');
    }, 150);

    // Atualiza miniaturas
    Array.from(lbThumbs.children).forEach((t, i) => {
      t.classList.toggle('ativa', i === fotoAtual);
    });
  }

  lbPrev.addEventListener('click', () => mostrarFoto(fotoAtual - 1));
  lbNext.addEventListener('click', () => mostrarFoto(fotoAtual + 1));

  // Fechar ao clicar no overlay
  document.querySelector('.lightbox-overlay')
    .addEventListener('click', window.fecharLightbox);

  // Teclado
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('aberto')) return;
    if (e.key === 'ArrowLeft')  mostrarFoto(fotoAtual - 1);
    if (e.key === 'ArrowRight') mostrarFoto(fotoAtual + 1);
    if (e.key === 'Escape')     window.fecharLightbox();
  });

  // Swipe touch
  let touchX = 0;
  lightbox.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; });
  lightbox.addEventListener('touchend',   e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) mostrarFoto(diff > 0 ? fotoAtual + 1 : fotoAtual - 1);
  });

}); // fim DOMContentLoaded