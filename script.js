const cells = document.querySelectorAll('.cell');
const statustext = document.getElementById('status');
const resetbutton = document.getElementById('resetbtn');

let board = ["", "", "", "", "", "", "", "", ""]; 
let currentPlayer = 'X';
let gameIsActive = true;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function checkWin() {
    for (const [a, b, c] of winPatterns) {
        if (board[a] !== '' && board[a] === board[b] && board[b] === board[c]) {
            return [a, b, c];
        }
    }
    return null;
}

function checkDraw() {
    return board.every(cell => cell !== '');
}

function updateStatus() {
    if (!gameIsActive) return;
    statustext.textContent = `Current player: ${currentPlayer}`;
}

function handleCellClick(e) {
    const cell = e.target;
    const index = Number(cell.dataset.index);
    if (!gameIsActive || board[index] !== '') return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    const winning = checkWin();
    if (winning) {
        
        winning.forEach(i => cells[i].classList.add('win'));
        statustext.textContent = `${currentPlayer} wins!`;
        updateScore(currentPlayer);
        gameIsActive = false;
        return;
    }

    if (checkDraw()) {
        statustext.textContent = `It's a draw!`;
        gameIsActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateStatus();
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = 'X';
    gameIsActive = true;
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('win');
    });
    if (cells[0]) cells[0].focus();
    updateStatus();
}


cells.forEach(cell => {
    cell.setAttribute('tabindex', '0');
    cell.addEventListener('click', handleCellClick);
    cell.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            handleCellClick(ev);
        }
    });
});
resetbutton.addEventListener('click', resetGame);


const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');

function loadScore() {
    const raw = localStorage.getItem('ticTacScore');
    if (!raw) return { X: 0, O: 0 };
    try { return JSON.parse(raw); } catch { return { X: 0, O: 0 }; }
}

function saveScore(score) {
    localStorage.setItem('ticTacScore', JSON.stringify(score));
}

function updateScore(player) {
    const score = loadScore();
    if (player === 'X') score.X = (score.X || 0) + 1;
    if (player === 'O') score.O = (score.O || 0) + 1;
    saveScore(score);
    renderScore();
}

function renderScore() {
    const score = loadScore();
    if (scoreXEl) scoreXEl.textContent = score.X || 0;
    if (scoreOEl) scoreOEl.textContent = score.O || 0;
}


updateStatus();
renderScore();
