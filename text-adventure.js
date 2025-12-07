
const readline = require('readline');

const { Player, Room, GameManager } = require('./game-classes.js');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let game = new GameManager();

function displayWelcome() {
    console.clear();
    console.log('        TEXT ADVENTURE GAME - KN LANG              ');
    console.log('                                                       ');
    console.log('     Explore a mysterious mansion and escape!           ');
    console.log(game.rooms["Entrance"].showDetails());
    console.log('Type "help" for commands.\n');
}

function prompt() {
    rl.question('> ', (input) => {
        if (!input.trim()) {
            prompt();
            return;
        }

        const response = game.handleCommand(input);
        console.log(response);

        if (!game.player.isAlive) {
            console.log('\n Game Over. Thanks for playing!');
            rl.close();
            process.exit(0);
        } else {
            prompt();
        }
    });
}

displayWelcome();
prompt();