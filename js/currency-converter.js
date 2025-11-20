// currency-converter.js
class CurrencyConverter {
    constructor() {
        this.ratesData = null;
        this.currencyTranslations = {
            'USD': {
                'en': 'US Dollar',
                'fr': 'Dollar Américain', 
                'ar': 'دولار أمريكي'
            },
            'EUR': {
                'en': 'Euro',
                'fr': 'Euro',
                'ar': 'يورو'
            },
            'CNY': {
                'en': 'Chinese Yuan',
                'fr': 'Yuan Chinois',
                'ar': 'يوان صيني'
            },
            'GBP': {
                'en': 'British Pound',
                'fr': 'Livre Sterling',
                'ar': 'جنيه إسترليني'
            },
            'DZD': {
                'en': 'Algerian Dinar',
                'fr': 'Dinar Algérien',
                'ar': 'دينار جزائري'
            }
        };
        this.init();
    }

    async init() {
        await this.loadRatesData();
        this.setupEventListeners();
        this.updateAllConversions();
        this.displayExchangeRates();
        
        // Listen for language changes
        this.setupLanguageListener();
    }

    setupLanguageListener() {
        // Listen for language switch events
        document.addEventListener('languageChanged', () => {
            this.updateAllConversions();
            this.displayExchangeRates();
        });
    }

