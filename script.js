const player1 = {
    name: "Player1",
    pMarker: "X",
}
const player2 = {
    name: "Player2",
    pMarker: "O",
}

let gameOver = false ;
let currentPlayer = player1


function createGameBoard(){
    let gameBoard = new Array(9).fill(null) // creates private array

    function getBoard(){
        return gameBoard.slice(); // returns a copy of the private array
    }

    function placeMark(index, marker) {
        if (gameBoard[index] === null) {
            gameBoard[index] = marker;
            return true; // successful move
        }
        return false; // square already taken
    }

    function resetBoard() {
        gameBoard = new Array(9).fill(null);
    }


    return {
        getBoard,
        placeMark,
        resetBoard
    };
}

const gameBoard = createGameBoard();

function createGameRules() {

}

console.log(gameBoard.getBoard());

while (!gameOver){

let index = Number(prompt(`Make Move (${currentPlayer.pMarker}) 0-8:`));
const moveSuccesful = gameBoard.placeMark(index, currentPlayer.pMarker)

 if(!moveSuccesful){
    console.log("Invalid Move, Try Again.");
    continue;
 }

console.log(gameBoard.getBoard());
// Only switch players if move was valid
    currentPlayer = currentPlayer === player1 ? player2 : player1;

}












