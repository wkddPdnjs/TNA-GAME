const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let poops = Array.from({ length: 5 }, createPoop);
let blueBalls = Array.from({ length: 10 }, createBlueBall);


const player = {
  x: canvas.width / 2 - 30,
  y: canvas.height - 75,
  width: 60,
  height: 70,
  speed: 5,
};

function createPoop() {
    return {
        x: Math.random() * (canvas.width - 30),
        y: -Math.random() * 300,
        width: 30,
        height:30,
        speed: 8
    };
}

function createBlueBall() {
    return {
        x: Math.random() * (canvas.width - 20),
        y: - Math.random() * 300,
        width: 30,
        height: 30,
        speed: 6
    }
;}

let leftPressed = false;
let rightPressed = false;
let isGameOver = false;
let score = 0;

// 키 이벤트
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") leftPressed = true;
  if (e.key === "ArrowRight") rightPressed = true;
});

document.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft") leftPressed = false;
  if (e.key === "ArrowRight") rightPressed = false;
});

function update() {
    if (leftPressed) player.x -= player.speed;
    if (rightPressed) player.x += player.speed;

    // 벽 밖으로 못 나가게
    player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));


    // 똥 움직이기 & 충돌 확인
    poops.forEach(poop => {
        poop.y += poop.speed;

        // 똥과 충돌하면 게임오버
        if (
            poop.x < player.x + player.width &&
            poop.x + poop.width > player.x &&
            poop.y < player.y + player.height &&
            poop.y + poop.height > player.y
        ) {
            isGameOver = true;
        }

        // 똥이 아래로 사라지면 재배치
        if (poop.y > canvas.height) {
            Object.assign(poop, createPoop());
        }
    })

    // 파란공 움직이기 & 충돌 확인 
    blueBalls.forEach(ball => {
        ball.y += ball.speed;

        // 파란공과 닿으면 점수 +10
        if (
            ball.x < player.x + player.width &&
            ball.x + ball.width > player.x &&
            ball.y < player.y + player.height &&
            ball.y + ball.height > player.y
        ) {
            score += 10;
            Object.assign(ball, createBlueBall()); // 리셋
        }

        if(ball.y > canvas.height) {
            Object.assign(ball, createBlueBall());
        }
    });
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 플레이어
    ctx.drawImage(
        playerImg,
        player.x,
        player.y,
        player.width,
        player.height
    );

    // 똥들 그리기
    poops.forEach(poop => {
        ctx.fillStyle = "brown";
        ctx.beginPath();
        ctx.arc(
            poop.x + poop.width / 2,
            poop.y + poop.height / 2,
            poop.width / 2,
            0,
            Math.PI * 2
        );
        ctx.fill();
    });

    // 파란공들 그리기
    blueBalls.forEach(ball => {
        ctx.drawImage(
            blueBallImg,
            ball.x,
            ball.y,
            ball.width,
            ball.height
        );
    })

    // 점수 표시
    ctx.fillStyle = "#333";
    ctx.font = "20px sans-serif";
    ctx.fillText(`점수: ${score}`, canvas.width - 110, 30);
    }

    function gameLoop() {
    if (isGameOver) {
        ctx.fillStyle = "red";
        ctx.font = "40px sans-serif";
        ctx.fillText("게임 오버!", 100, canvas.height / 2);
        ctx.font = "20px sans-serif";
        ctx.fillText(`최종 점수: ${score}`, 130, canvas.height / 2 + 40);
        return;
    }

    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();


