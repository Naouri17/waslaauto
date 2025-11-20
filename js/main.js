// // // Main functionality
// // document.addEventListener('DOMContentLoaded', function() {
// //     // Mobile menu toggle
// //     const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
// //     const nav = document.querySelector('nav');

// //     if (mobileMenuBtn && nav) {
// //         mobileMenuBtn.addEventListener('click', () => {
// //             nav.classList.toggle('active');
// //         });
// //     }

// //     // Initialize car data and functionality based on page
// //     if (window.location.pathname.includes('car-details.html')) {
// //         initializeCarDetailsPage();
// //     } else {
// //         initializeHomePage();
// //     }
// // });

// // function initializeHomePage() {
// //     const searchInputs = document.querySelectorAll('.search-input');
// //     const searchBtns = document.querySelectorAll('.search-btn');
// //     const yearFilter = document.getElementById('year');
// //     const typeFilter = document.getElementById('type');
// //     const priceFilter = document.getElementById('price');

// //     // Load and display cars
// //     window.carData.loadData().then(({ cars }) => {
// //         displayCars(cars);
// //     });

// //     // Search functionality
// //     searchBtns.forEach(btn => {
// //         btn.addEventListener('click', performSearch);
// //     });

// //     searchInputs.forEach(input => {
// //         input.addEventListener('keyup', (e) => {
// //             if (e.key === 'Enter') {
// //                 performSearch();
// //             }
// //         });
// //     });

// //     // Filter functionality
// //     [yearFilter, typeFilter, priceFilter].forEach(filter => {
// //         if (filter) {
// //             filter.addEventListener('change', applyFilters);
// //         }
// //     });

// //     function performSearch() {
// //         const activeLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');
// //         const searchInput = document.querySelector(`.search-input.lang-${activeLang}`);
// //         const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        
// //         applyFilters();
// //     }

// //     function applyFilters() {
// //         const yearValue = yearFilter ? yearFilter.value : '';
// //         const typeValue = typeFilter ? typeFilter.value : '';
// //         const priceValue = priceFilter ? priceFilter.value : '';
// //         const activeLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');
// //         const searchInput = document.querySelector(`.search-input.lang-${activeLang}`);
// //         const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';

// //         const filters = {
// //             year: yearValue,
// //             type: typeValue,
// //             price: priceValue
// //         };

// //         const filteredCars = window.carData.searchCars(searchTerm, filters);
// //         displayCars(filteredCars);
// //     }


// // function displayCars(cars) {
// //     const resultsGrid = document.querySelector('.results-grid');
// //     if (!resultsGrid) return;

// //     if (cars.length === 0) {
// //         resultsGrid.innerHTML = `
// //             <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 2rem;">
// //                 <h3 class="lang-en">No cars found matching your criteria</h3>
// //                 <h3 class="lang-fr hidden">Aucune voiture trouvée correspondant à vos critères</h3>
// //                 <h3 class="lang-ar hidden">لم يتم العثور على سيارات تطابق معاييرك</h3>
// //             </div>
// //         `;
// //         return;
// //     }

// //     resultsGrid.innerHTML = cars.map(car => `
// //         <div class="car-card" data-car-id="${car.id}">
// //             <img src="${car.images[0]}" alt="${car.brand} ${car.model}" class="car-image">
// //             <div class="car-details">
// //                 <h3 class="car-name">${car.brand} ${car.model}</h3>
                
// //                 <!-- Desktop pricing (hidden on mobile) -->
// //                 <div class="pricing-breakdown">
// //                     <div class="price-row">
// //                         <span class="price-label lang-en">Price at the destination port:</span>
// //                         <span class="price-label lang-fr hidden">Prix au port de destination:</span>
// //                         <span class="price-label lang-ar hidden">السعر في ميناء الوصول:</span>
// //                         <span class="price-value">${car.price_delivered_port.toLocaleString()}</span>
// //                     </div>
// //                     <div class="price-row">
// //                         <span class="customs-fee lang-en">+ Customs fees:</span>
// //                         <span class="customs-fee lang-fr hidden">+ Droits de douane:</span>
// //                         <span class="customs-fee lang-ar hidden">+ الرسوم الجمركية:</span>
// //                         <span class="price-value">${car.customs_price.toLocaleString()}</span>
// //                     </div>
// //                     <div class="price-row price-total">
// //                         <span class="lang-en">Total estimated price:</span>
// //                         <span class="lang-fr hidden">Prix total estimé:</span>
// //                         <span class="lang-ar hidden">السعر الإجمالي المقدر:</span>
// //                         <span class="price-value total-price">${(car.price_delivered_port + car.customs_price).toLocaleString()}</span>
// //                     </div>
// //                     <div class="price-note lang-en">* Estimated price, may vary based on market conditions</div>
// //                     <div class="price-note lang-fr hidden">* Prix estimé, peut varier selon les conditions du marché</div>
// //                     <div class="price-note lang-ar hidden">* السعر مقدر، قد يختلف حسب ظروف السوق</div>
// //                 </div>
                
// //                 <!-- Mobile specs and info section -->
// //                 <div class="car-specs-mobile">
// //                     <div class="car-spec-item">
// //                         <i class="fas fa-cog spec-icon"></i>
// //                         <span>${car.engine}</span>
// //                     </div>
// //                     <div class="car-spec-item">
// //                         <i class="fas fa-tachometer-alt spec-icon"></i>
// //                         <span>${car.mileage.toLocaleString()} km</span>
// //                     </div>
// //                 </div>

// //                 <!-- Date section -->
// //                 <div class="car-date">
// //                     <i class="far fa-clock spec-icon"></i>
// //                     ${formatDate(car.createdAt)}
// //                 </div>
                
// //                 <!-- Mobile pricing and views section -->
// //                 <div class="mobile-price-section">
// //                     <span class="mobile-price">${(car.price_delivered_port + car.customs_price).toLocaleString()}</span>
// //                     <span class="car-views">${car.views}</span>
// //                 </div>
                
// //                 <div class="car-specs">
// //                     <span>${car.year}</span>
// //                     <span class="lang-en">${car.fuelType}</span>
// //                     <span class="lang-fr hidden">${car.fuelType === 'Electric' ? 'Électrique' : car.fuelType === 'Hybrid' ? 'Hybride' : 'Essence'}</span>
// //                     <span class="lang-ar hidden">${car.fuelType === 'Electric' ? 'كهربائية' : car.fuelType === 'Hybrid' ? 'هجين' : 'بنزين'}</span>
// //                     <span class="lang-en">${car.type}</span>
// //                     <span class="lang-fr hidden">${car.type === 'Sedan' ? 'Berline' : car.type === 'SUV' ? 'SUV' : car.type === 'Coupe' ? 'Coupé' : 'Cabriolet'}</span>
// //                     <span class="lang-ar hidden">${car.type === 'Sedan' ? 'سيدان' : car.type === 'SUV' ? 'دفع رباعي' : car.type === 'Coupe' ? 'كوبيه' : 'كابريوليه'}</span>
// //                 </div>
                
// //                 <div class="car-features">
// //                     ${car.features.map(feature => `
// //                         <span class="feature-tag lang-en">${feature}</span>
// //                         <span class="feature-tag lang-fr hidden">${getFeatureTranslation(feature, 'fr')}</span>
// //                         <span class="feature-tag lang-ar hidden">${getFeatureTranslation(feature, 'ar')}</span>
// //                     `).join('')}
// //                 </div>
                
// //                 <button class="view-details lang-en" onclick="viewCarDetails(${car.id})">View Details</button>
// //                 <button class="view-details lang-fr hidden" onclick="viewCarDetails(${car.id})">Voir Détails</button>
// //                 <button class="view-details lang-ar hidden" onclick="viewCarDetails(${car.id})">عرض التفاصيل</button>
// //             </div>
// //         </div>
// //     `).join('');

// //     // After creating elements, apply current language to show/hide correct elements
// //     applyCurrentLanguage();

// //     // Make car cards clickable to go to details page
// //     const carCards = document.querySelectorAll('.car-card');
// //     carCards.forEach(card => {
// //         card.addEventListener('click', function() {
// //             const carId = this.getAttribute('data-car-id');
// //             viewCarDetails(carId);
// //         });
// //     });
// // }



// // function getFeatureTranslation(feature, lang) {
// //     const translations = {
// //         'Autopilot': { 'fr': 'Autopilot', 'ar': 'الطيار الآلي' },
// //         'Long Range': { 'fr': 'Autonomie', 'ar': 'مدى طويل' },
// //         'Premium': { 'fr': 'Premium', 'ar': 'متميز' },
// //         'Luxury': { 'fr': 'Luxe', 'ar': 'فاخرة' },
// //         'AWD': { 'fr': '4x4', 'ar': 'دفع رباعي' },
// //         'Leather': { 'fr': 'Cuir', 'ar': 'جلد' },
// //         'Sport': { 'fr': 'Sport', 'ar': 'رياضية' },
// //         'V8 Engine': { 'fr': 'Moteur V8', 'ar': 'محرك V8' },
// //         'Convertible': { 'fr': 'Cabriolet', 'ar': 'كابريوليه' }
// //     };
    
// //     return translations[feature] ? translations[feature][lang] : feature;
// // }

// // // Function to apply current language to newly created elements
// // function applyCurrentLanguage() {
// //     const activeLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');
// //     const enElements = document.querySelectorAll('.lang-en');
// //     const frElements = document.querySelectorAll('.lang-fr');
// //     const arElements = document.querySelectorAll('.lang-ar');

// //     // Hide all language elements
// //     enElements.forEach(el => el.classList.add('hidden'));
// //     frElements.forEach(el => el.classList.add('hidden'));
// //     arElements.forEach(el => el.classList.add('hidden'));
    
// //     // Show only the active language
// //     document.querySelectorAll(`.lang-${activeLang}`).forEach(el => {
// //         el.classList.remove('hidden');
// //     });
// // }
// // }

// // function initializeCarDetailsPage() {
// //     // Get car ID from URL parameters
// //     const urlParams = new URLSearchParams(window.location.search);
// //     const carId = urlParams.get('id');

// //     if (carId) {
// //         loadCarDetails(carId);
// //     } else {
// //         // Redirect to home if no car ID provided
// //         window.location.href = 'index.html';
// //     }
// // }

