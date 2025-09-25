// Toggle sidebar
const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");

hamburger.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// Hide/Show navbar on scroll
let lastScroll = 0;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll) {
    navbar.style.top = "-70px"; // sembunyikan navbar
  } else {
    navbar.style.top = "0"; // tampilkan lagi
  }
  lastScroll = currentScroll;
});
