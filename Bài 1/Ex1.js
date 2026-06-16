const boardEl = document.getElementById("board");
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const historyBody = document.getElementById("historyBody");

let board = [1,2,3,4,5,6,7,8,9,10,11,0];

const winState = [1,2,3,4,5,6,7,8,9,10,11,0];

let timer;
let seconds = 0;
let moves = 0;
let playing = false;

function renderBoard(){
boardEl.innerHTML = "";

board.forEach(num=>{

    const tile = document.createElement("div");

    if(num === 0){
        tile.className = "tile empty";
    }else{
        tile.className = `tile bg${num}`;
        tile.textContent = num;
    }

    boardEl.appendChild(tile);

});


}

function shuffleBoard(){
for(let i = board.length - 1; i > 0; i--){

    let j = Math.floor(Math.random() * (i + 1));

    [board[i], board[j]] = [board[j], board[i]];

}


}

function startTimer(){


timer = setInterval(()=>{

    seconds++;

    let minute = Math.floor(seconds / 60);
    let second = seconds % 60;

    timeEl.textContent =
        String(minute).padStart(2,"0")
        + ":"
        + String(second).padStart(2,"0");

},1000);


}

function stopTimer(){
clearInterval(timer);
}

function startGame(){


board = [1,2,3,4,5,6,7,8,9,10,11,0];

shuffleBoard();

renderBoard();

moves = 0;
seconds = 0;

timeEl.textContent = "00:00";

stopTimer();
startTimer();

playing = true;

startBtn.textContent = "Kết thúc";


}

function endGame(){


playing = false;

stopTimer();

startBtn.textContent = "Bắt đầu";

}

function move(direction){


if(!playing) return;

let emptyIndex = board.indexOf(0);

let row = Math.floor(emptyIndex / 4);
let col = emptyIndex % 4;

let target = -1;

if(direction === "left" && col < 3)
    target = emptyIndex + 1;

if(direction === "right" && col > 0)
    target = emptyIndex - 1;

if(direction === "up" && row < 2)
    target = emptyIndex + 4;

if(direction === "down" && row > 0)
    target = emptyIndex - 4;

if(target !== -1){

    [board[emptyIndex], board[target]]
    =
    [board[target], board[emptyIndex]];

    moves++;

    renderBoard();

    checkWin();

}


}

function checkWin(){

let win = board.every((value,index)=>{
    return value === winState[index];
});

if(win){

    stopTimer();

    playing = false;

    saveHistory();

    alert("🎉 Bạn đã chiến thắng!");

    startBtn.textContent = "Chơi lại";

}


}

function saveHistory(){


const row = document.createElement("tr");

row.innerHTML = `
    <td>${historyBody.children.length + 1}</td>
    <td>${moves}</td>
    <td>${timeEl.textContent}</td>
`;

historyBody.appendChild(row);


}

document.addEventListener("keydown",(e)=>{


switch(e.key){

    case "ArrowLeft":
    case "a":
    case "A":
        move("right");
        break;

    case "ArrowRight":
    case "d":
    case "D":
        move("left");
        break;

    case "ArrowUp":
    case "w":
    case "W":
        move("down");
        break;

    case "ArrowDown":
    case "s":
    case "S":
        move("up");
        break;
}


});

startBtn.addEventListener("click",()=>{


if(!playing){
    startGame();
}else{
    endGame();
}


}),

renderBoard();