// // function loadCarDetails(carId) {
// //     window.carData.loadData().then(() => {
// //         const car = window.carData.getCarById(carId);
// //         const seller = window.carData.getSellerByCarId(carId);

// //         if (car && seller) {
// //             displayCarDetails(car, seller);
// //         } else {
// //             // Redirect to home if car not found
// //             window.location.href = 'index.html';
// //         }
// //     });
// // }



// // function displayCarDetails(car, seller) {
// //     // Update page title
// //     document.title = `WaslaAuto - ${car.brand} ${car.model}`;

// //     // Display car info
// //     document.querySelector('.car-title').textContent = `${car.brand} ${car.model} ${car.edition}`;

// //     // Display car images
// //     const mainSlider = document.querySelector('.car-slider-main');
// //     const thumbSlider = document.querySelector('.car-slider-thumbs');
    
// //     if (mainSlider && thumbSlider) {
// //         mainSlider.innerHTML = car.images.map((img, index) => `
// //             <img src="${img}" alt="${car.brand} ${car.model}" class="${index === 0 ? 'active' : ''}">
// //         `).join('') + `
// //             <button class="slider-nav slider-prev">
// //                 <i class="fas fa-chevron-left"></i>
// //             </button>
// //             <button class="slider-nav slider-next">
// //                 <i class="fas fa-chevron-right"></i>
// //             </button>
// //         `;

// //         thumbSlider.innerHTML = car.images.map((img, index) => `
// //             <img src="${img}" alt="${car.brand} ${car.model}" class="${index === 0 ? 'active' : ''}">
// //         `).join('');

// //         initializeImageSlider();
// //     }

// //     // Display seller info
// //     const sellerInfo = document.querySelector('.seller-info');
// //     if (sellerInfo) {
// //         sellerInfo.querySelector('.seller-avatar').src = seller.avatar;
// //         sellerInfo.querySelector('.seller-name').textContent = seller.name;
        
// //         // Update contact buttons
// //         const phoneBtn = sellerInfo.querySelector('.phone-btn');
// //         const whatsappBtn = sellerInfo.querySelector('.whatsapp-btn');
        
// //         if (phoneBtn) {
// //             phoneBtn.addEventListener('click', () => {
// //                 window.location.href = `tel:${seller.phone}`;
// //             });
// //         }
        
// //         if (whatsappBtn) {
// //             whatsappBtn.addEventListener('click', () => {
// //                 window.open(`https://wa.me/${seller.whatsapp.replace(/\s/g, '')}`, '_blank');
// //             });
// //         }

        
// //     }

// //     // Update specs overview
// //     const specsOverview = document.querySelector('.car-specs-overview');
// //     if (specsOverview) {
// //         specsOverview.innerHTML = `
// //             <div class="spec-item">
// //                 <div class="spec-icon"><i class="fas fa-calendar-alt"></i></div>
// //                 <div class="spec-label lang-en">Year</div>
// //                 <div class="spec-label lang-fr hidden">Année</div>
// //                 <div class="spec-label lang-ar hidden">سنة</div>
// //                 <div class="spec-value">${car.year}</div>
// //             </div>
// //             <div class="spec-item">
// //                 <div class="spec-icon"><i class="fas fa-tachometer-alt"></i></div>
// //                 <div class="spec-label lang-en">Mileage</div>
// //                 <div class="spec-label lang-fr hidden">Kilométrage</div>
// //                 <div class="spec-label lang-ar hidden">المسافة المقطوعة</div>
// //                 <div class="spec-value">${car.mileage.toLocaleString()} km</div>
// //             </div>
// //             <div class="spec-item">
// //                 <div class="spec-icon"><i class="fas fa-gas-pump"></i></div>
// //                 <div class="spec-label lang-en">Fuel</div>
// //                 <div class="spec-label lang-fr hidden">Carburant</div>
// //                 <div class="spec-label lang-ar hidden">الوقود</div>
// //                 <div class="spec-value lang-en">${car.fuelType}</div>
// //                 <div class="spec-value lang-fr hidden">${car.fuelType === 'Electric' ? 'Électrique' : car.fuelType === 'Hybrid' ? 'Hybride' : 'Essence'}</div>
// //                 <div class="spec-value lang-ar hidden">${car.fuelType === 'Electric' ? 'كهربائية' : car.fuelType === 'Hybrid' ? 'هجين' : 'بنزين'}</div>
// //             </div>
// //             <div class="spec-item">
// //                 <div class="spec-icon"><i class="fas fa-cog"></i></div>
// //                 <div class="spec-label lang-en">Transmission</div>
// //                 <div class="spec-label lang-fr hidden">Transmission</div>
// //                 <div class="spec-label lang-ar hidden">ناقل الحركة</div>
// //                 <div class="spec-value lang-en">${car.transmission}</div>
// //                 <div class="spec-value lang-fr hidden">${car.transmission === 'Automatic' ? 'Automatique' : 'Manuelle'}</div>
// //                 <div class="spec-value lang-ar hidden">${car.transmission === 'Automatic' ? 'أوتوماتيك' : 'يدوي'}</div>
// //             </div>
// //         `;
// //     }

// //     // Update car details grid
// //     const detailsGrid = document.querySelector('.car-details-grid');
// //     if (detailsGrid) {
// //         detailsGrid.innerHTML = `
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Brand</span>
// //                 <span class="detail-label lang-fr hidden">Marque</span>
// //                 <span class="detail-label lang-ar hidden">الماركة</span>
// //                 <span class="detail-value">${car.brand}</span>
// //             </div>
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Model</span>
// //                 <span class="detail-label lang-fr hidden">Modèle</span>
// //                 <span class="detail-label lang-ar hidden">الموديل</span>
// //                 <span class="detail-value">${car.model}</span>
// //             </div>
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Edition</span>
// //                 <span class="detail-label lang-fr hidden">Édition</span>
// //                 <span class="detail-label lang-ar hidden">الإصدار</span>
// //                 <span class="detail-value">${car.edition}</span>
// //             </div>
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Year</span>
// //                 <span class="detail-label lang-fr hidden">Année</span>
// //                 <span class="detail-label lang-ar hidden">سنة</span>
// //                 <span class="detail-value">${car.year}</span>
// //             </div>
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Color</span>
// //                 <span class="detail-label lang-fr hidden">Couleur</span>
// //                 <span class="detail-label lang-ar hidden">اللون</span>
// //                 <span class="detail-value">${car.color}</span>
// //             </div>
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Engine</span>
// //                 <span class="detail-label lang-fr hidden">Moteur</span>
// //                 <span class="detail-label lang-ar hidden">المحرك</span>
// //                 <span class="detail-value">${car.engine}</span>
// //             </div>
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Transmission</span>
// //                 <span class="detail-label lang-fr hidden">Transmission</span>
// //                 <span class="detail-label lang-ar hidden">ناقل الحركة</span>
// //                 <span class="detail-value lang-en">${car.transmission}</span>
// //                 <span class="detail-value lang-fr hidden">${car.transmission === 'Automatic' ? 'Automatique' : 'Manuelle'}</span>
// //                 <span class="detail-value lang-ar hidden">${car.transmission === 'Automatic' ? 'أوتوماتيك' : 'يدوي'}</span>
// //             </div>
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Country Version</span>
// //                 <span class="detail-label lang-fr hidden">Version Pays</span>
// //                 <span class="detail-label lang-ar hidden">نسخة البلد</span>
// //                 <span class="detail-value">${car.countryVersion}</span>
// //             </div>
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Mileage</span>
// //                 <span class="detail-label lang-fr hidden">Kilométrage</span>
// //                 <span class="detail-label lang-ar hidden">المسافة المقطوعة</span>
// //                 <span class="detail-value">${car.mileage.toLocaleString()} km</span>
// //             </div>
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Fuel Type</span>
// //                 <span class="detail-label lang-fr hidden">Type de carburant</span>
// //                 <span class="detail-label lang-ar hidden">نوع الوقود</span>
// //                 <span class="detail-value lang-en">${car.fuelType}</span>
// //                 <span class="detail-value lang-fr hidden">${car.fuelType === 'Electric' ? 'Électrique' : car.fuelType === 'Hybrid' ? 'Hybride' : 'Essence'}</span>
// //                 <span class="detail-value lang-ar hidden">${car.fuelType === 'Electric' ? 'كهربائية' : car.fuelType === 'Hybrid' ? 'هجين' : 'بنزين'}</span>
// //             </div>
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Inspection</span>
// //                 <span class="detail-label lang-fr hidden">Inspection</span>
// //                 <span class="detail-label lang-ar hidden">التفتيش</span>
// //                 <span class="detail-value">${car.inspection}</span>
// //             </div>
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Options</span>
// //                 <span class="detail-label lang-fr hidden">Options</span>
// //                 <span class="detail-label lang-ar hidden">الخيارات</span>
// //                 <span class="detail-value">${car.options}</span>
// //             </div>
// //             ${car.extra_info ? `
// //             <div class="detail-item">
// //                 <span class="detail-label lang-en">Extra Info</span>
// //                 <span class="detail-label lang-fr hidden">Informations supplémentaires</span>
// //                 <span class="detail-label lang-ar hidden">معلومات إضافية</span>
// //                 <span class="detail-value">${car.extra_info}</span>
// //             </div>
// //             ` : ''}
// //         `;
// //     }


    
// //     // Update pricing
// // const pricingSection = document.querySelector('.pricing-section');
// // if (pricingSection) {
// //     // Get all price rows
// //     const priceRows = pricingSection.querySelectorAll('.price-row');
    
// //     // First row - destination port price
// //     if (priceRows[0]) {
// //         const portPriceValue = priceRows[0].querySelector('.price-value');
// //         if (portPriceValue) {
// //             portPriceValue.textContent = car.price_delivered_port.toLocaleString();
// //         }
// //     }
    
// //     // Second row - customs fees
// //     if (priceRows[1]) {
// //         const customsPriceValue = priceRows[1].querySelector('.price-value');
// //         if (customsPriceValue) {
// //             customsPriceValue.textContent = car.customs_price.toLocaleString();
// //         }
// //     }
    
