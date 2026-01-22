class SailorMoon {
    constructor(game) {
        this.game = game;
        this.animations = {
            walk: new Animator(
                ASSET_MANAGER.getAsset("./sailor-green.png"),
                0, 0, 46.5, 107, 7, 0.2
            ),
            ilde: new Animator(
                ASSET_MANAGER.getAsset("./ilde.png"),
                2, 0, 51, 107, 2, 0.5
            ),
			run: new Animator(
				ASSET_MANAGER.getAsset("./run.png"),
				3.5, 0, 66.5, 107, 6, 0.2
			),
			attack: new Animator(
				ASSET_MANAGER.getAsset("./attack.png"),
				4, 0, 68, 104, 3, 0.2
			)
        };
        this.state = 'ilde'; 
        this.speed = 100;
        this.x = 0;
        this.y = game.ctx.canvas.height - 214 - 200;  // Use 214 directly (107 * 2)
    }
    
	update() {
		if (this.game.keys['ArrowUp']) {
			// Up Arrow to attack
			this.state = 'attack';
		} else if (this.game.keys[' ']) {
			// Spacebar to run
			this.state = 'run';
			this.x += this.speed * 2 * this.game.clockTick;
			this.x = Math.floor(this.x);
			if (this.x > this.game.ctx.canvas.width) {
				this.x = -93;
			}
		} else if (this.game.keys['ArrowRight']) {
			// Right Arrow to walk
			this.state = 'walk';
			this.x += this.speed * this.game.clockTick;
			this.x = Math.floor(this.x);
			if (this.x > this.game.ctx.canvas.width) {
				this.x = -93;
			}
		} else {
			this.state = 'ilde';
		}
	
	}
    
    draw(ctx) {
        this.animations[this.state].drawFrame(
            this.game.clockTick,
            ctx,
            Math.floor(this.x),
            Math.floor(this.y)
        );
		this.drawInstructions(ctx);
    }
	drawInstructions(ctx) {
        ctx.save();
        
        const padding = 20;
        const panelWidth = 220;
        const panelHeight = 120;
        const x = ctx.canvas.width - panelWidth - padding;
        const y = ctx.canvas.height - panelHeight - padding;
        
        // Background
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(x, y, panelWidth, panelHeight);
        
        // Border
        ctx.strokeStyle = '#00FF00';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, panelWidth, panelHeight);
        
        // Text
        ctx.fillStyle = '#00FF00';
        ctx.font = '16px monospace';
        ctx.fillText('CONTROLS:', x + 10, y + 25);
        ctx.fillStyle = 'white';
        ctx.fillText('→ Walk', x + 10, y + 50);
        ctx.fillText('SPACE Run', x + 10, y + 70);
        ctx.fillText('↑ Attack', x + 10, y + 90);
        
        ctx.restore();
    }

}