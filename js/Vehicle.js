import { CONFIG } from './config.js';

export class Vehicle {
    constructor(x, y, direction, lane, options = {}) {
        this.x = x;
        this.y = y;
        this.direction = direction; // 'north' (moving up), 'south' (down), 'east' (right), 'west' (left)
        this.lane = lane; // 0 or 1

        this.width = options.width || 24;
        this.length = options.length || 46;
        this.color = options.color || '#3498db';
        
        this.maxSpeed = options.maxSpeed || 150; // pixels per second
        this.acceleration = options.acceleration || 100;
        this.deceleration = options.deceleration || 300;
        
        this.speed = 0;
        this.targetSpeed = this.maxSpeed;
    }

    update(deltaTime) {
        // Kinematics: accelerate or decelerate to target speed
        if (this.speed < this.targetSpeed) {
            this.speed += this.acceleration * deltaTime;
            if (this.speed > this.targetSpeed) this.speed = this.targetSpeed;
        } else if (this.speed > this.targetSpeed) {
            this.speed -= this.deceleration * deltaTime;
            if (this.speed < this.targetSpeed) this.speed = this.targetSpeed;
            if (this.speed < 0) this.speed = 0;
        }

        // Update position based on direction
        const dist = this.speed * deltaTime;
        if (this.direction === 'north') {
            this.y -= dist;
        } else if (this.direction === 'south') {
            this.y += dist;
        } else if (this.direction === 'east') {
            this.x += dist;
        } else if (this.direction === 'west') {
            this.x -= dist;
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        if (this.direction === 'east') ctx.rotate(Math.PI / 2);
        else if (this.direction === 'south') ctx.rotate(Math.PI);
        else if (this.direction === 'west') ctx.rotate(-Math.PI / 2);
        // North is default (0 rad, facing up)
        
        // Draw vehicle body
        ctx.fillStyle = this.color;
        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = 6;
        ctx.shadowOffsetX = 3;
        ctx.shadowOffsetY = 3;
        
        // Center drawing
        ctx.fillRect(-this.width / 2, -this.length / 2, this.width, this.length);
        
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        // Windshield
        ctx.fillStyle = '#222';
        ctx.fillRect(-this.width / 2 + 2, -this.length / 2 + 8, this.width - 4, 8);
        
        // Rear window
        ctx.fillRect(-this.width / 2 + 3, this.length / 2 - 10, this.width - 6, 6);

        ctx.restore();
    }
}
