import { RoadMap } from './RoadMap.js';
import { TrafficLightManager } from './TrafficLight.js';
import { VehicleManager } from './VehicleManager.js';
import { Spawner } from './Spawner.js';

export class Simulation {
    constructor(bgCanvas, mainCanvas) {
        this.bgCanvas = bgCanvas;
        this.mainCanvas = mainCanvas;
        
        this.bgCtx = this.bgCanvas.getContext('2d');
        this.mainCtx = this.mainCanvas.getContext('2d');
        
        this.isRunning = false;
        this.lastTime = 0;
        
        this.trafficLights = new TrafficLightManager();
        this.vehicleManager = new VehicleManager(this.mainCanvas.width, this.mainCanvas.height);
        this.spawner = new Spawner(this.vehicleManager, this.mainCanvas.width, this.mainCanvas.height);
        
        // Add listener to redraw background on resize
        window.addEventListener('resize', () => {
            // Update dimensions
            this.vehicleManager.width = this.mainCanvas.width;
            this.vehicleManager.height = this.mainCanvas.height;
            this.vehicleManager.cx = this.mainCanvas.width / 2;
            this.vehicleManager.cy = this.mainCanvas.height / 2;
            this.spawner.width = this.mainCanvas.width;
            this.spawner.height = this.mainCanvas.height;
            this.spawner.cx = this.mainCanvas.width / 2;
            this.spawner.cy = this.mainCanvas.height / 2;
            
            setTimeout(() => this.drawStaticEnvironment(), 50);
        });
    }

    start() {
        this.drawStaticEnvironment();
        this.isRunning = true;
        this.lastTime = performance.now();
        requestAnimationFrame(this.gameLoop.bind(this));
    }

    drawStaticEnvironment() {
        const roadMap = new RoadMap(this.bgCtx, this.bgCanvas.width, this.bgCanvas.height);
        roadMap.draw();
    }

    stop() {
        this.isRunning = false;
    }

    gameLoop(timestamp) {
        if (!this.isRunning) return;

        const deltaTime = (timestamp - this.lastTime) / 1000; // in seconds
        this.lastTime = timestamp;

        this.update(deltaTime);
        this.render();

        requestAnimationFrame(this.gameLoop.bind(this));
    }

    update(deltaTime) {
        this.trafficLights.update(deltaTime);
        this.spawner.update(deltaTime);
        this.vehicleManager.update(deltaTime, this.trafficLights);
    }

    render() {
        // Clear main canvas for dynamic rendering
        this.mainCtx.clearRect(0, 0, this.mainCanvas.width, this.mainCanvas.height);
        
        this.trafficLights.draw(this.mainCtx, this.mainCanvas.width, this.mainCanvas.height);
        this.vehicleManager.draw(this.mainCtx);
    }
}