// //     // Third row - total price
// //     if (priceRows[2]) {
// //         const totalPriceValue = priceRows[2].querySelector('.price-value');
// //         if (totalPriceValue) {
// //             totalPriceValue.textContent = (car.price_delivered_port + car.customs_price).toLocaleString();
// //         }
// //     }
// // }

// //     // Initialize contact buttons
// //     const contactBtn = document.querySelector('.btn-primary');
// //     const favoriteBtn = document.querySelector('.btn-secondary');

// //     if (contactBtn) {
// //         contactBtn.addEventListener('click', () => {
// //             window.location.href = `tel:${seller.phone}`;
// //         });
// //     }

// //     if (favoriteBtn) {
// //         let isFavorite = false;
// //         favoriteBtn.addEventListener('click', () => {
// //             isFavorite = !isFavorite;
// //             const favorites = JSON.parse(localStorage.getItem('waslaauto-favorites') || '[]');
            
// //             if (isFavorite) {
// //                 if (!favorites.includes(car.id)) {
// //                     favorites.push(car.id);
// //                     favoriteBtn.innerHTML = '<i class="fas fa-heart" style="color: #e74c3c;"></i> ' + 
// //                         (document.querySelector('.lang-en:not(.hidden)') ? 'Saved to Favorites' : 
// //                          document.querySelector('.lang-fr:not(.hidden)') ? 'Ajouté aux favoris' : 'تم الحفظ في المفضلة');
// //                     alert('Car added to favorites!');
// //                 }
// //             } else {
// //                 const index = favorites.indexOf(car.id);
// //                 if (index > -1) {
// //                     favorites.splice(index, 1);
// //                     favoriteBtn.innerHTML = '<i class="fas fa-heart"></i> ' + 
// //                         (document.querySelector('.lang-en:not(.hidden)') ? 'Save to Favorites' : 
// //                          document.querySelector('.lang-fr:not(.hidden)') ? 'Ajouter aux favoris' : 'حفظ في المفضلة');
// //                     alert('Car removed from favorites!');
// //                 }
// //             }
            
// //             localStorage.setItem('waslaauto-favorites', JSON.stringify(favorites));
// //         });

// //         // Check if car is already in favorites
// //         const favorites = JSON.parse(localStorage.getItem('waslaauto-favorites') || '[]');
// //         if (favorites.includes(car.id)) {
// //             isFavorite = true;
// //             favoriteBtn.innerHTML = '<i class="fas fa-heart" style="color: #e74c3c;"></i> ' + 
// //                 (document.querySelector('.lang-en:not(.hidden)') ? 'Saved to Favorites' : 
// //                  document.querySelector('.lang-fr:not(.hidden)') ? 'Ajouté aux favoris' : 'تم الحفظ في المفضلة');
// //         }
// //     }
// // }
// // function initializeImageSlider() {
// //     const mainImages = document.querySelectorAll('.car-slider-main img');
// //     const thumbImages = document.querySelectorAll('.car-slider-thumbs img');
// //     const prevBtn = document.querySelector('.slider-prev');
// //     const nextBtn = document.querySelector('.slider-next');
// //     let currentIndex = 0;

// //     function showImage(index) {
// //         mainImages.forEach(img => img.classList.remove('active'));
// //         thumbImages.forEach(img => img.classList.remove('active'));
        
// //         mainImages[index].classList.add('active');
// //         thumbImages[index].classList.add('active');
        
// //         currentIndex = index;
// //     }

// //     thumbImages.forEach((thumb, index) => {
// //         thumb.addEventListener('click', () => {
// //             showImage(index);
// //         });
// //     });

// //     if (prevBtn) {
// //         prevBtn.addEventListener('click', () => {
// //             let newIndex = currentIndex - 1;
// //             if (newIndex < 0) newIndex = mainImages.length - 1;
// //             showImage(newIndex);
// //         });
// //     }

// //     if (nextBtn) {
// //         nextBtn.addEventListener('click', () => {
// //             let newIndex = currentIndex + 1;
// //             if (newIndex >= mainImages.length) newIndex = 0;
// //             showImage(newIndex);
// //         });
// //     }

// //     // Auto slide every 5 seconds
// //     setInterval(() => {
// //         let newIndex = currentIndex + 1;
// //         if (newIndex >= mainImages.length) newIndex = 0;
// //         showImage(newIndex);
// //     }, 5000);
// // }

// // // Global function to view car details
// // function viewCarDetails(carId) {
// //     window.location.href = `car-details.html?id=${carId}`;
// // }

// // // Helper function to format date
// // // Helper function to format date with language support
// // function formatDate(dateString) {
// //     const date = new Date(dateString);
// //     const now = new Date();
// //     const diffTime = Math.abs(now - date);
// //     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
// //     // Get current language
// //     const activeLang = document.querySelector('.lang-btn.active')?.getAttribute('data-lang') || 'en';
    
// //     // Language-specific date translations
// //     const dateTranslations = {
// //         'en': {
// //             'today': 'Today',
// //             'yesterday': 'Yesterday',
// //             'daysAgo': 'days ago',
// //             'dateFormat': { year: 'numeric', month: 'short', day: 'numeric' }
// //         },
// //         'fr': {
// //             'today': 'Aujourd\'hui',
// //             'yesterday': 'Hier',
// //             'daysAgo': 'jours',
// //             'dateFormat': { year: 'numeric', month: 'short', day: 'numeric' }
// //         },
// //         'ar': {
// //             'today': 'اليوم',
// //             'yesterday': 'أمس',
// //             'daysAgo': 'أيام',
// //             'dateFormat': { year: 'numeric', month: 'short', day: 'numeric' }
// //         }
// //     };
    
// //     const translations = dateTranslations[activeLang] || dateTranslations['en'];
    
// //     if (diffDays === 1) {
// //         return translations.today;
// //     } else if (diffDays === 2) {
// //         return translations.yesterday;
// //     } else if (diffDays <= 7) {
// //         if (activeLang === 'ar') {
// //             return `منذ ${diffDays} ${translations.daysAgo}`;
// //         } else {
// //             return `${diffDays} ${translations.daysAgo}`;
// //         }
// //     } else {
// //         return date.toLocaleDateString(activeLang === 'ar' ? 'ar-EG' : 
// //                                      activeLang === 'fr' ? 'fr-FR' : 'en-US', 
// //                                      translations.dateFormat);
// //     }

    
// // }


// // Main functionality
// document.addEventListener('DOMContentLoaded', function() {
//     // Mobile menu toggle
//     const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
//     const nav = document.querySelector('nav');

//     if (mobileMenuBtn && nav) {
//         mobileMenuBtn.addEventListener('click', () => {
//             nav.classList.toggle('active');
//         });
//     }

//     // Initialize car data and functionality based on page
//     if (window.location.pathname.includes('car-details.html')) {
//         initializeCarDetailsPage();
//     } else {
//         initializeHomePage();
//     }
// });

// function initializeHomePage() {
//     const searchInputs = document.querySelectorAll('.search-input');
//     const searchBtns = document.querySelectorAll('.search-btn');
//     const yearFilter = document.getElementById('year');
//     const typeFilter = document.getElementById('type');
//     const priceFilter = document.getElementById('price');

//     // Load and display cars
//     if (window.carData) {
//         window.carData.loadData().then(({ cars }) => {
//             displayCars(cars);
//         });
//     }

//     // Search functionality
//     searchBtns.forEach(btn => {
//         btn.addEventListener('click', performSearch);
//     });

//     searchInputs.forEach(input => {
//         input.addEventListener('keyup', (e) => {
//             if (e.key === 'Enter') {
//                 performSearch();
//             }
//         });
//     });

//     // Filter functionality
//     [yearFilter, typeFilter, priceFilter].forEach(filter => {
//         if (filter) {
//             filter.addEventListener('change', applyFilters);
//         }
//     });

//     function performSearch() {
//         const activeLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');
//         const searchInput = document.querySelector(`.search-input.lang-${activeLang}`);
//         const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        
//         applyFilters();
//     }

//     function applyFilters() {
//         const yearValue = yearFilter ? yearFilter.value : '';
//         const typeValue = typeFilter ? typeFilter.value : '';
//         const priceValue = priceFilter ? priceFilter.value : '';
//         const activeLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');
//         const searchInput = document.querySelector(`.search-input.lang-${activeLang}`);
//         const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';

//         const filters = {
//             year: yearValue,
//             type: typeValue,
//             price: priceValue
//         };

//         if (window.carData) {
//             const filteredCars = window.carData.searchCars(searchTerm, filters);
//             displayCars(filteredCars);
//         }
//     }
// }

// function displayCars(cars) {
//     const resultsGrid = document.querySelector('.results-grid');
//     if (!resultsGrid) return;

//     if (cars.length === 0) {
//         resultsGrid.innerHTML = `
//             <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 2rem;">
//                 <h3 class="lang-en">No cars found matching your criteria</h3>
//                 <h3 class="lang-fr hidden">Aucune voiture trouvée correspondant à vos critères</h3>
//                 <h3 class="lang-ar hidden">لم يتم العثور على سيارات تطابق معاييرك</h3>
//             </div>
//         `;
//         // Apply language after creating elements
//         setTimeout(applyCurrentLanguage, 0);
//         return;
//     }

//     resultsGrid.innerHTML = cars.map(car => `
//         <div class="car-card" data-car-id="${car.id}">
//             <img src="${car.images[0]}" alt="${car.brand} ${car.model}" class="car-image">
//             <div class="car-details">
//                 <h3 class="car-name">${car.brand} ${car.model}</h3>
                
