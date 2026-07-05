import { Car, Bus, Truck, Motorcycle } from './VehicleTypes.js';
import { CONFIG } from './config.js';

export class Spawner {
    constructor(vehicleManager, width, height) {
        this.vehicleManager = vehicleManager;
        this.width = width;
        this.height = height;
        this.cx = width / 2;
        this.cy = height / 2;
        
        this.spawnTimer = 0;
        this.spawnInterval = 1.0; 
        
        this.colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f', '#9b59b6', '#34495e', '#1abc9c', '#e67e22', '#ecf0f1'];
        this.types = [Car, Car, Car, Car, Car, Bus, Truck, Truck, Motorcycle, Motorcycle];
        this.directions = ['north', 'south', 'east', 'west'];
    }

    update(deltaTime) {
        this.spawnTimer += deltaTime;
        
        if (this.spawnTimer >= this.spawnInterval) {
            this.attemptSpawn();
            // Randomize next spawn interval
            this.spawnInterval = 0.5 + Math.random() * 1.5;
            this.spawnTimer = 0;
        }
    }

    attemptSpawn() {
        const dir = this.directions[Math.floor(Math.random() * this.directions.length)];
        const lane = Math.floor(Math.random() * 2); // 0 (left) or 1 (right)
        
        const TypeClass = this.types[Math.floor(Math.random() * this.types.length)];
        const color = this.colors[Math.floor(Math.random() * this.colors.length)];
        
        let x, y;
        const offset0 = CONFIG.LANE_WIDTH / 2; // 30
        const offset1 = CONFIG.LANE_WIDTH + CONFIG.LANE_WIDTH / 2; // 90
        const margin = 100; // spawn slightly off-screen

        if (dir === 'north') { // Moving UP, spawn at bottom
            y = this.height + margin;
            x = lane === 0 ? this.cx + offset0 : this.cx + offset1;
        } else if (dir === 'south') { // Moving DOWN, spawn at top
            y = -margin;
            x = lane === 0 ? this.cx - offset0 : this.cx - offset1;
        } else if (dir === 'east') { // Moving RIGHT, spawn at left
            x = -margin;
            y = lane === 0 ? this.cy + offset0 : this.cy + offset1;
        } else if (dir === 'west') { // Moving LEFT, spawn at right
            x = this.width + margin;
            y = lane === 0 ? this.cy - offset0 : this.cy - offset1;
        }

        // Check if spawn area is clear (distance 150px safe space)
        if (this.vehicleManager.isSpawnAreaClear(x, y, dir, lane, 150)) {
            const vehicle = new TypeClass(x, y, dir, lane, color);
            this.vehicleManager.addVehicle(vehicle);
        } else {
            // Retry sooner if blocked
            this.spawnTimer = this.spawnInterval - 0.2;
        }
    }
}
