/**
 * BFT — Bomba Fight Team | script.js
 * ===================================================
 * CONFIGURAÇÕES EDITÁVEIS
 * ===================================================
 */

// ─── EDITE AQUI: número do WhatsApp (somente dígitos, com DDI) ───
const WHATSAPP_NUMBER = "5531972270676";

// ─── EDITE AQUI: mensagem padrão enviada ao clicar nos botões ───
const WHATSAPP_MESSAGE = "Olá! Vim pelo site e gostaria de saber mais sobre as aulas da BFT.";

// =====================================================
// UTILITÁRIOS
// =====================================================

/**
 * Gera o link completo do WhatsApp com mensagem codificada
 */
function buildWhatsAppLink(number = WHATSAPP_NUMBER, message = WHATSAPP_MESSAGE) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// =====================================================
// INICIALIZAÇÃO GERAL
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  initWhatsApp();
  initNav();
  initMobileMenu();
  initRevealObserver();
  initParticles();
  initFooterYear();
});

// =====================================================
// WHATSAPP — todos os botões com .js-whatsapp
// =====================================================

function initWhatsApp() {
  const whatsappLink = buildWhatsAppLink();

  // Aplica o link do WhatsApp a todos os elementos com a classe js-whatsapp
  document.querySelectorAll(".js-whatsapp").forEach((el) => {
    el.href = whatsappLink;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });
}

// =====================================================
// NAVEGAÇÃO — efeito ao rolar + link ativo
// =====================================================

function initNav() {
  const header = document.getElementById("header");
  const navLinks = document.querySelectorAll(".nav__link");
  const sections = document.querySelectorAll("section[id]");

  // Adiciona classe 'scrolled' quando rola mais de 50px
  function onScroll() {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Atualiza link ativo conforme a seção visível
    let currentSection = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll(); // executa na carga para estado inicial correto
}

// =====================================================
// MENU MOBILE — hamburguer toggle
// =====================================================

function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (!hamburger || !navMenu) return;

  function toggleMenu() {
    const isOpen = navMenu.classList.toggle("is-open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    // Impede rolagem do body quando o menu mobile está aberto
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  hamburger.addEventListener("click", toggleMenu);

  // Fecha o menu ao clicar em qualquer link
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  // Fecha o menu ao clicar fora
  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("is-open") &&
      !navMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      navMenu.classList.remove("is-open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  });
}

// =====================================================
// REVEAL ON SCROLL — Intersection Observer
// =====================================================

function initRevealObserver() {
  const revealEls = document.querySelectorAll(".reveal");

  if (!revealEls.length) return;

  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -40px 0px", // dispara mais cedo (era -80px)
    threshold: 0.05,                  // basta 5% visível para animar (era 0.1)
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealEls.forEach((el) => observer.observe(el));
}

// =====================================================
// PARTÍCULAS — efeito decorativo no Hero
// =====================================================

function initParticles() {
  const container = document.getElementById("particles");
  if (!container) return;

  // Desativa partículas em mobile (< 768px) para performance
  const isMobile = window.innerWidth < 768;
  if (isMobile) return;

  const count = window.innerWidth < 1024 ? 14 : 28;

  for (let i = 0; i < count; i++) {
    createParticle(container);
  }
}

function createParticle(container) {
  const particle = document.createElement("div");
  particle.className = "particle";

  // Posição horizontal aleatória
  particle.style.left = `${Math.random() * 100}%`;

  // Tamanho aleatório (1–4px)
  const size = 1 + Math.random() * 3;
  particle.style.width  = `${size}px`;
  particle.style.height = `${size}px`;

  // Duração e delay aleatórios para efeito natural
  const duration = 6 + Math.random() * 10;
  const delay    = Math.random() * 8;
  particle.style.animationDuration = `${duration}s`;
  particle.style.animationDelay    = `${delay}s`;

  // Cor: vermelho ou prata
  const colors = ["#CC0000", "#C0C0C0", "#ffffff"];
  particle.style.background = colors[Math.floor(Math.random() * colors.length)];

  container.appendChild(particle);
}

// =====================================================
// FOOTER — ANO DINÂMICO
// =====================================================

function initFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

// =====================================================
// SCROLL SUAVE (fallback para navegadores sem suporte nativo)
// =====================================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;
    e.preventDefault();

    const navHeight = document.getElementById("header")?.offsetHeight || 70;
    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

    window.scrollTo({ top: offsetTop, behavior: "smooth" });
  });
});

