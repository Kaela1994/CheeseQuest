document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     1. Mobile Hamburger Navigation Drawer
     ========================================= */
  const menuToggle = document.getElementById('menu-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      primaryNav.classList.toggle('is-open');
    });

    // Close drawer after tapping a link on mobile
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
      });
    });
  }

  /* =========================================
     2. Sync "Accept Quest" Buttons with Order Form
     ========================================= */
  const questButtons = document.querySelectorAll('.btn-quest');
  const boardSelect = document.getElementById('board-select');
  const orderSection = document.getElementById('order');

  questButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedBoard = button.getAttribute('data-board');

      if (boardSelect && selectedBoard) {
        boardSelect.value = selectedBoard;

        // Briefly highlight the dropdown so the customer sees it updated
        boardSelect.classList.remove('is-highlighted');
        void boardSelect.offsetWidth; // Restart highlight cleanly
        boardSelect.classList.add('is-highlighted');

        setTimeout(() => {
          boardSelect.classList.remove('is-highlighted');
        }, 1600);
      }

      if (orderSection) {
        orderSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* =========================================
     3. Accessible FAQ Accordion
     ========================================= */
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach((question) => {
    question.addEventListener('click', () => {
      const isExpanded = question.getAttribute('aria-expanded') === 'true';
      const answer = question.nextElementSibling;

      // Close other open items
      faqQuestions.forEach((otherBtn) => {
        if (otherBtn !== question) {
          otherBtn.setAttribute('aria-expanded', 'false');
          if (otherBtn.nextElementSibling) {
            otherBtn.nextElementSibling.hidden = true;
          }
        }
      });

      // Toggle clicked item
      question.setAttribute('aria-expanded', String(!isExpanded));
      if (answer) {
        answer.hidden = isExpanded;
      }
    });
  });
});