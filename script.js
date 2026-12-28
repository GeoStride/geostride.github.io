(function () {
  const cfg = window.GEORAID_CONFIG || {};
  const apkUrl = cfg.androidApkUrl || 'downloads/GeoStride.apk';
  const playStoreUrl =
    cfg.playStoreUrl || 'https://play.google.com/store/apps/details?id=com.georaid.app';
  document.querySelectorAll('#btn-android, [data-apk-link]').forEach((el) => {
    el.setAttribute('href', apkUrl);
  });
  document.querySelectorAll('[data-play-store-link]').forEach((el) => {
    el.setAttribute('href', playStoreUrl);
  });

  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
    });
    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('reveal-pending');
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('reveal-visible');
              io.unobserve(e.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      io.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('reveal-visible'));
  }

  const lightbox = document.getElementById('media-lightbox');
  const lightboxImg = lightbox && lightbox.querySelector('.lightbox-img');
  const closeLightbox = () => {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove('is-open');
    lightboxImg.removeAttribute('src');
    lightboxImg.removeAttribute('alt');
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  };

  const openPosterLightbox = (img) => {
    if (!lightbox || !lightboxImg || !img || !img.src) return;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || '';
    lightbox.removeAttribute('hidden');
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  };

  if (lightbox && lightboxImg) {
    const collage = document.querySelector('.wild-collage-wrap');
    if (collage) {
      collage.addEventListener('click', (e) => {
        const item = e.target.closest('.wild-collage-card.has-image');
        if (!item) return;
        const img = item.querySelector('img');
        openPosterLightbox(img);
      });

      collage.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const item = e.target.closest('.wild-collage-card.has-image');
        if (!item || !collage.contains(item)) return;
        e.preventDefault();
        openPosterLightbox(item.querySelector('img'));
      });
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.closest('.lightbox-close')) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
    });
  }

  const collageViewport = document.getElementById('wild-collage-viewport');
  const collageParallax = document.getElementById('wild-collage-parallax');
  if (!reduceMotion && collageViewport && collageParallax) {
    const tilt = (clientX, clientY) => {
      const rect = collageViewport.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const x = ((clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((clientY - rect.top) / rect.height) * 2 - 1;
      collageParallax.style.transform = `rotateY(${x * 15}deg) rotateX(${-y * 11}deg)`;
    };

    collageViewport.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') tilt(e.clientX, e.clientY);
    });

    collageViewport.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') tilt(e.clientX, e.clientY);
    });

    collageViewport.addEventListener('pointerleave', () => {
      collageParallax.style.transform = '';
    });
  }
})();
