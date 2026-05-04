/* references */
let button1 = document.querySelector("#button-one");
let button2 = document.querySelector("#button-two");
let audio1 = document.querySelector("#audio-one");
let audio2 = document.querySelector("#audio-two");
let audioBoom = document.querySelector("#audio-boom");
let video1 = document.querySelector("#video-one");
let video2 = document.querySelector("#video-two");

let pause1 = document.querySelector("#pause-one");
let pause2 = document.querySelector("#pause-two");

let autoplay1 = document.querySelector("#autoplay-one");
let autoplay2 = document.querySelector("#autoplay-two");


button1.addEventListener("click", function() {
  console.log("Button 1 clicked");
  video1.play();
  audio1.play();
  audioBoom.play();
});

button2.addEventListener("click", function() {
  console.log("Button 2 clicked");
  video2.play();
  audio2.play();
  audioBoom.play();
});

pause1.addEventListener("click", function() {
  console.log("Pause Button 1 clicked");
  video1.pause();
  audio1.pause();
});

pause2.addEventListener("click", function() {
  console.log("Pause Button 2 clicked");
  video2.pause();
  audio2.pause();
});

autoplay1.addEventListener("change", function() {
  console.log("Autoplay Button 1 changed");
  if(autoplay1.checked){
    video1.setAttribute("autoplay", "autoplay");
    audio1.setAttribute("autoplay", "autoplay");
  } else {
    video1.removeAttribute("autoplay");
    audio1.removeAttribute("autoplay");
  }
});

autoplay2.addEventListener("change", function() {
  console.log("Autoplay Button 2 changed");
  if(autoplay2.checked){
    video2.setAttribute("autoplay", "autoplay");
    audio2.setAttribute("autoplay", "autoplay");
  } else {
    video2.removeAttribute("autoplay");
    audio2.removeAttribute("autoplay");
  }
});
