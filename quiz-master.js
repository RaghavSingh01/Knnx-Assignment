
const readline = require('readline');

const { Question, QuizPlayer, QuizMaster } = require('./game-classes.js');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let quiz = null;
let currentQuestion = 0;

function displayWelcome() {
    console.clear();
    console.log('            QUIZ MASTER - KN LANG                  ');
    console.log('                                                       ');
    console.log('   Test your knowledge across multiple categories!     ');
    
}

function selectCategory() {
    console.log('\nðŸ“‚ Select a category:');
    console.log('1. Science');
    console.log('2. History');
    console.log('3. Fun Facts\n');

    rl.question('Enter choice (1-3): ', (choice) => {
        const categories = ['Science', 'History', 'Fun Facts'];
        const category = categories[parseInt(choice) - 1];

        if (!category) {
            console.log('Invalid choice. Try again.');
            selectCategory();
        } else {
            selectDifficulty(category);
        }
    });
}

function selectDifficulty(category) {
    console.log('\n Select difficulty:');
    console.log('1. Easy (5 points)');
    console.log('2. Medium (10 points)');
    console.log('3. Hard (15 points)\n');

    rl.question('Enter choice (1-3): ', (choice) => {
        const difficulties = ['Easy', 'Medium', 'Hard'];
        const difficulty = difficulties[parseInt(choice) - 1];

        if (!difficulty) {
            console.log(' Invalid choice. Try again.');
            selectDifficulty(category);
        } else {
            startQuiz(category, difficulty);
        }
    });
}

function startQuiz(category, difficulty) {
    quiz = new QuizMaster();
    quiz.filterQuestions(category, difficulty);

    if (quiz.questions.length === 0) {
        console.log(' No questions available for this combination.');
        selectCategory();
        return;
    }

    console.log(`\n Starting ${category} - ${difficulty} Quiz (10 questions)\n`);
    currentQuestion = 0;
    askNextQuestion();
}

function askNextQuestion() {
    if (currentQuestion >= quiz.questions.length) {
        endQuiz();
        return;
    }

    const question = quiz.questions[currentQuestion];
    const qNum = currentQuestion + 1;

    console.log(`\n${'â”€'.repeat(60)}`);
    console.log(`Question ${qNum}/10 [${question.difficulty}]`);
    console.log(`${'â”€'.repeat(60)}\n`);
    console.log(`${question.questionText}\n`);

    question.options.forEach((option, idx) => {
        console.log(`${idx + 1}. ${option}`);
    });

    rl.question('\nYour answer (1-4): ', (choice) => {
        const optionIndex = parseInt(choice) - 1;

        if (optionIndex < 0 || optionIndex >= question.options.length) {
            console.log('âŒ Invalid choice. Try again.');
            askNextQuestion();
            return;
        }

        const selectedAnswer = question.options[optionIndex];
        const result = quiz.evaluateAnswer(selectedAnswer, question);

        console.log(`\n${result.message}`);
        console.log(`ðŸ’° Score: ${quiz.player.score}`);

        currentQuestion++;
        setTimeout(() => askNextQuestion(), 2000);
    });
}

function endQuiz() {
    console.log(`\n${'â•'.repeat(60)}`);
    console.log('                    ðŸ QUIZ COMPLETE ðŸ');
    console.log(`${'â•'.repeat(60)}\n`);
    console.log(`Final Score: ${quiz.player.score}`);
    console.log(`Rank: ${quiz.player.getRank()}\n`);

    rl.question('Play again? (y/n): ', (choice) => {
        if (choice.toLowerCase() === 'y') {
            displayWelcome();
            selectCategory();
        } else {
            console.log('\nðŸ‘‹ Thanks for playing! Goodbye.\n');
            rl.close();
            process.exit(0);
        }
    });
}

displayWelcome();
selectCategory();