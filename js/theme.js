// Theme switching functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const themeOptions = document.getElementById('themeOptions');
    const themeButtons = document.querySelectorAll('.theme-option');
    
    if (themeToggle && themeOptions) {
        themeToggle.addEventListener('click', () => {
            themeOptions.classList.toggle('active');
        });

        // Close theme options when clicking outside
        document.addEventListener('click', (e) => {
            if (!themeToggle.contains(e.target) && !themeOptions.contains(e.target)) {
                themeOptions.classList.remove('active');
            }
        });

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
                themeOptions.classList.remove('active');
                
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
});