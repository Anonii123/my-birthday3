const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const msgBox = document.getElementById("messageBox");
const buttons = document.querySelector(".buttons");

let noCount = 0;

// nhạc nền lofi
const bgMusic = new Audio("bg-music.wav");
bgMusic.volume = 0.2; 
bgMusic.loop = true;

// Hàm gõ chữ
function typeWriter(text, element, done) {
  let i = 0;
  const speed = 45;
  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    } else {
      if (done) done();
    }
  }
  typing();
}

// Hiện nhiều đoạn hội thoại
function showMessages(messages, callback) {
  msgBox.innerHTML = "";
  msgBox.classList.add("show");

  messages.forEach((text, index) => {
    setTimeout(() => {
      msgBox.innerHTML = "";
      const bubble = document.createElement("div");
      bubble.className = "bubble shake";
      msgBox.appendChild(bubble);

      typeWriter(text, bubble, () => {
        if (index === messages.length - 1 && callback) {
          setTimeout(callback, 1500);
        }
      });
    }, index * 4000);
  });
}

// --- Nút "Có" ---
yesBtn.addEventListener("click", () => {
  bgMusic.play(); 
  buttons.style.display = "none";
  showMessages(
    [
      "Vậy là tôi cũng rất quan trọng với bạn nhỉ?",
      "Cảm ơn nhiều nhóooo 💖"
    ],
    () => {
      msgBox.innerHTML = "";
      const bubble = document.createElement("div");
      bubble.className = "bubble shake";
      msgBox.appendChild(bubble);

      typeWriter("Tiếp theo chúng ta sẽ đi tới nơi tổ chức nhé 🎉", bubble, () => {
        const nextBtn = document.createElement("button");
        nextBtn.textContent = "Được thôi";
        nextBtn.style.marginTop = "15px";
        nextBtn.style.padding = "10px 20px";
        nextBtn.style.borderRadius = "10px";
        nextBtn.style.border = "none";
        nextBtn.style.backgroundColor = "#7d2387ff";
        nextBtn.style.color = "#fff";
        nextBtn.style.cursor = "pointer";
        nextBtn.addEventListener("click", () => {
          window.location.href = "web2/web2.html";
        });
        msgBox.appendChild(nextBtn);
      });
    }
  );
});

// --- Nút "Không" ---
noBtn.addEventListener("click", () => {
  bgMusic.play();
  buttons.style.display = "none";

  if (noCount === 0) {
    showMessages(
      [
        "Huhu, buồn vậy 😢 Tôi cũng rất muốn được nhớ đến mà...",
        "Lại lần nữa đi nào 🙏"
      ],
      () => {
        msgBox.innerHTML = `
          <div class="buttons">
            <button id="yesAgain">Có</button> 
            <button id="noAgain">Không</button>
          </div>
        `;
        addAgainEvents();
      }
    );
  } else {
    showMessages(
      [
        "Hazzz... tôi buồn lắm đấy 😞",
        "Hôm nay là sinh nhật tôi mà 🎂",
        "Thôi không sao, dù bạn có nhớ không thì cảm ơn vì đã ở đây 💖",
        "Hãy đi thôi nào 👉"
      ],
      () => {
        // chờ 10s rồi chuyển web2
        setTimeout(() => {
          window.location.href = "web2/web2.html";
        }, 10000);
      }
    );
  }
  noCount++;
});

// Sự kiện lần chọn lại
function addAgainEvents() {
  document.getElementById("yesAgain").addEventListener("click", () => {
    showMessages(
      [
        "Vậy là tôi cũng rất quan trọng với bạn nhỉ?",
        "Cảm ơn nhiều nhóooo 💖"
      ],
      () => {
        const nextBtn = document.createElement("button");
        nextBtn.textContent = "Được thôi";
        nextBtn.style.marginTop = "15px";
        nextBtn.style.padding = "10px 20px";
        nextBtn.style.borderRadius = "10px";
        nextBtn.style.border = "none";
        nextBtn.style.backgroundColor = "#7d2387ff";
        nextBtn.style.color = "#fff";
        nextBtn.style.cursor = "pointer";
        nextBtn.addEventListener("click", () => {
          window.location.href = "web2/web2.html";
        });
        msgBox.appendChild(nextBtn);
      }
    );
  });

  document.getElementById("noAgain").addEventListener("click", () => {
    showMessages(
      [
        "Hazzz... tôi buồn lắm đấy 😞",
        "Hôm nay là sinh nhật tôi mà 🎂",
        "Thôi không sao...",
        "Dù bạn có nhớ hay không thì",
        "Cảm ơn vì đã ở đây 💖",
        "Hãy đi thôi nào 👉"
      ],
      () => {
        setTimeout(() => {
          window.location.href = "web2/web2.html";
        }, 10000);
      }
    );
  });
}

// particlesJS giữ nguyên
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 70, "density": { "enable": true, "value_area": 800 } },
    "color": { "value": ["#ff6f61","#6c63ff","#ffd166"] },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.6, "random": false },
    "size": { "value": 4, "random": true },
    "line_linked": { "enable": true, "distance": 140, "color": "#bbbbbb", "opacity": 0.15, "width": 1 },
    "move": { "enable": true, "speed": 2, "direction": "none", "out_mode": "out" }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" } },
    "modes": { "grab": { "distance": 160, "line_linked": { "opacity": 0.8 } }, "push": { "particles_nb": 4 } }
  },
  "retina_detect": true
});
