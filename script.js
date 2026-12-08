window.addEventListener("load", function() {
    console.log("Welcome to Isa's Portfolio!");
});


// SONGWRITING VIDEO CAROUSEL

let currentVideo = 0;

const videos = document.querySelectorAll(".song-video");
const videoCount = document.querySelector(".video-count");

function changeVideo(direction) {

    videos[currentVideo].classList.remove("active");
    videos[currentVideo].src = "about:blank";

    currentVideo += direction;

    if (currentVideo >= videos.length) {
        currentVideo = 0;
    }

    if (currentVideo < 0) {
        currentVideo = videos.length - 1;
    }

    videos[currentVideo].src = videos[currentVideo].dataset.src;
    videos[currentVideo].classList.add("active");

    videoCount.textContent = (currentVideo + 1) + " / " + videos.length;
}