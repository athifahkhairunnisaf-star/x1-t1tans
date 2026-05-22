// TYPING EFFECT

const typing = document.querySelector(".typing");

const texts = [
  "Future Leaders",
  "Powerful Solidarity",
  "Elegant Futuristic Class",
  "We Are T1TANS"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

  if(count === texts.length){
    count = 0;
  }

  currentText = texts[count];
  letter = currentText.slice(0, ++index);

  typing.textContent = letter;

  if(letter.length === currentText.length){
    count++;
    index = 0;
    setTimeout(type, 1500);
  }else{
    setTimeout(type, 90);
  }

})();

// MOUSE GLOW

const glow = document.querySelector(".mouse-glow");

document.addEventListener("mousemove",(e)=>{

  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";

});

// PROFILE PHOTO SAVE

const profileInput =
document.getElementById("profileInput");

const profilePreview =
document.getElementById("profilePreview");

profileInput.addEventListener("change",()=>{

  const file = profileInput.files[0];

  const reader = new FileReader();

  reader.onload = function(e){

    profilePreview.src = e.target.result;

    localStorage.setItem(
      "profilePhoto",
      e.target.result
    );

  }

  reader.readAsDataURL(file);

});

window.addEventListener("load",()=>{

  const saved =
  localStorage.getItem("profilePhoto");

  if(saved){
    profilePreview.src = saved;
  }

});

// GALLERY

const galleryInput =
document.getElementById("galleryInput");

const galleryGrid =
document.getElementById("galleryGrid");

let images =
JSON.parse(localStorage.getItem("gallery")) || [];

function renderGallery(){

  galleryGrid.innerHTML = "";

  images.forEach((img,index)=>{

    const div =
    document.createElement("div");

    div.innerHTML = `
      <img src="${img}" onclick="openLightbox('${img}')">
      <button onclick="deleteImage(${index})"
      class="btn">Delete</button>
    `;

    galleryGrid.appendChild(div);

  });

}

galleryInput.addEventListener("change",()=>{

  [...galleryInput.files].forEach(file=>{

    const reader = new FileReader();

    reader.onload = function(e){

      images.push(e.target.result);

      localStorage.setItem(
        "gallery",
        JSON.stringify(images)
      );

      renderGallery();

    }

    reader.readAsDataURL(file);

  });

});

function deleteImage(index){

  images.splice(index,1);

  localStorage.setItem(
    "gallery",
    JSON.stringify(images)
  );

  renderGallery();

}

renderGallery();

// LIGHTBOX

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightboxImg");

function openLightbox(src){

  lightbox.style.display = "flex";
  lightboxImg.src = src;

}

lightbox.onclick = () =>{
  lightbox.style.display = "none";
}

// MUSIC PLAYER

const audio =
document.getElementById("audio");

const playBtn =
document.getElementById("playBtn");

const progress =
document.getElementById("progress");

playBtn.addEventListener("click",()=>{

  if(audio.paused){

    audio.play();

    playBtn.innerHTML =
    `<i class="fa-solid fa-pause"></i>`;

  }else{

    audio.pause();

    playBtn.innerHTML =
    `<i class="fa-solid fa-play"></i>`;

  }

});

audio.addEventListener("timeupdate",()=>{

  progress.value =
  (audio.currentTime /
  audio.duration) * 100;

});

progress.addEventListener("input",()=>{

  audio.currentTime =
  (progress.value / 100) *
  audio.duration;

});

// SCROLL REVEAL

const cards =
document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

  cards.forEach(card=>{

    const top =
    card.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){

      card.style.opacity = "1";
      card.style.transform =
      "translateY(0)";

    }

  });

});

// INIT

cards.forEach(card=>{

  card.style.opacity = "0";
  card.style.transform =
  "translateY(40px)";
  card.style.transition =
  "all .8s ease";

});