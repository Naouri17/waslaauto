// // Language switching functionality
// document.addEventListener('DOMContentLoaded', function() {
//     const langButtons = document.querySelectorAll('.lang-btn');
//     const enElements = document.querySelectorAll('.lang-en');
//     const frElements = document.querySelectorAll('.lang-fr');
//     const arElements = document.querySelectorAll('.lang-ar');

//    // In js/language.js - Update the switchLanguage function
// function switchLanguage(lang) {
//     // Update active button
//     langButtons.forEach(btn => btn.classList.remove('active'));
//     document.querySelector(`.lang-btn[data-lang="${lang}"]`).classList.add('active');
    
//     // Update body class for RTL/LTR
//     document.body.className = document.body.className.replace(/lang-\w+/, '') + ` lang-${lang}`;
    
//     // Apply language to ALL elements (static and dynamic)
//     applyCurrentLanguage();
    
//     // Save language preference
//     localStorage.setItem('waslaauto-language', lang);
// }

// // Make this function globally available
// window.applyCurrentLanguage = function() {
//     const activeLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');
//     const enElements = document.querySelectorAll('.lang-en');
//     const frElements = document.querySelectorAll('.lang-fr');
//     const arElements = document.querySelectorAll('.lang-ar');

//     // Hide all language elements
//     enElements.forEach(el => el.classList.add('hidden'));
//     frElements.forEach(el => el.classList.add('hidden'));
//     arElements.forEach(el => el.classList.add('hidden'));
    
//     // Show only the active language
//     document.querySelectorAll(`.lang-${activeLang}`).forEach(el => {
//         el.classList.remove('hidden');
//     });
// };

//     langButtons.forEach(button => {
//         button.addEventListener('click', () => {
//             const lang = button.getAttribute('data-lang');
//             switchLanguage(lang);
//         });
//     });

//     // Load saved language
//     const savedLang = localStorage.getItem('waslaauto-language') || 'en';
//     switchLanguage(savedLang);
// });

// language.js - Updated version
document.addEventListener('DOMContentLoaded', function() {
    const langButtons = document.querySelectorAll('.lang-btn');

    function switchLanguage(lang) {
        // Update active button
        langButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`.lang-btn[data-lang="${lang}"]`).classList.add('active');
        
        // Update body class for RTL/LTR
        document.body.className = document.body.className.replace(/lang-\w+/, '') + ` lang-${lang}`;
        
        // Apply language to ALL elements
        applyCurrentLanguage();
        
        // Trigger custom event for currency converter
        const languageEvent = new CustomEvent('languageChanged', {
            detail: { language: lang }
        });
        document.dispatchEvent(languageEvent);
        
        // Save language preference
        localStorage.setItem('waslaauto-language', lang);
    }

    window.applyCurrentLanguage = function() {
        const activeLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');
        const enElements = document.querySelectorAll('.lang-en');
        const frElements = document.querySelectorAll('.lang-fr');
        const arElements = document.querySelectorAll('.lang-ar');

        // Hide all language elements
        enElements.forEach(el => el.classList.add('hidden'));
        frElements.forEach(el => el.classList.add('hidden'));
        arElements.forEach(el => el.classList.add('hidden'));
        
        // Show only the active language
        document.querySelectorAll(`.lang-${activeLang}`).forEach(el => {
            el.classList.remove('hidden');
        });
    };

    langButtons.forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });

    // Load saved language
    const savedLang = localStorage.getItem('waslaauto-language') || 'en';
    switchLanguage(savedLang);
});