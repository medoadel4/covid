$(document).ready(function() {
  // Smooth scroll for navbar links
  $('a.nav-link').on('click', function(e) {
    var target = $(this).attr('href');
    if (target.startsWith('#')) {
      e.preventDefault();
      $('html, body').animate({
        scrollTop: $(target).offset().top - 70
      }, 700);
    }
  });

  // Scroll To Top Button
  const scrollBtn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', function() {
    if (window.scrollY > window.innerHeight * 0.7) {
      scrollBtn.style.display = 'flex';
    } else {
      scrollBtn.style.display = 'none';
    }
  });
  scrollBtn.onclick = function() {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  // Dark Mode Button with text change
  const darkBtn = document.getElementById('darkModeBtn');
  darkBtn.onclick = function() {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
      darkBtn.textContent = 'Light Mode';
    } else {
      darkBtn.textContent = 'Dark Mode';
    }
  };
});