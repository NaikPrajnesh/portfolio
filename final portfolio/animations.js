document.addEventListener("DOMContentLoaded", () => {

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("show");

      }

    });

  }, {
    threshold: 0.2
  });

  document.querySelectorAll(
    ".project-card, .skill, .contact-form, .hero-content, .resume-container, .about-content"
  ).forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

  });

});