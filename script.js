// Slideshow
let slideIndex = 0;
function showSlides() {
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => slide.classList.remove('active'));
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add('active');
}
setInterval(showSlides, 3000);

// Product Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.product');
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        products.forEach(product => {
            if (filter === 'all' || product.dataset.category === filter) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
    });
});

// Shopping Cart Simulation
let cartCount = 0;
const cartCountEl = document.getElementById('cart-count');
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        cartCount++;
        cartCountEl.textContent = cartCount;
        alert('Item added to cart!');
    });
});

// Carousel
let carouselIndex = 0;
const carouselImgs = document.querySelectorAll('.carousel-img');
document.querySelector('.next').addEventListener('click', () => {
    carouselImgs[carouselIndex].classList.remove('active');
    carouselIndex = (carouselIndex + 1) % carouselImgs.length;
    carouselImgs[carouselIndex].classList.add('active');
});
document.querySelector('.prev').addEventListener('click', () => {
    carouselImgs[carouselIndex].classList.remove('active');
    carouselIndex = (carouselIndex - 1 + carouselImgs.length) % carouselImgs.length;
    carouselImgs[carouselIndex].classList.add('active');
});

// Contact Form Validation
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    if (name && email && message) {
        alert('Message sent successfully!');
        // In a real site, send to server
    } else {
        alert('Please fill all fields.');
    }
});

// Smooth Scrolling
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}






document.addEventListener("DOMContentLoaded", function() {
    const icons = document.querySelectorAll(".social-icons a i");

    icons.forEach(icon => {
        icon.addEventListener("click", () => {
            // Simple click animation
            icon.style.transform = "scale(1.5)";
            setTimeout(() => {
                icon.style.transform = "scale(1.3)"; // original hover scale
            }, 200);

            // Optional: log clicked icon
            console.log(icon.parentElement.className + " clicked!");
        });
    });
});


