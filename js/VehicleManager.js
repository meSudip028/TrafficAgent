import { CONFIG } from './config.js';
import { LIGHT_STATE } from './TrafficLight.js';

export class VehicleManager {
    constructor(width, height) {
        this.vehicles = [];
        this.width = width;
        this.height = height;
        this.cx = width / 2;
        this.cy = height / 2;
        this.hr = CONFIG.ROAD_WIDTH / 2;
    }

    addVehicle(vehicle) {
        this.vehicles.push(vehicle);
    }

    isSpawnAreaClear(x, y, direction, lane, margin = 100) {
        for (let v of this.vehicles) {
            if (v.direction === direction && v.lane === lane) {
                const dist = Math.hypot(v.x - x, v.y - y);
                if (dist < margin) {
                    return false;
                }
            }
        }
        return true;
    }

    update(deltaTime, trafficLights) {
        for (let i = this.vehicles.length - 1; i >= 0; i--) {
            const v = this.vehicles[i];
            
            // 1. Calculate distance to checkpoint
            const distToCheckpoint = this.getDistanceToCheckpoint(v);
            const lightState = trafficLights.states[v.direction]; // 'north' moving north means it looks at 'south' traffic light?
            // Wait, the 'states' dictionary in TrafficLights uses:
            // north: traffic COMING from north (moving south)
            // south: traffic COMING from south (moving north)
            // east: traffic COMING from east (moving west)
            // west: traffic COMING from west (moving east)
            
            // Let's ensure consistency. If vehicle direction is 'north' (moving UP), it came from SOUTH.
            // So its light state is trafficLights.states.south.
            const incomingFrom = this.getIncomingFrom(v.direction);
            const state = trafficLights.states[incomingFrom];
            
            let obstacleDist = Infinity;
            
            // Checkpoint collision (only if light is not green and we haven't crossed it)
            if (state !== LIGHT_STATE.GREEN && distToCheckpoint > -10 && distToCheckpoint < 300) {
                // If we are close enough to stop, make it an obstacle
                obstacleDist = distToCheckpoint;
            }

            // 2. Calculate distance to vehicle ahead
            const vehicleAheadDist = this.getDistanceToVehicleAhead(v);
            if (vehicleAheadDist < obstacleDist) {
                obstacleDist = vehicleAheadDist;
            }

            // 3. Adjust speed based on obstacle distance
            const safeDistance = 30 + v.length / 2; // Buffer space
            
            if (obstacleDist < Infinity) {
                const distanceToStop = obstacleDist - safeDistance;
                
                if (distanceToStop < 5) {
                    v.targetSpeed = 0; // Stop completely
                } else if (distanceToStop < 100) {
                    // Smooth deceleration proportional to distance
                    v.targetSpeed = Math.max(0, (distanceToStop / 100) * v.maxSpeed);
                } else {
                    v.targetSpeed = v.maxSpeed;
                }
            } else {
                v.targetSpeed = v.maxSpeed;
            }

            v.update(deltaTime);

            // Remove vehicles that are out of bounds
            if (this.isOutOfBounds(v)) {
                this.vehicles.splice(i, 1);
            }
        }
    }

    getIncomingFrom(direction) {
        if (direction === 'north') return 'south'; // Moving north, came from south
        if (direction === 'south') return 'north';
        if (direction === 'east') return 'west';
        if (direction === 'west') return 'east';
    }

    getDistanceToCheckpoint(v) {
        const cw = CONFIG.CROSSWALK_WIDTH;
        if (v.direction === 'north') {
            // Moving UP. Checkpoint is at cy + hr + cw
            return v.y - (this.cy + this.hr + cw + v.length/2);
        } else if (v.direction === 'south') {
            // Moving DOWN. Checkpoint is at cy - hr - cw
            return (this.cy - this.hr - cw) - (v.y + v.length/2);
        } else if (v.direction === 'east') {
            // Moving RIGHT. Checkpoint is at cx - hr - cw
            return (this.cx - this.hr - cw) - (v.x + v.length/2);
        } else if (v.direction === 'west') {
            // Moving LEFT. Checkpoint is at cx + hr + cw
            return v.x - (this.cx + this.hr + cw + v.length/2);
        }
    }

    getDistanceToVehicleAhead(v) {
        let minDist = Infinity;
        for (let other of this.vehicles) {
            if (other === v) continue;
            if (other.direction !== v.direction || other.lane !== v.lane) continue;
            
            let dist = Infinity;
            if (v.direction === 'north' && other.y < v.y) { // other is ahead (y is smaller)
                dist = v.y - other.y - (v.length/2 + other.length/2);
            } else if (v.direction === 'south' && other.y > v.y) {
                dist = other.y - v.y - (v.length/2 + other.length/2);
            } else if (v.direction === 'east' && other.x > v.x) {
                dist = other.x - v.x - (v.length/2 + other.length/2);
            } else if (v.direction === 'west' && other.x < v.x) {
                dist = v.x - other.x - (v.length/2 + other.length/2);
            }
            
            if (dist > 0 && dist < minDist) {
                minDist = dist;
            }
        }
        return minDist;
    }

    isOutOfBounds(v) {
        const margin = 200;
        return (
            v.x < -margin || 
            v.x > this.width + margin || 
            v.y < -margin || 
            v.y > this.height + margin
        );
    }

    draw(ctx) {
        for (let v of this.vehicles) {
            v.draw(ctx);
        }
    }
}
