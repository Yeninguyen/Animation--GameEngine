class Background {
    constructor(game) {
        this.game = game;
        this.image = ASSET_MANAGER.getAsset("./background.png");
        this.x = 0;
        this.y = 0;
    }

    update() {
        
    }

    draw(ctx) {
        ctx.drawImage(
            this.image,
            this.x,
            this.y,
            this.game.ctx.canvas.width,
            this.game.ctx.canvas.height
        );
    }
}
