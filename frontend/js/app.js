document.getElementById("year").textContent = new Date().getFullYear();

const quoteForm = document.getElementById("quoteForm");
if (quoteForm) {
  const status = document.getElementById("status");
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(quoteForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = encodeURIComponent(`Quotation request: ${service}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nService: ${service}\nDetails: ${message || "-"}`);

    status.textContent = "Opening your email app...";
    window.location.href = `mailto:athukoralawatersuppliers@gmail.com?subject=${subject}&body=${body}`;
  });
}

const heroSlides = [...document.querySelectorAll(".hero-slide")];
if (heroSlides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let currentHeroSlide = 0;
  window.setInterval(() => {
    heroSlides[currentHeroSlide].classList.remove("active");
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    heroSlides[currentHeroSlide].classList.add("active");
  }, 2500);
}
