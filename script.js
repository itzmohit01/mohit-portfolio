// ===================================
// Project Data
// ===================================
const projects = [
    {
        id: 1,
        title: "Stock Market Prediction",
        description: "Predicting stock price movements using LSTM neural networks and time-series analysis.",
        image: "assets/project1.jpg",
        tags: ["Python", "LSTM", "TensorFlow", "Pandas"],
        category: ["ml", "analysis"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 2,
        title: "Customer Churn Analysis",
        description: "Analyzed customer behavior to predict churn probability, helping optimize retention strategies.",
        image: "assets/project2.jpg",
        tags: ["Scikit-Learn", "Matplotlib", "Classification"],
        category: ["ml", "analysis"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 3,
        title: "Sentiment Analysis Tool",
        description: "NLP model to classify movie reviews as positive or negative using NLTK and TF-IDF vectors.",
        image: "assets/project3.jpg",
        tags: ["NLP", "Python", "NLTK"],
        category: ["nlp", "ml"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 4,
        title: "Housing Price Predictor",
        description: "Regression model to estimate house prices based on features like location, size, and amenities.",
        image: "assets/project4.jpg",
        tags: ["Linear Regression", "Pandas", "Seaborn"],
        category: ["ml", "analysis"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 5,
        title: "COVID-19 Data Visualization",
        description: "Interactive dashboard tracking global COVID-19 cases, recoveries, and vaccination rates.",
        image: "assets/project5.jpg",
        tags: ["Tableau", "Data Viz", "SQL"],
        category: ["visualization", "analysis"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 6,
        title: "Credit Card Fraud Detection",
        description: "Implemented an anomaly detection system to identify fraudulent transactions with high accuracy.",
        image: "assets/project6.jpg",
        tags: ["Scikit-Learn", "Anomaly Detection", "Python"],
        category: ["ml", "analysis"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 7,
        title: "Movie Recommendation Engine",
        description: "Built a collaborative filtering system to suggest movies based on user viewing history.",
        image: "assets/project7.jpg",
        tags: ["Recommender Systems", "Python", "Pandas"],
        category: ["ml"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 8,
        title: "Twitter Trend Analysis",
        description: "Scraped and analyzed Twitter data to identify trending topics and user sentiment variations.",
        image: "assets/project8.jpg",
        tags: ["Python", "Tweepy", "NLP"],
        category: ["nlp", "analysis"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 9,
        title: "E-Commerce Sales Dashboard",
        description: "Comprehensive PowerBI dashboard providing insights into sales performance and customer demographics.",
        image: "assets/project9.jpg",
        tags: ["PowerBI", "Data Modelling", "SQL"],
        category: ["visualization"],
        liveUrl: "#",
        githubUrl: "#"
    }
];

// ===================================
// Navigation
// ===================================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll and active section highlighting
const sections = document.querySelectorAll('.section, .hero');
const observerOptions = {
    threshold: 0.3,
    rootMargin: '-100px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

// ===================================
// Scroll Animations
// ===================================
const fadeElements = document.querySelectorAll('.about-content, .skills-category, .service-card, .timeline-item');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in', 'visible');
        }
    });
}, {
    threshold: 0.1
});

fadeElements.forEach(element => {
    fadeObserver.observe(element);
});

// ===================================
// Skills Progress Bars
// ===================================
const skillCards = document.querySelectorAll('.skill-card');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            const progressBar = entry.target.querySelector('.skill-progress');
            const progress = progressBar.getAttribute('data-progress');
            progressBar.style.setProperty('--progress-width', `${progress}%`);
        }
    });
}, {
    threshold: 0.5
});

skillCards.forEach(card => {
    skillObserver.observe(card);
});

// ===================================
// Projects Filtering
// ===================================
const projectsGrid = document.getElementById('projectsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');

