// main.js - Entry script, starts the simulation
import { Simulation } from './Simulation.js';

window.onload = () => {
    const bgCanvas = document.getElementById('bg-canvas');
    const mainCanvas = document.getElementById('main-canvas');

    // Resize canvases to match container
    const container = document.getElementById('simulation-container');
    const resizeCanvases = () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        
        bgCanvas.width = width;
        bgCanvas.height = height;
        mainCanvas.width = width;
        mainCanvas.height = height;
    };

    window.addEventListener('resize', resizeCanvases);
    resizeCanvases(); // Initial resize

    // Initialize and start simulation
    const simulation = new Simulation(bgCanvas, mainCanvas);
    simulation.start();
};
