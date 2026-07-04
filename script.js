const btn = document.getElementById("modeBtn");

btn.onclick = () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    btn.innerHTML = "☀️";
  } else {
    btn.innerHTML = "🌙";
  }
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

document.querySelectorAll(".card").forEach((card) => {
  card.style.opacity = 0;
  card.style.transform = "translateY(40px)";
  card.style.transition = ".6s";

  observer.observe(card);
});
