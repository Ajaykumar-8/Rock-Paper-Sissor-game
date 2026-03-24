const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');

const userChoiceText = document.getElementById('user-choice');
const computerChoiceText = document.getElementById('computer-choice');
const resultText = document.getElementById('result-text');

const userScoreText = document.getElementById('user-score');
const computerScoreText = document.getElementById('computer-score');

let userScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function determineWinner(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return 'Tie!';
    } else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'You win!';
    } else {
        return 'Computer wins!';
    }
}

function getEmoji(choice) {
    switch (choice) {
        case 'rock': return '👊';
        case 'paper': return '📄';
        case 'scissors': return '✂️';
        default: return '';
    }
}

function playGame(userChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(userChoice, computerChoice);

    userChoiceText.textContent = `You chose: ${getEmoji(userChoice)} ${userChoice}`;
    computerChoiceText.textContent = `Computer chose: ${getEmoji(computerChoice)} ${computerChoice}`;
    resultText.textContent = `Result: ${result}`;

    // Update score
    if (result === 'You win!') {
        userScore++;
    } else if (result === 'Computer wins!') {
        computerScore++;
    }

    userScoreText.textContent = userScore;
    computerScoreText.textContent = computerScore;
}

// Event listeners
rockBtn.addEventListener('click', () => playGame('rock'));
paperBtn.addEventListener('click', () => playGame('paper'));
scissorsBtn.addEventListener('click', () => playGame('scissors'));