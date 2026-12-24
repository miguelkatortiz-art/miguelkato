// Sincronizar las letras con "Isn't She Lovely" - Stevie Wonder
var audio  = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

var lyricsData = [
  { en: "Isn't she lovely?",                        es: "¿No es encantadora?",                                  time:  7 },
  { en: "Isn't she wonderful?",                     es: "¿No es maravillosa?",                                  time: 11 },
  { en: "Isn't she precious?",                      es: "¿No es preciosa?",                                     time: 15 },
  { en: "Less than one minute old",                 es: "Con menos de un minuto de vida",                       time: 19 },
  { en: "I never thought through love",             es: "Nunca pensé que mediante el amor,",                    time: 23 },
  { en: "We'd be making one as lovely as she",      es: "Haríamos algo tan encantador como ella",               time: 26 },
  { en: "But isn't she lovely made from love?",     es: "Pero, ¿no es ella encantadora hecha del amor?",       time: 31 },
  { en: "Isn't she pretty?",                        es: "¿No es bonita?",                                       time: 40 },
  { en: "Truly the angel's best",                   es: "Realmente, lo mejor de los ángeles",                  time: 43 },
  { en: "Boy, I'm so happy",                        es: "Chico, soy tan feliz",                                 time: 47 },
  { en: "We have been Heaven-blessed",              es: "Hemos sido bendecidos por el cielo",                   time: 51 },
  { en: "I can't believe what God has done",        es: "No puedo creer lo que Dios ha hecho",                 time: 55 },
  { en: "Through us, He's given life to one",       es: "A través de nosotros, le ha dado vida a alguien",     time: 60 },
  { en: "But isn't she lovely made from love?",     es: "Pero, ¿no es ella encantadora hecha del amor?",       time: 63 },
  { en: "Isn't she lovely?",                        es: "¿No es encantadora?",                                  time: 104 },
  { en: "Life and love are the same",               es: "La vida y el amor son lo mismo",                       time: 108 },
  { en: "Life is Aisha",                            es: "La vida es Aisha",                                     time: 112 },
  { en: "The meaning of her name",                  es: "El significado de su nombre",                          time: 116 },
  { en: "Londie, it could have not been done",      es: "Londie, no se podría haber hecho",                     time: 120 },
  { en: "Without you who conceived the one",        es: "Sin que tú concibieras",                               time: 125 },
  { en: "That's so very lovely made from love",     es: "A la que es tan encantadora, nacida del amor",        time: 128 },
];

// Variable global para el índice actual (accesible desde flower.html)
var currentIndex = -1;

function updateLyrics() {
  var time = audio.currentTime;
  var newIndex = -1;

  for (var i = 0; i < lyricsData.length; i++) {
    if (time >= lyricsData[i].time) newIndex = i;
    else break;
  }

  if (newIndex !== currentIndex) {
    currentIndex = newIndex;
    lyrics.style.transition = "opacity 0.3s ease";
    lyrics.style.opacity = 0;
    setTimeout(function () {
      if (currentIndex >= 0) {
        var d = lyricsData[currentIndex];
        lyrics.innerHTML =
          '<span class="lyric-en">' + d.en + '</span>' +
          '<span class="lyric-es">' + d.es + '</span>';
      } else {
        lyrics.innerHTML = "";
      }
      lyrics.style.opacity = 1;
    }, 300);
  }
}

setInterval(updateLyrics, 100);

// Función para resetear el índice (llamada desde flower.html)
function resetLyrics() {
  currentIndex = -1;
  lyrics.innerHTML = "";
  lyrics.style.opacity = 0;
}
