import { Vehicle } from './Vehicle.js';

export class Car extends Vehicle {
    constructor(x, y, direction, lane, color) {
        super(x, y, direction, lane, {
            width: 24,
            length: 46,
            color: color || '#3498db',
            maxSpeed: 160 + Math.random() * 20,
            acceleration: 100,
            deceleration: 300
        });
    }
}

export class Bus extends Vehicle {
    constructor(x, y, direction, lane, color) {
        super(x, y, direction, lane, {
            width: 30,
            length: 90,
            color: color || '#f1c40f',
            maxSpeed: 110 + Math.random() * 10,
            acceleration: 60,
            deceleration: 200
        });
    }
}

export class Truck extends Vehicle {
    constructor(x, y, direction, lane, color) {
        super(x, y, direction, lane, {
            width: 32,
            length: 100,
            color: color || '#e67e22',
            maxSpeed: 100 + Math.random() * 10,
            acceleration: 50,
            deceleration: 180
        });
    }
}

export class Motorcycle extends Vehicle {
    constructor(x, y, direction, lane, color) {
        super(x, y, direction, lane, {
            width: 14,
            length: 26,
            color: color || '#e74c3c',
            maxSpeed: 190 + Math.random() * 30,
            acceleration: 150,
            deceleration: 400
        });
    }
}
