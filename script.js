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

while (gameOver === false){
    if (currentPlayer === player1){
let index = Number(prompt("make move(X)"));
gameBoard.placeMark(index,"X")
currentPlayer = player2
console.log(gameBoard.getBoard());
}
    else{
   let index = Number(prompt("make move(O)"));
gameBoard.placeMark(index,"O")
console.log(gameBoard.getBoard());
currentPlayer = player1
}}











