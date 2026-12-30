const options = document.querySelector(".options");
const computerBtn = options.querySelector(".computer");
const friendBtn = options.querySelector(".friend");
const xBtn = options.querySelector(".x");
const oBtn = options.querySelector(".o");
const playBtn = options.querySelector(".play");

computerBtn.addEventListener("click", function () {
   OPPONENT = "computer";
   switchActive(friendBtn, computerBtn);
});

friendBtn.addEventListener("click", function () {
   OPPONENT = "friend";
   switchActive(computerBtn, friendBtn);
});

xBtn.addEventListener("click", function () {
    player.man = "X";
    player.computer = "O";
    player.friend = "O";
    switchActive(oBtn, xBtn);
});

oBtn.addEventListener("click", function () {
    player.man = "O";
    player.computer = "X";
    player.friend = "X";
    switchActive(xBtn, oBtn);
});

playBtn.addEventListener("click", function () {
    if ( !OPPONENT ) {
        computerBtn.style.backgroundColor = "red";
        friendBtn.style.backgroundColor = "red";
        return;
    }
    if ( !player.man ) { 
        oBtn.style.backgroundColor = "red";
        xBtn.style.backgroundColor = "red";
        return;
    }

    init(player, OPPONENT);
    options.classList.add("hide");

});

const player = new Object;

let OPPONENT;

function switchActive(off, on) {
    off.classList.remove("active");
    on.classList.add("active");
}
    

function init(player, OPPONENT) {
    console.log("Game started! Player:", player.man, "Opponent:", OPPONENT);

    const canvas = document.getElementById("cvs");
    const ctx = canvas.getContext("2d");

    const COLUMN = 3;
    const ROW = 3;

    let board = [];

    const SPACE_SIZE = 150;

        let id = 0;
        for (let i = 0; i < ROW; i++) {
            board[i] = [];
            for (let j = 0; j < COLUMN; j++) {
                board[i][j] = "";
                ctx.strokeStyle = '#000';
                ctx.strokeRect(j * SPACE_SIZE, i * SPACE_SIZE, SPACE_SIZE, SPACE_SIZE);
                id++
            
            }
        }
        
        drawBoard(board, ctx, SPACE_SIZE);

}


let gameData = new Array (9);
let currentPlayer = player.man;


const xImg = new Image();
xImg.src = "img/x.png";

const oImg = new Image();
oImg.src = "img/o.png";

function drawOnBoard() {
        const img = player == "X" ? xImg : oImg;

        ctx.drawImage(img, j * SPACE_SIZE, i * SPACE_SIZE );
       
}
    

const COMBOS = [
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 4, 8],
    [2, 4, 6]
];


function isWinner(player, gameData) {
    for(let i = 0; i < COMBOS.length; i++){
        let won = true;
        for(let j = 0; j < COMBOS[i].length; j++){
            let id = COMBOS[i][j];
            won = gameData[id] == player && won; 

        }
        if(won){
            return true;
        }

    }
}

function isTie() {
    let isBoardFill = true;

    for(let i = 0; i < gameData.length; i++){
        isBoardFill = gameData[i] && isBoardFill;
    
    }

    if(BoardFill){
                return true;
    }
    return false;
} 


function showGameOver(player){
    let imgSrc = `images/${player}.png`;
    let message = player == "tie" ? "Its a tie" : "The Winner is";
    const gameOverElement = document.getElementById("game-over");

    gameOverElement.innerHTML = `
     <h1>${message}</h1>
       <img class="winner-img" src="${imgSrc}" alt="winner">
     <div class="play-again" onclick="location.reload()">Play Again</div>
`;
    gameOverElement.classList.remove("hide");
}

canvas.addEventListener("click", function (event) {
    if (isWinner()) {
        showGameOver( currentPlayer);
        GAME_OVER = true;
        return;
    }

    if (isTie()) {
        showGameOver("tie");
        GAME_OVER = true;
        return;
    }
})