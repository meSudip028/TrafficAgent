import { CONFIG } from './config.js';

export class RoadMap {
    constructor(ctx, width, height) {
        this.ctx = ctx;
        this.width = width;
        this.height = height;
        this.cx = width / 2;
        this.cy = height / 2;
        this.halfRoad = CONFIG.ROAD_WIDTH / 2;
    }

    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // 1. Draw Grass Background
        this.ctx.fillStyle = CONFIG.COLORS.GRASS;
        this.ctx.fillRect(0, 0, this.width, this.height);

        // 2. Draw Sidewalks
        this.ctx.fillStyle = CONFIG.COLORS.SIDEWALK;
        const swOffset = this.halfRoad + CONFIG.SIDEWALK_WIDTH;
        // Horizontal sidewalk block
        this.ctx.fillRect(0, this.cy - swOffset, this.width, CONFIG.ROAD_WIDTH + CONFIG.SIDEWALK_WIDTH * 2);
        // Vertical sidewalk block
        this.ctx.fillRect(this.cx - swOffset, 0, CONFIG.ROAD_WIDTH + CONFIG.SIDEWALK_WIDTH * 2, this.height);

        // 3. Draw Roads
        this.ctx.fillStyle = CONFIG.COLORS.ROAD;
        // Horizontal Road
        this.ctx.fillRect(0, this.cy - this.halfRoad, this.width, CONFIG.ROAD_WIDTH);
        // Vertical Road
        this.ctx.fillRect(this.cx - this.halfRoad, 0, CONFIG.ROAD_WIDTH, this.height);

        // 4. Draw Intersection Box (clean center)
        this.ctx.fillRect(this.cx - this.halfRoad, this.cy - this.halfRoad, CONFIG.ROAD_WIDTH, CONFIG.ROAD_WIDTH);

        // 5. Draw Road Markings
        this.drawRoadMarkings();

        // 6. Draw Crosswalks
        this.drawCrosswalks();
    }

    drawRoadMarkings() {
        this.ctx.lineWidth = 4;
        
        // Center double yellow lines
        this.ctx.strokeStyle = CONFIG.COLORS.MARKING_YELLOW;
        this.ctx.setLineDash([]);
        
        // Horizontal double yellow
        this.drawLine(0, this.cy - 4, this.cx - this.halfRoad, this.cy - 4);
        this.drawLine(0, this.cy + 4, this.cx - this.halfRoad, this.cy + 4);
        this.drawLine(this.cx + this.halfRoad, this.cy - 4, this.width, this.cy - 4);
        this.drawLine(this.cx + this.halfRoad, this.cy + 4, this.width, this.cy + 4);
        
        // Vertical double yellow
        this.drawLine(this.cx - 4, 0, this.cx - 4, this.cy - this.halfRoad);
        this.drawLine(this.cx + 4, 0, this.cx + 4, this.cy - this.halfRoad);
        this.drawLine(this.cx - 4, this.cy + this.halfRoad, this.cx - 4, this.height);
        this.drawLine(this.cx + 4, this.cy + this.halfRoad, this.cx + 4, this.height);

        // Stop Lines
        this.ctx.strokeStyle = CONFIG.COLORS.MARKING_WHITE;
        this.ctx.lineWidth = 6;
        
        const cw = CONFIG.CROSSWALK_WIDTH;
        // West incoming (bottom half)
        this.drawLine(this.cx - this.halfRoad - cw, this.cy, this.cx - this.halfRoad - cw, this.cy + this.halfRoad);
        // East incoming (top half)
        this.drawLine(this.cx + this.halfRoad + cw, this.cy - this.halfRoad, this.cx + this.halfRoad + cw, this.cy);
        // North incoming (left half)
        this.drawLine(this.cx - this.halfRoad, this.cy - this.halfRoad - cw, this.cx, this.cy - this.halfRoad - cw);
        // South incoming (right half)
        this.drawLine(this.cx, this.cy + this.halfRoad + cw, this.cx + this.halfRoad, this.cy + this.halfRoad + cw);
        
        // Dashed white lane dividers
        this.ctx.setLineDash([20, 20]);
        this.ctx.lineWidth = 2;

        const hw = this.halfRoad / 2; // Middle of the two lanes

        // Horizontal dashed
        this.drawLine(0, this.cy - hw, this.cx - this.halfRoad, this.cy - hw);
        this.drawLine(0, this.cy + hw, this.cx - this.halfRoad, this.cy + hw);
        this.drawLine(this.cx + this.halfRoad, this.cy - hw, this.width, this.cy - hw);
        this.drawLine(this.cx + this.halfRoad, this.cy + hw, this.width, this.cy + hw);

        // Vertical dashed
        this.drawLine(this.cx - hw, 0, this.cx - hw, this.cy - this.halfRoad);
        this.drawLine(this.cx + hw, 0, this.cx + hw, this.cy - this.halfRoad);
        this.drawLine(this.cx - hw, this.cy + this.halfRoad, this.cx - hw, this.height);
        this.drawLine(this.cx + hw, this.cy + this.halfRoad, this.cx + hw, this.height);
        
        this.ctx.setLineDash([]); // Reset
    }

    drawCrosswalks() {
        this.ctx.fillStyle = CONFIG.COLORS.CROSSWALK;
        const cwWidth = CONFIG.CROSSWALK_WIDTH;
        const stripeWidth = 10;
        const stripeSpacing = 15;
        const numStripes = Math.floor(CONFIG.ROAD_WIDTH / (stripeWidth + stripeSpacing));
        
        const drawStripes = (startX, startY, isHorizontal) => {
            for (let i = 0; i < numStripes; i++) {
                const offset = i * (stripeWidth + stripeSpacing) + stripeSpacing / 2;
                if (isHorizontal) {
                    this.ctx.fillRect(startX, startY + offset, cwWidth, stripeWidth);
                } else {
                    this.ctx.fillRect(startX + offset, startY, stripeWidth, cwWidth);
                }
            }
        };

        // North Crosswalk
        drawStripes(this.cx - this.halfRoad, this.cy - this.halfRoad - cwWidth, false);
        // South Crosswalk
        drawStripes(this.cx - this.halfRoad, this.cy + this.halfRoad, false);
        // West Crosswalk
        drawStripes(this.cx - this.halfRoad - cwWidth, this.cy - this.halfRoad, true);
        // East Crosswalk
        drawStripes(this.cx + this.halfRoad, this.cy - this.halfRoad, true);
    }

    drawLine(x1, y1, x2, y2) {
        this.ctx.beginPath();
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.stroke();
    }
}
