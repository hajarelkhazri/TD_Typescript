class Car {
    model: string;
    brand: string;
    color: string;
    year: number;
    speed: number;
    started: boolean;
    constructor(model: string,
                brand: string,
                color: string, 
                year: number,
                speed: number = 0,
                started: boolean = false) {
        this.model = model;
        this.brand = brand;
        this.color = color;
        this.year = year;
        this.speed = speed;
        this.started = started;
    }
    start(){
        this.started = true;
        console.log("Car started");
    }
    stop(){
        this.started = false;
        this.speed = 0;
        console.log("Car stopped");
    }
    accelerate(){
        this.started = true;
        this.speed +=10;
        console.log("Car accelerated to " +this.speed + "km/h");
    }


}
export default Car;

