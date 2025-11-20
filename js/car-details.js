class CarDetailsPage {
    constructor() {
        this.carDataService = carDataService;
        this.init();
    }

    async init() {
        await this.carDataService.loadData();
        this.loadCarDetails();
        this.setupEventListeners();
    }

    loadCarDetails() {
        const urlParams = new URLSearchParams(window.location.search);
        const carId = urlParams.get('id');
        
        if (!carId) {
            console.error('No car ID provided');
            return;
        }

        const car = this.carDataService.getCarById(carId);
        const owner = car ? this.carDataService.getUserById(car.ownerId) : null;

        if (car && owner) {
            this.displayCarDetails(car, owner);
        } else {
            console.error('Car or owner not found');
        }
    }

    displayCarDetails(car, owner) {
        this.updateCarInfo(car);
        this.updateSellerInfo(owner);
        this.setupImageSlider(car.images);
        this.updatePricing(car);
    }

    updateCarInfo(car) {
        // Update car title
        document.querySelector('.car-title').textContent = car.name;

        // Update specs overview
        const specs = document.querySelectorAll('.spec-item .spec-value');
        if (specs.length >= 4) {
            specs[0].textContent = car.year;
            specs[1].textContent = car.mileage;
            
            // Fuel type (needs translation)
            specs[2].textContent = car.fuelType;
            specs[2].nextElementSibling.textContent = this.getFrenchFuelType(car.fuelType);
            specs[2].nextElementSibling.nextElementSibling.textContent = this.getArabicFuelType(car.fuelType);
            
            // Transmission
            specs[3].textContent = 'Automatic';
            specs[3].nextElementSibling.textContent = 'Automatique';
            specs[3].nextElementSibling.nextElementSibling.textContent = 'أوتوماتيك';
        }

        // Update car details grid
        const details = [
            { label: 'Car Name', value: car.name },
            { label: 'Category', value: car.type },
            { label: 'Year', value: car.year },
            { label: 'Color', value: car.color },
            { label: 'Engine', value: car.engine },
            { label: 'Country Version', value: car.countryVersion },
            { label: 'Mileage', value: car.mileage },
            { label: 'Gearbox', value: car.gearbox },
            { label: 'Fuel Type', value: car.fuelType },
            { label: 'Inspection', value: car.inspection },
            { label: 'Options', value: car.options }
        ];

        const detailItems = document.querySelectorAll('.detail-item');
        details.forEach((detail, index) => {
            if (detailItems[index]) {
                const valueSpan = detailItems[index].querySelector('.detail-value');
                if (valueSpan) {
                    valueSpan.textContent = detail.value;
                    // Add translations for relevant fields
                    if (detail.label === 'Category') {
                        valueSpan.nextElementSibling.textContent = this.getFrenchCarType(detail.value);
                        valueSpan.nextElementSibling.nextElementSibling.textContent = this.getArabicCarType(detail.value);
                    }
                    if (detail.label === 'Fuel Type') {
                        valueSpan.nextElementSibling.textContent = this.getFrenchFuelType(detail.value);
                        valueSpan.nextElementSibling.nextElementSibling.textContent = this.getArabicFuelType(detail.value);
                    }
                }
            }
        });
    }

    updateSellerInfo(owner) {
        document.querySelector('.seller-name').textContent = owner.name;
        document.querySelector('.seller-avatar').src = owner.avatar;
        
        // Update rating
        const ratingElement = document.querySelector('.seller-rating');
        const stars = Math.floor(owner.rating);
        const hasHalfStar = owner.rating % 1 !== 0;
        
        let starsHTML = '';
        for (let i = 0; i < stars; i++) {
            starsHTML += '<i class="fas fa-star"></i>';
        }
        if (hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        }
        
        ratingElement.innerHTML = starsHTML + ` <span class="lang-en">(${owner.rating})</span>
                                               <span class="lang-fr hidden">(${owner.rating})</span>
                                               <span class="lang-ar hidden">(${owner.rating})</span>`;

        // Update contact buttons
        const phoneBtn = document.querySelector('.phone-btn');
        const whatsappBtn = document.querySelector('.whatsapp-btn');
        const contactSellerBtn = document.querySelector('.btn-primary');

        phoneBtn.addEventListener('click', () => {
            window.location.href = `tel:${owner.phone}`;
        });

        whatsappBtn.addEventListener('click', () => {
            window.open(`https://wa.me/${owner.whatsapp.replace(/\D/g, '')}`, '_blank');
        });

        contactSellerBtn.addEventListener('click', () => {
            window.location.href = `tel:${owner.phone}`;
        });
    }

    setupImageSlider(images) {
        const mainSlider = document.querySelector('.car-slider-main');
        const thumbContainer = document.querySelector('.car-slider-thumbs');
        
        // Clear existing images
        mainSlider.innerHTML = '';
        thumbContainer.innerHTML = '';
        
        // Add navigation buttons
        mainSlider.innerHTML = `
            <button class="slider-nav slider-prev">
                <i class="fas fa-chevron-left"></i>
            </button>
            <button class="slider-nav slider-next">
                <i class="fas fa-chevron-right"></i>
            </button>
        `;
        
        // Add images
        images.forEach((image, index) => {
            const mainImg = document.createElement('img');
            mainImg.src = image;
            mainImg.alt = `Car Image ${index + 1}`;
            if (index === 0) mainImg.classList.add('active');
            mainSlider.appendChild(mainImg);

            const thumbImg = document.createElement('img');
            thumbImg.src = image;
            thumbImg.alt = `Car Thumbnail ${index + 1}`;
            if (index === 0) thumbImg.classList.add('active');
            thumbContainer.appendChild(thumbImg);
        });

        // Initialize slider functionality
        this.initImageSlider();
    }

    initImageSlider() {
        const mainImages = document.querySelectorAll('.car-slider-main img');
        const thumbImages = document.querySelectorAll('.car-slider-thumbs img');
        const prevBtn = document.querySelector('.slider-prev');
        const nextBtn = document.querySelector('.slider-next');
        let currentIndex = 0;

        const showImage = (index) => {
            mainImages.forEach(img => img.classList.remove('active'));
            thumbImages.forEach(img => img.classList.remove('active'));
            
            mainImages[index].classList.add('active');
            thumbImages[index].classList.add('active');
            currentIndex = index;
        };

        thumbImages.forEach((thumb, index) => {
            thumb.addEventListener('click', () => showImage(index));
        });

        prevBtn.addEventListener('click', () => {
            let newIndex = currentIndex - 1;
            if (newIndex < 0) newIndex = mainImages.length - 1;
            showImage(newIndex);
        });

        nextBtn.addEventListener('click', () => {
            let newIndex = currentIndex + 1;
            if (newIndex >= mainImages.length) newIndex = 0;
            showImage(newIndex);
        });

        // Auto slide
        setInterval(() => {
            let newIndex = currentIndex + 1;
            if (newIndex >= mainImages.length) newIndex = 0;
            showImage(newIndex);
        }, 5000);
    }

    updatePricing(car) {
        const portPriceElement = document.querySelector('.pricing-section .price-row:nth-child(1) .price-value');
        const customsFeeElement = document.querySelector('.pricing-section .price-row:nth-child(2) .price-value');
        const totalPriceElement = document.querySelector('.pricing-section .price-total .price-value');

        if (portPriceElement) portPriceElement.textContent = this.carDataService.formatPrice(car.portPrice);
        if (customsFeeElement) customsFeeElement.textContent = this.carDataService.formatPrice(car.customsFee);
        if (totalPriceElement) totalPriceElement.textContent = this.carDataService.formatPrice(this.carDataService.getTotalPrice(car));
    }

    setupEventListeners() {
        // Favorite button
        const favoriteBtn = document.querySelector('.btn-secondary');
        let isFavorite = false;

        favoriteBtn.addEventListener('click', () => {
            isFavorite = !isFavorite;
            if (isFavorite) {
                favoriteBtn.innerHTML = '<i class="fas fa-heart" style="color: #e74c3c;"></i> ' + 
                    (favoriteBtn.querySelector('span').textContent);
                alert('Car added to favorites!');
            } else {
                favoriteBtn.innerHTML = '<i class="fas fa-heart"></i> ' + 
                    (favoriteBtn.querySelector('span').textContent);
                alert('Car removed from favorites!');
            }
        });
    }

    // Translation helper methods (same as in main.js)
    getFrenchFuelType(fuelType) {
        const translations = {
            'Electric': 'Électrique',
            'Hybrid': 'Hybride',
            'Gasoline': 'Essence',
            'Diesel': 'Diesel'
        };
        return translations[fuelType] || fuelType;
    }

    getArabicFuelType(fuelType) {
        const translations = {
            'Electric': 'كهربائية',
            'Hybrid': 'هجين',
            'Gasoline': 'بنزين',
            'Diesel': 'ديزل'
        };
        return translations[fuelType] || fuelType;
    }

    getFrenchCarType(type) {
        const translations = {
            'Sedan': 'Berline',
            'SUV': 'SUV',
            'Coupe': 'Coupé',
            'Convertible': 'Cabriolet',
            'Truck': 'Camionnette'
        };
        return translations[type] || type;
    }

    getArabicCarType(type) {
        const translations = {
            'Sedan': 'سيدان',
            'SUV': 'دفع رباعي',
            'Coupe': 'كوبيه',
            'Convertible': 'كابريوليه',
            'Truck': 'شاحنة'
        };
        return translations[type] || type;
    }
}

// Initialize car details page
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.car-details-container')) {
        window.carDetailsPage = new CarDetailsPage();
    }
});