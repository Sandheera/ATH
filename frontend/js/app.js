document.getElementById("year").textContent = new Date().getFullYear();

const quoteForm = document.getElementById("quoteForm");
if (quoteForm) {
  const status = document.getElementById("status");
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(quoteForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = encodeURIComponent(`Quotation request: ${service}`);
    const body = encodeURIComponent(`Name: ${name}\nGmail: ${email}\nPhone: ${phone}\nService: ${service}\nDetails: ${message || "-"}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=athukoralawatersuppliers@gmail.com&su=${subject}&body=${body}`;

    status.textContent = "Opening Gmail...";
    window.location.href = gmailUrl;
  });
}

const clientSlides = [...document.querySelectorAll(".client-logo-slide")];
if (clientSlides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let currentClientSlide = 0;
  window.setInterval(() => {
    clientSlides[currentClientSlide].classList.remove("active");
    currentClientSlide = (currentClientSlide + 1) % clientSlides.length;
    clientSlides[currentClientSlide].classList.add("active");
  }, 4000);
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
