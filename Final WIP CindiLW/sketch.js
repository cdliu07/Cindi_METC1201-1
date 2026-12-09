
let stars = [];
let backgroundStars = [];
let smallStars = [];
let visited = [];

let page = "start";
let gameComplete = false;

let level = 1;
let colorIndex = 0;

let levelPositions = [];

let currentTime = 0;
let savedTime = 0;
let timer = 1000;
let wrongMessageTimer = 0;


let starColors = [
  [255, 255, 255],
  [185, 200, 255],
  [255, 201, 242],
  [255, 232, 163]
];

let bgMusic;

function preload() {
  bgMusic = loadSound('background.wav');
}

function setup() {
  createCanvas(800, 800);

  // background stars
  for (let i = 0; i < 100; i++) {
    backgroundStars.push(
      new Star(random(width), random(height), random(3, 7))
    );
  }

  // small background stars
  for (let i = 0; i < 35; i++) {
    let x = random(width);
    let y = random(height);

    smallStars.push({ x: x, y: y });
  }

  createLevelStars();
}


// Create stars for each level
function createLevelStars() {

  stars = [];
  visited = [];
  levelPositions = [];

  if (level == 1) {

    // Triangle
    levelPositions.push([200, 400]);
    levelPositions.push([400, 200]);
    levelPositions.push([600, 400]);

  }

  else if (level == 2) {

    // Diamond
    levelPositions.push([150, 400]);
    levelPositions.push([350, 200]);
    levelPositions.push([600, 400]);
    levelPositions.push([400, 600]);

  }

  else if (level == 3) {

    // Five-star constellation
    levelPositions.push([150, 300]);
    levelPositions.push([300, 150]);
    levelPositions.push([500, 150]);
    levelPositions.push([650, 350]);
    levelPositions.push([400, 600]);

  }

  // Create game stars
  for (let i = 0; i < levelPositions.length; i++) {

    let x = levelPositions[i][0];
    let y = levelPositions[i][1];

    let newStar = new Star(x, y, 24);

    newStar.isGameStar = true;

    stars.push(newStar);
  }
}


// Start playing
function startPlay() {

  page = "play";

  visited = [];
  gameComplete = false;

  savedTime = millis();
  wrongMessageTimer = 0;

  for (let i = 0; i < stars.length; i++) {
    stars[i].visited = false;
  }
}


function draw() {

  // START PAGE
  if (page == "start") {

    background(15, 22, 55);

    // Background stars
    for (let i = 0; i < backgroundStars.length; i++) {
      backgroundStars[i].display();
    }

    // Small stars
    for (let i = 0; i < smallStars.length; i++) {
      fill(255, 230, 180, 180);
      noStroke();
      ellipse(smallStars[i].x, smallStars[i].y, 3, 3);
    }

    // Decorative constellation
    stroke(255, 230, 180, 150);
    strokeWeight(2);

    line(280, 230, 370, 180);
    line(370, 180, 470, 230);
    line(470, 230, 530, 160);

    noStroke();

    fill(255, 230, 180);
    ellipse(280, 230, 12, 12);
    ellipse(370, 180, 16, 16);
    ellipse(470, 230, 12, 12);
    ellipse(530, 160, 10, 10);

    // Title
    fill(255, 240, 190);
    textAlign(CENTER);
    textSize(48);
    text("CONSTELLATION", 400, 350);

    fill(220, 225, 255);
    textSize(22);
    text("One-Line Challenge", 400, 395);

    // Start button
    fill(255, 230, 170, 45);
    rectMode(CENTER);
    rect(400, 510, 210, 75, 20);

    fill(255, 240, 190);
    rect(400, 510, 180, 55, 15);

    fill(35, 45, 85);
    textSize(22);
    text("START", 400, 518);

    rectMode(CORNER);
    textAlign(LEFT);
  }


  // PLAY PAGE
  if (page == "play") {

    background(35, 45, 85);

    // Background stars
    for (let i = 0; i < backgroundStars.length; i++) {
      backgroundStars[i].display();
    }

    // Small stars
    for (let i = 0; i < smallStars.length; i++) {
      fill(180, 190, 255, 120);
      noStroke();
      ellipse(smallStars[i].x, smallStars[i].y, 2, 2);
    }

    // Moon
    fill(255, 240, 190);
    noStroke();
    ellipse(650, 130, 100, 100);

    // Game stars
    for (let i = 0; i < stars.length; i++) {
      stars[i].display();
    }

    // Draw connected lines
    stroke(255);
    strokeWeight(3);

    for (let i = 0; i < visited.length - 1; i++) {

      line(
        visited[i].x,
        visited[i].y,
        visited[i + 1].x,
        visited[i + 1].y
      );
    }

    noStroke();

    // Game title
    fill(255);
    textAlign(CENTER);
    textSize(28);
    text("Constellation One-Line Challenge", 400, 55);

    textSize(20);
    text("Level " + level, 400, 95);

    // Target shape timer
    currentTime = millis();

    if (currentTime - savedTime < timer) {
      drawTargetShape(255);
    }

    // Instructions
    fill(255);
    textSize(16);

    if (currentTime - savedTime < timer) {
      text("Remember the shape!", 400, 745);
    } else {
      text("Connect the stars in order", 400, 745);
    }

    text("Press SPACE to change colors", 400, 775);

    // Wrong order message
    if (wrongMessageTimer > 0) {

      fill(255, 180, 180);
      textSize(20);
      text("Wrong order! Try again.", 400, 700);

      wrongMessageTimer = wrongMessageTimer - 1;
    }
  }


  // END PAGE
  if (page == "end") {

    background(35, 45, 85);

    // Background stars
    for (let i = 0; i < backgroundStars.length; i++) {
      backgroundStars[i].display();
    }

    // Display completed constellation
    stroke(255, 240, 190);
    strokeWeight(4);

    for (let i = 0; i < visited.length - 1; i++) {

      line(
        visited[i].x,
        visited[i].y,
        visited[i + 1].x,
        visited[i + 1].y
      );
    }

    noStroke();

    for (let i = 0; i < visited.length; i++) {

      fill(255, 240, 190);
      ellipse(visited[i].x, visited[i].y, 18, 18);
    }

    // End page text
    fill(255, 240, 190);
    textAlign(CENTER);
    textSize(40);

    if (level < 3) {

      text("Level Complete!", 400, 100);

      fill(255);
      textSize(22);
      text("You connected all the stars!", 400, 145);

      textSize(20);
      text("Your constellation", 400, 190);

      text("Click for Next Level", 400, 750);

    } else {

      text("Game Finished!", 400, 100);

      fill(255);
      textSize(22);
      text("You completed all 3 levels!", 400, 145);

      textSize(20);
      text("Your final constellation", 400, 190);

      text("Click to Play Again", 400, 750);
    }
  }

  textAlign(LEFT);
}


