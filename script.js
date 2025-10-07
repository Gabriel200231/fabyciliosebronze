// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Mobile Social Icons Scroll Control
const mobileSocialIcons = document.querySelector('.mobile-social-icons');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Only apply on mobile (screen width <= 768px)
    if (window.innerWidth <= 768) {
        if (scrollTop > 100) {
            // Scrolling down - hide icons
            mobileSocialIcons.classList.add('hidden');
        } else {
            // Near top - show icons
            mobileSocialIcons.classList.remove('hidden');
        }
    }
    
    lastScrollTop = scrollTop;
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .testimonial, .feature, .contact-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Video placeholder click handler
const videoPlaceholder = document.querySelector('.video-placeholder');
if (videoPlaceholder) {
    videoPlaceholder.addEventListener('click', () => {
        // Here you would replace with actual video implementation
        alert('Vídeo de depoimento será implementado aqui!');
    });
}

// Payment button click handler
const paymentButton = document.getElementById('payment-button');
if (paymentButton) {
    paymentButton.addEventListener('click', (e) => {
        e.preventDefault();
        // Here you would add the actual payment link
        alert('Link de pagamento será adicionado aqui!');
    });
}

// Contact form submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Basic validation
        if (!name || !email || !phone || !message) {
            alert('Por favor, preencha todos os campos!');
            return;
        }
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Counter animation for statistics
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Animate counters when they come into view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const finalValue = parseInt(target.getAttribute('data-target'));
            animateCounter(target, finalValue);
            counterObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

// Add counter animation to any element with data-target attribute
document.querySelectorAll('[data-target]').forEach(el => {
    counterObserver.observe(el);
});

// Loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add loading class to body initially
document.body.classList.add('loading');

// Remove loading class after page load
window.addEventListener('load', () => {
    setTimeout(() => {
        document.body.classList.remove('loading');
        document.body.classList.add('loaded');
    }, 500);
});

// Add CSS for loading animation
const style = document.createElement('style');
style.textContent = `
    .loading {
        overflow: hidden;
    }
    
    .loading::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #d4af37, #f4d03f);
        z-index: 9999;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    
    .loading::after {
        content: '';
        position: fixed;
        top: 50%;
        left: 50%;
        width: 50px;
        height: 50px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-top: 3px solid white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        z-index: 10000;
        transform: translate(-50%, -50%);
    }
    
    @keyframes spin {
        0% { transform: translate(-50%, -50%) rotate(0deg); }
        100% { transform: translate(-50%, -50%) rotate(360deg); }
    }
    
    .loaded .loading::before,
    .loaded .loading::after {
        display: none;
    }
`;
document.head.appendChild(style);

// Add advanced hover effects for service cards
document.querySelectorAll('.service-card').forEach((card, index) => {
    // Stagger animation delay
    card.style.animationDelay = `${index * 0.2}s`;
    
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) scale(1.05) rotateY(5deg)';
        card.style.filter = 'brightness(1.1) saturate(1.2)';
        card.style.animation = 'glow 1s ease-in-out infinite, float 3s ease-in-out infinite';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
        card.style.filter = 'brightness(1) saturate(1)';
        card.style.animation = 'float 6s ease-in-out infinite';
    });
    
    // Add click effect
    card.addEventListener('click', () => {
        card.style.animation = 'pulse 0.6s ease-in-out';
        setTimeout(() => {
            card.style.animation = 'float 6s ease-in-out infinite';
        }, 600);
    });
});

// Add advanced click effects for buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Create multiple ripple effects
        for(let i = 0; i < 3; i++) {
            setTimeout(() => {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height) + (i * 20);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.style.background = `radial-gradient(circle, rgba(255,255,255,${0.3 - i*0.1}) 0%, transparent 70%)`;
                ripple.style.borderRadius = '50%';
                ripple.style.position = 'absolute';
                ripple.style.pointerEvents = 'none';
                ripple.style.animation = 'ripple-animation 0.8s ease-out';
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 800);
            }, i * 100);
        }
        
        // Add color shift effect
        this.style.animation = 'colorShift 0.5s ease-in-out';
        setTimeout(() => {
            this.style.animation = 'gradientShift 3s ease infinite';
        }, 500);
    });
});

// Add ripple effect CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Add scroll-to-top functionality
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #e91e63, #d4af37);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    box-shadow: 0 4px 15px rgba(233, 30, 99, 0.3);
    transition: all 0.3s ease;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
