const API = "http://localhost:5000/api"; // change after you deploy the backend
const form = document.getElementById("quoteForm");
const statusText = document.getElementById("status");
document.getElementById("year").textContent = new Date().getFullYear();

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const button = form.querySelector("button");
  button.disabled = true;
  statusText.textContent = "Sending…";
  try {
    const res = await fetch(`${API}/quotes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    statusText.textContent = "Request sent. We will call you back.";
    form.reset();
  } catch (err) {
    statusText.textContent = "Request not sent. Please call 077 545 3007.";
    console.error(err);
  } finally {
    button.disabled = false;
  }
});
