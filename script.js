const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
}
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 },
);
revealElements.forEach((el) => observer.observe(el));
const bars = document.querySelectorAll(".bar span");
const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width =
          entry.target.getAttribute("data-width") + "%";
      }
    });
  },
  { threshold: 0.45 },
);
bars.forEach((bar) => barObserver.observe(bar));
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMessage");
if (form && msg) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    if (!name || !email || !subject || !message) {
      msg.textContent = "Please complete all fields before sending.";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = "Please enter a valid email address.";
      return;
    }
    msg.textContent =
      "Thank you. Your message has been validated successfully.";
    form.reset();
  });
}
