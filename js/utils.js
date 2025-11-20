// Utility functions for the application

// Theme management
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeOptions = document.getElementById('themeOptions');
    const themeButtons = document.querySelectorAll('.theme-option');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            themeOptions.classList.toggle('active');
        });
    }

    // Close theme options when clicking outside
    document.addEventListener('click', (e) => {
        if (themeToggle && !themeToggle.contains(e.target) && themeOptions && !themeOptions.contains(e.target)) {
            themeOptions.classList.remove('active');
        }
    });

    if (themeButtons.length > 0) {
        themeButtons.forEach(button => {
            button.addEventListener('click', () => {
                const theme = button.getAttribute('data-theme');
                
                // Remove all theme classes
                document.body.classList.remove('theme-blue', 'theme-green', 'theme-purple', 'dark-theme');
                
                // Add selected theme
                if (theme !== 'default') {
                    document.body.classList.add(theme);
                }
                
                // Close theme options
                if (themeOptions) {
                    themeOptions.classList.remove('active');
                }
            });
        });
    }
}

// Language management
function initLanguage() {
    const langButtons = document.querySelectorAll('.lang-btn');
    const enElements = document.querySelectorAll('.lang-en');
    const frElements = document.querySelectorAll('.lang-fr');
    const arElements = document.querySelectorAll('.lang-ar');

    langButtons.forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.getAttribute('data-lang');
            
            // Update active button
            langButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update body class for RTL/LTR
            document.body.className = document.body.className.replace(/lang-\w+/, '') + ` lang-${lang}`;
            
            // Show/hide language-specific elements
            enElements.forEach(el => el.classList.add('hidden'));
            frElements.forEach(el => el.classList.add('hidden'));
            arElements.forEach(el => el.classList.add('hidden'));
            
            document.querySelectorAll(`.lang-${lang}`).forEach(el => {
                el.classList.remove('hidden');
            });
        });
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');

    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }
}

// Fetch JSON data
async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        return null;
    }
}

// Format price with commas
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Get URL parameter
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Initialize common functionality
function initCommon() {
    initTheme();
    initLanguage();
    initMobileMenu();
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initTheme,
        initLanguage,
        initMobileMenu,
        fetchData,
        formatPrice,
        getUrlParameter,
        initCommon
    };
}