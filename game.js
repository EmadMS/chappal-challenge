// 1. Initialize Kaboom
kaboom({
    background: [135, 206, 235], // Sky blue
});

// 2. Set Gravity (Vital for physics)
// 1600 is a good weight for flappy bird style
setGravity(1600);

// 3. Load Assets
// Make sure "chappal.png" is inside the "sprites" folder!
loadSprite("chappal", "sprites/chappal.png");

// 4. Define the Game Scene
scene("game", () => {

    // --- The Player (Chappal) ---
    const player = add([
        sprite("chappal"), 
        pos(80, 40),       // Start position
        area(),            // Hitbox for collisions
        body(),            // Enables Gravity
        scale(0.1)         // Adjust this number to resize your image (0.1 = small, 0.5 = big)
    ]);

    // --- Controls ---
    
    // Jump with Spacebar
    onKeyPress("space", () => {
        player.jump(800);      // <--- INCREASED POWER (was 400)
        debug.log("JUMP!");    // Prints text on screen to prove it works
    });

    // Jump with Mouse Click / Touch
    onClick(() => {
        player.jump(800);
        debug.log("CLICK!");
    });

    // --- Game Over Condition ---
    // If chappal falls off the bottom of the screen
    player.onUpdate(() => {
        if (player.pos.y > height()) {
            debug.log("Fell off screen!");
            go("game"); // Restart the game instantly
        }
    });

});

// 5. Start the Game
go("game");