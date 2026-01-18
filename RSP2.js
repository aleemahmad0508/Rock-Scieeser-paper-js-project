// Load score from localStorage
let Score = JSON.parse(localStorage.getItem('Score'));

if (Score === null) {
    Score = {
        wins: 0,
        losses: 0,
        Ties: 0
    };
}

update_score();

// Autoplay control
let isAutoPlaying = false;
let intervalId;

function playGame(playMove) {
    const computerMove = pickComputer();
    let result = '';

    if (playMove === 'scissors') {
        if (computerMove === 'scissors') result = 'Tie';
        else if (computerMove === 'paper') result = 'You win';
        else result = 'You lose';

    } else if (playMove === 'rock') {
        if (computerMove === 'rock') result = 'Tie';
        else if (computerMove === 'scissors') result = 'You win';
        else result = 'You lose';

    } else {
        if (computerMove === 'paper') result = 'Tie';
        else if (computerMove === 'rock') result = 'You win';
        else result = 'You lose';
    }

    if (result === 'Tie') Score.Ties++;
    else if (result === 'You win') Score.wins++;
    else Score.losses++;

    localStorage.setItem('Score', JSON.stringify(Score));

    showResult(result);
    showIcons(playMove, computerMove);
    update_score();
}

function showResult(result) {
    document.querySelector('.js-result').innerHTML = result;
}

function showIcons(player, computer) {
    document.querySelector('.js-pick').innerHTML = `
        You
        <img src="../images/${player}.jpeg" style="height:80px">
        VS
        <img src="../images/${computer}.jpeg" style="height:80px">
        Computer
    `;
}

function update_score() {
    document.querySelector('.js-win').innerHTML =
        `Wins: ${Score.wins}, Losses: ${Score.losses}, Ties: ${Score.Ties}`;
}

function resetScore() {
    Score.wins = 0;
    Score.losses = 0;
    Score.Ties = 0;

    localStorage.removeItem('Score');
    update_score();

    clearInterval(intervalId);
    isAutoPlaying = false;
    document.querySelector('.auto').innerHTML = 'Autoplay';
}

function pickComputer() {
    const random = Math.random();

    if (random < 1 / 3) return 'rock';
    else if (random < 2 / 3) return 'scissors';
    else return 'paper';
}

function autoPlay() {
    if (!isAutoPlaying) {
        intervalId = setInterval(() => {
            const moves = ['rock', 'paper', 'scissors'];
            const randomMove = moves[Math.floor(Math.random() * 3)];
            playGame(randomMove);
        }, 1000);

        isAutoPlaying = true;
        document.querySelector('.auto').innerHTML = 'Stop Autoplay';

    } else {
        clearInterval(intervalId);
        isAutoPlaying = false;
        document.querySelector('.auto').innerHTML = 'Autoplay';
    }
}
document.body.addEventListener('keydown', (event) => {
        if (event.key === 'r') {
            playGame('rock');
        } else if (event.key === 'p') {
            playGame('paper');
        } else if (event.key === 's') {
            playGame('scissors');
        }
    });