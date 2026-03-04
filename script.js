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
        resetBoard,
       
    };
}

const gameBoard = createGameBoard();

function createGameRules() {
    
    function printBoard() {
    const b = gameBoard.getBoard();
    console.log(`${b[0] || 0}|${b[1] || 1}|${b[2] || 2}`);
    console.log(`${b[3] || 3}|${b[4] || 4}|${b[5] || 5}`);
    console.log(`${b[6] || 6}|${b[7] || 7}|${b[8] || 8}`);
}
    
    function checkWin(marker){
    const board = gameBoard.getBoard();

    const winningCombos = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    return winningCombos.some(combo =>
        combo.every(index => board[index] === marker)
    );
}

 function checkTie(){
        const board = gameBoard.getBoard();
         return board.every(square => square !== null);

    }


    function playRound(){
        

    let validMove = false;
    while(!validMove){
    let index = Number(prompt(`Make Move (${currentPlayer.pMarker}) 0-8:`));
    validMove = gameBoard.placeMark(index, currentPlayer.pMarker)


    if(!validMove){
    console.log("Invalid Move, Try Again.");
 }

console.log(printBoard());

if (checkWin(currentPlayer.pMarker)) {
    console.log(`${currentPlayer.name} Wins!`);
    gameOver = true;
    return;
}

if (checkTie()){
    console.log("Its a tie");
    gameOver = true
    return;
}
}
// Only switch players if move was valid
currentPlayer = currentPlayer === player1 ? player2 : player1;
};




return {
    playRound,
};
}
 const GameRules = createGameRules();

while(!gameOver){
    GameRules.playRound();
}














