const heroImages = Array.from(
    { length: 156 },
    (_, i) => `assets/products/${String(i + 1).padStart(3, "0")}.jpg`
);

const heroSlideshow = document.getElementById("heroSlideshow");

let currentImage = 0;

setInterval(() => {
    heroSlideshow.classList.add("fade-out");

    setTimeout(() => {
        currentImage = (currentImage + 1) % heroImages.length;

        heroSlideshow.src = heroImages[currentImage];

        heroSlideshow.onload = () => {
            heroSlideshow.classList.remove("fade-out");
        };
    }, 600);

}, 3000);