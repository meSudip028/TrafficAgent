import { CONFIG } from './config.js';

export const LIGHT_STATE = {
    GREEN: 'green',
    YELLOW: 'yellow',
    RED: 'red'
};

export class TrafficLightManager {
    constructor() {
        this.timers = {
            GREEN_DURATION: 10,
            YELLOW_DURATION: 3,
        };
        this.currentStateTimer = 0;
        this.phase = 0; // 0: NS Green/EW Red, 1: NS Yellow/EW Red, 2: NS Red/EW Green, 3: NS Red/EW Yellow
        this.states = {
            north: LIGHT_STATE.GREEN,
            south: LIGHT_STATE.GREEN,
            east: LIGHT_STATE.RED,
            west: LIGHT_STATE.RED
        };
    }

    update(deltaTime) {
        this.currentStateTimer += deltaTime;
        
        let switchPhase = false;
        if (this.phase === 0 && this.currentStateTimer >= this.timers.GREEN_DURATION) {
            this.phase = 1; switchPhase = true;
        } else if (this.phase === 1 && this.currentStateTimer >= this.timers.YELLOW_DURATION) {
            this.phase = 2; switchPhase = true;
        } else if (this.phase === 2 && this.currentStateTimer >= this.timers.GREEN_DURATION) {
            this.phase = 3; switchPhase = true;
        } else if (this.phase === 3 && this.currentStateTimer >= this.timers.YELLOW_DURATION) {
            this.phase = 0; switchPhase = true;
        }

        if (switchPhase) {
            this.currentStateTimer = 0;
            this.updateStates();
        }
    }

    updateStates() {
        if (this.phase === 0) {
            this.states.north = LIGHT_STATE.GREEN;
            this.states.south = LIGHT_STATE.GREEN;
            this.states.east = LIGHT_STATE.RED;
            this.states.west = LIGHT_STATE.RED;
        } else if (this.phase === 1) {
            this.states.north = LIGHT_STATE.YELLOW;
            this.states.south = LIGHT_STATE.YELLOW;
            this.states.east = LIGHT_STATE.RED;
            this.states.west = LIGHT_STATE.RED;
        } else if (this.phase === 2) {
            this.states.north = LIGHT_STATE.RED;
            this.states.south = LIGHT_STATE.RED;
            this.states.east = LIGHT_STATE.GREEN;
            this.states.west = LIGHT_STATE.GREEN;
        } else if (this.phase === 3) {
            this.states.north = LIGHT_STATE.RED;
            this.states.south = LIGHT_STATE.RED;
            this.states.east = LIGHT_STATE.YELLOW;
            this.states.west = LIGHT_STATE.YELLOW;
        }
    }

    draw(ctx, width, height) {
        const cx = width / 2;
        const cy = height / 2;
        const hr = CONFIG.ROAD_WIDTH / 2;
        
        // NW Corner (Facing East traffic)
        this.drawTrafficLight(ctx, cx - hr - 30, cy - hr - 15, this.states.east, true);
        // NE Corner (Facing North traffic)
        this.drawTrafficLight(ctx, cx + hr + 15, cy - hr - 30, this.states.north, false);
        // SE Corner (Facing West traffic)
        this.drawTrafficLight(ctx, cx + hr + 30, cy + hr + 15, this.states.west, true);
        // SW Corner (Facing South traffic)
        this.drawTrafficLight(ctx, cx - hr - 15, cy + hr + 30, this.states.south, false);
    }

    drawTrafficLight(ctx, x, y, state, isHorizontal) {
        const width = isHorizontal ? 60 : 20;
        const height = isHorizontal ? 20 : 60;
        const radius = 6;
        
        // Pole background
        ctx.fillStyle = CONFIG.COLORS.POLE;
        ctx.fillRect(x - width/2, y - height/2, width, height);
        
        const drawLight = (lx, ly, colorStr, isOn) => {
            ctx.beginPath();
            ctx.arc(lx, ly, radius, 0, Math.PI * 2);
            ctx.fillStyle = isOn ? colorStr : '#111';
            ctx.fill();
            if (isOn) {
                ctx.shadowBlur = 10;
                ctx.shadowColor = colorStr;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        };

        const spacing = 18;
        if (isHorizontal) {
            drawLight(x - spacing, y, CONFIG.COLORS.TRAFFIC_RED, state === LIGHT_STATE.RED);
            drawLight(x, y, CONFIG.COLORS.TRAFFIC_YELLOW, state === LIGHT_STATE.YELLOW);
            drawLight(x + spacing, y, CONFIG.COLORS.TRAFFIC_GREEN, state === LIGHT_STATE.GREEN);
        } else {
            drawLight(x, y - spacing, CONFIG.COLORS.TRAFFIC_RED, state === LIGHT_STATE.RED);
            drawLight(x, y, CONFIG.COLORS.TRAFFIC_YELLOW, state === LIGHT_STATE.YELLOW);
            drawLight(x, y + spacing, CONFIG.COLORS.TRAFFIC_GREEN, state === LIGHT_STATE.GREEN);
        }
    }
}