//                 <!-- Desktop pricing (hidden on mobile) -->
//                 <div class="pricing-breakdown">
//                     <div class="price-row">
//                         <span class="price-label lang-en">Price at the destination port:</span>
//                         <span class="price-label lang-fr hidden">Prix au port de destination:</span>
//                         <span class="price-label lang-ar hidden">السعر في ميناء الوصول:</span>
//                         <span class="price-value">${car.price_delivered_port.toLocaleString()}</span>
//                     </div>
//                     <div class="price-row">
//                         <span class="customs-fee lang-en">+ Customs fees:</span>
//                         <span class="customs-fee lang-fr hidden">+ Droits de douane:</span>
//                         <span class="customs-fee lang-ar hidden">+ الرسوم الجمركية:</span>
//                         <span class="price-value">${car.customs_price.toLocaleString()}</span>
//                     </div>
//                     <div class="price-row price-total">
//                         <span class="lang-en">Total estimated price:</span>
//                         <span class="lang-fr hidden">Prix total estimé:</span>
//                         <span class="lang-ar hidden">السعر الإجمالي المقدر:</span>
//                         <span class="price-value total-price">${(car.price_delivered_port + car.customs_price).toLocaleString()}</span>
//                     </div>
//                     <div class="price-note lang-en">* Estimated price, may vary based on market conditions</div>
//                     <div class="price-note lang-fr hidden">* Prix estimé, peut varier selon les conditions du marché</div>
//                     <div class="price-note lang-ar hidden">* السعر مقدر، قد يختلف حسب ظروف السوق</div>
//                 </div>
                
//                 <!-- Mobile specs and info section -->
//                 <div class="car-specs-mobile">
//                     <div class="car-spec-item">
//                         <i class="fas fa-cog spec-icon"></i>
//                         <span>${car.engine}</span>
//                     </div>
//                     <div class="car-spec-item">
//                         <i class="fas fa-tachometer-alt spec-icon"></i>
//                         <span>${car.mileage.toLocaleString()} km</span>
//                     </div>
//                 </div>

//                 <!-- Date section -->
//                 <div class="car-date">
//                     <i class="far fa-clock spec-icon"></i>
//                     ${formatDate(car.createdAt)}
//                 </div>
                
//                 <!-- Mobile pricing and views section -->
//                 <div class="mobile-price-section">
//                     <span class="mobile-price">${(car.price_delivered_port + car.customs_price).toLocaleString()}</span>
//                     <span class="car-views">${car.views}</span>
//                 </div>
                
//                 <div class="car-specs">
//                     <span>${car.year}</span>
//                     <span class="lang-en">${car.fuelType}</span>
//                     <span class="lang-fr hidden">${getFuelTypeTranslation(car.fuelType, 'fr')}</span>
//                     <span class="lang-ar hidden">${getFuelTypeTranslation(car.fuelType, 'ar')}</span>
//                     <span class="lang-en">${car.type}</span>
//                     <span class="lang-fr hidden">${getCarTypeTranslation(car.type, 'fr')}</span>
//                     <span class="lang-ar hidden">${getCarTypeTranslation(car.type, 'ar')}</span>
//                 </div>
                
//                 ${car.features && car.features.length > 0 ? `
//                 <div class="car-features">
//                     ${car.features.map(feature => `
//                         <span class="feature-tag lang-en">${feature}</span>
//                         <span class="feature-tag lang-fr hidden">${getFeatureTranslation(feature, 'fr')}</span>
//                         <span class="feature-tag lang-ar hidden">${getFeatureTranslation(feature, 'ar')}</span>
//                     `).join('')}
//                 </div>
//                 ` : ''}
                
//                 <button class="view-details lang-en" onclick="viewCarDetails(${car.id})">View Details</button>
//                 <button class="view-details lang-fr hidden" onclick="viewCarDetails(${car.id})">Voir Détails</button>
//                 <button class="view-details lang-ar hidden" onclick="viewCarDetails(${car.id})">عرض التفاصيل</button>
//             </div>
//         </div>
//     `).join('');

//     // After creating elements, apply current language to show/hide correct elements
//     applyCurrentLanguage();

//     // Make car cards clickable to go to details page
//     const carCards = document.querySelectorAll('.car-card');
//     carCards.forEach(card => {
//         card.addEventListener('click', function(e) {
//             // Don't trigger if clicking on the view details button
//             if (!e.target.classList.contains('view-details')) {
//                 const carId = this.getAttribute('data-car-id');
//                 viewCarDetails(carId);
//             }
//         });
//     });
// }

// // WhatsApp message generator function
// function getWhatsAppMessage(language, carName) {
//     const messages = {
//         'en': `Hello! I'm contacting you from WaslaAuto. I'm interested in your ${carName}. Could you please provide more details?`,
//         'fr': `Bonjour ! Je vous contacte depuis WaslaAuto. Je suis intéressé(e) par votre ${carName}. Pourriez-vous me donner plus de détails ?`,
//         'ar': `مرحباً! أنا أتصل بك من خلال WaslaAuto. أنا مهتم بـ ${carName} الخاص بك. هل يمكنك تقديم المزيد من التفاصيل؟`
//     };
    
//     return messages[language] || messages['en'];
// }

// // Translation helper functions
// function getFeatureTranslation(feature, lang) {
//     const translations = {
//         'English infotainment system': { 
//             'fr': 'Système infodivertissement anglais', 
//             'ar': 'نظام الترفيه بالإنجليزية' 
//         },
//         'Autopilot': { 'fr': 'Autopilot', 'ar': 'الطيار الآلي' },
//         'Long Range': { 'fr': 'Autonomie', 'ar': 'مدى طويل' },
//         'Premium': { 'fr': 'Premium', 'ar': 'متميز' },
//         'Luxury': { 'fr': 'Luxe', 'ar': 'فاخرة' },
//         'AWD': { 'fr': '4x4', 'ar': 'دفع رباعي' },
//         'Leather': { 'fr': 'Cuir', 'ar': 'جلد' },
//         'Sport': { 'fr': 'Sport', 'ar': 'رياضية' },
//         'V8 Engine': { 'fr': 'Moteur V8', 'ar': 'محرك V8' },
//         'Convertible': { 'fr': 'Cabriolet', 'ar': 'كابريوليه' }
//     };
    
//     return translations[feature] ? translations[feature][lang] : feature;
// }

// function getFuelTypeTranslation(fuelType, lang) {
//     const translations = {
//         'Electric': { 'fr': 'Électrique', 'ar': 'كهربائية' },
//         'Hybrid': { 'fr': 'Hybride', 'ar': 'هجين' },
//         'Gasoline': { 'fr': 'Essence', 'ar': 'بنزين' },
//         'Diesel': { 'fr': 'Diesel', 'ar': 'ديزل' }
//     };
//     return translations[fuelType] ? translations[fuelType][lang] : fuelType;
// }

// function getCarTypeTranslation(carType, lang) {
//     const translations = {
//         'Sedan': { 'fr': 'Berline', 'ar': 'سيدان' },
//         'SUV': { 'fr': 'SUV', 'ar': 'دفع رباعي' },
//         'Coupe': { 'fr': 'Coupé', 'ar': 'كوبيه' },
//         'Convertible': { 'fr': 'Cabriolet', 'ar': 'كابريوليه' },
//         'Truck': { 'fr': 'Camionnette', 'ar': 'شاحنة' }
//     };
//     return translations[carType] ? translations[carType][lang] : carType;
// }

// // Function to apply current language to newly created elements
// function applyCurrentLanguage() {
//     const activeLangBtn = document.querySelector('.lang-btn.active');
//     if (!activeLangBtn) return;
    
//     const activeLang = activeLangBtn.getAttribute('data-lang');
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
// }

// function initializeCarDetailsPage() {
//     // Get car ID from URL parameters
//     const urlParams = new URLSearchParams(window.location.search);
//     const carId = urlParams.get('id');

//     if (carId && window.carData) {
//         loadCarDetails(carId);
//     } else {
//         // Redirect to home if no car ID provided
//         window.location.href = 'index.html';
//     }
// }

// function loadCarDetails(carId) {
//     if (window.carData) {
//         window.carData.loadData().then(() => {
//             const car = window.carData.getCarById(carId);
//             const seller = window.carData.getSellerByCarId(carId);

//             if (car && seller) {
//                 displayCarDetails(car, seller);
//             } else {
//                 // Redirect to home if car not found
//                 window.location.href = 'index.html';
//             }
//         });
//     }
// }

// function displayCarDetails(car, seller) {
//     // Update page title
//     document.title = `WaslaAuto - ${car.brand} ${car.model}`;

//     // Display car info
//     const carTitle = document.querySelector('.car-title');
//     if (carTitle) {
//         carTitle.textContent = `${car.brand} ${car.model} ${car.edition}`;
//     }

//     // Display car images
//     const mainSlider = document.querySelector('.car-slider-main');
//     const thumbSlider = document.querySelector('.car-slider-thumbs');
    
//     if (mainSlider && thumbSlider && car.images) {
//         mainSlider.innerHTML = car.images.map((img, index) => `
//             <img src="${img}" alt="${car.brand} ${car.model}" class="${index === 0 ? 'active' : ''}">
//         `).join('') + `
//             <button class="slider-nav slider-prev">
//                 <i class="fas fa-chevron-left"></i>
//             </button>
//             <button class="slider-nav slider-next">
//                 <i class="fas fa-chevron-right"></i>
//             </button>
//         `;

//         thumbSlider.innerHTML = car.images.map((img, index) => `
//             <img src="${img}" alt="${car.brand} ${car.model}" class="${index === 0 ? 'active' : ''}">
//         `).join('');

//         initializeImageSlider();
//     }

//     // Display seller info
//    // Display seller info
// const sellerInfo = document.querySelector('.seller-info');
// if (sellerInfo && seller) {
//     const sellerAvatar = sellerInfo.querySelector('.seller-avatar');
//     const sellerName = sellerInfo.querySelector('.seller-name');
//     const sellerRating = sellerInfo.querySelector('.seller-rating');
    
//     if (sellerAvatar) sellerAvatar.src = seller.avatar;
//     if (sellerName) sellerName.textContent = seller.name;
    
//     if (sellerRating) {
//         // Update rating stars
//         const stars = Math.floor(seller.rating);
//         const hasHalfStar = seller.rating % 1 !== 0;
        
//         let starsHTML = '';
//         for (let i = 0; i < stars; i++) {
//             starsHTML += '<i class="fas fa-star"></i>';
//         }
//         if (hasHalfStar) {
//             starsHTML += '<i class="fas fa-star-half-alt"></i>';
//         }
        
//         // Remove existing stars and add new ones
//         const existingStars = sellerRating.querySelectorAll('.fas');
//         existingStars.forEach(star => star.remove());
//         sellerRating.insertAdjacentHTML('afterbegin', starsHTML);
//     }

