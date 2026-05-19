let capture;
let posenet;
let singlePose, skeleton;
let status = "Loading...";
let actor_img;
let flower, rose;

// 0 = krishna, 1 = flower, 2 = rose
let mode = 0;
function createRain() {
    const rainContainer = document.querySelector('.rain');

    for (let i = 0; i < 100; i++) {
        let drop = document.createElement('div');
        drop.classList.add('drop');

        drop.style.left = Math.random() * 100 + 'vw';
        drop.style.animationDuration = (Math.random() * 2 + 3) + 's';
        drop.style.opacity = Math.random();

        rainContainer.appendChild(drop);
    }
}


function setup() {
    createCanvas(800, 600);

    capture = createCapture(VIDEO);
    capture.size(800, 600);
    capture.hide();

    posenet = ml5.poseNet(capture, modelLoaded);
    posenet.on('pose', receivedPoses);

    actor_img = loadImage('krishna.png');
    flower = loadImage('flower.webp');
    rose = loadImage('rose.jpg');

    createRain(); 
}

function createRain() {
    const rainContainer = document.querySelector('.rain');

    for (let i = 0; i < 80; i++) {
        let drop = document.createElement('div');
        drop.classList.add('drop');

        drop.style.left = Math.random() * 100 + 'vw';
        drop.style.animationDuration = (Math.random() * 2 + 3) + 's';
        drop.style.opacity = Math.random();

        rainContainer.appendChild(drop);
    }
}

function modelLoaded() {
    status = "Model Loaded ✅";
}

function receivedPoses(poses) {
    if (poses.length > 0) {
        singlePose = poses[0].pose;
        skeleton = poses[0].skeleton;
    }
}

