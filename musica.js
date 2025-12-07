
const musica = document.getElementById("musica");
const btnMusica = document.getElementById("btn-musica");
const volumenSlider = document.getElementById("volumen");


const volumenGuardado = localStorage.getItem("volumenMusica");
musica.volume = volumenGuardado !== null ? parseFloat(volumenGuardado) : 0.1;
volumenSlider.value = musica.volume;

let musicaActiva = localStorage.getItem("musicaActiva") === "true";
if (musicaActiva) {
  musica.play().catch(()=>{});
  btnMusica.textContent = "⏸️";
} else {
  btnMusica.textContent = "▶️";
}

function toggleMusica() {
  if (!musicaActiva) {
    musica.play();
    musicaActiva = true;
    btnMusica.textContent = "⏸️";
  } else {
    musica.pause();
    musicaActiva = false;
    btnMusica.textContent = "▶️";
  }
  localStorage.setItem("musicaActiva", musicaActiva);
}


volumenSlider.addEventListener("input", () => {
  musica.volume = parseFloat(volumenSlider.value);
  localStorage.setItem("volumenMusica", musica.volume);
});



let contadorMulti = 1;

function sonidoCarta(num) {
  const audio = document.getElementById(`carta${num}`);
  if (audio) {
    audio.currentTime = 0;
    audio.play();
  }

  if (num === 2) mostrarMulti();
}

function mostrarMulti() {
  contadorMulti++;

  const multiCont = document.getElementById("multi-balatro");
  const azul = document.getElementById("multi-azul");
  const rojo = document.getElementById("multi-rojo");

  azul.textContent = "20";
  rojo.textContent = contadorMulti;

  // mostrar
  multiCont.classList.add("multi-show");

  // esconder después de 1 segundo
  setTimeout(() => {
    multiCont.classList.remove("multi-show");
  }, 1000);

  // redirección
  if (contadorMulti >= 30) {
    window.location.href = "easteregg.html";
  }
}
