import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const scene = new THREE.Scene();

// Camera ortografica per look 2D
const camera = new THREE.OrthographicCamera(
  -10, 10,
  6, -6,
  0.1, 100
);
camera.position.z = 10;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Paddle
const paddleGeometry = new THREE.BoxGeometry(3, 0.5, 1);
const paddleMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
const paddle = new THREE.Mesh(paddleGeometry, paddleMaterial);
paddle.position.y = -4.5;
scene.add(paddle);

// Ball
const ballGeometry = new THREE.SphereGeometry(0.3, 16, 16);
const ballMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const ball = new THREE.Mesh(ballGeometry, ballMaterial);
scene.add(ball);

let ballVelocity = new THREE.Vector2(0.1, 0.15);

// Bricks
const bricks = [];
const brickRows = 5;
const brickCols = 8;

for (let row = 0; row < brickRows; row++) {
  for (let col = 0; col < brickCols; col++) {
    const brickGeometry = new THREE.BoxGeometry(2, 0.7, 1);
    const brickMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    const brick = new THREE.Mesh(brickGeometry, brickMaterial);

    brick.position.x = col * 2.5 - 8.75;
    brick.position.y = row * 1.2 + 1.5;

    scene.add(brick);
    bricks.push(brick);
  }
}

// Mouse control
window.addEventListener("mousemove", (event) => {
  const x = (event.clientX / window.innerWidth) * 20 - 10;
  paddle.position.x = x;
});

// Collision helper
function isColliding(a, b) {
  const aBox = new THREE.Box3().setFromObject(a);
  const bBox = new THREE.Box3().setFromObject(b);
  return aBox.intersectsBox(bBox);
}

// Game loop
function animate() {
  requestAnimationFrame(animate);

  // Move ball
  ball.position.x += ballVelocity.x;
  ball.position.y += ballVelocity.y;

  // Wall collision
  if (ball.position.x > 9.5 || ball.position.x < -9.5)
    ballVelocity.x *= -1;

  if (ball.position.y > 5.5)
    ballVelocity.y *= -1;

  if (ball.position.y < -6) {
    alert("Game Over");
    window.location.reload();
  }

  // Paddle collision
  if (isColliding(ball, paddle)) {
    ballVelocity.y *= -1;
  }

  // Brick collision
  bricks.forEach((brick, index) => {
    if (brick && isColliding(ball, brick)) {
      scene.remove(brick);
      bricks[index] = null;
      ballVelocity.y *= -1;
    }
  });

  renderer.render(scene, camera);
}

animate();
