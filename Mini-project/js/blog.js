const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, {
    threshold: 0.3
  });
  
  document.querySelectorAll(".animate-left, .animate-right, .typing-text")
    .forEach(el => observer.observe(el));

/* Same thing as products.js */