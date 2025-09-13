// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('header nav');

if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    // Remove Bootstrap's desktop-only utility if present and toggle our class
    nav.classList.remove('d-none');
    nav.classList.toggle('is-open');
  });
}

// Language Switcher
document.getElementById('languageSwitcher').addEventListener('change', (e) => {
  alert(`Language switched to: ${e.target.value}`);
});

// Swiper for News
const newsSwiper = new Swiper('.news-swiper-container', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 30,
  pagination: { 
    el: '.news-swiper-container .swiper-pagination', 
    clickable: true 
  },
  autoplay: { 
    delay: 5000, 
    disableOnInteraction: false 
  },
  effect: 'slide',
  speed: 600,
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 30
    },
    992: {
      slidesPerView: 3,
      spaceBetween: 30
    }
  }
});

// Swiper for Testimonials
const swiper = new Swiper('.swiper-container', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 500,
  pagination: { 
    el: '.swiper-pagination', 
    clickable: true 
  },
  navigation: { 
    nextEl: '.swiper-button-next', 
    prevEl: '.swiper-button-prev' 
  },
  autoplay: { 
    delay: 6000, 
    disableOnInteraction: false 
  },
  effect: 'slide',
  speed: 800,
  // Navigation Events
  on: {
    init: function () {
      console.log('Swiper initialized');
      // Access navigation elements
      console.log('Next button:', this.navigation.nextEl);
      console.log('Previous button:', this.navigation.prevEl);
    },
    slideChange: function () {
      console.log('Slide changed to:', this.activeIndex);
    },
    slideChangeTransitionStart: function () {
      console.log('Slide transition started');
    },
    slideChangeTransitionEnd: function () {
      console.log('Slide transition ended');
    },
    reachBeginning: function () {
      console.log('Reached beginning');
    },
    reachEnd: function () {
      console.log('Reached end');
    }
  }
});

// Navigation Methods 

// Function to go to next slide
function goToNextSlide() {
  if (swiper) {
    swiper.slideNext();
  }
}

// Function to go to previous slide
function goToPrevSlide() {
  if (swiper) {
    swiper.slidePrev();
  }
}

// Function to go to specific slide
function goToSlide(index) {
  if (swiper) {
    swiper.slideTo(index);
  }
}

// Function to start/stop autoplay
function toggleAutoplay() {
  if (swiper) {
    if (swiper.autoplay.running) {
      swiper.autoplay.stop();
      console.log('Autoplay stopped');
    } else {
      swiper.autoplay.start();
      console.log('Autoplay started');
    }
  }
}

// Add custom event listeners to navigation buttons
document.addEventListener('DOMContentLoaded', function() {
  const nextBtn = document.querySelector('.swiper-button-next');
  const prevBtn = document.querySelector('.swiper-button-prev');
  
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      console.log('Next button clicked');
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      console.log('Previous button clicked');
    });
  }
  
  // keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
      goToPrevSlide();
    } else if (e.key === 'ArrowRight') {
      goToNextSlide();
    }
  });
});

// Expose methods globally for external use
window.testimonialsSwiper = {
  next: goToNextSlide,
  prev: goToPrevSlide,
  goTo: goToSlide,
  toggleAutoplay: toggleAutoplay,
  swiper: swiper
};
