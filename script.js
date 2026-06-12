/* =============================================
   STUDIO FERREIRA — Scripts
============================================= */

/* --- Banner de Prévia --- */
const previewBanner = document.getElementById('preview-banner');
const previewClose  = document.getElementById('preview-close');
if (previewClose && previewBanner) {
  previewClose.addEventListener('click', () => previewBanner.classList.add('hidden'));
}

/* --- Menu mobile --- */
const menuToggle = document.getElementById('menu-toggle');
const menu       = document.getElementById('menu');

if (menuToggle && menu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/* --- Header sombra ao scroll --- */
const header = document.getElementById('header');

if (header) {
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --- Gallery slider --- */
const galleryTrack = document.getElementById('gallery-track');
const btnPrev = document.querySelector('.gallery-btn--prev');
const btnNext = document.querySelector('.gallery-btn--next');

if (galleryTrack && btnPrev && btnNext) {
  const overflow = galleryTrack.parentElement;
  const step = () => overflow.offsetWidth + 24;
  btnPrev.addEventListener('click', () => galleryTrack.scrollBy({ left: -step(), behavior: 'smooth' }));
  btnNext.addEventListener('click', () => galleryTrack.scrollBy({ left:  step(), behavior: 'smooth' }));
}

/* --- Booking form → WhatsApp --- */
const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name     = document.getElementById('book-name').value.trim();
    const service  = document.getElementById('book-service').value;
    const date     = document.getElementById('book-date').value;
    const time     = document.getElementById('book-time').value;
    const msg      = document.getElementById('book-msg').value.trim();

    const dateFormatted = date
      ? new Date(date + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
      : '';

    let text = `Olá! Gostaria de agendar um atendimento no Studio Ferreira.\n\n`;
    text += `*Nome:* ${name}\n`;
    text += `*Serviço:* ${service}\n`;
    if (dateFormatted) text += `*Data preferida:* ${dateFormatted}\n`;
    if (time) text += `*Horário preferido:* ${time}\n`;
    if (msg) text += `*Observação:* ${msg}\n`;
    text += `\nAguardo confirmação. Obrigada!`;

    const url = `https://wa.me/5592981638339?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  });

  // Set min date to today and validate working days
  const dateInput = document.getElementById('book-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Validate working days (Mon-Sat, closed Sun)
    dateInput.addEventListener('change', (e) => {
      const selected = new Date(e.target.value + 'T12:00:00');
      const day = selected.getDay();
      if (day === 0 || day === 6) { // Sunday or Saturday
        alert('Desculpe, atendemos apenas de segunda a sexta. Por favor, escolha outro dia.');
        e.target.value = '';
      }
    });
  }
}

/* --- Ver Todos os Tratamentos --- */
const btnVerTodos    = document.getElementById('btn-ver-todos');
const btnFecharTodos = document.getElementById('btn-fechar-todos');
const todosServicos  = document.getElementById('todos-servicos');

/* --- Nav Dropdown --- */
const navDropdown    = document.querySelector('.nav-dropdown');
const navDropdownBtn = document.querySelector('.nav-dropdown-btn');

if (navDropdownBtn && navDropdown) {
  navDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navDropdown.classList.toggle('open');
    navDropdownBtn.setAttribute('aria-expanded', isOpen);
  });

  document.addEventListener('click', () => navDropdown.classList.remove('open'));

  navDropdown.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navDropdown.classList.remove('open');
      navDropdownBtn.setAttribute('aria-expanded', 'false');

      const targetId = link.getAttribute('href').replace('#', '');
      const target   = document.getElementById(targetId);
      if (!target) return;

      if (todosServicos && todosServicos.classList.contains('oculto')) {
        todosServicos.classList.remove('oculto');
        if (btnVerTodos) btnVerTodos.classList.add('oculto');
      }

      setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);

      if (menu && menu.classList.contains('open')) {
        menu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });
}

if (btnVerTodos && todosServicos) {
  btnVerTodos.addEventListener('click', () => {
    todosServicos.classList.remove('oculto');
    btnVerTodos.classList.add('oculto');
    todosServicos.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

if (btnFecharTodos && todosServicos) {
  btnFecharTodos.addEventListener('click', () => {
    todosServicos.classList.add('oculto');
    btnVerTodos.classList.remove('oculto');
    document.getElementById('servicos').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

/* --- Scroll reveal (fade-up) --- */
const fadeEls = document.querySelectorAll('.fade-up');

if (fadeEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  fadeEls.forEach(el => observer.observe(el));
}
