// Main JavaScript for DataFlow Nexus Portfolio

document.addEventListener('DOMContentLoaded', function() {
    // Initialize Feather Icons
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
    
    // Theme Toggle Functionality
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        // Check for saved theme preference or prefer-color-scheme
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // Set initial theme
        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            document.documentElement.classList.add('dark');
            updateThemeIcon(true);
        } else {
            document.documentElement.classList.remove('dark');
            updateThemeIcon(false);
        }
        
        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.classList.toggle('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateThemeIcon(isDark);
            
            // Add animation to theme toggle
            themeToggle.style.transform = 'scale(0.9)';
            setTimeout(() => {
                themeToggle.style.transform = 'scale(1)';
            }, 150);
        });
        
        function updateThemeIcon(isDark) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.setAttribute('data-feather', isDark ? 'sun' : 'moon');
                feather.replace();
            }
        }
    }
    
    // Add floating animation to skill badges
    const skillBadges = document.querySelectorAll('.px-4.py-2.bg-primary-100, .px-4.py-2.bg-gray-100, .px-4.py-2.bg-secondary-100');
    skillBadges.forEach((badge, index) => {
        badge.style.animationDelay = `${index * 0.1}s`;
        badge.classList.add('hover-lift');
    });
    
    // Add click animation to project cards
    const projectCards = document.querySelectorAll('.group.relative');
    projectCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') return;
            const link = this.querySelector('a');
            if (link) {
                link.click();
            }
        });
        
        card.style.cursor = 'pointer';
    });
    
    // Terminal typing effect for hero section
    const terminalText = "> pritesh_bhere";
    const terminalElement = document.querySelector('.animate-typewriter');
    if (terminalElement) {
        terminalElement.style.width = '0';
        setTimeout(() => {
            terminalElement.style.width = `${terminalText.length}ch`;
        }, 100);
    }
    
    // Add scroll animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Dynamic year in footer
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Toggle theme with Ctrl/Cmd + T
        if ((e.ctrlKey || e.metaKey) && e.key === 't') {
            e.preventDefault();
            themeToggle?.click();
        }
        
        // Scroll to top with Ctrl/Cmd + ArrowUp
        if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowUp') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    // Add hover effect to contact cards
    const contactCards = document.querySelectorAll('a[target="_blank"]');
    contactCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'rotate(10deg) scale(1.1)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'rotate(0) scale(1)';
            }
        });
    });
    
    // Initialize smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    // Add loading animation
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
    
    // Easter egg: Console greeting
    console.log('%c👋 Welcome to DataFlow Nexus!', 'color: #0ea5e9; font-size: 16px; font-weight: bold;');
    console.log('%cBuilt with 💻 by Pritesh Bhere', 'color: #eab308; font-size: 12px;');
});

// Custom CSS animation for fade-in
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .animate-fade-in {
        animation: fadeIn 0.6s ease-out forwards;
    }
    
    section {
        opacity: 0;
    }
    
    .loaded section {
        opacity: 1;
    }
`;
document.head.appendChild(style);