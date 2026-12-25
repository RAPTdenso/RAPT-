document.addEventListener('DOMContentLoaded', () => {
  
  // 1. ヘッダーのスクロール効果
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. ローディング処理
  const loading = document.getElementById('loading');
  if (loading) {
    if (sessionStorage.getItem('hasVisited')) {
      loading.style.display = 'none';
      document.body.classList.remove('no-scroll');
    } else {
      sessionStorage.setItem('hasVisited', 'true');
      setTimeout(() => {
        loading.classList.add('loaded');
        document.body.classList.remove('no-scroll');
      }, 3200);
    }
  }

  // 3. Swiper（活動スライダー）
  const bannerSwiper = document.querySelector('.banner-swiper');
  if (bannerSwiper && typeof Swiper !== 'undefined') {
    new Swiper(bannerSwiper, {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }
    });
  }

  // 4. 3Dモデルの説明ラベル表示切り替え
  const modelLabelsToggle = document.getElementById('modelLabelsToggle');
  const aircraftModel = document.getElementById('aircraftModel');

  if (modelLabelsToggle && aircraftModel) {
    modelLabelsToggle.addEventListener('click', () => {
      const labelsVisible = modelLabelsToggle.getAttribute('aria-expanded') === 'true';
      const showLabels = !labelsVisible;

      aircraftModel.classList.toggle('model-labels-hidden', !showLabels);
      modelLabelsToggle.setAttribute('aria-expanded', String(showLabels));
      modelLabelsToggle.textContent = showLabels ? '説明を隠す' : '説明を表示';
    });
  }

  // 5. スマホメニュー開閉
  const hamburger = document.getElementById('hamburger');
  const headerNav = document.getElementById('headerNav');

  if (hamburger && headerNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      headerNav.classList.toggle('active');
    });
  }

  // 6. スマホ用アコーディオン
  const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
  const toggleDropdown = (toggle) => {
    const dropdown = toggle.parentElement.nextElementSibling;
    if (!dropdown) {
      return;
    }

    const isOpen = dropdown.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  };

  dropdownToggles.forEach(toggle => {
    toggle.setAttribute('aria-expanded', String(toggle.classList.contains('active')));
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      toggleDropdown(toggle);
    });
  });

  document.querySelectorAll('.menu-item-wrapper .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.matchMedia('(max-width: 768px)').matches) {
        e.preventDefault();
        const toggle = link.nextElementSibling;
        if (toggle && toggle.classList.contains('dropdown-toggle')) {
          toggleDropdown(toggle);
        }
      }
    });
  });

});