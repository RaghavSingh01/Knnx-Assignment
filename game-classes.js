
class Player {
    constructor(name = "Unnamed Hero") {
        this.name = name;
        this.inventory = [];
        this.currentRoom = "Entrance";
        this.isAlive = true;
    }

    pickUpItem(item) {
        if (this.inventory.includes(item)) {
            return `You already have the ${item}.`;
        }
        this.inventory.push(item);
        return ` You picked up the ${item}. Confidence level 10.`;
    }

    showInventory() {
        if (this.inventory.length > 0) {
            return `Inventory: ${this.inventory.join(", ")}`;
        } else {
            return "Your inventory is empty... suspiciously empty.";
        }
    }
}

class Room {
    constructor(name, description, items = [], exits = {}) {
        this.name = name;
        this.description = description;
        this.items = items;
        this.exits = exits;
    }

    showDetails() {
        let output = `\n=== ${this.name} ===\n${this.description}\n`;
        if (this.items.length > 0) {
            output += `Items here: ${this.items.join(", ")}\n`;
        } else {
            output += `It's empty... suspiciously empty.\n`;
        }
        output += `Exits: ${Object.keys(this.exits).join(", ")}\n`;
        return output;
    }

    removeItem(item) {
        const index = this.items.indexOf(item);
        if (index > -1) {
            this.items.splice(index, 1);
            return true;
        }
        return false;
    }
}

class GameManager {
    constructor() {
        this.player = new Player("You");
        this.rooms = {};
        this.setupRooms();
    }

    setupRooms() {
        this.rooms["Entrance"] = new Room(
            "Entrance",
            "You stand at the entrance. The door is mysterious and slightly ajar.",
            ["brass key"],
            { "north": "Hall" }
        );

        this.rooms["Hall"] = new Room(
            "Grand Hall",
            "A vast hall with ornate portraits on the walls. Chandeliers hang from the ceiling.",
            ["ancient scroll"],
            { "south": "Entrance", "west": "Dungeon", "east": "Library" }
        );

        this.rooms["Dungeon"] = new Room(
            "Spooky Dungeon",
            "Damp walls, moldy smell, and distant snores... Something seems alive here.",
            ["rusty key"],
            { "east": "Hall" }
        );

        this.rooms["Library"] = new Room(
            "Mysterious Library",
            "Shelves of ancient books. A peculiar glow emanates from a locked box.",
            ["magic amulet"],
            { "west": "Hall" }
        );
    }

    handleCommand(command) {
        const cmd = command.toLowerCase().trim();
        
        if (cmd === 'quit' || cmd === 'exit') {
            this.player.isAlive = false;
            return "You've decided to leave. Game Over!";
        }

        if (cmd === 'look') {
            return this.rooms[this.player.currentRoom].showDetails();
        }

        if (cmd === 'inventory') {
            return this.player.showInventory();
        }

        if (cmd === 'help') {
            return `Commands: look | inventory | go [direction] | pick [item] | quit`;
        }

        if (cmd.startsWith('go ')) {
            const direction = cmd.substring(3).trim();
            const currentRoom = this.rooms[this.player.currentRoom];
            if (currentRoom.exits[direction]) {
                this.player.currentRoom = currentRoom.exits[direction];
                return `You move ${direction}.\n${this.rooms[this.player.currentRoom].showDetails()}`;
            } else {
                return `That direction doesn't exist! Available: ${Object.keys(currentRoom.exits).join(", ")}`;
            }
        }

        if (cmd.startsWith('pick ') || cmd.startsWith('take ')) {
            const item = cmd.substring(cmd.startsWith('pick') ? 5 : 5).trim();
            const currentRoom = this.rooms[this.player.currentRoom];
            if (currentRoom.removeItem(item)) {
                return this.player.pickUpItem(item);
            } else {
                return `That item isn't here.`;
            }
        }

        return `Command not recognized. Try: look, inventory, go [direction], pick [item], quit, help`;
    }
}

class Question {
    constructor(text, category, difficulty, correct, options) {
        this.questionText = text;
        this.category = category;
        this.difficulty = difficulty;
        this.correctAnswer = correct;
        this.options = options;
    }
}

class QuizPlayer {
    constructor(name = "Quiz Taker") {
        this.name = name;
        this.score = 0;
        this.answered = 0;
    }

