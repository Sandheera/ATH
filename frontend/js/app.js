document.getElementById("year").textContent = new Date().getFullYear();

const quoteForm = document.getElementById("quoteForm");
if (quoteForm) {
  const status = document.getElementById("status");
  quoteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = quoteForm.querySelector("button[type='submit']");
    submitButton.disabled = true;
    status.textContent = "Sending...";

    try {
      const response = await fetch("http://localhost:5000/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(quoteForm)))
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to send request");
      status.textContent = "Request sent. We will call you back.";
      quoteForm.reset();
    } catch (error) {
      status.textContent = error.message || "Request not sent. Please call 077 545 3007.";
      console.error(error);
    } finally {
      submitButton.disabled = false;
    }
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