// DRAW TARGET SHAPE
function drawTargetShape(alpha) {

  // Target background
  fill(10, 18, 45, alpha);
  stroke(255, 240, 190, alpha);
  strokeWeight(1);

  rect(555, 570, 220, 145, 12);

  // Target title
  noStroke();
  fill(255, 240, 190, alpha);
  textAlign(CENTER);
  textSize(15);
  text("TARGET SHAPE", 665, 595);

  // Draw different shapes
  stroke(255, 240, 190, alpha);
  strokeWeight(2);

  if (level == 1) {

    // Triangle
    line(610, 690, 665, 620);
    line(665, 620, 720, 690);
    line(720, 690, 610, 690);

    noStroke();
    fill(255, 240, 190, alpha);

    ellipse(610, 690, 9, 9);
    ellipse(665, 620, 9, 9);
    ellipse(720, 690, 9, 9);
  }

  else if (level == 2) {

    // Diamond
    line(665, 615, 720, 650);
    line(720, 650, 665, 695);
    line(665, 695, 610, 650);
    line(610, 650, 665, 615);

    noStroke();
    fill(255, 240, 190, alpha);

    ellipse(665, 615, 9, 9);
    ellipse(720, 650, 9, 9);
    ellipse(665, 695, 9, 9);
    ellipse(610, 650, 9, 9);
  }

  else if (level == 3) {

    // Five-star shape
    line(610, 640, 640, 615);
    line(640, 615, 690, 615);
    line(690, 615, 720, 650);
    line(720, 650, 665, 695);

    noStroke();
    fill(255, 240, 190, alpha);

    ellipse(610, 640, 9, 9);
    ellipse(640, 615, 9, 9);
    ellipse(690, 615, 9, 9);
    ellipse(720, 650, 9, 9);
    ellipse(665, 695, 9, 9);
  }

  noStroke();
  textAlign(LEFT);
}


// MOUSE PRESSED
function mousePressed() {

  // Start page
  if (page == "start") {

    if (mouseX > 300 && mouseX < 500 &&
        mouseY > 465 && mouseY < 555) {

      startPlay();
      bgMusic.loop();
    }
  }


  // Play page
  else if (page == "play") {

    for (let i = 0; i < stars.length; i++) {

      let d = dist(
        mouseX,
        mouseY,
        stars[i].x,
        stars[i].y
      );

      if (d < 25 && stars[i].visited == false) {

        // Check correct order
        if (i == visited.length) {

          stars[i].visited = true;
          visited.push(stars[i]);

        } else {

          // Reset all stars
          for (let j = 0; j < stars.length; j++) {
            stars[j].visited = false;
          }

          visited = [];

          wrongMessageTimer = 70;
        }

        break;
      }
    }

    // Check if all stars are connected
    if (visited.length == stars.length) {

      gameComplete = true;
      page = "end";
    }
  }


  // End page
  else if (page == "end") {

    if (level < 3) {

      level = level + 1;

    } else {

      level = 1;
      colorIndex = 0;
    }

    createLevelStars();

    startPlay();
  }
}


// CHANGE STAR COLORS
function keyPressed() {

  if (key === " ") {

    colorIndex = (colorIndex + 1) % starColors.length;
  }
}


// STAR CLASS
class Star {

  constructor(tempX, tempY, tempSize) {

    this.x = tempX;
    this.y = tempY;
    this.size = tempSize;

    this.visited = false;
    this.isGameStar = false;
  }

  // Display star
  display() {

    let d = dist(mouseX, mouseY, this.x, this.y);

    if (this.isGameStar == true) {

      fill(
        starColors[colorIndex][0],
        starColors[colorIndex][1],
        starColors[colorIndex][2]
      );

      if (d < 80) {

        this.glow();

      } else {

        ellipse(this.x, this.y, this.size);
      }

    } else {

      fill(185, 200, 255, 100);
      ellipse(this.x, this.y, this.size);
    }
  }


  // Make star glow
  glow() {

    fill(255, 240, 190, 80);
    ellipse(this.x, this.y, this.size + 25);

    fill(255, 240, 190);
    ellipse(this.x, this.y, this.size);
  }
}