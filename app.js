// Presentation State
let currentSlide = 1;
const totalSlides = 17;
let isAutoPlay = false;
let autoPlayInterval;
let autoPlaySpeed = 5000;

// Initialize presentation
document.addEventListener('DOMContentLoaded', () => {
    initializeSlideIndicators();
    initializeEventListeners();
    initializeCharts();
    updateSlideCounter();
    animateCurrentSlide();
});

// Create slide indicators
function initializeSlideIndicators() {
    const indicatorsContainer = document.getElementById('slideIndicators');
    for (let i = 1; i <= totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'indicator-dot';
        if (i === 1) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        indicatorsContainer.appendChild(dot);
    }
}

// Event listeners
function initializeEventListeners() {
    // Navigation buttons
    document.getElementById('prevBtn').addEventListener('click', previousSlide);
    document.getElementById('nextBtn').addEventListener('click', nextSlide);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') previousSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });
    
    // Play/Pause button
    document.getElementById('playPauseBtn').addEventListener('click', toggleAutoPlay);
    
    // Speed select
    document.getElementById('speedSelect').addEventListener('change', (e) => {
        autoPlaySpeed = parseInt(e.target.value);
        if (isAutoPlay) {
            stopAutoPlay();
            startAutoPlay();
        }
    });
    
    // Fullscreen button
    document.getElementById('fullscreenBtn').addEventListener('click', toggleFullscreen);
}

// Navigation functions
function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlide();
    }
}

function previousSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        updateSlide();
    }
}

function goToSlide(slideNumber) {
    if (slideNumber >= 1 && slideNumber <= totalSlides) {
        currentSlide = slideNumber;
        updateSlide();
    }
}

function updateSlide() {
    // Update active slide
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index + 1 === currentSlide) {
            slide.classList.add('active');
        }
    });
    
    // Update indicators
    const dots = document.querySelectorAll('.indicator-dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index + 1 === currentSlide) {
            dot.classList.add('active');
        }
    });
    
    // Update counter
    updateSlideCounter();
    
    // Trigger animations and counters
    setTimeout(() => {
        animateCurrentSlide();
    }, 100);
}

function updateSlideCounter() {
    document.getElementById('slideCounter').textContent = `Slide ${currentSlide} / ${totalSlides}`;
}

// Auto-play functions
function toggleAutoPlay() {
    const playIcon = document.querySelector('.play-icon');
    const pauseIcon = document.querySelector('.pause-icon');
    
    if (isAutoPlay) {
        stopAutoPlay();
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    } else {
        startAutoPlay();
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    }
}

function startAutoPlay() {
    isAutoPlay = true;
    autoPlayInterval = setInterval(() => {
        if (currentSlide < totalSlides) {
            nextSlide();
        } else {
            currentSlide = 1;
            updateSlide();
        }
    }, autoPlaySpeed);
}

function stopAutoPlay() {
    isAutoPlay = false;
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }
}

// Fullscreen
function toggleFullscreen() {
    const elem = document.querySelector('.presentation-container');
    if (!document.fullscreenElement) {
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

// Animation functions
function animateCurrentSlide() {
    const currentSlideElement = document.querySelector(`.slide[data-slide="${currentSlide}"]`);
    if (!currentSlideElement) return;
    
    // Trigger counter animations
    const counters = currentSlideElement.querySelectorAll('.animate-counter');
    counters.forEach(counter => {
        animateCounter(counter);
    });
    
    // Initialize charts on slide 8
    if (currentSlide === 8) {
        setTimeout(() => {
            initializeCharts();
        }, 500);
    }
}

// Counter animation
function animateCounter(element) {
    const text = element.textContent;
    const numbers = text.match(/[\d,]+/g);
    
    if (!numbers) return;
    
    numbers.forEach(numStr => {
        const targetValue = parseInt(numStr.replace(/,/g, ''));
        if (isNaN(targetValue)) return;
        
        let currentValue = 0;
        const increment = targetValue / 50;
        const duration = 2000;
        const stepTime = duration / 50;
        
        const counter = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
                currentValue = targetValue;
                clearInterval(counter);
            }
            
            const formattedValue = Math.floor(currentValue).toLocaleString();
            element.textContent = text.replace(numStr, formattedValue);
        }, stepTime);
    });
}

// Chart.js initialization
function initializeCharts() {
    // Revenue trend chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx && !revenueCtx.chart) {
        revenueCtx.chart = new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue Growth',
                    data: [180000, 195000, 215000, 235000, 250000, 265000],
                    borderColor: '#00FF88',
                    backgroundColor: 'rgba(0, 255, 136, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            color: '#E0E0E0',
                            callback: function(value) {
                                return '$' + (value / 1000) + 'K';
                            }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#E0E0E0'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }
    
    // Revenue breakdown donut chart
    const breakdownCtx = document.getElementById('breakdownChart');
    if (breakdownCtx && !breakdownCtx.chart) {
        breakdownCtx.chart = new Chart(breakdownCtx, {
            type: 'doughnut',
            data: {
                labels: ['Hourly', 'Daily', 'Monthly', 'Premium'],
                datasets: [{
                    data: [45, 30, 20, 5],
                    backgroundColor: [
                        '#00D4FF',
                        '#00FF88',
                        '#FFD700',
                        '#FF6B35'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#E0E0E0',
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });
    }
}

// Parking grid animation (Slide 5)
setInterval(() => {
    const spots = document.querySelectorAll('.slide[data-slide="5"] .spot');
    if (spots.length > 0 && document.querySelector('.slide[data-slide="5"].active')) {
        const randomSpot = spots[Math.floor(Math.random() * spots.length)];
        const classes = ['available', 'reserved', 'premium', 'occupied'];
        const randomClass = classes[Math.floor(Math.random() * classes.length)];
        
        randomSpot.className = 'spot ' + randomClass;
    }
}, 2000);

// Garage map animation (Slide 7)
setInterval(() => {
    const mapSpots = document.querySelectorAll('.slide[data-slide="7"] .map-spot');
    if (mapSpots.length > 0 && document.querySelector('.slide[data-slide="7"].active')) {
        const randomSpot = mapSpots[Math.floor(Math.random() * mapSpots.length)];
        const classes = ['available', 'reserved', 'occupied'];
        const randomClass = classes[Math.floor(Math.random() * classes.length)];
        
        randomSpot.className = 'map-spot ' + randomClass;
    }
}, 1500);