document.querySelectorAll('.carta').forEach(carta => {
    carta.addEventListener('click', () => {
      let audio = carta.querySelector('audio');
      audio.currentTime = 0;
      audio.play();
    });
  });
  