    async loadRatesData() {
        try {
            const response = await fetch('./data/currency-rates.json');
            this.ratesData = await response.json();
        } catch (error) {
            console.error('Error loading rates:', error);
            // Fallback data
            this.ratesData = {
                lastUpdated: new Date().toISOString().split('T')[0],
                baseCurrency: 'DZD',
                rates: [
                    { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸', buyRate: 240.0, sellRate: 245.0 },
                    { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺', buyRate: 248.0, sellRate: 253.0 },
                    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳', buyRate: 34.0, sellRate: 35.0 },
                    { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧', buyRate: 300.0, sellRate: 305.0 },
                    { code: 'DZD', name: 'Algerian Dinar', symbol: 'د.ج', flag: '🇩🇿', buyRate: 1, sellRate: 1 }
                ]
            };
        }
    }

    setupEventListeners() {
        const amountInput = document.getElementById('amount');
        const fromCurrency = document.getElementById('from-currency');
        
        amountInput.addEventListener('input', () => this.updateAllConversions());
        fromCurrency.addEventListener('change', () => this.updateAllConversions());
    }

    updateAllConversions() {
        const amount = parseFloat(document.getElementById('amount').value) || 0;
        const fromCurrency = document.getElementById('from-currency').value;
        
        this.generateCurrencyCards(amount, fromCurrency);
    }

    generateCurrencyCards(amount, fromCurrency) {
        const cardsContainer = document.getElementById('currency-cards');
        cardsContainer.innerHTML = '';

        // Show conversion to ALL currencies except the selected one
        this.ratesData.rates.forEach(currency => {
            if (currency.code !== fromCurrency) {
                const convertedAmount = this.convertCurrency(amount, fromCurrency, currency.code);
                const rate = this.getExchangeRate(fromCurrency, currency.code);
                const card = this.createCurrencyCard(currency, convertedAmount, fromCurrency, rate);
                cardsContainer.appendChild(card);
            }
        });
    }

    createCurrencyCard(currency, convertedAmount, fromCurrency, rate) {
        const card = document.createElement('div');
        card.className = 'currency-card';
        
        const currentLang = this.getCurrentLanguage();
        const currencyName = this.getTranslatedCurrencyName(currency.code, currentLang);
        
        card.innerHTML = `
            <span class="currency-flag">${currency.flag}</span>
            <div class="currency-code">${currency.code}</div>
            <div class="currency-name">
                <span class="lang-en">${this.getTranslatedCurrencyName(currency.code, 'en')}</span>
                <span class="lang-fr hidden">${this.getTranslatedCurrencyName(currency.code, 'fr')}</span>
                <span class="lang-ar hidden">${this.getTranslatedCurrencyName(currency.code, 'ar')}</span>
            </div>
            <div class="converted-amount">${convertedAmount}</div>
            <div class="exchange-rate">1 ${fromCurrency} = ${rate.toFixed(2)} ${currency.code}</div>
            <button class="convert-btn-small" onclick="setAsTargetCurrency('${currency.code}')">
                <span class="lang-en">Use This Rate</span>
                <span class="lang-fr hidden">Utiliser ce taux</span>
                <span class="lang-ar hidden">استخدم هذا السعر</span>
            </button>
        `;
        
        return card;
    }

    getTranslatedCurrencyName(currencyCode, language) {
        return this.currencyTranslations[currencyCode]?.[language] || currencyCode;
    }

    getCurrentLanguage() {
        const activeBtn = document.querySelector('.lang-btn.active');
        return activeBtn ? activeBtn.getAttribute('data-lang') : 'en';
    }

    convertCurrency(amount, fromCurrency, toCurrency) {
        const rate = this.getExchangeRate(fromCurrency, toCurrency);
        const converted = amount * rate;
        return this.formatCurrency(converted, toCurrency);
    }

    getExchangeRate(fromCurrency, toCurrency) {
        // Same currency
        if (fromCurrency === toCurrency) return 1;
        
        // Get the currency objects
        const fromCurrencyObj = this.ratesData.rates.find(c => c.code === fromCurrency);
        const toCurrencyObj = this.ratesData.rates.find(c => c.code === toCurrency);
        
        if (!fromCurrencyObj || !toCurrencyObj) return 1;
        
        // All rates in JSON are relative to DZD (base currency)
        const fromRateToDZD = fromCurrencyObj.buyRate;
        const toRateFromDZD = 1 / toCurrencyObj.buyRate;
        
        const finalRate = fromRateToDZD * toRateFromDZD;
        
        return finalRate;
    }

    formatCurrency(amount, currencyCode) {
        const formatter = new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
        
        return `${formatter.format(amount)} ${currencyCode}`;
    }

    displayExchangeRates() {
        const tableBody = document.getElementById('rates-table-body');
        const lastUpdatedElements = {
            'en': document.getElementById('last-updated'),
            'fr': document.getElementById('last-updated-fr'),
            'ar': document.getElementById('last-updated-ar')
        };

        // Update last updated
        Object.values(lastUpdatedElements).forEach(element => {
            if (element) {
                const baseText = element.textContent.split(':')[0];
                element.textContent = `${baseText}: ${this.ratesData.lastUpdated}`;
            }
        });

        // Populate table - show rates for buying foreign currency with DZD
        tableBody.innerHTML = this.ratesData.rates
            .filter(currency => currency.code !== 'DZD')
            .map(currency => `
            <tr>
                <td>
                    <div class="currency-cell">
                        <span class="currency-flag-table">${currency.flag}</span>
                        <div class="currency-info">
                            <strong class="currency-code-table">${currency.code}</strong>
                            <span class="currency-name-table">
                                <span class="lang-en">${this.getTranslatedCurrencyName(currency.code, 'en')}</span>
                                <span class="lang-fr hidden">${this.getTranslatedCurrencyName(currency.code, 'fr')}</span>
                                <span class="lang-ar hidden">${this.getTranslatedCurrencyName(currency.code, 'ar')}</span>
                            </span>
                        </div>
                    </div>
                </td>
                <td class="buy-rate">${currency.buyRate.toFixed(2)} DZD</td>
                <td class="sell-rate">${currency.sellRate.toFixed(2)} DZD</td>
            </tr>
        `).join('');
    }
}

// Helper function for buttons
function setAsTargetCurrency(currencyCode) {
    document.getElementById('from-currency').value = currencyCode;
    window.currencyConverter.updateAllConversions();
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.currencyConverter = new CurrencyConverter();
});