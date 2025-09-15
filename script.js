// header
// Get elements
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navLinkItems = document.querySelectorAll('.nav-links li a');

// Toggle menu on hamburger click
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Auto-close menu after route click (mobile)
navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      navLinks.classList.remove('active');
    }
  });
});

// Testimonials
$(document).ready(function(){
  $('.testimonial_owlCarousel').owlCarousel({
      loop: true,
      margin: 10,
      dots: false,
      nav: true,
      autoplay: false,
      smartSpeed: 3000,
      autoplayTimeout: 4000,
      responsive: {
          0: {
              items: 1
          },
          600: {
              items: 1
          },
          1000: {
              items: 1
          }
      }
  });
});

// Footer

$(document).ready(function() {
  // Smooth scrolling for navigation links
  $('a[href*="#"]').on('click', function(e) {
    e.preventDefault();
    var target = this.hash;
    var $target = $(target);
    // Scroll smoothly
    if ($target.length) {
      $('html, body').animate({
        scrollTop: $target.offset().top - 70
      }, 800, 'swing');
    }
    // Sync active classes on header and footer nav based on clicked link
    syncActiveNav(target);
  });

  function syncActiveNav(hash) {
    // Remove active from all header links, add to matching
    $('header .nav-links a').removeClass('active');
    $(`header .nav-links a[href="${hash}"]`).addClass('active');

    // Remove active from all footer links, add to matching
    $('footer .footer-nav a').removeClass('active');
    $(`footer .footer-nav a[href="${hash}"]`).addClass('active');
  }

  // Update active on scroll or hash change as well
  $(window).on('hashchange scroll', () => {
    let scrollPos = $(document).scrollTop() + 80; // offset for fixed header
    let currentHash = '#home';

    $('section[id]').each(function() {
      var sectionTop = $(this).offset().top;
      if (scrollPos >= sectionTop) {
        currentHash = '#' + $(this).attr('id');
      }
    });

    syncActiveNav(currentHash);
  });

  // Initialize Owl Carousel for testimonials
  $(".testimonial_owlCarousel").owlCarousel({
    loop: true,
    margin: 10,
    nav: true,
    items: 1,
    autoplay: true,
    autoplayTimeout: 5000,
    autoplayHoverPause: true
  });

  // On page load, sync active based on current hash
  syncActiveNav(window.location.hash || '#home');
});

