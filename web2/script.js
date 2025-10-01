const msgBox = document.getElementById("messageBox");
const startBtn = document.getElementById("startBtn");
const startPartyBtn = document.getElementById("startParty");
const choiceBox = document.getElementById("choiceBox");
const yesConfess = document.getElementById("yesConfess");
const noConfess = document.getElementById("noConfess");
const partyScene = document.getElementById("partyScene");
const birthdayMusic = document.getElementById("birthdayMusic");
const applause = document.getElementById("applause");
const thanksParents = document.getElementById("thanksParents");
const contactBtn = document.getElementById("contactBtn");
const nextBtn = document.createElement("button");

nextBtn.id = "nextBtn";
nextBtn.textContent = "Tiếp theo ▶";
nextBtn.style.display = "none";
nextBtn.style.marginTop = "20px";
nextBtn.style.padding = "8px 20px";
nextBtn.style.fontSize = "1rem";
nextBtn.style.borderRadius = "10px";
nextBtn.style.cursor = "pointer";
nextBtn.style.background = "#ffcc00";
nextBtn.style.color = "#000";
msgBox.parentElement.appendChild(nextBtn);

// Sparkles
function createSparkles(count=120){
    for(let i=0;i<count;i++){
        const s = document.createElement('div');
        s.className='sparkle';
        s.style.top=Math.random()*100+'%';
        s.style.left=Math.random()*100+'%';
        s.style.width=s.style.height=(Math.random()*3+1)+'px';
        s.style.animationDuration=(Math.random()*3+2)+'s';
        document.body.appendChild(s);
    }
}
createSparkles();

// Typewriter
function typeWriter(text, element, done){
    let i=0;
    const speed=50;
    function typing(){
        if(i<text.length){
            element.textContent+=text.charAt(i);
            i++;
            setTimeout(typing,speed);
        }else{
            if(done) done();
        }
    }
    typing();
}

// Hiển thị tin nhắn theo list, có nút Next
function showMessages(messages, callback){
    let index = 0;

    function showNext(){
        if(index >= messages.length){
            nextBtn.style.display = "none";
            if(callback) callback();
            return;
        }

        msgBox.innerHTML = "";
        const bubble = document.createElement("div");
        bubble.className = "bubble sparkleBubble";
        msgBox.appendChild(bubble);

        typeWriter(messages[index], bubble, ()=>{
            createBubbleParticles(bubble);

            // Nếu là câu cuối cùng thì delay 10s
            if(index === messages.length - 1){
                nextBtn.style.display = "inline-block";
                // tự động nhấn Next sau 10s
                setTimeout(()=>{
                    if(nextBtn.style.display !== "none"){
                        nextBtn.click();
                    }
                }, 10000);
            } else {
                nextBtn.style.display = "inline-block";
            }
        });

        index++;
    }

    nextBtn.onclick = ()=>{
        nextBtn.style.display = "none";
        showNext();
    }

    showNext();
}

// Start party
startPartyBtn.addEventListener("click",()=>{
    startBtn.style.display="none";
    showMessages([
        "Mình tên là Nguyễn Văn An",
        "Mình sinh vào 01-10-2005",
        "Đầu tiên thì phải cảm ơn vì bạn đã ở đây với Mình",
        "Thật sự thì Mình rất xúc động",
        "Nếu bạn đã đến đây thì hẳn là bạn đã nhớ ngày sinh nhật của Mình đúng không?"
    ],()=>{
        choiceBox.style.display="flex";
    });
});

// Confess choice
yesConfess.addEventListener("click",()=>{
    choiceBox.style.display="none";
    showMessages([
        "Mình ấy hả, rất rất muốn mọi người nhớ đến Mình luôn.",
        "Chỉ là Mình không giỏi ăn nói, nhiều lúc không thể diễn đạt được cảm xúc của Mình.",
        "Nhưng hôm nay là sinh nhật Mình, nên Mình đã có thể cùng mọi người, ngồi đây mà tâm sự.",
        "Còn nhớ ngày nào, Mình vẫn còn là đứa trẻ ngây thơ.",
        "Nào ngờ thời gian lại nhanh đến vậy.",
        "Xin lỗi!!! Xin lỗi!!!",
        "Mình hơi hồi hộp nên nói hơi nhiều...",
        "Nhưng dù sao thì vẫn cảm ơn vì các bạn đã giành vài phút ra để nghe Mình nói.",
        "Hơi dài rồi nhỉ, vô tiệc nào!!!"
    ], ()=>{
        showPartyScene();
    });
});