//     // Update contact buttons
//     const phoneBtn = sellerInfo.querySelector('.phone-btn');
//     const whatsappBtn = sellerInfo.querySelector('.whatsapp-btn');
    
//     if (phoneBtn) {
//         phoneBtn.addEventListener('click', () => {
//             window.location.href = `tel:${seller.phone}`;
//         });
//     }
    
//     if (whatsappBtn) {
//         whatsappBtn.addEventListener('click', () => {
//             const activeLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');
//             const carName = `${car.brand} ${car.model} ${car.edition}`;
//             const message = encodeURIComponent(getWhatsAppMessage(activeLang, carName));
//             window.open(`https://wa.me/${seller.whatsapp.replace(/\D/g, '')}?text=${message}`, '_blank');
//         });
//     }
// }

//     // Update specs overview
//     const specsOverview = document.querySelector('.car-specs-overview');
//     if (specsOverview) {
//         specsOverview.innerHTML = `
//             <div class="spec-item">
//                 <div class="spec-icon"><i class="fas fa-calendar-alt"></i></div>
//                 <div class="spec-label lang-en">Year</div>
//                 <div class="spec-label lang-fr hidden">Année</div>
//                 <div class="spec-label lang-ar hidden">سنة</div>
//                 <div class="spec-value">${car.year}</div>
//             </div>
//             <div class="spec-item">
//                 <div class="spec-icon"><i class="fas fa-tachometer-alt"></i></div>
//                 <div class="spec-label lang-en">Mileage</div>
//                 <div class="spec-label lang-fr hidden">Kilométrage</div>
//                 <div class="spec-label lang-ar hidden">المسافة المقطوعة</div>
//                 <div class="spec-value">${car.mileage.toLocaleString()} km</div>
//             </div>
//             <div class="spec-item">
//                 <div class="spec-icon"><i class="fas fa-gas-pump"></i></div>
//                 <div class="spec-label lang-en">Fuel</div>
//                 <div class="spec-label lang-fr hidden">Carburant</div>
//                 <div class="spec-label lang-ar hidden">الوقود</div>
//                 <div class="spec-value lang-en">${car.fuelType}</div>
//                 <div class="spec-value lang-fr hidden">${getFuelTypeTranslation(car.fuelType, 'fr')}</div>
//                 <div class="spec-value lang-ar hidden">${getFuelTypeTranslation(car.fuelType, 'ar')}</div>
//             </div>
//             <div class="spec-item">
//                 <div class="spec-icon"><i class="fas fa-cog"></i></div>
//                 <div class="spec-label lang-en">Transmission</div>
//                 <div class="spec-label lang-fr hidden">Transmission</div>
//                 <div class="spec-label lang-ar hidden">ناقل الحركة</div>
//                 <div class="spec-value lang-en">${car.transmission}</div>
//                 <div class="spec-value lang-fr hidden">${car.transmission === 'Automatic' ? 'Automatique' : 'Manuelle'}</div>
//                 <div class="spec-value lang-ar hidden">${car.transmission === 'Automatic' ? 'أوتوماتيك' : 'يدوي'}</div>
//             </div>
//         `;
//     }

//     // Update car details grid
//     const detailsGrid = document.querySelector('.car-details-grid');
//     if (detailsGrid) {
//         detailsGrid.innerHTML = `
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Brand</span>
//                 <span class="detail-label lang-fr hidden">Marque</span>
//                 <span class="detail-label lang-ar hidden">الماركة</span>
//                 <span class="detail-value">${car.brand}</span>
//             </div>
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Model</span>
//                 <span class="detail-label lang-fr hidden">Modèle</span>
//                 <span class="detail-label lang-ar hidden">الموديل</span>
//                 <span class="detail-value">${car.model}</span>
//             </div>
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Edition</span>
//                 <span class="detail-label lang-fr hidden">Édition</span>
//                 <span class="detail-label lang-ar hidden">الإصدار</span>
//                 <span class="detail-value">${car.edition}</span>
//             </div>
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Year</span>
//                 <span class="detail-label lang-fr hidden">Année</span>
//                 <span class="detail-label lang-ar hidden">سنة</span>
//                 <span class="detail-value">${car.year}</span>
//             </div>
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Color</span>
//                 <span class="detail-label lang-fr hidden">Couleur</span>
//                 <span class="detail-label lang-ar hidden">اللون</span>
//                 <span class="detail-value">${car.color}</span>
//             </div>
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Engine</span>
//                 <span class="detail-label lang-fr hidden">Moteur</span>
//                 <span class="detail-label lang-ar hidden">المحرك</span>
//                 <span class="detail-value">${car.engine}</span>
//             </div>
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Transmission</span>
//                 <span class="detail-label lang-fr hidden">Transmission</span>
//                 <span class="detail-label lang-ar hidden">ناقل الحركة</span>
//                 <span class="detail-value lang-en">${car.transmission}</span>
//                 <span class="detail-value lang-fr hidden">${car.transmission === 'Automatic' ? 'Automatique' : 'Manuelle'}</span>
//                 <span class="detail-value lang-ar hidden">${car.transmission === 'Automatic' ? 'أوتوماتيك' : 'يدوي'}</span>
//             </div>
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Country Version</span>
//                 <span class="detail-label lang-fr hidden">Version Pays</span>
//                 <span class="detail-label lang-ar hidden">نسخة البلد</span>
//                 <span class="detail-value">${car.countryVersion}</span>
//             </div>
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Mileage</span>
//                 <span class="detail-label lang-fr hidden">Kilométrage</span>
//                 <span class="detail-label lang-ar hidden">المسافة المقطوعة</span>
//                 <span class="detail-value">${car.mileage.toLocaleString()} km</span>
//             </div>
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Fuel Type</span>
//                 <span class="detail-label lang-fr hidden">Type de carburant</span>
//                 <span class="detail-label lang-ar hidden">نوع الوقود</span>
//                 <span class="detail-value lang-en">${car.fuelType}</span>
//                 <span class="detail-value lang-fr hidden">${getFuelTypeTranslation(car.fuelType, 'fr')}</span>
//                 <span class="detail-value lang-ar hidden">${getFuelTypeTranslation(car.fuelType, 'ar')}</span>
//             </div>
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Inspection</span>
//                 <span class="detail-label lang-fr hidden">Inspection</span>
//                 <span class="detail-label lang-ar hidden">التفتيش</span>
//                 <span class="detail-value">${car.inspection}</span>
//             </div>
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Options</span>
//                 <span class="detail-label lang-fr hidden">Options</span>
//                 <span class="detail-label lang-ar hidden">الخيارات</span>
//                 <span class="detail-value">${car.options}</span>
//             </div>
//             ${car.extra_info ? `
//             <div class="detail-item">
//                 <span class="detail-label lang-en">Extra Info</span>
//                 <span class="detail-label lang-fr hidden">Informations supplémentaires</span>
//                 <span class="detail-label lang-ar hidden">معلومات إضافية</span>
//                 <span class="detail-value">${car.extra_info}</span>
//             </div>
//             ` : ''}
//         `;
//     }

//     // Update pricing
//     const pricingSection = document.querySelector('.pricing-section');
//     if (pricingSection) {
//         // Get all price rows
//         const priceRows = pricingSection.querySelectorAll('.price-row');
        
//         // First row - destination port price
//         if (priceRows[0]) {
//             const portPriceValue = priceRows[0].querySelector('.price-value');
//             if (portPriceValue) {
//                 portPriceValue.textContent = car.price_delivered_port.toLocaleString();
//             }
//         }
        
//         // Second row - customs fees
//         if (priceRows[1]) {
//             const customsPriceValue = priceRows[1].querySelector('.price-value');
//             if (customsPriceValue) {
//                 customsPriceValue.textContent = car.customs_price.toLocaleString();
//             }
//         }
        
//         // Third row - total price
//         if (priceRows[2]) {
//             const totalPriceValue = priceRows[2].querySelector('.price-value');
//             if (totalPriceValue) {
//                 totalPriceValue.textContent = (car.price_delivered_port + car.customs_price).toLocaleString();
//             }
//         }
//     }

//     // Initialize contact buttons
//     const contactBtn = document.querySelector('.btn-primary');
//     const favoriteBtn = document.querySelector('.btn-secondary');

//     if (contactBtn) {
//         contactBtn.addEventListener('click', () => {
//             if (seller) {
//                 window.location.href = `tel:${seller.phone}`;
//             }
//         });
//     }

//     if (favoriteBtn) {
//         let isFavorite = false;
        
//         // Check if car is already in favorites
//         const favorites = JSON.parse(localStorage.getItem('waslaauto-favorites') || '[]');
//         if (favorites.includes(car.id.toString())) {
//             isFavorite = true;
//             updateFavoriteButton(favoriteBtn, isFavorite);
//         }

//         favoriteBtn.addEventListener('click', () => {
//             isFavorite = !isFavorite;
//             const favorites = JSON.parse(localStorage.getItem('waslaauto-favorites') || '[]');
            
//             if (isFavorite) {
//                 if (!favorites.includes(car.id.toString())) {
//                     favorites.push(car.id.toString());
//                     updateFavoriteButton(favoriteBtn, isFavorite);
//                     showFavoriteAlert('added');
//                 }
//             } else {
//                 const index = favorites.indexOf(car.id.toString());
//                 if (index > -1) {
//                     favorites.splice(index, 1);
//                     updateFavoriteButton(favoriteBtn, isFavorite);
//                     showFavoriteAlert('removed');
//                 }
//             }
            
//             localStorage.setItem('waslaauto-favorites', JSON.stringify(favorites));
//         });
//     }

//     // Apply language to all new elements
//     setTimeout(applyCurrentLanguage, 0);
// }

// function updateFavoriteButton(button, isFavorite) {
//     const activeLang = document.querySelector('.lang-btn.active')?.getAttribute('data-lang') || 'en';
//     const texts = {
//         'en': { saved: 'Saved to Favorites', save: 'Save to Favorites' },
//         'fr': { saved: 'Ajouté aux favoris', save: 'Ajouter aux favoris' },
//         'ar': { saved: 'تم الحفظ في المفضلة', save: 'حفظ في المفضلة' }
//     };
    
