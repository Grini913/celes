var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Oh-oh-oh", time: 1 },
  { text: "If you ever find yourself stuck in the middle of the sea", time: 1.01},
  { text: "I'll sail the world to find you", time: 2 },
  { text: "If you ever find yourself lost in the dark and you can't see", time: 5 },
  { text: "I'll be the light to guide you", time: 22 },
  { text: "We find out what we're made of", time: 28 },
  { text: "When we are called to help our friends in need", time: 34 },

  { text: "You can count on me like one, two, three, I'll be there", time: 41 },
  { text: "And I know when I need it", time: 47 },
  { text: "I can count on you like four, three, two and you'll be there", time: 52 },
  { text: "'Cause that's what friends are supposed to do, oh, yeah", time: 58 },
  { text: "Ooh-ooh-ooh, ooh-ooh-ooh", time: 64 },
  { text: "Yeah, yeah", time: 68 },

  { text: "If you're tossin' and you're turnin' and you just can't fall asleep", time: 73 },
  { text: "I'll sing a song beside you", time: 79 },
  { text: "And if you ever forget how much you really mean to me", time: 84 },
  { text: "Every day, I will remind you, oh", time: 90 },
  { text: "We find out what we're made of", time: 96 },
  { text: "When we are called to help our friends in need", time: 102 },

  { text: "You can count on me like one, two, three, I'll be there", time: 109 },
  { text: "And I know when I need it", time: 115 },
  { text: "I can count on you like four, three, two and you'll be there", time: 120 },
  { text: "'Cause that's what friends are supposed to do, oh, yeah", time: 126 },
  { text: "Ooh-ooh-ooh, ooh-ooh-ooh", time: 132 },
  { text: "Yeah, yeah", time: 136 },

  { text: "You'll always have my shoulder when you cry", time: 141 },
  { text: "I'll never let go, never say goodbye", time: 147 },

  { text: "You know you can count on me like one, two, three, I'll be there", time: 154 },
  { text: "And I know when I need it", time: 160 },
  { text: "I can count on you like four, three, two and you'll be there", time: 165 },
  { text: "'Cause that's what friends are supposed to do, oh, yeah", time: 171 },
  { text: "Ooh-ooh-ooh, ooh-ooh-ooh", time: 177 },
  { text: "You can count on me 'cause I can count on you", time: 183 }
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time 
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 21000);