const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");

const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");


const blockHeight = 50;
const blockWidth = 50;

let highScore = localStorage.getItem("highScore") || 0;
highScoreElement.innerText = highScore;
let score = 0;
let time = `00-00`;



const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let timerIntervalId = null;
let intervalId = null;
let food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)}


const blocks = [];// array used to score all blocks or grids
let snake =[
    {
        x:1, y:3
    }
];

let direction ;


/*for(let i = 0; i< rows * cols; i++)
{
    const block = document.createElement('div');
    block.classList.add("block");
    board.appendChild(block);
}*/

for(let row = 0; row< rows; row++){
    for(let col = 0; col < cols; col++){
    const block = document.createElement('div');
    block.classList.add("block");
    board.appendChild(block);
   // block.innerText = `${row}-${col}`
    blocks[`${row}-${col}`] = block;

    }
}

function render() {
  let head = { ...snake[0] }; // ✅ SAFE
  //food
  blocks[`${food.x}-${food.y}`].classList.add("food")

  

  if (direction === "left") head.y--;
  else if (direction === "right") head.y++;
  else if (direction === "up") head.x--;
  else if (direction === "down") head.x++;

// wall collision logic
  if(head.x < 0 || head.x >= rows || head.y <0 || head.y >= cols) {
    //alert("Game is Over");
    clearInterval(intervalId)

    modal.style.display = "flex";
    startGameModal.style.display ="none";
    gameOverModal.style.display ="flex";
    return;
  }

  // self collision logic
  const selfHit = snake.some(
    segment => segment.x === head.x && segment.y === head.y
  );

  if (selfHit) {
    clearInterval(intervalId);
    clearInterval(timerIntervalId);

    modal.style.display = "flex";
    startGameModal.style.display = "none";
    gameOverModal.style.display = "flex";
    return;
  }


  // food - consume logic
    if(head.x == food.x && head.y == food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove("food")
        food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)}
        snake.unshift(head)

        score += 10;
        scoreElement.innerText = score;

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore);
      highScoreElement.innerText = highScore;
    }

    }
  snake.forEach(segment => {
    const block = blocks[`${segment.x}-${segment.y}`];
    if (block) block.classList.remove("fill");
  });

  snake.unshift(head);
  snake.pop();

  snake.forEach(segment => {
    const block = blocks[`${segment.x}-${segment.y}`];
    if (block) {
      block.classList.add("fill");
    }
  });
}


startButton.addEventListener("click",() => {
  modal.style.display = "none";
  intervalId = setInterval(() => {render() }, 300)
  timerIntervalId = setInterval(() => {

    // destructuring
    let [min,sec] =time.split("-").map(Number);
    
    if(sec == 59){
      min+=1;
      sec = 0;
    }
    else {
      sec += 1;
    }

    time = `${min}-${sec}`
    timeElement.innerText = time

  }, 1000 )
})

restartButton.addEventListener("click",restartGame)

function restartGame() {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
  });

    score = 0;
    time = `00-00`;

    scoreElement.innerText = score;
    timeElement.innerText = time;
    highScoreElement.innerText = highScore;

    modal.style.display ="none"
    direction ="down";


    snake = [{x:1, y: 3} ]
    food = food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)}
    intervalId = setInterval(() => {render() }, 300)
    




}

//funvtion for timer 



window.addEventListener("keydown", (event) => {
  if (event.key == "ArrowUp") {
    direction = "up"
  } else if(event.key == "ArrowLeft") {
    direction ="left"
   } else if(event.key == "ArrowDown") {
    direction = "down"
   } else if(event.key == "ArrowRight") {
    direction = "right"
   }

});