// =====================================================
// MICRO-INTERAÇÕES — hover nos cards de planos
// =====================================================

document.querySelectorAll(".plano-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    // Sutil pulso no ícone do card
    const icon = this.querySelector(".plano-card__icon");
    if (icon) {
      icon.style.transform = "scale(1.2) rotate(-5deg)";
      icon.style.transition = "transform .3s ease";
    }
  });

  card.addEventListener("mouseleave", function () {
    const icon = this.querySelector(".plano-card__icon");
    if (icon) {
      icon.style.transform = "";
    }
  });
});

// =====================================================
// MICRO-INTERAÇÕES — hover nos cards de diferenciais
// =====================================================

document.querySelectorAll(".diferencial-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    const icon = this.querySelector(".diferencial-icon");
    if (icon) {
      icon.style.transform = "scale(1.25) rotate(-8deg)";
      icon.style.transition = "transform .3s ease";
    }
  });

  card.addEventListener("mouseleave", function () {
    const icon = this.querySelector(".diferencial-icon");
    if (icon) {
      icon.style.transform = "";
    }
  });
});

// =====================================================
// SEÇÃO NOSSO ESPAÇO — Lightbox / Galeria Modal
// =====================================================

/**
 * Dados das fotos por andar.
 * Edite src e alt conforme as fotos reais do CT.
 */
const ESPACO_FOTOS = {
  1: [
    { src: "espaco-1-andar-01.jpg", alt: "1º Andar BFT — Área de Muay Thai e Boxe, foto 1" },
    { src: "espaco-1-andar-02.jpg", alt: "1º Andar BFT — Equipamentos de Muay Thai e Boxe, foto 2" },
    { src: "espaco-1-andar-03.jpg", alt: "1º Andar BFT — Ringue e área de treino, foto 3" },
    // Adicione mais fotos aqui: { src: "espaco-1-andar-04.jpg", alt: "..." },
  ],
  2: [
    { src: "espaco-2-andar-01.jpg", alt: "2º Andar BFT — Tatame de Jiu-Jitsu e Funcional, foto 1" },
    { src: "espaco-2-andar-02.jpg", alt: "2º Andar BFT — Área Funcional, foto 2" },
    { src: "espaco-2-andar-03.jpg", alt: "2º Andar BFT — Tatame completo, foto 3" },
    // Adicione mais fotos aqui: { src: "espaco-2-andar-04.jpg", alt: "..." },
  ],
};

const FLOOR_LABELS = {
  1: "🥊 1º Andar — Muay Thai & Boxe",
  2: "🥋 2º Andar — Jiu-Jitsu & Funcional",
};

// Estado interno do modal
let modalState = {
  floor: null,       // andar atual (1 ou 2)
  index: 0,          // índice da foto exibida
  photos: [],        // array de fotos do andar ativo
};

// Elementos do DOM
const modal        = document.getElementById("espacoModal");
const modalImg     = document.getElementById("modalImg");
const modalClose   = document.getElementById("modalClose");
const modalPrev    = document.getElementById("modalPrev");
const modalNext    = document.getElementById("modalNext");
const modalThumbs  = document.getElementById("modalThumbs");
const modalLabel   = document.getElementById("modalFloorLabel");
const modalBdrop   = document.getElementById("modalBackdrop");

