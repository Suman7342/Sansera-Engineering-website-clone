
let currentIndex = 0;
const slides = document.getElementById("slidess");
const totalSlides = document.querySelectorAll(".slidees").length;
const dotsContainer = document.getElementById("dots");

// create dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => showSlide(i));
  dotsContainer.appendChild(dot);
}

function showSlide(index) {
  if (index >= totalSlides) index = 0;
  if (index < 0) index = totalSlides - 1;
  currentIndex = index;
  slides.style.transform = `translateX(-${index * 100}%)`;

  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

// auto-slides
setInterval(() => {
  showSlide(currentIndex + 1);
}, 5000);



