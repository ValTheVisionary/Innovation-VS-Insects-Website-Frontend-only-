/* This line waits for the content to be loaded before it executes the code */
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    /* This line basically observes the selected contents on screen and does something when it returns true */
    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        /* This line means do something when selected content is 20% (0.2) viewable */
        threshold: 0.2
      }
    );

    cards.forEach(card => observer.observe(card));
  });