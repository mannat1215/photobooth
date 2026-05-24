const video =
document.getElementById("video");

const canvas =
document.getElementById("canvas");

const photoStrip =
document.getElementById("photoStrip");

const captionInput =
document.getElementById("captionInput");

let currentFilter = "normal";

let photoMode = 3;

let currentTheme = "pink";

let selectedStickers = [];

/* SELECT STICKERS */

function selectSticker(sticker){

  selectedStickers.push(sticker);

}

/* WEBCAM */

navigator.mediaDevices
.getUserMedia({

  video:true

})

.then(stream => {

  video.srcObject = stream;

})

.catch(error => {

  alert("camera access denied 😭");

});

/* FILTERS */

function setFilter(filter){

  currentFilter = filter;

  if(filter === "normal"){

    video.style.filter =
    "none";

  }

  if(filter === "pink"){

    video.style.filter =
    "brightness(1.05) saturate(1.2) sepia(0.1)";

  }

  if(filter === "bw"){

    video.style.filter =
    "grayscale(100%)";

  }

  if(filter === "vintage"){

    video.style.filter =
    "sepia(0.5) contrast(1.1)";

  }

}

/* PHOTO MODES */

function setMode(mode){

  photoMode = mode;

}

/* THEMES */

function setTheme(theme){

  currentTheme = theme;

  const body =
  document.body;

  const buttons =
  document.querySelectorAll("button");

  const cameraBox =
  document.querySelector(".camera-box");

  /* COQUETTE */

  if(theme === "pink"){

    body.style.background =
    "linear-gradient(to bottom, #fff0f5, #ffd6e7)";

    body.style.color =
    "#5c3a4a";

    cameraBox.style.background =
    "rgba(255,255,255,0.35)";

    buttons.forEach(button => {

      button.style.background =
      "white";

      button.style.color =
      "#ff6fa5";

    });

  }

  /* Y2K */

  if(theme === "y2k"){

    body.style.background =
    "linear-gradient(to bottom, #d7e9ff, #ffd6ff)";

    body.style.color =
    "#5b4a8f";

    cameraBox.style.background =
    "rgba(255,255,255,0.4)";

    buttons.forEach(button => {

      button.style.background =
      "#ffffff";

      button.style.color =
      "#7b5cff";

    });

  }

  /* DREAMCORE */

  if(theme === "dream"){

    body.style.background =
    "linear-gradient(to bottom, #e8e4ff, #d4f1ff)";

    body.style.color =
    "#4a5678";

    cameraBox.style.background =
    "rgba(255,255,255,0.45)";

    buttons.forEach(button => {

      button.style.background =
      "#ffffff";

      button.style.color =
      "#5c7aa8";

    });

  }

  /* MIDNIGHT */

  if(theme === "dark"){

    body.style.background =
    "linear-gradient(to bottom, #111, #2d1f35)";

    body.style.color =
    "#ffffff";

    cameraBox.style.background =
    "rgba(255,255,255,0.08)";

    buttons.forEach(button => {

      button.style.background =
      "#222";

      button.style.color =
      "#ffffff";

    });

  }

}

/* CREATE STICKERS */

function createStickers(){

  const stickers =
  document.createElement("div");

  stickers.classList.add("stickers");

  let positions = [

    "s-top-left",
    "s-top-right",
    "s-bottom-left",
    "s-bottom-right"

  ];

  selectedStickers.forEach((sticker,index) => {

    const stickerDiv =
    document.createElement("div");

    stickerDiv.classList.add(

      "sticker",
      positions[index % positions.length]

    );

    stickerDiv.innerText =
    sticker;

    stickers.appendChild(stickerDiv);

  });

  return stickers;

}

/* CAPTURE */

async function capturePhoto(){

  /* SINGLE POLAROID */

  if(photoMode === 1){

    const context =
    canvas.getContext("2d");

    canvas.width =
    video.videoWidth;

    canvas.height =
    video.videoHeight;

    context.filter =
    video.style.filter;

    context.drawImage(

      video,
      0,
      0,
      canvas.width,
      canvas.height

    );

    flash();

    const polaroid =
    document.createElement("div");

    polaroid.classList.add("polaroid");

    const image =
    document.createElement("img");

    image.src =
    canvas.toDataURL("image/png");

    const caption =
    document.createElement("div");

    caption.classList.add("caption");

    caption.innerText =
    captionInput.value ||
    "cute memory";

    polaroid.appendChild(image);

    polaroid.appendChild(caption);

    polaroid.appendChild(
      createStickers()
    );

    photoStrip.prepend(polaroid);

    selectedStickers = [];

  }

  /* PHOTO STRIP */

  else{

    const strip =
    document.createElement("div");

    strip.classList.add("photo-strip-box");

    for(let i = 0; i < photoMode; i++){

      await countdown();

      const context =
      canvas.getContext("2d");

      canvas.width =
      video.videoWidth;

      canvas.height =
      video.videoHeight;

      context.filter =
      video.style.filter;

      context.drawImage(

        video,
        0,
        0,
        canvas.width,
        canvas.height

      );

      const image =
      document.createElement("img");

      image.src =
      canvas.toDataURL("image/png");

      strip.appendChild(image);

    }

    const caption =
    document.createElement("div");

    caption.classList.add("caption");

    caption.innerText =
    captionInput.value ||
    "cute memories";

    strip.appendChild(caption);

    strip.appendChild(
      createStickers()
    );

    photoStrip.prepend(strip);

    selectedStickers = [];

  }

}

/* COUNTDOWN */

function countdown(){

  return new Promise(resolve => {

    let count = 3;

    const overlay =
    document.createElement("div");

    overlay.classList.add("countdown");

    overlay.innerText = count;

    document.body.appendChild(overlay);

    const interval =
    setInterval(() => {

      count--;

      overlay.innerText = count;

      if(count <= 0){

        clearInterval(interval);

        overlay.remove();

        flash();

        resolve();

      }

    },1000);

  });

}

/* FLASH EFFECT */

function flash(){

  const flash =
  document.createElement("div");

  flash.classList.add("flash");

  document.body.appendChild(flash);

  setTimeout(() => {

    flash.remove();

  },300);

}

/* DOWNLOAD */

function downloadPhotos(){

  const strips =
  document.querySelectorAll(
    ".photo-strip-box, .polaroid"
  );

  if(strips.length === 0){

    alert("take photos first 😭");

    return;

  }

  html2canvas(strips[0]).then(canvas => {

    const link =
    document.createElement("a");

    link.download =
    "dreamy-photobooth.png";

    link.href =
    canvas.toDataURL();

    link.click();

  });

}