//     const text = isFavorite ? texts[activeLang].saved : texts[activeLang].save;
//     const heartColor = isFavorite ? 'style="color: #e74c3c;"' : '';
    
//     button.innerHTML = `<i class="fas fa-heart" ${heartColor}></i> ${text}`;
// }

// function showFavoriteAlert(action) {
//     const activeLang = document.querySelector('.lang-btn.active')?.getAttribute('data-lang') || 'en';
//     const messages = {
//         'en': { added: 'Car added to favorites!', removed: 'Car removed from favorites!' },
//         'fr': { added: 'Voiture ajoutée aux favoris!', removed: 'Voiture retirée des favoris!' },
//         'ar': { added: 'تم إضافة السيارة إلى المفضلة!', removed: 'تم إزالة السيارة من المفضلة!' }
//     };
    
//     alert(messages[activeLang][action]);
// }

// function initializeImageSlider() {
//     const mainImages = document.querySelectorAll('.car-slider-main img');
//     const thumbImages = document.querySelectorAll('.car-slider-thumbs img');
//     const prevBtn = document.querySelector('.slider-prev');
//     const nextBtn = document.querySelector('.slider-next');
//     let currentIndex = 0;

//     function showImage(index) {
//         mainImages.forEach(img => img.classList.remove('active'));
//         thumbImages.forEach(img => img.classList.remove('active'));
        
//         if (mainImages[index]) mainImages[index].classList.add('active');
//         if (thumbImages[index]) thumbImages[index].classList.add('active');
        
//         currentIndex = index;
//     }

//     thumbImages.forEach((thumb, index) => {
//         thumb.addEventListener('click', () => {
//             showImage(index);
//         });
//     });

//     if (prevBtn) {
//         prevBtn.addEventListener('click', () => {
//             let newIndex = currentIndex - 1;
//             if (newIndex < 0) newIndex = mainImages.length - 1;
//             showImage(newIndex);
//         });
//     }

//     if (nextBtn) {
//         nextBtn.addEventListener('click', () => {
//             let newIndex = currentIndex + 1;
//             if (newIndex >= mainImages.length) newIndex = 0;
//             showImage(newIndex);
//         });
//     }

//     // Auto slide every 5 seconds
//     if (mainImages.length > 1) {
//         setInterval(() => {
//             let newIndex = currentIndex + 1;
//             if (newIndex >= mainImages.length) newIndex = 0;
//             showImage(newIndex);
//         }, 5000);
//     }
// }

// // Global function to view car details
// function viewCarDetails(carId) {
//     window.location.href = `car-details.html?id=${carId}`;
// }

// // Helper function to format date with language support
// function formatDate(dateString) {
//     try {
//         const date = new Date(dateString);
//         if (isNaN(date.getTime())) {
//             return 'Invalid date';
//         }
        
//         const now = new Date();
//         const diffTime = Math.abs(now - date);
//         const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
//         // Get current language
//         const activeLang = document.querySelector('.lang-btn.active')?.getAttribute('data-lang') || 'en';
        
//         // Language-specific date translations
//         const dateTranslations = {
//             'en': {
//                 'today': 'Today',
//                 'yesterday': 'Yesterday',
//                 'daysAgo': 'days ago',
//                 'dateFormat': { year: 'numeric', month: 'short', day: 'numeric' }
//             },
//             'fr': {
//                 'today': 'Aujourd\'hui',
//                 'yesterday': 'Hier',
//                 'daysAgo': 'jours',
//                 'dateFormat': { year: 'numeric', month: 'short', day: 'numeric' }
//             },
//             'ar': {
//                 'today': 'اليوم',
//                 'yesterday': 'أمس',
//                 'daysAgo': 'أيام',
//                 'dateFormat': { year: 'numeric', month: 'short', day: 'numeric' }
//             }
//         };
        
//         const translations = dateTranslations[activeLang] || dateTranslations['en'];
        
//         if (diffDays === 1) {
//             return translations.today;
//         } else if (diffDays === 2) {
//             return translations.yesterday;
//         } else if (diffDays <= 7) {
//             if (activeLang === 'ar') {
//                 return `منذ ${diffDays} ${translations.daysAgo}`;
//             } else {
//                 return `${diffDays} ${translations.daysAgo}`;
//             }
//         } else {
//             return date.toLocaleDateString(activeLang === 'ar' ? 'ar-EG' : 
//                                          activeLang === 'fr' ? 'fr-FR' : 'en-US', 
//                                          translations.dateFormat);
//         }
//     } catch (error) {
//         console.error('Error formatting date:', error);
//         return dateString;
//     }
// }

// // Make functions available globally
// window.viewCarDetails = viewCarDetails;
// window.applyCurrentLanguage = applyCurrentLanguage;

// Main functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize car data and functionality based on page
    if (window.location.pathname.includes('car-details.html')) {
        initializeCarDetailsPage();
    } else {
        initializeHomePage();
    }
});

function initializeHomePage() {
    const searchInputs = document.querySelectorAll('.search-input');
    const searchBtns = document.querySelectorAll('.search-btn');
    const yearFilter = document.getElementById('year');
    const typeFilter = document.getElementById('type');
    const priceFilter = document.getElementById('price');

    // Load and display cars
    if (window.carData) {
        window.carData.loadData().then(({ cars }) => {
            displayCars(cars);
        });
    }

    // Search functionality
    searchBtns.forEach(btn => {
        btn.addEventListener('click', performSearch);
    });

    searchInputs.forEach(input => {
        input.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    });

    // Filter functionality
    [yearFilter, typeFilter, priceFilter].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });

    function performSearch() {
        const activeLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');
        const searchInput = document.querySelector(`.search-input.lang-${activeLang}`);
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        
        applyFilters();
    }

    function applyFilters() {
        const yearValue = yearFilter ? yearFilter.value : '';
        const typeValue = typeFilter ? typeFilter.value : '';
        const priceValue = priceFilter ? priceFilter.value : '';
        const activeLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');
        const searchInput = document.querySelector(`.search-input.lang-${activeLang}`);
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';

        const filters = {
            year: yearValue,
            type: typeValue,
            price: priceValue
        };

        if (window.carData) {
            const filteredCars = window.carData.searchCars(searchTerm, filters);
            displayCars(filteredCars);
        }
    }
}