`;

document.body.appendChild(scrollToTopBtn);

// Add WhatsApp button functionality
const scrollToBottomBtn = document.createElement('a');
scrollToBottomBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
scrollToBottomBtn.className = 'scroll-to-bottom';
scrollToBottomBtn.href = 'https://wa.me/5511999999999';
scrollToBottomBtn.target = '_blank';
scrollToBottomBtn.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: #25d366;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);
    transition: all 0.3s ease;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    animation: bounce 2s infinite;
`;

// Add bounce animation
const bounceStyle = document.createElement('style');
bounceStyle.textContent = `
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-10px);
        }
        60% {
            transform: translateY(-5px);
        }
    }
`;
document.head.appendChild(bounceStyle);

document.body.appendChild(scrollToBottomBtn);

// Show/hide scroll buttons
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Show/hide scroll to top button (quando estiver no final)
    if (scrollY > documentHeight - 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
    
    // Show WhatsApp button always
    scrollToBottomBtn.style.opacity = '1';
    scrollToBottomBtn.style.visibility = 'visible';
});

// Scroll to top functionality
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// WhatsApp button functionality - no scroll needed, just link

// Add hover effect to scroll to top button
scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.transform = 'scale(1.1)';
    scrollToTopBtn.style.boxShadow = '0 6px 20px rgba(233, 30, 99, 0.4)';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.transform = 'scale(1)';
    scrollToTopBtn.style.boxShadow = '0 4px 15px rgba(233, 30, 99, 0.3)';
});

// Add hover effect to WhatsApp button
scrollToBottomBtn.addEventListener('mouseenter', () => {
    scrollToBottomBtn.style.transform = 'scale(1.1)';
    scrollToBottomBtn.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.4)';
    scrollToBottomBtn.style.background = '#128c7e';
});

scrollToBottomBtn.addEventListener('mouseleave', () => {
    scrollToBottomBtn.style.transform = 'scale(1)';
    scrollToBottomBtn.style.boxShadow = '0 4px 15px rgba(37, 211, 102, 0.3)';
    scrollToBottomBtn.style.background = '#25d366';
});



// Add dynamic background changes
function addDynamicBackgrounds() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
        // Skip the services and course sections to keep their original backgrounds
        if (section.classList.contains('services') || section.classList.contains('course')) {
            return;
        }
        
        const colors = [
            'linear-gradient(135deg, #fce4ec, #f8bbd9, #e1bee7)',
            'linear-gradient(135deg, #e1bee7, #f8bbd9, #f4d03f)',
            'linear-gradient(135deg, #f4d03f, #e91e63, #9c27b0)',
            'linear-gradient(135deg, #9c27b0, #d4af37, #e91e63)'
        ];
        
        section.style.background = colors[index % colors.length];
        section.style.backgroundSize = '400% 400%';
        section.style.animation = 'gradientShift 8s ease infinite';
    });
}

// Initialize all effects
document.addEventListener('DOMContentLoaded', () => {
    addDynamicBackgrounds();
});

// Flash Lash Info Toggle
function toggleFlashLashInfo() {
    const info = document.getElementById('flash-lash-info');
    const button = document.querySelector('.btn-flash-lash');
    
    if (info.style.display === 'none' || info.style.display === '') {
        info.style.display = 'block';
        button.textContent = '- Menos sobre Flash Lash';
        button.style.background = 'linear-gradient(135deg, #c2185b, #b8860b)';
        button.style.boxShadow = '0 4px 15px rgba(194, 24, 91, 0.3)';
        
        // Scroll suave para a seção
        info.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        info.style.display = 'none';
        button.textContent = '+ Sobre Flash Lash';
        button.style.background = 'linear-gradient(135deg, #e91e63, #d4af37)';
        button.style.boxShadow = '0 4px 15px rgba(233, 30, 99, 0.3)';
    }
}

// Special rotation: 2 cards + bronze video sequence
let currentSlideIndex = 0;
const totalSlides = 2; // Only 2 normal cards
let autoRotateInterval;
let isBronzeVideoMode = false;

function showBronzeVideo() {
    const cards = document.querySelectorAll('.service-card');
    const dots = document.querySelectorAll('.dot');
    
    // Hide all cards except bronze (index 1)
    cards.forEach((card, index) => {
        if (index === 1) { // Bronze card
            card.classList.add('active');
            card.style.display = 'flex';
        } else {
            card.classList.remove('active');
            card.style.display = 'none';
        }
    });
    
    // Update dots - show only bronze dot
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === 1);
    });
    
    isBronzeVideoMode = true;
}

