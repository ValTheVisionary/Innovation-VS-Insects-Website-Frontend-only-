document.addEventListener("DOMContentLoaded", () => {
  const pricingSection = document.querySelector(".pricing-section");

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          pricingSection.classList.add("animate");
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  observer.observe(pricingSection);
});

// See products.js for more info