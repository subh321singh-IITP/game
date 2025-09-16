
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const canvasSize = 400;
const gridSize = 20;
const gridCount = canvasSize / gridSize;

let snake = [{ x: 10 * gridSize, y: 10 * gridSize }];
let food = { x: 0, y: 0 };
let dx = gridSize;
let dy = 0;
let score = 0;
let gameEnded = false;

function drawSnakePart(snakePart) {
    ctx.fillStyle = 'lightgreen';
    ctx.strokeStyle = 'darkgreen';
    ctx.fillRect(snakePart.x, snakePart.y, gridSize, gridSize);
    ctx.strokeRect(snakePart.x, snakePart.y, gridSize, gridSize);
}

function drawSnake() {
    snake.forEach(drawSnakePart);
}

function drawFood() {
    ctx.fillStyle = 'red';
    ctx.strokeStyle = 'darkred';
    ctx.fillRect(food.x, food.y, gridSize, gridSize);
    ctx.strokeRect(food.x, food.y, gridSize, gridSize);
}

function generateFood() {
    function randomGridCoordinate() {
        return Math.floor(Math.random() * gridCount) * gridSize;
    }

    food.x = randomGridCoordinate();
    food.y = randomGridCoordinate();

    // Ensure food does not appear on the snake
    snake.forEach(function isFoodOnSnake(part) {
        const foodIsOnSnake = part.x == food.x && part.y == food.y;
        if (foodIsOnSnake) {
            generateFood(); // Regenerate if on snake
        }
    });
}

function moveSnake() {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    const hasEatenFood = head.x === food.x && head.y === food.y;
    if (hasEatenFood) {
        score += 10;
        generateFood();
    } else {
        snake.pop(); // Remove tail if not eaten
    }
}

function checkCollision() {
    const head = snake[0];

    // Check collision with walls
    const hitLeftWall = head.x < 0;
    const hitRightWall = head.x >= canvasSize;
    const hitTopWall = head.y < 0;
    const hitBottomWall = head.y >= canvasSize;

    // Check collision with itself
    let hitSelf = false;
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            hitSelf = true;
            break;
        }
    }

    return hitLeftWall || hitRightWall || hitTopWall || hitBottomWall || hitSelf;
}

function gameLoop() {
    if (gameEnded) {
        return;
    }

    setTimeout(function onTick() {
        ctx.clearRect(0, 0, canvasSize, canvasSize); // Clear canvas
        drawFood();
        moveSnake();

        if (checkCollision()) {
            gameEnded = true;
            alert('Game Over! Your score: ' + score);
            return;
        }

        drawSnake();
        document.getElementById('score').innerText = 'Score: ' + score;
        // document.getElementById('score').innerText = 'Score: ' + score;

        gameLoop(); // Call game loop again
    }, 100); // Game speed in milliseconds
}

// Handle keyboard input
document.addEventListener('keydown', changeDirection);

function changeDirection(event) {
    const LEFT_KEY = 37;
    const RIGHT_KEY = 39;
    const UP_KEY = 38;
    const DOWN_KEY = 40;

    const keyPressed = event.keyCode;

    const goingUp = dy === -gridSize;
    const goingDown = dy === gridSize;
    const goingLeft = dx === -gridSize;
    const goingRight = dx === gridSize;

    if (keyPressed === LEFT_KEY && !goingRight) {
        dx = -gridSize;
        dy = 0;
    }

    if (keyPressed === UP_KEY && !goingDown) {
        dx = 0;
        dy = -gridSize;
    }

    if (keyPressed === RIGHT_KEY && !goingLeft) {
        dx = gridSize;
        dy = 0;
    }

    if (keyPressed === DOWN_KEY && !goingUp) {
        dx = 0;
        dy = gridSize;
    }
}

// Start the game
generateFood(); // Initial food placement
gameLoop();
