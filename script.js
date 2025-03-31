// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const projectsContainer = document.getElementById('projects-container');
const skillsContainer = document.querySelector('.skills-container');
const contactForm = document.getElementById('contact-form');
const yearElement = document.getElementById('year');
const navLinks = document.querySelectorAll('.nav-link');
const resumeBtn = document.getElementById('resume-btn');

// Projects Data
const projects = [
    {
        title: "E-Commerce Platform",
        description: "A full-featured online store with product catalog, cart, and checkout system built with React and Node.js.",
        image: "https://via.placeholder.com/400x200?text=E-Commerce",
        liveLink: "#",
        codeLink: "#",
        tags: ["React", "Node.js", "MongoDB"]
    },
    {
        title: "Task Management App",
        description: "Productivity application for managing tasks with drag-and-drop functionality and team collaboration.",
        image: "https://via.placeholder.com/400x200?text=Task+App",
        liveLink: "#",
        codeLink: "#",
        tags: ["JavaScript", "Firebase", "HTML/CSS"]
    },
    {
        title: "Weather Dashboard",
        description: "Real-time weather information with 5-day forecast using data from a weather API.",
        image: "https://via.placeholder.com/400x200?text=Weather+App",
        liveLink: "#",
        codeLink: "#",
        tags: ["API", "JavaScript", "Bootstrap"]
    },
    {
        title: "Recipe Finder",
        description: "Search for recipes based on ingredients with nutritional information and cooking instructions.",
        image: "https://via.placeholder.com/400x200?text=Recipe+Finder",
        liveLink: "#",
        codeLink: "#",
        tags: ["React", "API", "CSS"]
    },
    {
        title: "Portfolio Website",
        description: "A responsive portfolio website template built with pure HTML, CSS, and JavaScript.",
        image: "https://via.placeholder.com/400x200?text=Portfolio",
        liveLink: "#",
        codeLink: "#",
        tags: ["HTML", "CSS", "JavaScript"]
    }
];

// Skills Data
const skills = [
    { name: "HTML5", icon: "fab fa-html5" },
    { name: "CSS3", icon: "fab fa-css3-alt" },
    { name: "JavaScript", icon: "fab fa-js" },
    { name: "React", icon: "fab fa-react" },
    { name: "Node.js", icon: "fab fa-node" },
    { name: "Git", icon: "fab fa-git-alt" },
    { name: "Sass", icon: "fab fa-sass" },
    { name: "Figma", icon: "fab fa-figma" }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    yearElement.textContent = new Date().getFullYear();
    
    // Load projects
    renderProjects();
    
    // Load skills
    renderSkills();
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    // Add intersection observer for scroll animations
    setupIntersectionObserver();
});

// Theme toggle functionality
themeToggle.addEventListener('click', function() {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
});

function setTheme(theme) {
    body.setAttribute('data-theme', theme);
    const icon = theme === 'dark' ? 'fa-sun' : 'fa-moon';
    themeToggle.innerHTML = `<i class="fas ${icon}"></i>`;
}

// Render projects to the DOM
function renderProjects() {
    projectsContainer.innerHTML = projects.map(project => `
        <div class="project-card fade-in">
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.liveLink}" target="_blank">Live Demo</a>
                    <a href="${project.codeLink}" target="_blank">View Code</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Render skills to the DOM
function renderSkills() {
    skillsContainer.innerHTML = skills.map(skill => `
        <div class="skill-item fade-in">
            <i class="${skill.icon}"></i>
            <p>${skill.name}</p>
        </div>
    `).join('');
}

// Form submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Here you would typically send the data to a server
    console.log('Form submitted:', data);
    
    // Show success message
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
    });
});

// Resume button functionality
resumeBtn.addEventListener('click', function(e) {
    e.preventDefault();
    // In a real implementation, this would link to your resume PDF
    alert('Downloading resume...');
});

// Intersection Observer for scroll animations
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section, .project-card, .skill-item').forEach(section => {
        observer.observe(section);
    });
}