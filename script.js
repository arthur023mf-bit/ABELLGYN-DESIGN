// ================= LOADING =================
window.addEventListener("load", () => {
  const loading = document.getElementById("loading-screen");

  setTimeout(() => {
    loading.style.opacity = "0";
    loading.style.pointerEvents = "none";
  }, 1200);
});

// ================= CURSOR =================
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
  if (cursor) {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  }
});

// ================= NAVBAR SCROLL EFFECT =================
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");

  if (header) {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
});

// ================= MENU =================
document.querySelectorAll("nav ul li a").forEach(link => {

  link.addEventListener("click", (e) => {

    const href = link.getAttribute("href");

    // Apenas faz scroll nos links internos
    if (href.startsWith("#")) {

      e.preventDefault();

      const target = document.querySelector(href);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth"
        });
      }

    }

    // Links como contato.html serão abertos normalmente

  });

});

// ================= SCROLL REVEAL =================
const elements = document.querySelectorAll(".fade");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.15
});

elements.forEach(el => observer.observe(el));

// ================= CARDS =================
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.transform = `
      perspective(1000px)
      rotateX(${(y - rect.height / 2) / 15}deg)
      rotateY(${(x - rect.width / 2) / 15}deg)
      scale(1.05)
    `;

  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });

});