// ── Inicializa a galeria ──────────────────────────────────
function initEspaco() {
  if (!modal) return;

  // Botões "Ver mais fotos" (mobile)
  document.querySelectorAll(".espaco__ver-mais").forEach((btn) => {
    btn.addEventListener("click", () => {
      const floor = parseInt(btn.dataset.floor, 10);
      openModal(floor, 0);
    });
  });

  // Cards clicáveis (desktop e mobile)
  document.querySelectorAll(".espaco__card").forEach((card) => {
    card.addEventListener("click", () => {
      const floor = parseInt(card.dataset.floor, 10);
      const index = parseInt(card.dataset.index, 10);
      openModal(floor, index);
    });

    // Acessibilidade: Enter/Espaço em elementos focados
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });
  });

  // Fechar pelo backdrop
  modalBdrop?.addEventListener("click", closeModal);

  // Fechar pelo botão ✕
  modalClose?.addEventListener("click", closeModal);

  // Navegação pelas setas
  modalPrev?.addEventListener("click", () => navigateModal(-1));
  modalNext?.addEventListener("click", () => navigateModal(+1));

  // Fechar com tecla Escape / navegar com setas do teclado
  document.addEventListener("keydown", onModalKey);

  // Swipe no mobile (touch)
  initModalSwipe();
}

// ── Abre o modal num andar e índice específicos ───────────
function openModal(floor, index) {
  const photos = ESPACO_FOTOS[floor];
  if (!photos || !photos.length) return;

  modalState = { floor, index, photos };

  // Label do andar
  if (modalLabel) modalLabel.textContent = FLOOR_LABELS[floor] || `Andar ${floor}`;

  // Renderiza thumbnails
  renderThumbs();

  // Exibe foto
  setModalPhoto(index);

  // Mostra o modal
  modal.removeAttribute("hidden");
  document.body.style.overflow = "hidden";

  // Foca o botão de fechar para acessibilidade
  setTimeout(() => modalClose?.focus(), 50);
}

// ── Fecha o modal ─────────────────────────────────────────
function closeModal() {
  modal.setAttribute("hidden", "");
  document.body.style.overflow = "";
}

// ── Navega entre fotos (+1 ou -1) ────────────────────────
function navigateModal(direction) {
  const { index, photos } = modalState;
  const next = index + direction;
  if (next < 0 || next >= photos.length) return;
  setModalPhoto(next);
}

// ── Define a foto exibida pelo índice ────────────────────
function setModalPhoto(index) {
  const { photos } = modalState;
  if (index < 0 || index >= photos.length) return;

  modalState.index = index;

  // Fade rápido ao trocar imagem
  if (modalImg) {
    modalImg.classList.add("is-loading");
    modalImg.onload = () => modalImg.classList.remove("is-loading");
    modalImg.src  = photos[index].src;
    modalImg.alt  = photos[index].alt;
  }

  // Atualiza estado das setas
  if (modalPrev) modalPrev.disabled = index === 0;
  if (modalNext) modalNext.disabled = index === photos.length - 1;

  // Atualiza thumbnail ativa
  document.querySelectorAll(".espaco-modal__thumb").forEach((th, i) => {
    th.classList.toggle("is-active", i === index);
  });
}

// ── Renderiza thumbnails ──────────────────────────────────
function renderThumbs() {
  if (!modalThumbs) return;
  modalThumbs.innerHTML = "";

  modalState.photos.forEach((photo, i) => {
    const thumb = document.createElement("button");
    thumb.className = "espaco-modal__thumb";
    thumb.setAttribute("aria-label", `Ver foto ${i + 1}`);
    thumb.setAttribute("role", "listitem");

    const img = document.createElement("img");
    img.src     = photo.src;
    img.alt     = photo.alt;
    img.loading = "lazy";

    thumb.appendChild(img);
    thumb.addEventListener("click", () => setModalPhoto(i));
    modalThumbs.appendChild(thumb);
  });
}

// ── Teclado: Esc fecha / ← → navega ─────────────────────
function onModalKey(e) {
  if (modal.hasAttribute("hidden")) return;
  if (e.key === "Escape")    closeModal();
  if (e.key === "ArrowLeft") navigateModal(-1);
  if (e.key === "ArrowRight")navigateModal(+1);
}

