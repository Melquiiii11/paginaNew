
const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

function initScrollReveal() {
  const revealOptions = { delay: 500, distance: "50px", origin: "bottom", duration: 1000 };
  ScrollReveal().reveal(".showcase", { ...revealOptions, delay: 200 });
  ScrollReveal().reveal(".news-cards", revealOptions);
  ScrollReveal().reveal(".banner-one", revealOptions);
  ScrollReveal().reveal(".banner-two", revealOptions);
  ScrollReveal().reveal(".social", revealOptions);
}

initScrollReveal();