function mousePressed() {
    mode = (mode + 1) % 14; // now 6 modes
}
function keyPressed() {
    if (key === 's' || key === 'S') {
        saveCanvas('mySnap', 'png');
    }
}
function draw() {
    clear(); // shows CSS background

    // 🎥 Mirror camera (correct way)
    push();
    translate(width, 0);
    scale(-1, 1);
    image(capture, 0, 0, 800, 600);
    pop();

    // UI text
    fill(255);
    textSize(18);
    text(status, 10, 25);

   let modeText = [
    "Normal 🙂",
    "Snap 😎",
    "Krishna ✨",
    "Flower 🌸",
    "Rose 🌹",
    "Rainbow 🌈",
    "Crown 👑",
    "Butterflies 🦋",
    "Particles ✨",
    "Devil 😈",
    "Cat 🐱",
    "Dog 🐶",
    "Mask 🎭",
    "Beauty 💄"
];
    text("Mode: " + modeText[mode], 10, 50);

    if (singlePose) {

        let noseX = width - singlePose.nose.x; // mirror fix
        let noseY = singlePose.nose.y;

        let leftEyeX = width - singlePose.leftEye.x;
        let rightEyeX = width - singlePose.rightEye.x;

        let faceWidth = abs(leftEyeX - rightEyeX) * 3;

        // 🌟 COMMON AURA (all modes except normal)
        if (mode !== 0) {
            noStroke();

            fill(255, 215, 0, 40);
            ellipse(noseX, noseY, faceWidth + 120);

            fill(255, 255, 0, 60);
            ellipse(noseX, noseY, faceWidth + 60);
        }

        // 🔵 NORMAL MODE
        if(mode==0){

        }
        if (mode === 1) {

    let noseX = width - singlePose.nose.x;
    let noseY = singlePose.nose.y;

    let leftEyeX = width - singlePose.leftEye.x;
    let leftEyeY = singlePose.leftEye.y;

    let rightEyeX = width - singlePose.rightEye.x;
    let rightEyeY = singlePose.rightEye.y;

    let faceWidth = abs(leftEyeX - rightEyeX) * 2.5;

    // 😎 Sunglasses filter
    fill(0);
    rect(leftEyeX - 20, leftEyeY - 10, 40, 20, 10);
    rect(rightEyeX - 20, rightEyeY - 10, 40, 20, 10);

    stroke(0);
    line(leftEyeX + 20, leftEyeY, rightEyeX - 20, rightEyeY);

    // 💄 Lips (soft pink)
    let mouthX = width - singlePose.keypoints[13].position.x;
    let mouthY = singlePose.keypoints[13].position.y;

    noStroke();
    fill(255, 105, 180, 150);
    ellipse(mouthX, mouthY, 30, 15);

    // ✨ Glow skin
    noStroke();
    fill(255, 255, 255, 30);
    ellipse(noseX, noseY, faceWidth, faceWidth);
}

        // 🟡 KRISHNA MODE
        else if (mode === 2) {

            // blue tint
            fill(0, 100, 255, 50);
            ellipse(noseX, noseY, faceWidth, faceWidth);

            image(actor_img,
                noseX - faceWidth / 2,
                noseY - faceWidth / 1.8,
                faceWidth,
                faceWidth
            );

            // glowing border
            noFill();
            stroke(0, 150, 255);
            strokeWeight(3);
            ellipse(noseX, noseY, faceWidth + 20);
        }

        // 🌸 FLOWER MODE
        else if (mode === 3) {

            image(flower,
                noseX - faceWidth / 2,
                noseY - faceWidth / 1.8,
                faceWidth,
                faceWidth
            );

            stroke(255, 100, 150);
            strokeWeight(3);
            noFill();
            ellipse(noseX, noseY, faceWidth + 15);
        }

        // 🌹 ROSE MODE
        else if (mode === 4) {

            image(rose,
                noseX - faceWidth / 2,
                noseY - faceWidth / 1.8,
                faceWidth,
                faceWidth
            );

            // animated glow pulse 🔥
            stroke(255, 0, 0);
            strokeWeight(3 + sin(frameCount * 0.1) * 2);
            noFill();
            ellipse(noseX, noseY, faceWidth + 25);
        }
        else if (mode === 5) {

    let noseX = width - singlePose.nose.x;
    let noseY = singlePose.nose.y;

    let size = 200 + sin(frameCount * 0.1) * 30;

    noFill();
    strokeWeight(6);

    stroke(
        127 + 127 * sin(frameCount * 0.05),
        127 + 127 * sin(frameCount * 0.07),
        127 + 127 * sin(frameCount * 0.09)
    );

    ellipse(noseX, noseY, size);
}
else if (mode === 6) {

    let noseX = width - singlePose.nose.x;
    let noseY = singlePose.nose.y;

    let crownY = noseY - 120;

    fill(255, 215, 0);
    noStroke();

    triangle(noseX - 60, crownY, noseX - 30, crownY - 50, noseX, crownY);
    triangle(noseX, crownY, noseX + 30, crownY - 50, noseX + 60, crownY);

    rect(noseX - 60, crownY, 120, 20);

    // jewels
    fill(255, 0, 0);
    ellipse(noseX - 30, crownY, 10);
    ellipse(noseX, crownY, 10);
    ellipse(noseX + 30, crownY, 10);
}
else if (mode === 7) {

    let noseX = width - singlePose.nose.x;
    let noseY = singlePose.nose.y;

    for (let i = 0; i < 5; i++) {
        let x = noseX + sin(frameCount * 0.05 + i) * 100;
        let y = noseY + cos(frameCount * 0.05 + i) * 60;

        fill(255, 100, 200);
        ellipse(x, y, 15, 10);
        ellipse(x + 10, y, 15, 10);
    }
}
else if (mode === 8) {

    let noseX = width - singlePose.nose.x;
    let noseY = singlePose.nose.y;

    for (let i = 0; i < 20; i++) {
        let x = noseX + random(-80, 80);
        let y = noseY + random(-80, 80);

        fill(255, 255, 0, 150);
        noStroke();
        ellipse(x, y, 5, 5);
    }
}
else if (mode === 9) {

    let noseX = width - singlePose.nose.x;
    let noseY = singlePose.nose.y;

    let leftEyeX = width - singlePose.leftEye.x;
    let rightEyeX = width - singlePose.rightEye.x;

    let faceWidth = abs(leftEyeX - rightEyeX) * 3;

    let headY = noseY - faceWidth/1.2; // 👈 move to forehead

    fill(255, 0, 0);
    noStroke();

    // Left horn (curved style)
    triangle(
        noseX - faceWidth/3, headY,
        noseX - faceWidth/6, headY - faceWidth/1.2,
        noseX, headY
    );

    // Right horn
    triangle(
        noseX, headY,
        noseX + faceWidth/6, headY - faceWidth/1.2,
        noseX + faceWidth/3, headY
    );

    // Glow 🔥
    stroke(255, 0, 0);
    strokeWeight(3);
    noFill();
    ellipse(noseX, headY, faceWidth/2);
}

else if (mode === 10) {

    let noseX = width - singlePose.nose.x;
    let noseY = singlePose.nose.y;

    let leftEyeX = width - singlePose.leftEye.x;
    let rightEyeX = width - singlePose.rightEye.x;

    let faceWidth = abs(leftEyeX - rightEyeX) * 3;

    let headY = noseY - faceWidth/1.3; // 👈 top of head

    // Outer ears
    fill(255, 150, 200);
    noStroke();

    triangle(
        noseX - faceWidth/2, headY,
        noseX - faceWidth/4, headY - faceWidth/1.2,
        noseX - faceWidth/8, headY
    );

    triangle(
        noseX + faceWidth/8, headY,
        noseX + faceWidth/4, headY - faceWidth/1.2,
        noseX + faceWidth/2, headY
    );

    // Inner ears (cute detail 🥺)
    fill(255, 200, 220);

    triangle(
        noseX - faceWidth/2 + 10, headY,
        noseX - faceWidth/4, headY - faceWidth/1.5,
        noseX - faceWidth/8 - 10, headY
    );

    triangle(
        noseX + faceWidth/8 + 10, headY,
        noseX + faceWidth/4, headY - faceWidth/1.5,
        noseX + faceWidth/2 - 10, headY
    );
}


else if (mode === 11) {

    let noseX = width - singlePose.nose.x;
    let noseY = singlePose.nose.y;

    let leftEyeX = width - singlePose.leftEye.x;
    let rightEyeX = width - singlePose.rightEye.x;

    let faceWidth = abs(leftEyeX - rightEyeX) * 3;

    let headY = noseY - faceWidth/1.2;

    // 🐶 EARS
    fill(139, 69, 19);

    ellipse(noseX - faceWidth/2, headY, 60, 100);
    ellipse(noseX + faceWidth/2, headY, 60, 100);

    // 🐶 NOSE
    fill(0);
    ellipse(noseX, noseY + 10, 25, 20);

    // 👅 TONGUE (animated)
    fill(255, 100, 150);
    ellipse(noseX, noseY + 40 + sin(frameCount*0.2)*5, 20, 30);
}

else if (mode === 12) {

    let noseX = width - singlePose.nose.x;
    let noseY = singlePose.nose.y;

    let leftEyeX = width - singlePose.leftEye.x;
    let rightEyeX = width - singlePose.rightEye.x;

    let faceWidth = abs(leftEyeX - rightEyeX) * 3;

    // mask
    fill(0, 0, 0, 180);
    ellipse(noseX, noseY, faceWidth, faceWidth * 1.2);

    // eyes holes
    fill(255);
    ellipse(leftEyeX, singlePose.leftEye.y, 20);
    ellipse(rightEyeX, singlePose.rightEye.y, 20);
}


else if (mode === 13) {

    let noseX = width - singlePose.nose.x;
    let noseY = singlePose.nose.y;

    let faceWidth = 200;

    // smooth glow
    fill(255, 200, 220, 40);
    ellipse(noseX, noseY, faceWidth);

    // blush
    fill(255, 150, 180, 80);
    ellipse(noseX - 40, noseY + 20, 30);
    ellipse(noseX + 40, noseY + 20, 30);
}
        
        stroke(255);
        strokeWeight(2);
        for (let j = 0; j < skeleton.length; j++) {
            line(
                width - skeleton[j][0].position.x,
                skeleton[j][0].position.y,
                width - skeleton[j][1].position.x,
                skeleton[j][1].position.y
            );
        }

        // 🔴 DRAW KEYPOINTS (dots)
fill(255, 0, 0);
noStroke();

for (let i = 0; i < singlePose.keypoints.length; i++) {
    let x = width - singlePose.keypoints[i].position.x; 
    let y = singlePose.keypoints[i].position.y;

    ellipse(x, y, 12, 12); 
}


// ⚪ DRAW SKELETON (lines)
stroke(255);
strokeWeight(2);

for (let j = 0; j < skeleton.length; j++) {
    let x1 = width - skeleton[j][0].position.x;
    let y1 = skeleton[j][0].position.y;

    let x2 = width - skeleton[j][1].position.x;
    let y2 = skeleton[j][1].position.y;

    line(x1, y1, x2, y2);
}

fill(0,150);
rect(0, height-60, width, 60);

fill(255);
textSize(16);
textAlign(CENTER);

text("Click = Change Filter | Press S = Save Photo 📸", width/2, height-30);
        
    }
}