// Render projects
function renderProjects(filter = 'all') {
    projectsGrid.innerHTML = '';

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(project => project.category.includes(filter));

    filteredProjects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';

        projectCard.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-image" onerror="this.onerror=null;this.src='assets/placeholder.jpg'">
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.liveUrl}" target="_blank" class="project-link primary">
                        <i class="fas fa-external-link-alt"></i> View Live
                    </a>
                    <a href="${project.githubUrl}" target="_blank" class="project-link secondary">
                        <i class="fab fa-github"></i> GitHub
                    </a>
                </div>
            </div>
        `;

        projectsGrid.appendChild(projectCard);
    });
}

// Filter button click handlers
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Filter projects
        const filter = button.getAttribute('data-filter');
        renderProjects(filter);
    });
});

// Initial render
renderProjects();

// ===================================
// Contact Form
// ===================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.querySelector('.form-status');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    // Validate form
    if (!validateForm(formData)) {
        return;
    }

    // Show loading state
    const submitButton = contactForm.querySelector('.btn');
    submitButton.classList.add('loading');

    // Simulate form submission (replace with actual API call)
    try {
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Success
        formStatus.className = 'form-status success';
        formStatus.textContent = 'Message sent successfully! I\'ll get back to you soon.';
        contactForm.reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
            formStatus.className = 'form-status';
            formStatus.textContent = '';
        }, 5000);
    } catch (error) {
        // Error
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Failed to send message. Please try again.';
    } finally {
        submitButton.classList.remove('loading');
    }
});

function validateForm(data) {
    let isValid = true;
    const errorMessages = document.querySelectorAll('.error-message');

    // Clear previous errors
    errorMessages.forEach(msg => msg.textContent = '');

    // Validate name
    if (data.name.trim().length < 2) {
        showError('name', 'Name must be at least 2 characters');
        isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }

    // Validate subject
    if (data.subject.trim().length < 3) {
        showError('subject', 'Subject must be at least 3 characters');
        isValid = false;
    }

    // Validate message
    if (data.message.trim().length < 10) {
        showError('message', 'Message must be at least 10 characters');
        isValid = false;
    }

    return isValid;
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = field.parentElement.querySelector('.error-message');
    errorElement.textContent = message;
    field.style.borderColor = '#ff4444';

    // Reset border color on input
    field.addEventListener('input', () => {
        field.style.borderColor = '';
        errorElement.textContent = '';
    }, { once: true });
}

// ===================================
// Back to Top Button
// ===================================
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// Parallax Effect
// ===================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-shapes');

    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===================================
// Custom Cursor Effect (Optional)
// ===================================
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
document.body.appendChild(cursor);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    const speed = 0.2;
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;

    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';

    requestAnimationFrame(animateCursor);
}

animateCursor();

// Add cursor styles dynamically
const cursorStyle = document.createElement('style');
cursorStyle.textContent = `
    .custom-cursor {
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid var(--color-accent-blue);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease;
        display: none;
    }
    
    @media (min-width: 1024px) {
        .custom-cursor {
            display: block;
        }
        
        body {
            cursor: none;
        }
        
        a, button {
            cursor: none;
        }
    }
    
    a:hover ~ .custom-cursor,
    button:hover ~ .custom-cursor {
        transform: scale(1.5);
        background: rgba(0, 212, 255, 0.2);
    }
`;
document.head.appendChild(cursorStyle);

// ===================================
// Typing Effect for Hero Subtitle
// ===================================
const typingText = document.querySelector('.typing-text');
const text = typingText.textContent;
typingText.textContent = '';

let charIndex = 0;

function typeText() {
    if (charIndex < text.length) {
        typingText.textContent += text.charAt(charIndex);
        charIndex++;
        setTimeout(typeText, 50);
    }
}

// Start typing after page load
setTimeout(typeText, 500);

// ===================================
// Add placeholder image generation
// ===================================
function generatePlaceholderImage(width, height, text) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#00d4ff');
    gradient.addColorStop(1, '#8b5cf6');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Inter';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);

    return canvas.toDataURL();
}

// Generate placeholder images for projects
document.addEventListener('DOMContentLoaded', () => {
    const projectImages = document.querySelectorAll('.project-image');
    projectImages.forEach((img, index) => {
        if (!img.src || img.src.includes('undefined')) {
            img.src = generatePlaceholderImage(400, 200, `Project ${index + 1}`);
        }
    });
});

// ===================================
// Console Easter Egg
// ===================================
console.log('%c👋 Hello, Developer!', 'color: #00d4ff; font-size: 24px; font-weight: bold;');
console.log('%cLooking at the code? I like your style! 🚀', 'color: #8b5cf6; font-size: 16px;');
console.log('%cFeel free to reach out if you want to collaborate!', 'color: #a0aec0; font-size: 14px;');