function showNormalCards() {
    const cards = document.querySelectorAll('.service-card');
    const dots = document.querySelectorAll('.dot');
    const track = document.querySelector('.carousel-track');
    
    // Show all cards
    cards.forEach((card, index) => {
        card.style.display = 'flex';
        if (index === currentSlideIndex) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
    
    // Create sliding effect - only move between first 2 cards
    const translateX = -currentSlideIndex * 50; // 50% per slide
    track.style.transform = `translateX(${translateX}%)`;
    
    // Update dots - only show first 2 dots as active
    dots.forEach((dot, index) => {
        if (index < 2) {
            dot.classList.toggle('active', index === currentSlideIndex);
        } else {
            dot.classList.remove('active');
        }
    });
    
    isBronzeVideoMode = false;
}

// Services Slider System
let currentService = 0;
const totalServices = 3;

function nextService() {
    if (currentService < totalServices - 1) {
        currentService++;
    } else {
        currentService = 0; // Loop back to first
    }
    updateServiceSlider();
}

function previousService() {
    if (currentService > 0) {
        currentService--;
    } else {
        currentService = totalServices - 1; // Loop to last
    }
    updateServiceSlider();
}

function updateServiceSlider() {
    const slides = document.querySelectorAll('.service-slide');
    
    // Remove active class from all slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Add active class to current slide
    if (slides[currentService]) {
        slides[currentService].classList.add('active');
    }
}

// Initialize slider
document.addEventListener('DOMContentLoaded', () => {
    updateServiceSlider();
});

function startAutoRotation() {
    // Clear existing interval if any
    if (autoRotateInterval) {
        clearInterval(autoRotateInterval);
    }
    
    let cycleCount = 0;
    
    function rotationCycle() {
        if (cycleCount % 3 === 0) {
            // Show bronze video for 15 seconds
            showBronzeVideo();
            setTimeout(() => {
                showNormalCards();
                cycleCount++;
                autoRotateInterval = setTimeout(rotationCycle, 10000); // 10 seconds for normal cards
            }, 15000); // 15 seconds for bronze video
        } else {
            // Show normal cards for 10 seconds
            showNormalCards();
            moveCarousel(1);
            cycleCount++;
            autoRotateInterval = setTimeout(rotationCycle, 10000);
        }
    }
    
    // Start the cycle
    rotationCycle();
}

function stopAutoRotation() {
    if (autoRotateInterval) {
        clearInterval(autoRotateInterval);
        autoRotateInterval = null;
    }
}

function startInfiniteRotation() {
    // Clear existing interval if any
    if (autoRotateInterval) {
        clearInterval(autoRotateInterval);
    }
    
    // Start infinite rotation between cards and bronze video
    let rotationStep = 0;
    
    function infiniteCycle() {
        if (rotationStep === 0) {
            // Show bronze video for 15 seconds
            showBronzeVideo();
            rotationStep = 1;
            autoRotateInterval = setTimeout(infiniteCycle, 15000);
        } else if (rotationStep === 1) {
            // Show first card for 10 seconds
            currentSlideIndex = 0;
            showNormalCards();
            rotationStep = 2;
            autoRotateInterval = setTimeout(infiniteCycle, 10000);
        } else if (rotationStep === 2) {
            // Show second card for 10 seconds
            currentSlideIndex = 1;
            showNormalCards();
            rotationStep = 0; // Reset to bronze video
            autoRotateInterval = setTimeout(infiniteCycle, 10000);
        }
    }
    
    // Start the infinite cycle
    infiniteCycle();
}

// Removed currentSlide function - using arrows only

// Initialize first card as active (manual navigation only)
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.service-card');
    if (cards.length > 0) {
        // Start with normal cards - no auto rotation
        showNormalCards();
    }
    
    // Test if arrows are working
    console.log('Arrows should be visible now');
    const arrows = document.querySelectorAll('.arrow-btn');
    console.log('Found arrows:', arrows.length);
});