// ── Swipe touch no mobile ─────────────────────────────────
function initModalSwipe() {
  if (!modal) return;

  let touchStartX = 0;

  modal.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  modal.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {        // threshold de 50px
      navigateModal(diff > 0 ? +1 : -1);
    }
  }, { passive: true });
}

// Chama a inicialização junto com o DOMContentLoaded já existente
document.addEventListener("DOMContentLoaded", initEspaco);

// =====================================================
// LIGHTBOX DA FACHADA (seção Contato)
// =====================================================

function initFachadaModal() {
  const modal     = document.getElementById("fachadaModal");
  const img       = document.getElementById("fachadaImg");
  const closeBtn  = document.getElementById("fachadaClose");
  const backdrop  = document.getElementById("fachadaBackdrop");
  const prevBtn   = document.getElementById("fachadaPrev");
  const nextBtn   = document.getElementById("fachadaNext");
  const label     = document.getElementById("fachadaLabel");

  if (!modal) return;

  // Coleta todas as fotos válidas dos cards
  const cards = [...document.querySelectorAll(".fachada__card:not(.fachada__card--empty)")];
  let currentIndex = 0;

  function openFachada(index) {
    const card = cards[index];
    if (!card) return;
    currentIndex = index;

    img.classList.add("is-loading");
    img.onload = () => img.classList.remove("is-loading");
    img.src = card.dataset.src;
    img.alt = card.dataset.alt;
    if (label) label.textContent = card.dataset.caption || "Fachada BFT";

    // Estado das setas
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === cards.length - 1;

    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    setTimeout(() => closeBtn?.focus(), 50);
  }

  function closeFachada() {
    modal.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  function navigate(dir) {
    const next = currentIndex + dir;
    if (next >= 0 && next < cards.length) openFachada(next);
  }

  // Clique nos cards
  cards.forEach((card, i) => {
    card.addEventListener("click", () => openFachada(i));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openFachada(i); }
    });
  });

  closeBtn?.addEventListener("click", closeFachada);
  backdrop?.addEventListener("click", closeFachada);
  prevBtn?.addEventListener("click", () => navigate(-1));
  nextBtn?.addEventListener("click", () => navigate(+1));

  // Teclado
  document.addEventListener("keydown", (e) => {
    if (modal.hasAttribute("hidden")) return;
    if (e.key === "Escape")     closeFachada();
    if (e.key === "ArrowLeft")  navigate(-1);
    if (e.key === "ArrowRight") navigate(+1);
  });

  // Swipe mobile
  let touchStartX = 0;
  modal.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  modal.addEventListener("touchend",   (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) navigate(diff > 0 ? 1 : -1);
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", initFachadaModal);

// =====================================================
// SEÇÃO HORÁRIOS — Abas de modalidade
// =====================================================

function initHorarios() {
  const tabs   = document.querySelectorAll(".horarios__tab");
  const panels = document.querySelectorAll(".horarios__panel");

  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;

      // Atualiza abas
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      // Atualiza painéis
      panels.forEach((panel) => {
        panel.classList.remove("is-active");
      });
      const activePanel = document.getElementById(`tab-${target}`);
      if (activePanel) activePanel.classList.add("is-active");
    });
  });
}

document.addEventListener("DOMContentLoaded", initHorarios);

// =====================================================
// PLANOS — TABS MOBILE
// =====================================================

function initPlanosTabs() {
  const btns   = document.querySelectorAll(".planos-tabs__btn");
  const panels = document.querySelectorAll(".planos-tabs__panel");

  if (!btns.length) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.plan;

      // Atualiza botões
      btns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      // Atualiza painéis
      panels.forEach((p) => p.classList.remove("is-active"));
      const active = document.getElementById(`ptab-${target}`);
      if (active) {
        active.classList.add("is-active");
        // Reinicia WhatsApp links dentro do painel ativo
        active.querySelectorAll(".js-whatsapp").forEach((el) => {
          el.href = buildWhatsAppLink();
          el.target = "_blank";
          el.rel = "noopener noreferrer";
        });
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", initPlanosTabs);