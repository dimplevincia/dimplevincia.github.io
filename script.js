document.addEventListener("DOMContentLoaded", () => {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".section, .project, .skill, .education-card, .timeline-item").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(18px)";
    el.style.transition = "opacity .65s ease, transform .65s ease";
    reveal.observe(el);
  });

  const style = document.createElement("style");
  style.textContent = ".visible{opacity:1!important;transform:translateY(0)!important}";
  document.head.appendChild(style);
});
