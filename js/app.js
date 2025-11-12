/*----- constants -----*/
const winningCombos = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal top-left to bottom-right
  [2, 4, 6]  // diagonal top-right to bottom-left
];

// Level Up: GIF URLs for win/loss animations
const userWinGifs = [
  'https://giphy.com/embed/fo7f58mV6C27UWxlLj',
  'https://giphy.com/embed/1YcLOSW6JCNdsfSr5E'
];

const computerWinGifs = [
  'https://giphy.com/embed/jY1r8EHyk4Ye9KUOUb',
  'https://giphy.com/embed/rigtHQagtJlUQ'
];

/*----- state variables -----*/
let board;
let turn;
let winner;
let tie;

/*----- cached elements -----*/
const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.getElementById('message');
const resetBtnEl = document.getElementById('reset-button');
const gifContainer = document.getElementById('gif-container');

/*----- event listeners -----*/
// Add click listener to each square
squareEls.forEach((square) => {
  square.addEventListener('click', handleClick);
});

// Add click listener to reset button
resetBtnEl.addEventListener('click', init);

/*----- functions -----*/

// Initialize game state
function init() {
  board = ['', '', '', '', '', '', '', '', ''];
  turn = 'X'; // Player is always X
  winner = false;
  tie = false;
  render();
}

// Render the game state to the DOM
function render() {
  updateBoard();
  updateMessage();
}

// Update the board display
function updateBoard() {
  board.forEach((value, index) => {
    squareEls[index].textContent = value;
    // Only reset styling if game is still in progress
    if (!winner && !tie) {
      squareEls[index].style.backgroundColor = '';
    }
  });

  // Only clear GIF container if game is still in progress
  if (!winner && !tie) {
    gifContainer.innerHTML = '';
  }
}

// Update the message display
function updateMessage() {
  if (!winner && !tie) {
    // Game in progress - show whose turn it is
    if (turn === 'X') {
      messageEl.textContent = "Your turn! You are X";
    } else {
      messageEl.textContent = "Computer's turn... (O)";
    }
  } else if (tie) {
    // Tie game
    messageEl.textContent = "It's a tie! No winner this time.";
    // Level Up: Orange highlighting for tie
    squareEls.forEach(square => {
      square.style.backgroundColor = '#FFA500';
    });
  } else {
    // Winner!
    const winnerName = turn === 'X' ? 'You' : 'Computer';
    messageEl.textContent = `${winnerName} win! (${turn})`;
  }
}

// Handle player clicking a square
function handleClick(event) {
  const squareIndex = parseInt(event.target.id);

  // Guard: Check if square is taken or game is over
  if (board[squareIndex] !== '' || winner) {
    return;
  }

  // Guard: Only allow human player clicks (X)
  if (turn !== 'X') {
    return;
  }

  placePiece(squareIndex);
  checkForWinner();
  checkForTie();
  switchPlayerTurn();
  render();

  // Level Up: Computer AI move after player
  if (turn === 'O' && !winner && !tie) {
    setTimeout(makeComputerMove, 500);
  }
}

// Place a piece on the board
function placePiece(index) {
  board[index] = turn;
}

// Check if there's a winner
function checkForWinner() {
  for (let combo of winningCombos) {
    const [a, b, c] = combo;

    if (
      board[a] !== '' &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      winner = true;

      // Level Up: Highlight winning squares
      highlightWinningSquares(combo);

      // Level Up: Display GIF
      const isUserWin = board[a] === 'X';
      displayRandomGif(isUserWin);

      return;
    }
  }
}

// Check if the game is a tie
function checkForTie() {
  if (winner) {
    return;
  }

  if (!board.includes('')) {
    tie = true;
  }
}

// Switch to the other player's turn
function switchPlayerTurn() {
  if (winner) {
    return;
  }

  turn = turn === 'X' ? 'O' : 'X';
}

/*----- Level Up Functions: Computer Player -----*/

// Make a computer move
function makeComputerMove() {
  if (winner || tie) {
    return;
  }

  const emptySquareIndex = getRandomEmptySquare();

  if (emptySquareIndex !== null) {
    placePiece(emptySquareIndex);
    checkForWinner();
    checkForTie();
    switchPlayerTurn();
    render();
  }
}

// Get a random empty square index
function getRandomEmptySquare() {
  const emptySquares = [];

  board.forEach((value, index) => {
    if (value === '') {
      emptySquares.push(index);
    }
  });

  if (emptySquares.length > 0) {
    const randomIndex = Math.floor(Math.random() * emptySquares.length);
    return emptySquares[randomIndex];
  }

  return null;
}

/*----- Level Up Functions: Visual Enhancements -----*/

// Highlight winning squares in green
function highlightWinningSquares(squareIndexes) {
  squareIndexes.forEach(index => {
    squareEls[index].style.backgroundColor = '#4CAF50';
  });
}

// Display a random GIF on win/loss
function displayRandomGif(isUserWin) {
  const gifs = isUserWin ? userWinGifs : computerWinGifs;
  const randomIndex = Math.floor(Math.random() * gifs.length);
  const gifUrl = gifs[randomIndex];

  gifContainer.innerHTML = `
    <div style="width:300px;height:300px;margin:20px auto;position:relative;">
      <iframe src="${gifUrl}" width="100%" height="100%" style="position:absolute" frameBorder="0" class="giphy-embed" allowFullScreen></iframe>
    </div>
  `;
}

/*----- Initialize game on load -----*/
init();
