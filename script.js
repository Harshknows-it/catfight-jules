const cells = document.querySelectorAll('[data-cell]');
const messageElement = document.getElementById('message');
const rollDieBtn = document.getElementById('roll-die-btn');
const resetBtn = document.getElementById('reset-btn');

let currentPlayer = 'X';
let gameActive = true;
let board = ['', '', '', '', '', '', '', '', ''];
let canPlaceMark = false;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const handleCellClick = (e) => {
    if (!canPlaceMark || !gameActive) {
        return;
    }

    const cell = e.target;
    const index = Array.from(cells).indexOf(cell);

    if (board[index] !== '') {
        return;
    }

    placeMark(cell, index);
    canPlaceMark = false;

    if (checkWin()) {
        endGame(false);
    } else if (isDraw()) {
        endGame(true);
    } else {
        swapPlayer();
    }
};

const placeMark = (cell, index) => {
    board[index] = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
};

const swapPlayer = () => {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    messageElement.textContent = `Player ${currentPlayer}'s turn. Roll the die!`;
};

const checkWin = () => {
    return winningCombinations.some(combination => {
        return combination.every(index => {
            return board[index] === currentPlayer;
        });
    });
};

const isDraw = () => {
    return board.every(cell => {
        return cell !== '';
    });
};

const endGame = (draw) => {
    if (draw) {
        messageElement.textContent = 'Draw!';
    } else {
        messageElement.textContent = `Player ${currentPlayer} wins!`;
    }
    gameActive = false;
};

const rollDie = () => {
    if (!gameActive) return;

    if (canPlaceMark) {
        messageElement.textContent = `You already rolled a 4. Place your mark!`;
        return;
    }

    const dieRoll = Math.floor(Math.random() * 6) + 1;
    messageElement.textContent = `You rolled a ${dieRoll}.`;

    if (dieRoll === 4) {
        messageElement.textContent += ` You can place your mark.`;
        canPlaceMark = true;
    } else {
        messageElement.textContent += ` You miss your turn.`;
        setTimeout(() => {
            swapPlayer();
        }, 1500);
    }
};

const resetGame = () => {
    board = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    canPlaceMark = false;
    messageElement.textContent = `Player X's turn. Roll the die!`;
    cells.forEach(cell => {
        cell.classList.remove('x');
        cell.classList.remove('o');
    });
};

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
rollDieBtn.addEventListener('click', rollDie);
resetBtn.addEventListener('click', resetGame);
