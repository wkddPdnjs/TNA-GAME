const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
    start_page.style.display = "none";  
    canvas.style.display = "block";     
    game_page.style.display = "block";     
    gameLoop();                            
});

// 플레이어 설정
const player = {
    x: canvas.width / 2 - 30,
    y: canvas.height - 105,
    width: 80,
    height: 100,
    speed: 15,
};

let targetX = player.x; // 터치
let leftPressed = false;
let rightPressed = false;
let isGameOver = false;
let score = 0;

// 이미지 로드
const playerImg = new Image();
playerImg.src = "assets/jj.png";

const blueBallImg = new Image();
blueBallImg.src = "assets/hao1.png";

// const spr_ddong = new Image();
// spr_ddong.src = "assets/hao2.png";

// 장애물/아이템 생성 함수
function createPoop() {
    return {
        x: Math.random() * (canvas.width - 30),
        y: -Math.random() * 300,
        width: 40,
        height: 40,
        speed: 8
    };
}

function createBlueBall() {
    return {
        x: Math.random() * (canvas.width - 20),
        y: - Math.random() * 300,
        width: 40,
        height: 40,
        speed: 6
    }
;}

// 초기 생성
let poops = Array.from({ length: 5 }, createPoop);
let blueBalls = Array.from({ length: 10 }, createBlueBall);

// 키보드 이벤트
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") leftPressed = true;
    if (e.key === "ArrowRight") rightPressed = true;
});
  
document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft") leftPressed = false;
    if (e.key === "ArrowRight") rightPressed = false;
});

// 터치 이벤트 (모바일)
canvas.addEventListener('touchstart', handleTouch);
canvas.addEventListener('touchmove', handleTouch);

function handleTouch(e) {
    e.preventDefault(); // 모바일 스크롤 방지
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const touchX = touch.clientX - rect.left;
    targetX = touchX - player.width / 2;  // 플레이어 중심 정렬
    targetX = Math.max(0, Math.min(canvas.width - player.width, targetX)); // 캔버스 밖으로 안 벗어나게 제한
}

function update() {
    // PC 키 입력 처리
    if (leftPressed) targetX = player.x - player.speed;
    if (rightPressed) targetX = player.x + player.speed;

    // 부드럽게 이동
    player.x += (targetX - player.x) * 0.2;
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

        if (poop.y > canvas.height) { // 똥 재배치
            Object.assign(poop, createPoop());
        }
    });

    // 파란공 움직이기 & 충돌 확인 
    blueBalls.forEach(ball => {
        ball.y += ball.speed;
        
        if (
            ball.x < player.x + player.width &&
            ball.x + ball.width > player.x &&
            ball.y < player.y + player.height &&
            ball.y + ball.height > player.y
        ) {
            score += 10; // 파란공과 닿으면 점수 +10
            Object.assign(ball, createBlueBall()); // 리셋
        }

        if(ball.y > canvas.height) { // 파란공 재배치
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

    // 똥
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

    // 파란공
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
    ctx.fillStyle = "#fff";
    ctx.font = "20px pretendard";
    ctx.fillText(`score: ${score}`, canvas.width - 100, 30);
}

function gameLoop() {
    if (isGameOver) {

        end_game.style.display = "block";  

        ctx.font = "3.562rem pretendard";
        ctx.fillStyle = "#000";
        ctx.textAlign = "center"; 
        ctx.textBaseline = "middle"; 
        document.getElementById("score-text").innerText = `${score}점`;
        return;
    }

    update();
    draw();
    requestAnimationFrame(gameLoop);
}



// resizeCanvas();
// window.addEventListener('resize', resizeCanvas);
// gameLoop();


// function resizeCanvas() {
//     const dpr = window.devicePixelRatio || 1;
//     const cssWidth = window.innerWidth;
//     const cssHeight = window.innerHeight;

//     canvas.style.width = cssWidth + 'px';
//     canvas.style.height = cssHeight + 'px';

//     canvas.width = cssWidth * dpr;
//     canvas.height = cssHeight * dpr;

//     ctx.setTransform(1, 0, 0, 1, 0, 0); // 이전 스케일 초기화
//     ctx.scale(dpr, dpr);
// }


const input = document.getElementById('1st_score');
    const savedText = document.getElementById('savedText');

    // 페이지 로드 시 저장된 값 불러오기
    const savedValue = localStorage.getItem('myValue');
    if (savedValue) {
      input.value = savedValue;       // input에 값 유지
      savedText.textContent = savedValue;
    }

    // 입력할 때마다 자동 저장
    input.addEventListener('input', () => {
      const value = input.value.trim();
      localStorage.setItem('myValue', value);
      savedText.textContent = value;
    });