function displayCars(cars) {
    const resultsGrid = document.querySelector('.results-grid');
    if (!resultsGrid) return;

    if (cars.length === 0) {
        resultsGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 2rem;">
                <h3 class="lang-en">No cars found matching your criteria</h3>
                <h3 class="lang-fr hidden">Aucune voiture trouvée correspondant à vos critères</h3>
                <h3 class="lang-ar hidden">لم يتم العثور على سيارات تطابق معاييرك</h3>
            </div>
        `;
        // Apply language after creating elements
        setTimeout(applyCurrentLanguage, 0);
        return;
    }

    resultsGrid.innerHTML = cars.map(car => `
        <div class="car-card" data-car-id="${car.id}">
            <img src="${car.images[0]}" alt="${car.brand} ${car.model}" class="car-image">
            <div class="car-details">
                <h3 class="car-name">${car.brand} ${car.model}</h3>
                
                <!-- Desktop pricing (hidden on mobile) -->
                <div class="pricing-breakdown">
                    <div class="price-row">
                        <span class="price-label lang-en">Price at the destination port:</span>
                        <span class="price-label lang-fr hidden">Prix au port de destination:</span>
                        <span class="price-label lang-ar hidden">السعر في ميناء الوصول:</span>
                        <span class="price-value">${car.price_delivered_port.toLocaleString()}</span>
                    </div>
                    <div class="price-row">
                        <span class="customs-fee lang-en">+ Customs fees:</span>
                        <span class="customs-fee lang-fr hidden">+ Droits de douane:</span>
                        <span class="customs-fee lang-ar hidden">+ الرسوم الجمركية:</span>
                        <span class="price-value">${car.customs_price.toLocaleString()}</span>
                    </div>
                    <div class="price-row price-total">
                        <span class="lang-en">Total estimated price:</span>
                        <span class="lang-fr hidden">Prix total estimé:</span>
                        <span class="lang-ar hidden">السعر الإجمالي المقدر:</span>
                        <span class="price-value total-price">${(car.price_delivered_port + car.customs_price).toLocaleString()}</span>
                    </div>
                    <div class="price-note lang-en">* Estimated price, may vary based on market conditions</div>
                    <div class="price-note lang-fr hidden">* Prix estimé, peut varier selon les conditions du marché</div>
                    <div class="price-note lang-ar hidden">* السعر مقدر، قد يختلف حسب ظروف السوق</div>
                </div>
                
                <!-- Mobile specs and info section -->
                <div class="car-specs-mobile">
                    <div class="car-spec-item">
                        <i class="fas fa-cog spec-icon"></i>
                        <span>${car.engine}</span>
                    </div>
                    <div class="car-spec-item">
                        <i class="fas fa-tachometer-alt spec-icon"></i>
                        <span>${car.mileage.toLocaleString()} km</span>
                    </div>
                </div>

                <!-- Date section -->
                <div class="car-date">
                    <i class="far fa-clock spec-icon"></i>
                    ${formatDate(car.createdAt)}
                </div>
                
                <!-- Mobile pricing and views section -->
                <div class="mobile-price-section">
                    <span class="mobile-price">${(car.price_delivered_port + car.customs_price).toLocaleString()}</span>
                    <span class="car-views">${car.views}</span>
                </div>
                
                <div class="car-specs">
                    <span>${car.year}</span>
                    <span class="lang-en">${car.fuelType}</span>
                    <span class="lang-fr hidden">${getFuelTypeTranslation(car.fuelType, 'fr')}</span>
                    <span class="lang-ar hidden">${getFuelTypeTranslation(car.fuelType, 'ar')}</span>
                    <span class="lang-en">${car.type}</span>
                    <span class="lang-fr hidden">${getCarTypeTranslation(car.type, 'fr')}</span>
                    <span class="lang-ar hidden">${getCarTypeTranslation(car.type, 'ar')}</span>
                </div>
                
                ${car.features && car.features.length > 0 ? `
                <div class="car-features">
                    ${car.features.map(feature => `
                        <span class="feature-tag lang-en">${feature}</span>
                        <span class="feature-tag lang-fr hidden">${getFeatureTranslation(feature, 'fr')}</span>
                        <span class="feature-tag lang-ar hidden">${getFeatureTranslation(feature, 'ar')}</span>
                    `).join('')}
                </div>
                ` : ''}
                
                <button class="view-details lang-en" onclick="viewCarDetails(${car.id})">View Details</button>
                <button class="view-details lang-fr hidden" onclick="viewCarDetails(${car.id})">Voir Détails</button>
                <button class="view-details lang-ar hidden" onclick="viewCarDetails(${car.id})">عرض التفاصيل</button>
            </div>
        </div>
    `).join('');

    // After creating elements, apply current language to show/hide correct elements
    applyCurrentLanguage();

    // Make car cards clickable to go to details page
    const carCards = document.querySelectorAll('.car-card');
    carCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on the view details button
            if (!e.target.classList.contains('view-details')) {
                const carId = this.getAttribute('data-car-id');
                viewCarDetails(carId);
            }
        });
    });
}

// WhatsApp message generator function
function getWhatsAppMessage(language, carName) {
    const messages = {
        'en': `Hello! I'm contacting you from WaslaAuto. I'm interested in your ${carName}. Could you please provide more details?`,
        'fr': `Bonjour ! Je vous contacte depuis WaslaAuto. Je suis intéressé(e) par votre ${carName}. Pourriez-vous me donner plus de détails ?`,
        'ar': `مرحباً! أنا أتصل بك من خلال WaslaAuto. أنا مهتم بـ ${carName} الخاص بك. هل يمكنك تقديم المزيد من التفاصيل؟`
    };
    
    return messages[language] || messages['en'];
}

// Translation helper functions
function getFeatureTranslation(feature, lang) {
    const translations = {
        'English infotainment system': { 
            'fr': 'Système infodivertissement anglais', 
            'ar': 'نظام الترفيه بالإنجليزية' 
        },
        'Autopilot': { 'fr': 'Autopilot', 'ar': 'الطيار الآلي' },
        'Long Range': { 'fr': 'Autonomie', 'ar': 'مدى طويل' },
        'Premium': { 'fr': 'Premium', 'ar': 'متميز' },
        'Luxury': { 'fr': 'Luxe', 'ar': 'فاخرة' },
        'AWD': { 'fr': '4x4', 'ar': 'دفع رباعي' },
        'Leather': { 'fr': 'Cuir', 'ar': 'جلد' },
        'Sport': { 'fr': 'Sport', 'ar': 'رياضية' },
        'V8 Engine': { 'fr': 'Moteur V8', 'ar': 'محرك V8' },
        'Convertible': { 'fr': 'Cabriolet', 'ar': 'كابريوليه' }
    };
    
    return translations[feature] ? translations[feature][lang] : feature;
}

function getFuelTypeTranslation(fuelType, lang) {
    const translations = {
        'Electric': { 'fr': 'Électrique', 'ar': 'كهربائية' },
        'Hybrid': { 'fr': 'Hybride', 'ar': 'هجين' },
        'Gasoline': { 'fr': 'Essence', 'ar': 'بنزين' },
        'Diesel': { 'fr': 'Diesel', 'ar': 'ديزل' }
    };
    return translations[fuelType] ? translations[fuelType][lang] : fuelType;
}

function getCarTypeTranslation(carType, lang) {
    const translations = {
        'Sedan': { 'fr': 'Berline', 'ar': 'سيدان' },
        'SUV': { 'fr': 'SUV', 'ar': 'دفع رباعي' },
        'Coupe': { 'fr': 'Coupé', 'ar': 'كوبيه' },
        'Convertible': { 'fr': 'Cabriolet', 'ar': 'كابريوليه' },
        'Truck': { 'fr': 'Camionnette', 'ar': 'شاحنة' }
    };
    return translations[carType] ? translations[carType][lang] : carType;
}

// Function to apply current language to newly created elements
function applyCurrentLanguage() {
    const activeLangBtn = document.querySelector('.lang-btn.active');
    if (!activeLangBtn) return;
    
    const activeLang = activeLangBtn.getAttribute('data-lang');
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
}

function initializeCarDetailsPage() {
    // Get car ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const carId = urlParams.get('id');

    if (carId && window.carData) {
        loadCarDetails(carId);
    } else {
        // Redirect to home if no car ID provided
        window.location.href = 'index.html';
    }
}

function loadCarDetails(carId) {
    if (window.carData) {
        window.carData.loadData().then(() => {
            const car = window.carData.getCarById(carId);
            const seller = window.carData.getSellerByCarId(carId);

            if (car && seller) {
                displayCarDetails(car, seller);
            } else {
                // Redirect to home if car not found
                window.location.href = 'index.html';
            }
        });
    }
}

function displayCarDetails(car, seller) {
    // Update page title
    document.title = `WaslaAuto - ${car.brand} ${car.model}`;

    // Display car info
    const carTitle = document.querySelector('.car-title');
    if (carTitle) {
        carTitle.textContent = `${car.brand} ${car.model} ${car.edition}`;
    }

    // Display car images
    const mainSlider = document.querySelector('.car-slider-main');
    const thumbSlider = document.querySelector('.car-slider-thumbs');
    
    if (mainSlider && thumbSlider && car.images) {
        mainSlider.innerHTML = car.images.map((img, index) => `
            <img src="${img}" alt="${car.brand} ${car.model}" class="${index === 0 ? 'active' : ''}">
        `).join('') + `
            <button class="slider-nav slider-prev">
                <i class="fas fa-chevron-left"></i>
            </button>
            <button class="slider-nav slider-next">
                <i class="fas fa-chevron-right"></i>
            </button>
        `;

        thumbSlider.innerHTML = car.images.map((img, index) => `
            <img src="${img}" alt="${car.brand} ${car.model}" class="${index === 0 ? 'active' : ''}">
        `).join('');

        initializeImageSlider();
    }

    // Display seller info
    const sellerInfo = document.querySelector('.seller-info');
    if (sellerInfo && seller) {
        const sellerAvatar = sellerInfo.querySelector('.seller-avatar');
        const sellerName = sellerInfo.querySelector('.seller-name');
        const sellerRating = sellerInfo.querySelector('.seller-rating');
        
        if (sellerAvatar) sellerAvatar.src = seller.avatar;
        if (sellerName) sellerName.textContent = seller.name;
        
        if (sellerRating) {
            // Update rating stars
            const stars = Math.floor(seller.rating);
            const hasHalfStar = seller.rating % 1 !== 0;
            
            let starsHTML = '';
            for (let i = 0; i < stars; i++) {
                starsHTML += '<i class="fas fa-star"></i>';
            }
            if (hasHalfStar) {
                starsHTML += '<i class="fas fa-star-half-alt"></i>';
            }
            
            // Remove existing stars and add new ones
            const existingStars = sellerRating.querySelectorAll('.fas');
            existingStars.forEach(star => star.remove());
            sellerRating.insertAdjacentHTML('afterbegin', starsHTML);
        }

        // Update contact buttons
        const phoneBtn = sellerInfo.querySelector('.phone-btn');
        const whatsappBtn = sellerInfo.querySelector('.whatsapp-btn');
        
        if (phoneBtn) {
            phoneBtn.addEventListener('click', () => {
                window.location.href = `tel:${seller.phone}`;
            });
        }
        
        if (whatsappBtn) {
            whatsappBtn.addEventListener('click', () => {
                const activeLang = document.querySelector('.lang-btn.active').getAttribute('data-lang');
                const carName = `${car.brand} ${car.model} ${car.edition}`;
                const message = encodeURIComponent(getWhatsAppMessage(activeLang, carName));
                window.open(`https://wa.me/${seller.whatsapp.replace(/\D/g, '')}?text=${message}`, '_blank');
            });
        }
    }

    // Update specs overview
    const specsOverview = document.querySelector('.car-specs-overview');
    if (specsOverview) {
        specsOverview.innerHTML = `
            <div class="spec-item">
                <div class="spec-icon"><i class="fas fa-calendar-alt"></i></div>
                <div class="spec-label lang-en">Year</div>
                <div class="spec-label lang-fr hidden">Année</div>
                <div class="spec-label lang-ar hidden">سنة</div>
                <div class="spec-value">${car.year}</div>
            </div>
            <div class="spec-item">
                <div class="spec-icon"><i class="fas fa-tachometer-alt"></i></div>
                <div class="spec-label lang-en">Mileage</div>
                <div class="spec-label lang-fr hidden">Kilométrage</div>
                <div class="spec-label lang-ar hidden">المسافة المقطوعة</div>
                <div class="spec-value">${car.mileage.toLocaleString()} km</div>
            </div>
            <div class="spec-item">
                <div class="spec-icon"><i class="fas fa-gas-pump"></i></div>
                <div class="spec-label lang-en">Fuel</div>
                <div class="spec-label lang-fr hidden">Carburant</div>
                <div class="spec-label lang-ar hidden">الوقود</div>
                <div class="spec-value lang-en">${car.fuelType}</div>
                <div class="spec-value lang-fr hidden">${getFuelTypeTranslation(car.fuelType, 'fr')}</div>
                <div class="spec-value lang-ar hidden">${getFuelTypeTranslation(car.fuelType, 'ar')}</div>
            </div>
            <div class="spec-item">
                <div class="spec-icon"><i class="fas fa-cog"></i></div>
                <div class="spec-label lang-en">Transmission</div>
                <div class="spec-label lang-fr hidden">Transmission</div>
                <div class="spec-label lang-ar hidden">ناقل الحركة</div>
                <div class="spec-value lang-en">${car.transmission}</div>
                <div class="spec-value lang-fr hidden">${car.transmission === 'Automatic' ? 'Automatique' : 'Manuelle'}</div>
                <div class="spec-value lang-ar hidden">${car.transmission === 'Automatic' ? 'أوتوماتيك' : 'يدوي'}</div>
            </div>
        `;
    }

    // Update car details grid
    const detailsGrid = document.querySelector('.car-details-grid');
    if (detailsGrid) {
        detailsGrid.innerHTML = `
            <div class="detail-item">
                <span class="detail-label lang-en">Brand</span>
                <span class="detail-label lang-fr hidden">Marque</span>
                <span class="detail-label lang-ar hidden">الماركة</span>
                <span class="detail-value">${car.brand}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label lang-en">Model</span>
                <span class="detail-label lang-fr hidden">Modèle</span>
                <span class="detail-label lang-ar hidden">الموديل</span>
                <span class="detail-value">${car.model}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label lang-en">Edition</span>
                <span class="detail-label lang-fr hidden">Édition</span>
                <span class="detail-label lang-ar hidden">الإصدار</span>
                <span class="detail-value">${car.edition}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label lang-en">Year</span>
                <span class="detail-label lang-fr hidden">Année</span>
                <span class="detail-label lang-ar hidden">سنة</span>
                <span class="detail-value">${car.year}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label lang-en">Color</span>
                <span class="detail-label lang-fr hidden">Couleur</span>
                <span class="detail-label lang-ar hidden">اللون</span>
                <span class="detail-value">${car.color}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label lang-en">Engine</span>
                <span class="detail-label lang-fr hidden">Moteur</span>
                <span class="detail-label lang-ar hidden">المحرك</span>
                <span class="detail-value">${car.engine}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label lang-en">Transmission</span>
                <span class="detail-label lang-fr hidden">Transmission</span>
                <span class="detail-label lang-ar hidden">ناقل الحركة</span>
                <span class="detail-value lang-en">${car.transmission}</span>
                <span class="detail-value lang-fr hidden">${car.transmission === 'Automatic' ? 'Automatique' : 'Manuelle'}</span>
                <span class="detail-value lang-ar hidden">${car.transmission === 'Automatic' ? 'أوتوماتيك' : 'يدوي'}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label lang-en">Country Version</span>
                <span class="detail-label lang-fr hidden">Version Pays</span>
                <span class="detail-label lang-ar hidden">نسخة البلد</span>
                <span class="detail-value">${car.countryVersion}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label lang-en">Mileage</span>
                <span class="detail-label lang-fr hidden">Kilométrage</span>
                <span class="detail-label lang-ar hidden">المسافة المقطوعة</span>
                <span class="detail-value">${car.mileage.toLocaleString()} km</span>
            </div>
            <div class="detail-item">
                <span class="detail-label lang-en">Fuel Type</span>
                <span class="detail-label lang-fr hidden">Type de carburant</span>
                <span class="detail-label lang-ar hidden">نوع الوقود</span>
                <span class="detail-value lang-en">${car.fuelType}</span>
                <span class="detail-value lang-fr hidden">${getFuelTypeTranslation(car.fuelType, 'fr')}</span>
                <span class="detail-value lang-ar hidden">${getFuelTypeTranslation(car.fuelType, 'ar')}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label lang-en">Inspection</span>
                <span class="detail-label lang-fr hidden">Inspection</span>
                <span class="detail-label lang-ar hidden">التفتيش</span>
                <span class="detail-value">${car.inspection}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label lang-en">Options</span>
                <span class="detail-label lang-fr hidden">Options</span>
                <span class="detail-label lang-ar hidden">الخيارات</span>
                <span class="detail-value">${car.options}</span>
            </div>
            ${car.extra_info ? `
            <div class="detail-item">
                <span class="detail-label lang-en">Extra Info</span>
                <span class="detail-label lang-fr hidden">Informations supplémentaires</span>
                <span class="detail-label lang-ar hidden">معلومات إضافية</span>
                <span class="detail-value">${car.extra_info}</span>
            </div>
            ` : ''}
        `;
    }

    // Update pricing
    const pricingSection = document.querySelector('.pricing-section');
    if (pricingSection) {
        // Get all price rows
        const priceRows = pricingSection.querySelectorAll('.price-row');
        
        // First row - destination port price
        if (priceRows[0]) {
            const portPriceValue = priceRows[0].querySelector('.price-value');
            if (portPriceValue) {
                portPriceValue.textContent = car.price_delivered_port.toLocaleString();
            }
        }
        
        // Second row - customs fees
        if (priceRows[1]) {
            const customsPriceValue = priceRows[1].querySelector('.price-value');
            if (customsPriceValue) {
                customsPriceValue.textContent = car.customs_price.toLocaleString();
            }
        }
        
        // Third row - total price
        if (priceRows[2]) {
            const totalPriceValue = priceRows[2].querySelector('.price-value');
            if (totalPriceValue) {
                totalPriceValue.textContent = (car.price_delivered_port + car.customs_price).toLocaleString();
            }
        }
    }

    // Initialize contact buttons
    const contactBtn = document.querySelector('.btn-primary');
    const favoriteBtn = document.querySelector('.btn-secondary');

    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            if (seller) {
                window.location.href = `tel:${seller.phone}`;
            }
        });
    }

    if (favoriteBtn) {
        let isFavorite = false;
        
        // Check if car is already in favorites
        const favorites = JSON.parse(localStorage.getItem('waslaauto-favorites') || '[]');
        if (favorites.includes(car.id.toString())) {
            isFavorite = true;
            updateFavoriteButton(favoriteBtn, isFavorite);
        }

        favoriteBtn.addEventListener('click', () => {
            isFavorite = !isFavorite;
            const favorites = JSON.parse(localStorage.getItem('waslaauto-favorites') || '[]');
            
            if (isFavorite) {
                if (!favorites.includes(car.id.toString())) {
                    favorites.push(car.id.toString());
                    updateFavoriteButton(favoriteBtn, isFavorite);
                    showFavoriteAlert('added');
                }
            } else {
                const index = favorites.indexOf(car.id.toString());
                if (index > -1) {
                    favorites.splice(index, 1);
                    updateFavoriteButton(favoriteBtn, isFavorite);
                    showFavoriteAlert('removed');
                }
            }
            
            localStorage.setItem('waslaauto-favorites', JSON.stringify(favorites));
        });
    }

    // Apply language to all new elements
    setTimeout(applyCurrentLanguage, 0);
}

