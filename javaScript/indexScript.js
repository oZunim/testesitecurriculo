
//DECLARAÇÕES

let musica = document.querySelector(".musica")
let play = document.querySelector(".playBtn")
let mute = document.querySelector(".muteBtn")
let disco = document.querySelector(".iconePlayer")

musica.volume = 0.25;
disco.style.animationPlayState="paused";
//BOTÃO PLAY/PAUSE

play.addEventListener("click", event => {

    if (musica.paused) {
        musica.play();
        play.style.backgroundImage = "url(resources/images/pause.svg)";
        disco.style.animationPlayState="running";
        
    } 
    else {
        musica.pause()
        play.style.backgroundImage = "url(resources/images/play.svg)";
        disco.style.animationPlayState="paused";
    }
  }
)

//BOTÃO MUTE

mute.addEventListener("click", event => {

    if (musica.volume !== 0) {
        musica.volume = 0;
        mute.style.backgroundImage = "url(resources/images/volume-off.svg)";
    } else {
        musica.volume = 0.25;
        mute.style.backgroundImage = "url(resources/images/volume-on.svg)";
    }
  }
)

