var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log('Car started');
    };
    return Car;
}());
var car1 = new Car("Toyota", "Camry", 2020);
var car2 = new Car("Honda", "Civic", 2019);
var car3 = new Car("Ford", "Mustang", 2021);
car1.start();