// PDF Viewer Function
function downloadPDF(type) {
    console.log('Visualizando PDF do tipo:', type);
    
    // PDF original baseado no tipo
    const pdfContent = type === 'cilios' ? {
        title: 'PDF Cílios - Tendências e Cuidados',
        file: 'Pdf Cilios.pdf'
    } : {
        title: 'PDF Bronze - Tendências e Cuidados',
        file: 'Pdf Bronze.pdf'
    };
    
    // Criar modal para visualizar PDF
    const modal = document.createElement('div');
    modal.className = 'pdf-modal';
    modal.innerHTML = `
        <div class="pdf-modal-content">
            <div class="pdf-modal-header">
                <h3>${pdfContent.title}</h3>
                <button class="pdf-close-btn" onclick="closePDFModal()">&times;</button>
            </div>
            <div class="pdf-modal-body">
                <iframe src="./${pdfContent.file}" 
                        width="100%" 
                        height="600px" 
                        frameborder="0"
                        style="border-radius: 0 0 10px 10px;">
                </iframe>
            </div>
        </div>
    `;
    
    // Adicionar estilos do modal
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        .pdf-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .pdf-modal-content {
            background: white;
            border-radius: 10px;
            width: 90%;
            max-width: 900px;
            max-height: 90vh;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        
        .pdf-modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px;
            background: linear-gradient(135deg, #e91e63, #d4af37);
            color: white;
        }
        
        .pdf-modal-header h3 {
            margin: 0;
            font-size: 1.2rem;
        }
        
        .pdf-close-btn {
            background: none;
            border: none;
            color: white;
            font-size: 2rem;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .pdf-close-btn:hover {
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
        }
        
        .pdf-modal-body {
            padding: 0;
            max-height: 80vh;
            overflow: hidden;
        }
        
        .pdf-modal-body iframe {
            width: 100%;
            height: 600px;
            border: none;
            border-radius: 0 0 10px 10px;
        }
        
        @media (max-width: 768px) {
            .pdf-modal {
                padding: 10px;
            }
            
            .pdf-modal-content {
                width: 95%;
                max-height: 95vh;
            }
            
            .pdf-modal-body iframe {
                height: 500px;
            }
        }
    `;
    
    document.head.appendChild(modalStyles);
    document.body.appendChild(modal);
    
    // Fechar modal ao clicar fora
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closePDFModal();
        }
    });
}

// Função para fechar o modal
function closePDFModal() {
    const modal = document.querySelector('.pdf-modal');
    if (modal) {
        modal.remove();
    }
}

// Garantir reprodução suave do vídeo de bronze (Desktop e Mobile)
document.addEventListener('DOMContentLoaded', () => {
    const bronzeVideo = document.querySelector('.demo-video');
    if (bronzeVideo) {
        // Configurar vídeo para reprodução suave SEM SOM
        bronzeVideo.muted = true;
        bronzeVideo.volume = 0;
        
        bronzeVideo.addEventListener('loadstart', () => {
            bronzeVideo.muted = true;
            bronzeVideo.volume = 0;
            bronzeVideo.play();
        });
        
        // Garantir que o vídeo continue rodando SEM SOM
        bronzeVideo.addEventListener('pause', () => {
            bronzeVideo.muted = true;
            bronzeVideo.volume = 0;
            bronzeVideo.play();
        });
        
        // Otimizar para desktop e mobile SEM SOM
        bronzeVideo.addEventListener('canplay', () => {
            bronzeVideo.muted = true;
            bronzeVideo.volume = 0;
            bronzeVideo.play();
        });
        
        // Otimizar para desktop - melhor qualidade SEM SOM
        bronzeVideo.addEventListener('loadeddata', () => {
            bronzeVideo.muted = true;
            bronzeVideo.volume = 0;
            bronzeVideo.play();
        });
        
        // Detectar se é desktop ou mobile
        const isDesktop = window.innerWidth > 768;
        
        if (isDesktop) {
            // Otimizações específicas para desktop
            bronzeVideo.style.imageRendering = 'crisp-edges';
            bronzeVideo.style.imageRendering = '-webkit-optimize-contrast';
            
            // Verificação mais frequente no desktop SEM SOM
            setInterval(() => {
                bronzeVideo.muted = true;
                bronzeVideo.volume = 0;
                if (bronzeVideo.paused) {
                    bronzeVideo.play();
                }
            }, 500);
        } else {
            // Verificação padrão para mobile SEM SOM
            setInterval(() => {
                bronzeVideo.muted = true;
                bronzeVideo.volume = 0;
                if (bronzeVideo.paused) {
                    bronzeVideo.play();
                }
            }, 1000);
        }
        
        // Garantir reprodução contínua em ambos
        bronzeVideo.addEventListener('ended', () => {
            bronzeVideo.currentTime = 0;
            bronzeVideo.play();
        });
        
        // Otimizar performance
        bronzeVideo.addEventListener('waiting', () => {
            bronzeVideo.play();
        });
    }
});

// Course enrollment function
function enrollCourse(courseType) {
    if (courseType === 'bronze-presencial') {
        alert('Inscrição no Curso Presencial de Bronze!\n\nEm breve você receberá mais informações sobre o curso.');
    } else if (courseType === 'cilios-online') {
        alert('Inscrição no Curso Online de Cílios!\n\nAcesso ao curso será liberado em breve.');
    }
}

console.log('Site carregado com sucesso! 🎉✨');
