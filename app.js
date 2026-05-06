// app.js - Main application logic, navigation, and utilities

class AppManager {
    constructor() {
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.profileImage = document.getElementById('profileImage');
        this.bioText = document.getElementById('bioText');
        this.toolsGrid = document.getElementById('toolsGrid');
    }

    init() {
        this.setupNavigation();
        this.setupConfig();
        this.setupSmoothScroll();
        this.setupWindowResizeListener();
        this.preventDuplicateManagers();
    }

    /**
     * Setup mobile navigation
     */
    setupNavigation() {
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => {
                this.navMenu.classList.toggle('active');
            });
        }

        // Close menu when a link is clicked
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav-container')) {
                this.navMenu.classList.remove('active');
            }
        });
    }

    /**
     * Setup configuration from config.js
     */
    setupConfig() {
        // Update profile image
        if (this.profileImage && CONFIG.profileImage) {
            this.profileImage.src = CONFIG.profileImage;
            this.profileImage.onerror = () => {
                this.profileImage.src = 'https://via.placeholder.com/300x300?text=Your+Photo';
            };
        }

        // Update bio
        if (this.bioText && CONFIG.bio) {
            this.bioText.textContent = CONFIG.bio;
        }

        // Update social media links
        this.updateSocialLinks();
    }

    /**
     * Update social media links from config
     */
    updateSocialLinks() {
        const githubLink = document.querySelector('a[href*="github.com"]');
        const linkedinLink = document.querySelector('a[href*="linkedin.com"]');
        const twitterLink = document.querySelector('a[href*="x.com"], a[href*="twitter.com"]');
        const emailLink = document.querySelector('a[href^="mailto:"]');

        if (githubLink && CONFIG.social.github) {
            githubLink.href = CONFIG.social.github;
        }

        if (linkedinLink && CONFIG.social.linkedin) {
            linkedinLink.href = CONFIG.social.linkedin;
        }

        if (twitterLink && CONFIG.social.twitter) {
            twitterLink.href = CONFIG.social.twitter;
        }

        if (emailLink && CONFIG.email) {
            emailLink.href = `mailto:${CONFIG.email}`;
        }
    }

    /**
     * Setup smooth scrolling
     */
    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href !== '#' && href.length > 1) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });
    }

    /**
     * Handle window resize
     */
    setupWindowResizeListener() {
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                this.handleResize();
            }, 250);
        });
    }

    /**
     * Handle window resize events
     */
    handleResize() {
        const width = window.innerWidth;
        
        // Close mobile menu on resize to desktop
        if (width > 768 && this.navMenu.classList.contains('active')) {
            this.navMenu.classList.remove('active');
        }
    }

    /**
     * Prevent duplicate manager initialization
     */
    preventDuplicateManagers() {
        // Check if managers are already initialized
        window.managersInitialized = window.managersInitialized || false;
        
        if (window.managersInitialized) {
            console.warn('Managers already initialized, skipping duplicate initialization');
            return;
        }
        
        window.managersInitialized = true;
    }

    /**
     * Get scroll position percentage
     */
    getScrollPercentage() {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        return scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
    }

    /**
     * Animate elements on scroll
     */
    setupScrollAnimations() {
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

        // Observe all elements with scroll animation class
        document.querySelectorAll('.timeline-item, .stat-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'all 0.6s ease-in-out';
            observer.observe(el);
        });
    }

    /**
     * Log app information
     */
    logAppInfo() {
        console.log('%c🚀 DevOps Portfolio Loaded', 'font-size: 16px; color: #00d4ff; font-weight: bold');
        console.log('%cCurrent Progress:', 'color: #00d4ff; font-weight: bold');
        console.log(`Month: ${CONFIG.currentMonth}/6`);
        console.log(`Week: ${CONFIG.currentWeek}/4`);
        
        const completedSkills = Object.values(CONFIG.progress).filter(s => s.completed).length;
        const totalSkills = Object.keys(CONFIG.progress).length;
        console.log(`Skills: ${completedSkills}/${totalSkills} completed`);
        
        console.log('%cTo update progress, edit config.js and set completed: true for skills', 'color: #ffa500');
        console.log('%cAvailable functions:', 'color: #00d4ff; font-weight: bold');
        console.log('- updateProgress(skillId, completed)');
        console.log('- setCurrentPosition(month, week)');
        console.log('- skillsManager.toggleSkillStatus(skillId)');
        console.log('- roadmapManager.advanceMonth()');
        console.log('- githubManager.updateUsername(newUsername)');
    }
}

/**
 * Utility Functions for Easy Progress Updates
 */

// Update the progress of a specific skill
window.updateSkill = function(skillId, completed = true) {
    updateProgress(skillId, completed);
    if (skillsManager) skillsManager.renderSkillsHexagons();
    if (roadmapManager) roadmapManager.updateProgress();
    console.log(`✓ Updated: ${skillId}`);
};

// Advance to next month
window.nextMonth = function() {
    if (CONFIG.currentMonth < 6) {
        CONFIG.currentMonth++;
        CONFIG.currentWeek = 1;
        if (roadmapManager) roadmapManager.updateProgress();
        console.log(`→ Advanced to Month ${CONFIG.currentMonth}`);
    } else {
        console.log('Already at final month!');
    }
};

// Set current week
window.setWeek = function(month, week) {
    CONFIG.currentMonth = month;
    CONFIG.currentWeek = Math.min(week, 4);
    if (roadmapManager) roadmapManager.updateProgress();
    console.log(`→ Set to Month ${month}, Week ${week}`);
};

// Complete all skills for a month
window.completeMonth = function(month) {
    Object.entries(CONFIG.progress).forEach(([skillId, skill]) => {
        if (skill.month === month) {
            updateProgress(skillId, true);
        }
    });
    if (skillsManager) skillsManager.renderSkillsHexagons();
    if (roadmapManager) roadmapManager.updateProgress();
    console.log(`✓ Completed Month ${month}`);
};

// Get progress summary
window.getProgress = function() {
    const total = Object.keys(CONFIG.progress).length;
    const completed = Object.values(CONFIG.progress).filter(s => s.completed).length;
    return {
        total,
        completed,
        percentage: Math.round((completed / total) * 100),
        currentMonth: CONFIG.currentMonth,
        currentWeek: CONFIG.currentWeek
    };
};

// Update GitHub username
window.updateGithubUser = function(username) {
    if (githubManager) {
        githubManager.updateUsername(username);
        console.log(`→ GitHub profile updated to: ${username}`);
    }
};

/**
 * Initialize Application
 */
class PortfolioApp {
    constructor() {
        this.appManager = null;
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.run());
        } else {
            this.run();
        }
    }

    run() {
        // Initialize app manager
        this.appManager = new AppManager();
        this.appManager.init();
        this.appManager.setupScrollAnimations();
        this.appManager.logAppInfo();

        // Give other managers a moment to initialize
        setTimeout(() => {
            this.setupKeyboardShortcuts();
        }, 500);
    }

    setupKeyboardShortcuts() {
        // Add keyboard shortcuts for developer convenience
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Shift + D: Show developer hints
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
                e.preventDefault();
                this.appManager.logAppInfo();
                alert('Check console for available commands');
            }
        });
    }
}

/**
 * Start the application
 */
const portfolioApp = new PortfolioApp();
portfolioApp.init();
