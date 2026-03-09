// =====================================================
// PLAYER FACTORY
// =====================================================
// Responsible for creating player objects (human or bot)

function createPlayerFactory() {

    // Player constructor
    function Player(playerName, symbol, isBot) {
        this.playerName = playerName;
        this.symbol = symbol;
        this.isBot = isBot;
    }

    // Prevent default form submission
    const playerForm = document.getElementById("playerForm");
    


    // Create Player 1 (always human)
    function createPlayer1() {
        const playerName = document.getElementById("player1Name").value;
        const symbol = document.querySelector('input[name="player1Symbol"]:checked').value;
        const isBot = false;

        return new Player(playerName, symbol, isBot);
    }

    // Create Player 2 (can be bot or human)
    function createPlayer2() {
       
        const symbol = document.querySelector('input[name="player2Symbol"]:checked').value;
        const isBot = document.querySelector('input[name="botPlayer"]:checked').value === "bot";

        let playerName;

    if (isBot) {
        playerName = document.getElementById("player2Name").value + " *Bot*";
    } else {
        playerName = document.getElementById("player2Name").value;
    }

    return new Player(playerName, symbol, isBot);

    }



    return { createPlayer1, createPlayer2 };
}

const createPlayer = createPlayerFactory();

// =====================================================
// GLOBAL GAME STATE
// =====================================================

let player1;
let player2;
let currentPlayer;
let gameOver = false;

const winnerAnnouncementContainer = document.getElementById("winnerAnnouncementContainer");

// =====================================================
// GAME BOARD MODULE
// =====================================================

function createGameBoard() {
    let gameBoard = new Array(9).fill(null); // internal representation

    const getBoard = () => [...gameBoard]; // return copy
    const placeMark = (index, symbol) => {
        if (gameBoard[index] === null) {
            gameBoard[index] = symbol;
            return true;
        }
        return false;
    };
    const resetBoard = () => { gameBoard = new Array(9).fill(null); };

    return { getBoard, placeMark, resetBoard };
}

const gameBoard = createGameBoard();

// =====================================================
// GAME RULES MODULE
// =====================================================

function createGameRules() {

    // Console debugging helper
    const printBoard = () => {
        const b = gameBoard.getBoard();
        console.log(`${b[0] || 0}|${b[1] || 1}|${b[2] || 2}`);
        console.log(`${b[3] || 3}|${b[4] || 4}|${b[5] || 5}`);
        console.log(`${b[6] || 6}|${b[7] || 7}|${b[8] || 8}`);
    };

    // Check if a symbol has a winning combination
    const checkWin = (symbol) => {
        const board = gameBoard.getBoard();
        const winningCombos = [
            [0,1,2],[3,4,5],[6,7,8],  // rows
            [0,3,6],[1,4,7],[2,5,8],  // columns
            [0,4,8],[2,4,6],          // diagonals
        ];
        return winningCombos.some(combo => combo.every(i => board[i] === symbol));
    };

    // Check for tie
    const checkTie = () => gameBoard.getBoard().every(square => square !== null);

    // MAIN GAME TURN
    const playRound = (index) => {
        if (gameOver) return; // stop if game ended

        // Place mark
        const validMove = gameBoard.placeMark(index, currentPlayer.symbol);
        if (!validMove) return console.log("Invalid move");

        printBoard(); // debug

        // Check win
        if (checkWin(currentPlayer.symbol)) {
            const winnerAnnouncement = document.createElement("div");
            winnerAnnouncement.textContent = `${currentPlayer.playerName} Wins!`;
            winnerAnnouncementContainer.appendChild(winnerAnnouncement);

            console.log(`${currentPlayer.playerName} Wins!`);

            gameOver = true;
            return;
        }

        // Check tie
        if (checkTie()) {
        const winnerAnnouncement = document.createElement("div");
        winnerAnnouncement.textContent = `Its a Tie!`;
        winnerAnnouncementContainer.appendChild(winnerAnnouncement);

            console.log("It's a tie!");
            gameOver = true;
            return;
        }

        // Switch player
        currentPlayer = currentPlayer === player1 ? player2 : player1;
    };

    return { playRound };
}

const GameRules = createGameRules();

// =====================================================
// GAME CONTROLLER
// =====================================================

function createPlayGame() {
    const resetGame = () => {
        gameOver = false;
        currentPlayer = player1;
        gameBoard.resetBoard();
        winnerAnnouncementContainer.innerHTML = "";
        DisplayController.createBoardUI();
    };

    return { resetGame };
}

const playGame = createPlayGame();

// =====================================================
// DISPLAY CONTROLLER
// =====================================================

function displayController() {
    const gameBoardContainer = document.getElementById("gameBoardContainer");

    const createBoardUI = () => {
        gameBoardContainer.innerHTML = ""; // clear previous board

        gameBoard.getBoard().forEach((place, index) => {
            const tile = document.createElement("button");
            tile.textContent = place || "";

            tile.addEventListener("click", () => {
                GameRules.playRound(index);
                createBoardUI(); // re-render
            });

            gameBoardContainer.appendChild(tile);
        });
    };

        function toggleHidden(element) {
    element.classList.toggle("hidden");
        }

        function displayPlayers(){
            const playerDetailsContainer = document.getElementById("playerDetailsContainer");

            const player1Details = document.createElement("div");
            const player1Name = document.createElement("p")
            player1Name.textContent = player1.playerName;
            player1Details.appendChild(player1Name)
            const player1Symbol = document.createElement("p")
            player1Symbol.textContent = player1.symbol;
            player1Details.appendChild(player1Symbol)
            playerDetailsContainer.appendChild(player1Details)

            const player2Details = document.createElement("div");
            const player2Name = document.createElement("p")
            player2Name.textContent = player2.playerName;
            player2Details.appendChild(player2Name)
            const player2Symbol = document.createElement("p")
            player2Symbol.textContent = player2.symbol;
            player2Details.appendChild(player2Symbol)
            playerDetailsContainer.appendChild(player2Details)

        }
    

    return { 
        createBoardUI,
        toggleHidden,
        displayPlayers,

     };
}

const DisplayController = displayController();

// =====================================================
// EVENT LISTENERS
// =====================================================

playerForm.addEventListener("submit", function(e) {

        if(!this.checkValidity()){  // checks form is valid before starting game
            e.preventDefault();
            this.reportValidity();
            return;
        }

    const player1Symbol = document.querySelector('input[name="player1Symbol"]:checked').value;
    const player2Symbol = document.querySelector('input[name="player2Symbol"]:checked').value;

    if (player1Symbol === player2Symbol) {
        alert("Players must choose different symbols!");
        return; // prevents same symbol from being picked
    }
    e.preventDefault();
    player1 = createPlayer.createPlayer1();
    player2 = createPlayer.createPlayer2();
    currentPlayer = (player1.symbol === "X") ? player1 : player2;

    DisplayController.createBoardUI(); // creates board and plays game
    DisplayController.toggleHidden(playerForm); // hides form
    DisplayController.toggleHidden(resetGameButton) // shows reset button
    DisplayController.displayPlayers();

});




const resetGameButton = document.getElementById("resetGameButton");
resetGameButton.addEventListener("click", playGame.resetGame);