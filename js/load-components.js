// Load header and footer components
async function loadComponent(elementId, filePath) {
    try {
        const response = await fetch(filePath);
        if (!response.ok) throw new Error(`Failed to load ${filePath}`);
        
        const html = await response.text();
        const element = document.getElementById(elementId);
        
        if (element) {
            element.innerHTML = html;
            
            // Re-initialize functionality for loaded components
            if (filePath.includes('header.html')) {
                initializeHeaderFunctionality();
                initializeThemeFunctionality();
                initializeLanguageFunctionality();
            }
        }
    } catch (error) {
        console.error(`Error loading ${filePath}:`, error);
    }
}

// Initialize header-specific functionality
// function initializeHeaderFunctionality() {
//     // Mobile menu toggle
//     const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
//     const nav = document.querySelector('nav');
    
//     if (mobileMenuBtn && nav) {
//         // Remove existing event listeners
//         mobileMenuBtn.replaceWith(mobileMenuBtn.cloneNode(true));
//         const newMobileMenuBtn = document.querySelector('.mobile-menu-btn');
        
//         newMobileMenuBtn.addEventListener('click', () => {
//             nav.classList.toggle('active');
//         });
        
//         // Close menu when clicking outside
//         document.addEventListener('click', (e) => {
//             if (!nav.contains(e.target) && !newMobileMenuBtn.contains(e.target)) {
//                 nav.classList.remove('active');
//             }
//         });
//     }
// }

// Initialize header-specific functionality
function initializeHeaderFunctionality() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn && nav) {
        // Remove existing event listeners by cloning and replacing
        const newMobileMenuBtn = mobileMenuBtn.cloneNode(true);
        mobileMenuBtn.parentNode.replaceChild(newMobileMenuBtn, mobileMenuBtn);
        
        const newNav = nav.cloneNode(true);
        nav.parentNode.replaceChild(newNav, nav);
        
        // Add event listener to the new button
        newMobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            newNav.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!newNav.contains(e.target) && !newMobileMenuBtn.contains(e.target)) {
                newNav.classList.remove('active');
            }
        });

        // Close menu when clicking on a link (for single page navigation)
        const navLinks = newNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                newNav.classList.remove('active');
            });
        });
    }
}

// Initialize theme functionality
function initializeThemeFunctionality() {
    const themeToggle = document.getElementById('themeToggle');
    const themeOptions = document.getElementById('themeOptions');
    const themeButtons = document.querySelectorAll('.theme-option');
    
    if (themeToggle && themeOptions) {
        // Remove existing event listeners
        themeToggle.replaceWith(themeToggle.cloneNode(true));
        const newThemeToggle = document.getElementById('themeToggle');
        const newThemeOptions = document.getElementById('themeOptions');
        
        newThemeToggle.addEventListener('click', () => {
            newThemeOptions.classList.toggle('active');
        });

        // Close theme options when clicking outside
        document.addEventListener('click', (e) => {
            if (!newThemeToggle.contains(e.target) && !newThemeOptions.contains(e.target)) {
                newThemeOptions.classList.remove('active');
            }
        });

        // Theme selection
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
                newThemeOptions.classList.remove('active');
                
                // Save theme preference
                localStorage.setItem('waslaauto-theme', theme);
            });
        });

        // Load saved theme
        const savedTheme = localStorage.getItem('waslaauto-theme');
        if (savedTheme && savedTheme !== 'default') {
            document.body.classList.add(savedTheme);
        }
    }
}

// Initialize language functionality
function initializeLanguageFunctionality() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    if (langButtons.length > 0) {
        langButtons.forEach(button => {
            button.addEventListener('click', () => {
                const lang = button.getAttribute('data-lang');
                
                // Update active button
                langButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Update body class for RTL/LTR
                document.body.className = document.body.className.replace(/lang-\w+/, '') + ` lang-${lang}`;
                
                // Apply language to ALL elements
                if (window.applyCurrentLanguage) {
                    window.applyCurrentLanguage();
                }
                
                // Save language preference
                localStorage.setItem('waslaauto-language', lang);
            });
        });

        // Load saved language
        const savedLang = localStorage.getItem('waslaauto-language') || 'en';
        const savedLangBtn = document.querySelector(`.lang-btn[data-lang="${savedLang}"]`);
        if (savedLangBtn) {
            savedLangBtn.click();
        }
    }
}

// Load all components
async function loadAllComponents() {
    await loadComponent('header-container', 'components/header.html');
    await loadComponent('footer-container', 'components/footer.html');
}

// Load components when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadAllComponents);
} else {
    loadAllComponents();
}