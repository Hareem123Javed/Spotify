        // Dark/Light Mode Toggle
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;
        const icon = themeToggle.querySelector('i');
        
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            if (body.classList.contains('light-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });
        
        // Modal Functionality
        const getStartedBtn = document.getElementById('getStartedBtn');
        const signupModal = document.getElementById('signupModal');
        const modalClose = document.getElementById('modalClose');
        
        getStartedBtn.addEventListener('click', () => {
            signupModal.classList.add('open');
        });
        
        modalClose.addEventListener('click', () => {
            signupModal.classList.remove('open');
        });
        
        // Close modal when clicking outside
        signupModal.addEventListener('click', (e) => {
            if (e.target === signupModal) {
                signupModal.classList.remove('open');
            }
        });
        
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Slider functionality
        function initSlider(sliderId, prevBtnClass, nextBtnClass) {
            const sliderTrack = document.getElementById(sliderId);
            const prevBtn = document.querySelector(prevBtnClass);
            const nextBtn = document.querySelector(nextBtnClass);
            const sliderItems = sliderTrack.querySelectorAll('.slider-item');
            
            let currentPosition = 0;
            const itemWidth = sliderItems[0].offsetWidth + 20; // width + gap
            const visibleItems = Math.floor(sliderTrack.offsetWidth / itemWidth);
            const maxPosition = (sliderItems.length - visibleItems) * itemWidth;
            
            // Update slider position
            function updateSliderPosition() {
                sliderTrack.style.transform = `translateX(-${currentPosition}px)`;
                
                // Show/hide navigation buttons based on position
                prevBtn.style.opacity = currentPosition <= 0 ? '0.5' : '1';
                prevBtn.style.pointerEvents = currentPosition <= 0 ? 'none' : 'all';
                
                nextBtn.style.opacity = currentPosition >= maxPosition ? '0.5' : '1';
                nextBtn.style.pointerEvents = currentPosition >= maxPosition ? 'none' : 'all';
            }
            
            // Next button click
            nextBtn.addEventListener('click', () => {
                if (currentPosition < maxPosition) {
                    currentPosition += itemWidth * visibleItems;
                    if (currentPosition > maxPosition) currentPosition = maxPosition;
                    updateSliderPosition();
                }
            });
            
            // Previous button click
            prevBtn.addEventListener('click', () => {
                if (currentPosition > 0) {
                    currentPosition -= itemWidth * visibleItems;
                    if (currentPosition < 0) currentPosition = 0;
                    updateSliderPosition();
                }
            });
            
            // Initialize slider
            updateSliderPosition();
            
            // Handle window resize
            window.addEventListener('resize', () => {
                const newVisibleItems = Math.floor(sliderTrack.offsetWidth / itemWidth);
                const newMaxPosition = (sliderItems.length - newVisibleItems) * itemWidth;
                
                if (currentPosition > newMaxPosition) {
                    currentPosition = newMaxPosition;
                }
                
                maxPosition = newMaxPosition;
                updateSliderPosition();
            });
        }
        
        // Initialize sliders
        document.addEventListener('DOMContentLoaded', () => {
            initSlider('recently-played-slider', '.prev-recently', '.next-recently');
            initSlider('artists-slider', '.prev-artists', '.next-artists');
        });
    // Scroll animation functionality
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal, .slide-left, .slide-right, .zoom');
    const cards = document.querySelectorAll('.cards-grid .card');
    
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
    
    // Animate cards individually
    for (let i = 0; i < cards.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = cards[i].getBoundingClientRect().top;
        const elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
            cards[i].classList.add("active");
        }
    }
}

// Initialize scroll animation
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll); // Trigger on page load too