function updateFavoriteButton(button, isFavorite) {
    const activeLang = document.querySelector('.lang-btn.active')?.getAttribute('data-lang') || 'en';
    const texts = {
        'en': { saved: 'Saved to Favorites', save: 'Save to Favorites' },
        'fr': { saved: 'Ajouté aux favoris', save: 'Ajouter aux favoris' },
        'ar': { saved: 'تم الحفظ في المفضلة', save: 'حفظ في المفضلة' }
    };
    
    const text = isFavorite ? texts[activeLang].saved : texts[activeLang].save;
    const heartColor = isFavorite ? 'style="color: #e74c3c;"' : '';
    
    button.innerHTML = `<i class="fas fa-heart" ${heartColor}></i> ${text}`;
}

function showFavoriteAlert(action) {
    const activeLang = document.querySelector('.lang-btn.active')?.getAttribute('data-lang') || 'en';
    const messages = {
        'en': { added: 'Car added to favorites!', removed: 'Car removed from favorites!' },
        'fr': { added: 'Voiture ajoutée aux favoris!', removed: 'Voiture retirée des favoris!' },
        'ar': { added: 'تم إضافة السيارة إلى المفضلة!', removed: 'تم إزالة السيارة من المفضلة!' }
    };
    
    alert(messages[activeLang][action]);
}

function initializeImageSlider() {
    const mainImages = document.querySelectorAll('.car-slider-main img');
    const thumbImages = document.querySelectorAll('.car-slider-thumbs img');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentIndex = 0;

    function showImage(index) {
        mainImages.forEach(img => img.classList.remove('active'));
        thumbImages.forEach(img => img.classList.remove('active'));
        
        if (mainImages[index]) mainImages[index].classList.add('active');
        if (thumbImages[index]) thumbImages[index].classList.add('active');
        
        currentIndex = index;
    }

    thumbImages.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            showImage(index);
        });
    });

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            let newIndex = currentIndex - 1;
            if (newIndex < 0) newIndex = mainImages.length - 1;
            showImage(newIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            let newIndex = currentIndex + 1;
            if (newIndex >= mainImages.length) newIndex = 0;
            showImage(newIndex);
        });
    }

    // Auto slide every 5 seconds
    if (mainImages.length > 1) {
        setInterval(() => {
            let newIndex = currentIndex + 1;
            if (newIndex >= mainImages.length) newIndex = 0;
            showImage(newIndex);
        }, 5000);
    }
}

// Global function to view car details
function viewCarDetails(carId) {
    window.location.href = `car-details.html?id=${carId}`;
}

// Helper function to format date with language support
function formatDate(dateString) {
    try {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) {
            return 'Invalid date';
        }
        
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        // Get current language
        const activeLang = document.querySelector('.lang-btn.active')?.getAttribute('data-lang') || 'en';
        
        // Language-specific date translations
        const dateTranslations = {
            'en': {
                'today': 'Today',
                'yesterday': 'Yesterday',
                'daysAgo': 'days ago',
                'dateFormat': { year: 'numeric', month: 'short', day: 'numeric' }
            },
            'fr': {
                'today': 'Aujourd\'hui',
                'yesterday': 'Hier',
                'daysAgo': 'jours',
                'dateFormat': { year: 'numeric', month: 'short', day: 'numeric' }
            },
            'ar': {
                'today': 'اليوم',
                'yesterday': 'أمس',
                'daysAgo': 'أيام',
                'dateFormat': { year: 'numeric', month: 'short', day: 'numeric' }
            }
        };
        
        const translations = dateTranslations[activeLang] || dateTranslations['en'];
        
        if (diffDays === 1) {
            return translations.today;
        } else if (diffDays === 2) {
            return translations.yesterday;
        } else if (diffDays <= 7) {
            if (activeLang === 'ar') {
                return `منذ ${diffDays} ${translations.daysAgo}`;
            } else {
                return `${diffDays} ${translations.daysAgo}`;
            }
        } else {
            return date.toLocaleDateString(activeLang === 'ar' ? 'ar-EG' : 
                                         activeLang === 'fr' ? 'fr-FR' : 'en-US', 
                                         translations.dateFormat);
        }
    } catch (error) {
        console.error('Error formatting date:', error);
        return dateString;
    }
}

// Make functions available globally
window.viewCarDetails = viewCarDetails;
window.applyCurrentLanguage = applyCurrentLanguage;