class Games extends Layer {
    constructor() {
        super("Spiele", "fas fa-gamepad", 642);

        const container = document.createElement("div");
        container.style.overflow = "auto";

        const currentGame = document.createElement("div");
        currentGame.style.cssText = `
        width: 100%;
        margin-top: -15px;
        margin-left: -15px;
        margin-bottom: 15px;`;
        container.appendChild(currentGame);

        const selectWrapper = document.createElement("div");
        selectWrapper.classList.add("select-wrapper");
        selectWrapper.innerHTML = '<i class="fas fa-caret-down"></i>';

        const selectionGame = document.createElement("select");
        selectionGame.style.cssText = `
        font-size: 16pt;`;
        selectionGame.addEventListener("change", () => {
            const value = parseInt(selectionGame.value);

            switch(value) {
                case 0:
                    currentGame.innerHTML = "";
                    break;
                case 1:
                    const frame = document.createElement("iframe");
                    frame.style.border = "none";
                    frame.src = "/Games/Mario/game.html";
                    frame.width = "640";
                    frame.height = "490";
                    currentGame.appendChild(frame);
            }
        });

        const games = document.createElement("option");
        games.textContent = "Games";
        games.value = "0";
        selectionGame.appendChild(games);

        const mario = document.createElement("option");
        mario.textContent = "Infinite Mario Bros";
        mario.value = "1";
        selectionGame.appendChild(mario);
        selectWrapper.appendChild(selectionGame);

        container.appendChild(selectWrapper);

        this.onClose = () => {
            currentGame.innerHTML = "";
            selectionGame.value = 0;
        };

        this.setBody(container);
    }
}

manager.registerLayer({
    layer: new Games(),
    where: options.layerVisibility.both,
	type: options.layerType.app
});