noConfess.addEventListener("click",()=>{
    showMessages([
        "Hazzz tiếc ghê, phải chia tay rồi 😢",
        "Mình vẫn muốn bên bạn thêm chút nữa"
    ],()=>{
        choiceBox.style.display="flex";
    });
});

// Party scene
function showPartyScene(){
    partyScene.style.display="flex";
    birthdayMusic.volume=0.5;
    birthdayMusic.play();
    startConfetti();
    setTimeout(()=>{ applause.play(); }, 3500);
    setTimeout(()=>{ thanksParents.style.display="block"; }, 10000);

    // Hiển thị nút Liên Hệ sau 15s
    setTimeout(()=>{ contactBtn.style.display="block"; }, 15000);
}

// Confetti
function startConfetti(){
    const confettiContainer=document.getElementById("confettiContainer");
    const colors=["#ff0","#f0f","#0ff","#0f0","#f00"];
    setInterval(()=>{
        const confetti=document.createElement("div");
        confetti.style.position="absolute";
        confetti.style.width=confetti.style.height="8px";
        confetti.style.background=colors[Math.floor(Math.random()*colors.length)];
        confetti.style.left=Math.random()*100+'%';
        confetti.style.top="-10px";
        confetti.style.opacity=0.8;
        confetti.style.borderRadius="50%";
        confettiContainer.appendChild(confetti);
        let top=-10;
        const fall=setInterval(()=>{
            top+=4+Math.random()*2;
            confetti.style.top=top+'px';
            if(top>window.innerHeight){
                confettiContainer.removeChild(confetti);
                clearInterval(fall);
            }
        },16);
    },100);
}

// Bubble particles
function createBubbleParticles(bubble) {
    const particleCount = 10;
    const colors = ["#ff0","#f0f","#0ff","#0f0","#f00","#ff69b4"];
    for(let i=0;i<particleCount;i++){
        const p = document.createElement("div");
        p.style.position = "absolute";
        p.style.width = "5px";
        p.style.height = "5px";
        p.style.background = colors[Math.floor(Math.random()*colors.length)];
        p.style.borderRadius = "50%";
        p.style.top = bubble.offsetTop + "px";
        p.style.left = bubble.offsetLeft + bubble.offsetWidth/2 + "px";
        p.style.opacity = 1;
        document.body.appendChild(p);

        let dx = (Math.random()-0.5)*100;
        let dy = -Math.random()*100-50;
        let alpha = 1;
        const anim = setInterval(()=>{
            dy += 2;
            p.style.top = (p.offsetTop + dy/20) + "px";
            p.style.left = (p.offsetLeft + dx/50) + "px";
            alpha -= 0.02;
            p.style.opacity = alpha;
            if(alpha <= 0){
                clearInterval(anim);
                document.body.removeChild(p);
            }
        },16);
    }
}

// Nhạc nền
birthdayMusic.volume = 0.3;
birthdayMusic.loop = true;
birthdayMusic.play();

// Bubble rung nhẹ
function syncBubbleWithMusic(){
    const bubbles = document.querySelectorAll(".bubble.sparkleBubble");
    bubbles.forEach(bubble=>{
        let scale = 1 + Math.random()*0.05;
        bubble.style.transform = `scale(${scale})`;
    });
    requestAnimationFrame(syncBubbleWithMusic);
}
syncBubbleWithMusic();

// Flash màn hình nhấp nháy nhẹ
const flashScreen = document.createElement("div");
flashScreen.className = "flashScreen";
document.body.appendChild(flashScreen);

function flashBeat() {
    const colors = ["rgba(255,255,200,0.12)", "rgba(200,255,255,0.12)", "rgba(255,200,255,0.12)"];
    flashScreen.style.background = colors[Math.floor(Math.random()*colors.length)];
    setTimeout(()=>{ flashScreen.style.background = "rgba(0,0,0,0)"; }, 200);
}

birthdayMusic.addEventListener("play", ()=>{
    setInterval(flashBeat, 300);
});

// Nút Liên Hệ
contactBtn.addEventListener("click", ()=>{
    alert("À. Nếu muốn liên hệ với Mình thì add Facebook nhé :: Nguyễn Văn An 💖");
});
// === NHẠC LOFI NỀN ===
const lofiBg = new Audio("nen.wav"); // đặt file lofi.mp3 trong cùng thư mục
lofiBg.volume = 0.15;  // âm lượng nhẹ nhàng
lofiBg.loop = true;     // lặp vô hạn

// Chạy khi nhấn nút bắt đầu bữa tiệc
startPartyBtn.addEventListener("click", ()=>{
    lofiBg.play().catch(()=>{
        console.log("Nhạc nền bị chặn autoplay, cần click vào trang");
    });
});
