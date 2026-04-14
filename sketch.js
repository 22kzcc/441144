let coverImg, pageImg, gameImg, radarImg, colorImg, seaImg; 
let page = 0; 
let totalPages = 3; 
let flipAnim = 1; 
let flashAlpha = 0; 
let particles = []; // 背景氛圍粒子

function preload() {
  // 請確保檔名與資料夾中的檔案完全一致
  coverImg = loadImage('book.jpg');
  pageImg = loadImage('book2.jpg');
  gameImg = loadImage('急急棒.gif'); 
  radarImg = loadImage('雷達.png');
  colorImg = loadImage('彩色.png');
  seaImg = loadImage('水草.png');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  imageMode(CENTER);
  
  // 初始化粒子
  for (let i = 0; i < 50; i++) {
    particles.push({
      x: random(width),
      y: random(height),
      size: random(2, 4),
      speed: random(0.2, 0.4)
    });
  }
}

function draw() {
  // 1. 漸層背景
  drawGradientBackground();
  
  // 2. 緩慢飄動粒子
  drawParticles();

  // 翻頁動畫邏輯
  flipAnim = lerp(flipAnim, 1, 0.15);

  push();
  translate(width / 2, height / 2);
  
  // 換頁時稍微縮放，立體感
  let s = map(flipAnim, 0, 1, 0.9, 1);
  scale(s);

  if (page === 0) {
    drawCoverPage();
  } else {
    drawInnerContent(page);
  }
  pop();

  drawUI();

  // 閃白特效
  if (flashAlpha > 0) {
    fill(255, 255, 255, flashAlpha);
    noStroke();
    rect(0, 0, width, height);
    flashAlpha -= 15;
  }
}

// 輔助：漸層背景
function drawGradientBackground() {
  noStroke();
  for (let i = 0; i < height; i += 2) {
    let inter = map(i, 0, height, 0, 1);
    let c = lerpColor(color(248, 250, 252), color(225, 230, 240), inter);
    fill(c);
    rect(0, i, width, 2);
  }
}

// 輔助：粒子氛圍
function drawParticles() {
  fill(255, 120);
  noStroke();
  for (let p of particles) {
    ellipse(p.x, p.y, p.size);
    p.y -= p.speed; 
    if (p.y < 0) p.y = height;
  }
}

function drawCoverPage() {
  let h = height * 0.8;
  let w = h * (coverImg.width / coverImg.height);
  
  push();
  scale(flipAnim, 1);
  
  // --- 修改重點: 書本落下陰影 (更靠近圖片) ---
  fill(0, 25); // 調淡顏色，更精緻
  // 原本是 (10, 10)，現在改為 (5, 5)
  rect(5, 5, w, h, 8); 
  
  image(coverImg, 0, 0, w, h);
  
  // 封面強化 (加大橢圓底)
  fill(255, 255, 255, 230); 
  noStroke();
  ellipse(0, 0, w * 0.85, 140); 
  
  fill(50);
  textStyle(BOLD);
  textSize(width * 0.038);
  text("大一下作品集", 0, -5);
  
  textStyle(NORMAL);
  textSize(18);
  fill(100);
  text("START READING", 0, h/2 - 100);
  
  drawTinyPageNum(0, h, "cover");
  pop();
}

function drawInnerContent(index) {
  let h = height * 0.9;
  let w = h * (pageImg.width / pageImg.height);
  
  push();
  scale(flipAnim, 1);
  
  // --- 修改重點: 書本落下陰影 (更靠近圖片) ---
  fill(0, 25);
  // 原本是 (15, 15)，現在改為 (8, 8)
  rect(8, 8, w, h, 8); 
  
  image(pageImg, 0, 0, w, h);
  
  // --- 修改重點: 書脊中縫陰影 (更細線條) ---
  fill(0, 30);
  // 中間一條薄薄的黑色漸層，模擬書脊
  rect(-2, -h/2, 4, h); 
  
  let leftX = -w * 0.25;
  let rightX = w * 0.25;

  if (index === 1) {
    drawWork(leftX, h, w, "軟綿綿急急棒", gameImg, "https://22kzcc.github.io/4147301180407/");
    drawWork(rightX, h, w, "雷達作品", radarImg, "https://22kzcc.github.io/040730118/");
  } else if (index === 2) {
    drawWork(leftX, h, w, "彩色作品", colorImg, "https://22kzcc.github.io/041403/");
    drawWork(rightX, h, w, "水草作品", seaImg, "https://22kzcc.github.io/sea/");
  }
  
  drawTinyPageNum(leftX, h, index * 2 - 1);
  drawTinyPageNum(rightX, h, index * 2);
  pop();
}

function drawWork(px, h, w, title, img, url) {
  noStroke();
  fill(60);
  textSize(width * 0.016);
  textStyle(BOLD);
  text(title, px, -h * 0.22);
  
  let maxW = w * 0.4; 
  let maxH = h * 0.45; 
  let scaleRatio = min(maxW / img.width, maxH / img.height);
  let imgW = img.width * scaleRatio;
  let imgH = img.height * scaleRatio;
  
  // 圖片微陰影
  fill(0, 15);
  rect(px + 4, -20 + 4, imgW, imgH, 3);
  image(img, px, -20, imgW, imgH);

  fill(0, 102, 204);
  textStyle(NORMAL);
  textSize(15);
  text("GO PLAY ➔", px, imgH/2 + 25);
}

function drawTinyPageNum(px, h, num) {
  fill(80);
  textSize(22); // 加大頁碼
  textStyle(BOLD);
  let label = (num === "cover") ? "✨" : "P. " + num;
  text(label, px, h/2 - 60); // 高位置
  textStyle(NORMAL);
}

function drawUI() {
  fill(100);
  noStroke();
  textSize(14);
  textAlign(LEFT);
  if (page > 0) text("PREV", 40, height - 40);
  textAlign(RIGHT);
  if (page < totalPages) text("NEXT", width - 40, height - 40);
  textAlign(CENTER);
}

function mousePressed() {
  if (page >= 1) {
    let h = height * 0.9;
    let w = h * (pageImg.width / pageImg.height);
    if (page === 1) {
       if (dist(mouseX, mouseY, width/2 - w*0.25, height/2 + 80) < 100) window.open("https://22kzcc.github.io/4147301180407/");
       if (dist(mouseX, mouseY, width/2 + w*0.25, height/2 + 80) < 100) window.open("https://22kzcc.github.io/040730118/");
    }
    if (page === 2) {
       if (dist(mouseX, mouseY, width/2 - w*0.25, height/2 + 80) < 100) window.open("https://22kzcc.github.io/041403/");
       if (dist(mouseX, mouseY, width/2 + w*0.25, height/2 + 80) < 100) window.open("https://22kzcc.github.io/sea/");
    }
  }

  let oldPage = page;
  if (mouseX > width * 0.6 && page < totalPages) page++;
  else if (mouseX < width * 0.4 && page > 0) page--;

  if (oldPage !== page) {
    flipAnim = 0;
    flashAlpha = 150;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}