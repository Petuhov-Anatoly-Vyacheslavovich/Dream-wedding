
    // NAV
    const nav = document.getElementById('nav');
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    });
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('active'));
    });

    // SCROLL REVEAL
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 100);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.service-card').forEach(c => observer.observe(c));

    // CALCULATOR
    const decorLabels = ['Эконом', 'Базовый', 'Средний', 'Премиум', 'VIP'];
    const musicLabels = ['Без музыки', 'Базовый', 'Стандарт', 'Расширенный', 'VIP'];
    const photoLabels = ['Без съёмки', 'Фото 2 часа', 'Стандарт', 'Фото+видео', 'Премиум'];

    const ids = ['guests', 'decor', 'music', 'photo'];
    ids.forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener('input', () => {
        const val = el.value;
        if (id === 'guests') {
          document.getElementById(id + 'Val').textContent = val + ' чел.';
        } else if (id === 'decor') {
          document.getElementById(id + 'Val').textContent = decorLabels[val - 1];
        } else if (id === 'music') {
          document.getElementById(id + 'Val').textContent = musicLabels[val - 1];
        } else if (id === 'photo') {
          document.getElementById(id + 'Val').textContent = photoLabels[val - 1];
        }
        calcTotal();
      });
    });

    function calcTotal() {
      const g = +document.getElementById('guests').value;
      const d = +document.getElementById('decor').value;
      const m = +document.getElementById('music').value;
      const p = +document.getElementById('photo').value;
      const total = g * 5000 + d * 30000 + m * 25000 + p * 40000;
      document.getElementById('total').textContent = total.toLocaleString('ru') + ' ₽';
    }
    calcTotal();

    // GALLERY
    function openLightbox(element) {
      const img = element.querySelector('img');
      document.getElementById('lightboxImg').src = img.src;
      document.getElementById('lightbox').classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      document.getElementById('lightbox').classList.remove('active');
      document.body.style.overflow = 'auto';
    }
    document.getElementById('lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') closeLightbox();
    });

    // TIMER
    const target = new Date();
    target.setDate(target.getDate() + 120);
    let prevSeconds = -1;

    function updateTimer() {
      const now = new Date();
      const diff = target - now;
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      updateNum('days', d); updateNum('hours', h);
      updateNum('minutes', m); updateNum('seconds', s);
    }
    function updateNum(id, val) {
      const el = document.getElementById(id);
      if (el.textContent != val) {
        el.textContent = val.toString().padStart(2, '0');
        el.classList.remove('tick');
        void el.offsetWidth;
        el.classList.add('tick');
      }
    }
    setInterval(updateTimer, 1000);
    updateTimer();

    // SLIDER
    let currentSlide = 0;
    const slides = document.getElementById('slides');
    const totalSlides = slides.children.length;
    const sliderNav = document.getElementById('sliderNav');

    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.onclick = () => goToSlide(i);
      sliderNav.appendChild(dot);
    }

    function goToSlide(i) {
      currentSlide = i;
      slides.style.transform = `translateX(-${i * 100}%)`;
      document.querySelectorAll('.slider-dot').forEach((d, idx) => {
        d.classList.toggle('active', idx === i);
      });
    }

    function changeSlide(dir) {
      currentSlide = (currentSlide + dir + totalSlides) % totalSlides;
      goToSlide(currentSlide);
    }

    setInterval(() => changeSlide(1), 6000);

    // FORM
    document.getElementById('form').addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('modal').classList.add('active');
      e.target.reset();
      document.getElementById('service').value = '';
    });

    function closeModal() {
      document.getElementById('modal').classList.remove('active');
    }

    document.getElementById('modal').addEventListener('click', (e) => {
      if (e.target.id === 'modal') closeModal();
    });

    // ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeModal();
      }
    });