    updateScore(points) {
        this.score += points;
    }

    getRank() {
        if (this.score >= 80) return " Quiz Royalty has arrived!";
        if (this.score >= 50) return " Quiz Master in training.";
        return " Better luck next time, genius.";
    }
}

class QuizMaster {
    constructor() {
        this.questions = [];
        this.player = new QuizPlayer();
        this.currentIndex = 0;
        this.pointsTable = { Easy: 5, Medium: 10, Hard: 15 };
        this.setupQuestions();
    }

    setupQuestions() {
        this.allQuestions = {
            Science: [
                new Question(
                    "What is the chemical symbol for water?",
                    "Science", "Easy", "H2O",
                    ["H2O", "CO2", "NaCl", "O2"]
                ),
                new Question(
                    "What is the smallest unit of life?",
                    "Science", "Easy", "Cell",
                    ["Atom", "Cell", "Molecule", "Organ"]
                ),
                new Question(
                    "What is the speed of light?",
                    "Science", "Medium", "299,792,458 m/s",
                    ["299,792,458 m/s", "150,000,000 m/s", "500,000,000 m/s", "100,000,000 m/s"]
                ),
                new Question(
                    "What process do plants use to convert sunlight into energy?",
                    "Science", "Medium", "Photosynthesis",
                    ["Respiration", "Photosynthesis", "Fermentation", "Oxidation"]
                ),
                new Question(
                    "What is the Planck constant?",
                    "Science", "Hard", "6.626 Ã— 10^-34",
                    ["6.626 Ã— 10^-34", "1.602 Ã— 10^-19", "9.109 Ã— 10^-31", "1.675 Ã— 10^-27"]
                )
            ],
            History: [
                new Question(
                    "Who was the first President of the USA?",
                    "History", "Easy", "George Washington",
                    ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"]
                ),
                new Question(
                    "In what year did World War II end?",
                    "History", "Easy", "1945",
                    ["1943", "1944", "1945", "1946"]
                ),
                new Question(
                    "Who wrote the Declaration of Independence?",
                    "History", "Medium", "Thomas Jefferson",
                    ["John Hancock", "Benjamin Franklin", "Thomas Jefferson", "James Madison"]
                ),
                new Question(
                    "What year did the Titanic sink?",
                    "History", "Medium", "1912",
                    ["1910", "1911", "1912", "1913"]
                ),
                new Question(
                    "Who was the first Holy Roman Emperor?",
                    "History", "Hard", "Charlemagne",
                    ["Otto I", "Charlemagne", "Charles V", "Frederick I"]
                )
            ],
            "Fun Facts": [
                new Question(
                    "How many strings does a standard guitar have?",
                    "Fun Facts", "Easy", "6",
                    ["4", "5", "6", "7"]
                ),
                new Question(
                    "What is the capital of France?",
                    "Fun Facts", "Easy", "Paris",
                    ["Lyon", "Paris", "Marseille", "Toulouse"]
                ),
                new Question(
                    "What is the largest planet in our solar system?",
                    "Fun Facts", "Medium", "Jupiter",
                    ["Saturn", "Jupiter", "Neptune", "Uranus"]
                ),
                new Question(
                    "What is the largest ocean?",
                    "Fun Facts", "Medium", "Pacific Ocean",
                    ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"]
                ),
                new Question(
                    "How many bones does an adult human have?",
                    "Fun Facts", "Hard", "206",
                    ["186", "206", "226", "246"]
                )
            ]
        };
    }

    filterQuestions(category, difficulty) {
        if (!this.allQuestions[category]) return [];
        this.questions = this.allQuestions[category]
            .filter(q => q.difficulty === difficulty)
            .slice(0, 10);
    }

    evaluateAnswer(answer, question) {
        if (answer === question.correctAnswer) {
            this.player.updateScore(this.pointsTable[question.difficulty]);
            return { correct: true, message: "âœ“ Well, someone paid attention in school!" };
        } else {
            this.player.updateScore(-this.pointsTable[question.difficulty] / 2);
            return { correct: false, message: ` Close, if we were grading on imagination.\nCorrect answer: ${question.correctAnswer}` };
        }
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Player, Room, GameManager, Question, QuizPlayer, QuizMaster };
}