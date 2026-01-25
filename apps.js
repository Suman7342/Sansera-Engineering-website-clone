let currentSlide = 0;
let direction = 1; // 1 for forward, -1 for backward
const slides = document.querySelectorAll('.slidees');
const dots = document.querySelectorAll('.dot');
const slidesContainer = document.querySelector('.slidess');

function showSlide(index) {
    // Keep currentSlide within bounds
    if (currentSlide < 0) currentSlide = 0;
    if (currentSlide >= slides.length) currentSlide = slides.length - 1;
    
    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Auto-advance slides with back-and-forth motion
setInterval(() => {
    currentSlide += direction;
    
    // Reverse direction at the ends
    if (currentSlide >= slides.length - 1) {
        direction = -1; // Start going backward
    } else if (currentSlide <= 0) {
        direction = 1; // Start going forward
    }
    
    showSlide(currentSlide);
}, 3000); // 3 seconds per slide

// Initialize first slide
showSlide(currentSlide);