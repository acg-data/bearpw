document.addEventListener('DOMContentLoaded', function() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const button = item.querySelector('.faq-button');

    if (button) {
      button.addEventListener('click', function() {
        const answer = item.querySelector('.faq-answer');
        const icon = button.querySelector('svg');

        if (answer && icon) {
          answer.classList.toggle('hidden');

          if (answer.classList.contains('hidden')) {
            icon.style.transform = 'rotate(0deg)';
          } else {
            icon.style.transform = 'rotate(45deg)';
          }

          const isExpanded = !answer.classList.contains('hidden');
          button.setAttribute('aria-expanded', isExpanded);

          if (isExpanded) {
            button.classList.add('active');
          } else {
            button.classList.remove('active');
          }
        }
      });
    }
  });

  const accordion = document.querySelector('.faq-accordion');
  if (accordion) {
    accordion.addEventListener('click', function(e) {
      const clickedButton = e.target.closest('.faq-button');
      if (!clickedButton) return;

      const clickedItem = clickedButton.closest('.faq-item');
      const allItems = accordion.querySelectorAll('.faq-item');

      allItems.forEach(item => {
        if (item !== clickedItem) {
          const answer = item.querySelector('.faq-answer');
          const button = item.querySelector('.faq-button');
          const icon = button ? button.querySelector('svg') : null;

          if (answer) {
            answer.classList.add('hidden');
          }

          if (icon) {
            icon.style.transform = 'rotate(0deg)';
          }

          if (button) {
            button.classList.remove('active');
            button.setAttribute('aria-expanded', 'false');
          }
        }
      });
    });
  }
});
