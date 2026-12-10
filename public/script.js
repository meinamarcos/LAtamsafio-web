document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".topbar nav");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));


// Rotación de las imágenes principales: cambia cada 45 segundos.
const slides = [...document.querySelectorAll(".hero-slideshow .slide")];
const slideNumber = document.getElementById("slide-number");
if (slides.length > 1) {
  let currentSlide = 0;
  window.setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
    if (slideNumber) slideNumber.textContent = String(currentSlide + 1).padStart(2, "0");
  }, 45000);
}
