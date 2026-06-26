const board = document.querySelector(".board");
const startBtn = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGameModal= document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartBtn = document.querySelector(".btn-restart");

const highScoreElement=document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

const blockHeight = 50;
const blockWidth = 50;

// Jab mein phli baar khelnga to highScore ki value undefined rhti hai 
let highScore = localStorage.getItem("highScore") || 0 ;
let score = 0;
let time = `00-00`;

highScoreElement.textContent = highScore;


const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;

let food = { x: Math.floor(Math.random() * rows) , y: Math.floor(Math.random() * cols) };  // This will store the position of food in the board randomly.

const blocks = [];  // This will store all the blocks in the board

//First object of snake is conidered as head of snake and last object is considered as tail of snake
let snake = [    
    {
        x:1,
        y:3,
    }, 
];

let direction = 'right';

// First creating no of blocks in the board and then we will use these blocks to create snake and food
for(let row=0; row<rows; row++){
    for(let col=0; col<cols; col++){
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block); 
        // block.textContent = `${row}-${col}`;  // This will help us to identify the block in which row and column it is present

        blocks[`${row}-${col}`] = block;  // Storing the block in the blocks array with key as row-col and value as the block itself
}}

// This fxn is to select snake and highlight the block of snake 
function render(){

    let head = null;
    // food 
    blocks[`${food.x}-${food.y}`].classList.add("food");

    if(direction === 'left'){
        head = {x : snake[0].x, y : snake[0].y - 1};
    }else if(direction === 'right'){
        head = {x : snake[0].x, y : snake[0].y + 1};
    }else if(direction === 'up'){
        head = {x : snake[0].x - 1, y : snake[0].y};
    }else if(direction === 'down'){
        head = {x : snake[0].x + 1, y : snake[0].y};
    }

    // Wall Collision Logic 
    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y>=cols){
        clearInterval(intervalId);
        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
        return;
    }

    // Food Consume logic 
    if(head.x === food.x && head.y === food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = { x: Math.floor(Math.random() * rows) , y: Math.floor(Math.random() * cols) }; 
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head);

        // Scores logic 
        score += 1;
        scoreElement.textContent = score;

        if(score > highScore){
            highScore = score;
            localStorage.setItem("highScore",highScore.toString());
        }
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    snake.unshift(head);  // Adding new head to the snake
    snake.pop();
    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });
};

startBtn.addEventListener("click", () => {
    modal.style.display = "none";
    intervalId = setInterval(() => {render()}, 300);

    // Timer Logic 
    timerIntervalId = setInterval(() => {
        // Destructuring 
        let[min,sec] = time.split("-").map(Number);

        if(sec === 59){
            min += 1;
            sec = 0;
        }else{
            sec += 1; 
        }
        time = `${min}-${sec}`;
        timeElement.textContent = time;
    },1000);
})

restartBtn.addEventListener("click", restartGame);

// Restart Game Logic 
function restartGame(){
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    score = 0;
    time = `00-00`;
    scoreElement.textContent = score;
    timeElement.textContent = time;
    highScoreElement.textContent = highScore;

    modal.style.display = "none";
    direction = "down"
    snake =  [ {x:1, y:3} ];
    food = { x: Math.floor(Math.random() * rows) , y: Math.floor(Math.random() * cols) };
    intervalId = setInterval(() => {render()}, 300); 
}


// Setting direction dynamically using arrow keys 
addEventListener("keydown",(evt) => {
    if(evt.key === "ArrowUp") direction = "up";
    else if(evt.key === "ArrowDown") direction = "down";
    else if(evt.key === "ArrowLeft") direction = "left";
    else if(evt.key === "ArrowRight") direction = "right";
});

