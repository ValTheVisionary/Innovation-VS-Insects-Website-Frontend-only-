document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector("#container");
    const text = document.querySelector(".contact-text");
    const typingText = document.querySelector("#typing-text");
  
    typingText.textContent = "Trust Us With Your Problems.";
  
    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            container.classList.add("animate");
            text.classList.add("animate");
            typingText.classList.add("typing");
  
            observer.disconnect(); 
          }
        });
      },
      { threshold: 0.3 }
    );
  
    observer.observe(container);
  });

/* Check products.js for code explanation because its basically the same */