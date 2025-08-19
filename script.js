
// Slider functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function changeSlide(index) {
    slides[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
}

function nextSlide() {
    const nextIndex = (currentSlide + 1) % slides.length;
    changeSlide(nextIndex);
}

// Auto-advance slides every 5 seconds
setInterval(nextSlide, 5000);

// Sticky nav functionality
function handleScroll() {
    const nav = document.querySelector('.sticky-nav');
    const windowScroll = window.scrollY;
    
    if (windowScroll > 50) {
        nav.classList.add('nav-scrolled');
    } else {
        nav.classList.remove('nav-scrolled');
    }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize Alpine.js data
document.addEventListener('alpine:init', () => {
    Alpine.data('app', () => ({
        windowScroll: 0,
        handleScroll() {
            this.windowScroll = window.scrollY;
        }
    }));
});

// FAQ accordion functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function() {
        const answer = this.nextElementSibling;
        const icon = this.querySelector('i');
        
        // Toggle answer
        answer.classList.toggle('hidden');
        
        // Dark
        if(localStorage.getItem('dark')){
            
            
            question.classList.toggle('bg-primary');
            question.classList.toggle('text-white');
            

        }else{
            question.classList.toggle('bg-primary');
            question.classList.toggle('text-white');

        }
        
        
        // Rotate icon
        if (answer.classList.contains('hidden')) {
            icon.style.transform = 'rotate(0deg)';
        } else {
            icon.style.transform = 'rotate(180deg)';
        }
    });
});

// Ventajas carousel functionality
let currentService = 0;
const services = ['ventaja-1','ventaja-2','ventaja-3','ventaja-4','ventaja-5','ventaja-6','ventaja-7'];
let carouselInterval;

function showService(index) {
    // Hide all service contents
    document.querySelectorAll('.servicio-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    // Show selected service
    document.getElementById(`${services[index]}`).classList.remove('hidden');
    
    // Update active button
    document.querySelectorAll('.servicio-btn').forEach((btn, i) => {
        if (i === index) {
            btn.classList.add('bg-primary', 'text-white');
            btn.classList.remove('bg-gray-100', 'dark:bg-dark-800');
        } else {
            btn.classList.remove('bg-primary', 'text-white');
            btn.classList.add('bg-gray-100', 'dark:bg-dark-800');
        }
    });

    document.querySelectorAll('.servicio-content').forEach((content, i) => {
        if (i === index) {
            //content.classList.add('bg-primary', 'text-white');
            content.classList.remove('hidden');
        } else {
            //content.classList.remove('bg-primary', 'text-white');
            content.classList.add('hidden');
        }
    });

    // Cambia la imagen de ventajas
    const ventajaImages = {
        'ventaja-1': './img/slider-11.jpg',
        'ventaja-2': './img/slider-5.jpg',
        'ventaja-3': './img/slider-8.jpeg',
        'ventaja-4': './img/slider-7.jpg',
        'ventaja-5': './img/slider-9.jpg',
        'ventaja-6': './img/slider-6.jpg',
        'ventaja-7': './img/slider-10.jpg'
    };
    const ventajasImage = document.getElementById('ventajas-image');
    const serviceId = services[index];
    if (ventajasImage && ventajaImages[serviceId]) {
        ventajasImage.style.opacity = 0;
        setTimeout(() => {
            ventajasImage.src = ventajaImages[serviceId];
            ventajasImage.style.opacity = 1;
        }, 400);
    }
    
    currentService = index;
}

function startCarousel() {
    carouselInterval = setInterval(() => {
        const nextService = (currentService + 1) % services.length;
        showService(nextService);
    }, 10000);
}

// Initialize services
document.addEventListener('DOMContentLoaded', () => {
    // Show first service by default
    showService(0);
    
    // Start carousel
    startCarousel();
    
    // Add click handlers for buttons
    document.querySelectorAll('.servicio-btn').forEach((btn, index) => {
        btn.addEventListener('click', () => {
            // Reset carousel timer
            clearInterval(carouselInterval);
            showService(index);
            startCarousel();
        });
    });
});


// Ventajas accordion functionality
document.addEventListener('DOMContentLoaded', () => {
    const ventajaItems = document.querySelectorAll('.ventaja-item');
    const ventajasImage = document.getElementById('ventajas-image');
    
    // Image mapping for each ventaja
    const ventajaImages = {
        'ventaja-1': '../img/slider-11.jpg',
        'ventaja-2': '../img/slider-5.jpg',
        'ventaja-3': '../img/slider-8.jpeg',
        'ventaja-4': '../img/slider-7.jpg',
        'ventaja-5': '../img/slider-9.jpg',
        'ventaja-6': '../img/slider-6.jpg',
        'ventaja-7': '../img/slider-10.jpg'
    };
    
    ventajaItems.forEach(item => {
        const button = item.querySelector('.servicio-btn');
        const content = item.querySelector('.servicio-content');
        const icon = button.querySelector('i');
        
        button.addEventListener('click', () => {
            // Close all other items
            ventajaItems.forEach(otherItem => {
                const otherContent = otherItem.querySelector('.servicio-content');
                const otherButton = otherItem.querySelector('.servicio-btn');
                const otherIcon = otherButton.querySelector('i');
                if (otherItem !== item) {
                    otherContent.classList.add('hidden');
                    otherItem.classList.remove('active');
                    otherButton.classList.remove('bg-primary', 'text-white');
                    otherButton.classList.add('bg-gray-100', 'dark:bg-dark-800');
                    otherIcon.style.transform = 'rotate(0deg)';
                }
            });

            // Toggle current item
            const isActive = item.classList.contains('active');
            if (isActive) {
                item.classList.remove('active');
                content.classList.add('hidden');
                button.classList.remove('bg-primary', 'text-white');
                button.classList.add('bg-gray-100', 'dark:bg-dark-800');
                icon.style.transform = 'rotate(0deg)';
            } else {
                item.classList.add('active');
                content.classList.remove('hidden');
                button.classList.add('bg-primary', 'text-white');
                button.classList.remove('bg-gray-100', 'dark:bg-dark-800');
                icon.style.transform = 'rotate(180deg)';
                // Update image
                const serviceId = button.getAttribute('data-service');
                if (ventajaImages[serviceId]) {
                    ventajasImage.src = ventajaImages[serviceId];
                }
            }
        });
    });
    
    // Open first item by default
    if (ventajaItems.length > 0) {
        const firstButton = ventajaItems[0].querySelector('.servicio-btn');
        const firstContent = ventajaItems[0].querySelector('.servicio-content');
        const firstIcon = firstButton.querySelector('i');
        
        firstContent.classList.remove('hidden');
        firstButton.classList.add('bg-primary', 'text-white');
        firstButton.classList.remove('bg-gray-100', 'dark:bg-dark-800');
        firstIcon.style.transform = 'rotate(180deg)';
    }
});

const target = document.getElementById('contador');
let yaContado = false;

const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
    if (entry.isIntersecting && !yaContado) {
    const contador = new window.countUp.CountUp('contador', 20, {
        duration: 3
    });

    const contador2 = new window.countUp.CountUp('contador2', 30000, {
        duration: 3
    });

    const contador3 = new window.countUp.CountUp('contador3', 800000, {
        duration: 3
    });

    const contador4 = new window.countUp.CountUp('contador4', 10000, {
        duration: 3
    });
    if (!contador.error) {
        contador.start();
        contador2.start();
        contador3.start();
        contador4.start();
        yaContado = true;
    } else {
        console.error(contador.error);
    }
    }
});
}, { threshold: 0.5 });

observer.observe(target);
