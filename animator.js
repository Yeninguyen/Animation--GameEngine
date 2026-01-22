class Animator {
    constructor(spritesheet, xStart, yStart, width, height, frameCount, frameDuration, framePadding = 0) {
        Object.assign(this, {spritesheet, xStart, yStart, width, height, frameCount, frameDuration, framePadding});
        this.elapsedTime = 0;
        this.totalTime = frameCount * frameDuration;
    }
    
    drawFrame(tick, ctx, x, y) {
        this.elapsedTime += tick;
        if (this.elapsedTime >= this.totalTime) {
            this.elapsedTime -= this.totalTime;
        }
        const frame = Math.min(
            this.frameCount - 1,
            Math.floor(this.elapsedTime / this.frameDuration)
        );
        const sourceX = this.xStart + frame * (this.width + this.framePadding);
        
        ctx.imageSmoothingEnabled = false; // ADD THIS LINE
        
        ctx.drawImage(
            this.spritesheet,
            sourceX,
            this.yStart,
            this.width,
            this.height,
            Math.floor(x),
            Math.floor(y),
            this.width * 3,
            this.height * 3
        );
    }
}