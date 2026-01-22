const gameEngine = new GameEngine();

const ASSET_MANAGER = new AssetManager();


ASSET_MANAGER.queueDownload("./background.png");
ASSET_MANAGER.queueDownload("./ilde.png");
ASSET_MANAGER.queueDownload("./sailor-green.png");
ASSET_MANAGER.queueDownload("./run.png");
ASSET_MANAGER.queueDownload("./attack.png");


ASSET_MANAGER.downloadAll(() => {
	const canvas = document.getElementById("gameWorld");
	const ctx = canvas.getContext("2d");

	
	
	gameEngine.init(ctx);

	
	gameEngine.addEntity(new SailorMoon(gameEngine));
	gameEngine.addEntity(new Background(gameEngine));
	gameEngine.start();

	
});
