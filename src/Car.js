"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Car = /** @class */ (function () {
    function Car(model, brand, color, year, speed, started) {
        if (speed === void 0) { speed = 0; }
        if (started === void 0) { started = false; }
        this.model = model;
        this.brand = brand;
        this.color = color;
        this.year = year;
        this.speed = speed;
        this.started = started;
    }
    Car.prototype.start = function () {
        this.started = true;
        console.log("Car started");
    };
    Car.prototype.stop = function () {
        this.started = false;
        this.speed = 0;
        console.log("Car stopped");
    };
    Car.prototype.accelerate = function () {
        this.started = true;
        this.speed += 10;
        console.log("Car accelerated to " + this.speed + "km/h");
    };
    return Car;
}());
exports.default = Car;
