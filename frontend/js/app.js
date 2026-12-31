document.getElementById("year").textContent = new Date().getFullYear();

const heroSlides = [...document.querySelectorAll(".hero-slide")];
if (heroSlides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let currentHeroSlide = 0;
  window.setInterval(() => {
    heroSlides[currentHeroSlide].classList.remove("active");
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    heroSlides[currentHeroSlide].classList.add("active");
  }, 2500);
}
