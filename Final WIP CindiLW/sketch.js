
let stars = [];
let backgroundStars = [];
let smallStars = [];
let visited = [];
let page = "start";
let gameComplete = false;

let level = 1;

let starColors = [
  [255, 255, 255],
  [185, 200, 255],
  [255, 201, 242],
  [255, 232, 163]
];

let colorIndex = 0;


function setup() {
  createCanvas(800, 800);

  // create background stars
  for (let i = 0; i < 100; i++) {
    backgroundStars.push(
      new Star(random(width), random(height), random(3, 7))
    );
  }

  // create small background stars
  for (let i = 0; i < 35; i++) {
    let x = random(width);
    let y = random(height);

    smallStars.push({ x: x, y: y });
  }

  createLevelStars();
}


// create stars for each level
function createLevelStars() {

  stars = [];
  visited = [];

  if (level == 1) {

    stars.push(new Star(200, 400, 24));
    stars.push(new Star(400, 200, 24));
    stars.push(new Star(600, 400, 24));

  }

  else if (level == 2) {

    stars.push(new Star(150, 400, 24));
    stars.push(new Star(350, 200, 24));
    stars.push(new Star(600, 350, 24));
    stars.push(new Star(400, 600, 24));

  }

  else if (level == 3) {

    stars.push(new Star(150, 300, 24));
    stars.push(new Star(300, 150, 24));
    stars.push(new Star(500, 150, 24));
    stars.push(new Star(650, 350, 24));
    stars.push(new Star(400, 600, 24));

  }

  // mark game stars
  for (let i = 0; i < stars.length; i++) {
    stars[i].isGameStar = true;
  }
}


function draw() {

  if (page == "start") {    
  background(15, 22, 55);

  // background stars
  for (let i = 0; i < backgroundStars.length; i++) {
    backgroundStars[i].display();
  }

  // small stars
  for (let i = 0; i < smallStars.length; i++) {
    fill(255, 230, 180, 180);
    noStroke();
    ellipse(smallStars[i].x, smallStars[i].y, 3, 3);
  }

  // decorative constellation lines
  stroke(255, 230, 180, 150);
  strokeWeight(2);

  line(280, 230, 370, 180);
  line(370, 180, 470, 230);
  line(470, 230, 530, 160);

  noStroke();

  // decorative constellation stars
  fill(255, 240, 190);
  ellipse(280, 230, 12, 12);
  ellipse(370, 180, 16, 16);
  ellipse(470, 230, 12, 12);
  ellipse(530, 160, 10, 10);

  // title
  fill(255, 240, 190);
  textAlign(CENTER);
  textSize(48);
  text("CONSTELLATION", 400, 350);

  fill(220, 225, 255);
  textSize(22);
  text("One-Line Challenge", 400, 395);

  // start button glow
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
  

  if (page == "play") {

    // display background
    background(35, 45, 85);

    for (let i = 0; i < backgroundStars.length; i++) {
      backgroundStars[i].display();
    }

    // display game stars
    for (let i = 0; i < stars.length; i++) {
      stars[i].display();
    }

    // display small stars
    for (let i = 0; i < smallStars.length; i++) {
      fill(180, 190, 255, 120);
      noStroke();
      ellipse(smallStars[i].x, smallStars[i].y, 2, 2);
    }

    // draw the moon
    fill(255, 240, 190);
    noStroke();
    ellipse(650, 130, 100, 100);

    // draw constellation lines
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

    // game title
    fill(255);
    textSize(28);
    textAlign(CENTER);
    text("Constellation One-Line Challenge", 400, 55);

    textSize(20);
    text("Level " + level, 400, 95);

    textSize(16);
    text("Click the stars to connect them", 400, 745);
    text("Press SPACE to change colors", 400, 775);
  }


  if (page == "end") {

    // end page
    background(35, 45, 85);

    fill(255, 240, 190);
    textSize(40);
    textAlign(CENTER);

    if (level < 3) {

      text("Level Complete!", 400, 320);

      fill(255);
      textSize(22);
      text("You connected all the stars!", 400, 380);

      textSize(20);
      text("Click for Next Level", 400, 470);

    } else {

      text("Game Finished!", 400, 320);

      fill(255);
      textSize(22);
      text("You completed all 3 levels!", 400, 380);

      textSize(20);
      text("Click to Play Again", 400, 470);
    }
  }

  textAlign(LEFT);
}


// click stars to connect them
function mousePressed() {

  // start page
  if (page == "start") {

    if (mouseX > 300 && mouseX < 500 &&
        mouseY > 465 && mouseY < 555) {

      page = "play";
    }
  }

  // play page
  else if (page == "play") {

    for (let i = 0; i < stars.length; i++) {

      let d = dist(mouseX, mouseY, stars[i].x, stars[i].y);

      if (d < 25) {

        // each star can only be clicked once
        if (stars[i].visited == false) {
          stars[i].visited = true;
          visited.push(stars[i]);
        }
      }
    }

    // check if all stars are connected
    if (visited.length == stars.length) {
      gameComplete = true;
      page = "end";
    }
  }

  // end page
  else if (page == "end") {

    if (level < 3) {

      // go to next level
      level = level + 1;

    } else {

      // restart the game
      level = 1;
      colorIndex = 0;
    }

    gameComplete = false;

    createLevelStars();

    page = "play";
  }
}


// change star colors
function keyPressed() {

  if (key === " ") {
    colorIndex = (colorIndex + 1) % starColors.length;
  }
}


// create the Star class
class Star {

  constructor(tempX, tempY, tempSize) {
    this.x = tempX;
    this.y = tempY;
    this.size = tempSize;
    this.visited = false;
    this.isGameStar = false;
  }

  // display the star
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

  // make the star glow
  glow() {

    fill(255, 240, 190, 80);
    ellipse(this.x, this.y, this.size + 25);

    fill(255, 240, 190);
    ellipse(this.x, this.y, this.size);
  }

}
