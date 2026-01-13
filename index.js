const nextEl = document.querySelector(".next");
const prevEl = document.querySelector(".prev");
const imgContainerEl = document.querySelector(".image-container");

let currentImg = 1;
let timeout = null;

const IMAGE_WIDTH = 500;        // Width of each image (px)
const SLIDE_DELAY = 3000;       // Auto-slide time (ms)
const totalImages = imgContainerEl.querySelectorAll("img").length;

// NEXT BUTTON
nextEl.addEventListener("click", () => {
  moveToNextImage();
});

// PREVIOUS BUTTON
prevEl.addEventListener("click", () => {
  moveToPreviousImage();
});

// AUTO START
startAutoSlide();
updateImg();

// FUNCTIONS
function moveToNextImage() {
  currentImg++;
  if (currentImg > totalImages) currentImg = 1;
  restartAutoSlide();
  updateImg();
}

function moveToPreviousImage() {
  currentImg--;
  if (currentImg < 1) currentImg = totalImages;
  restartAutoSlide();
  updateImg();
}

function updateImg() {
  imgContainerEl.style.transform = `translateX(-${(currentImg - 1) * IMAGE_WIDTH}px)`;
}

function startAutoSlide() {
  timeout = setTimeout(() => {
    moveToNextImage();
  }, SLIDE_DELAY);
}

function restartAutoSlide() {
  clearTimeout(timeout);
  startAutoSlide();
}
