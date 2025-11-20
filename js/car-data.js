// Car data management
class CarData {
    constructor() {
        this.cars = [];
        this.users = [];
    }

    async loadData() {
        try {
            const [carsResponse, usersResponse] = await Promise.all([
                fetch('./data/cars.json'),
                fetch('./data/users.json')
            ]);
            
            const carsData = await carsResponse.json();
            const usersData = await usersResponse.json();
            
            this.cars = carsData.cars;
            this.users = usersData.users;
            
            return { cars: this.cars, users: this.users };
        } catch (error) {
            console.error('Error loading data:', error);
            return { cars: [], users: [] };
        }
    }

    getCarById(id) {
        return this.cars.find(car => car.id === parseInt(id));
    }

    getUserById(id) {
        return this.users.find(user => user.id === parseInt(id));
    }

    getSellerByCarId(carId) {
        const car = this.getCarById(carId);
        if (car) {
            return this.getUserById(car.sellerId);
        }
        return null;
    }

    searchCars(query, filters = {}) {
        return this.cars.filter(car => {
            // Text search - search in brand, model, and edition
            const matchesSearch = !query || 
                car.brand.toLowerCase().includes(query.toLowerCase()) ||
                car.model.toLowerCase().includes(query.toLowerCase()) ||
                car.edition.toLowerCase().includes(query.toLowerCase());
            
            // Filter by year
            const matchesYear = !filters.year || car.year === parseInt(filters.year);
            
            // Filter by type
            const matchesType = !filters.type || 
                car.type.toLowerCase().includes(filters.type.toLowerCase());
            
            // Filter by price range - use price_delivered_port + customs_price as total
            const totalPrice = car.price_delivered_port + car.customs_price;
            let matchesPrice = true;
            if (filters.price) {
                switch(filters.price) {
                    case '0-3000000':
                        matchesPrice = totalPrice <= 3000000;
                        break;
                    case '3000000-6000000':
                        matchesPrice = totalPrice >= 3000000 && totalPrice <= 6000000;
                        break;
                    case '6000000-10000000':
                        matchesPrice = totalPrice >= 6000000 && totalPrice <= 10000000;
                        break;
                    case '10000000+':
                        matchesPrice = totalPrice >= 10000000;
                        break;
                }
            }
            
            return matchesSearch && matchesYear && matchesType && matchesPrice;
        });
    }
}

// Create global instance
window.carData = new CarData();