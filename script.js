const chat = document.getElementById("chat");
const input = document.getElementById("userInput");

// ===== BASE DE CONOCIMIENTO =====
const planetsAndSigns = {
  sol: "☀️ El Sol representa tu esencia, identidad y propósito de vida. ✨ Mensaje: Brilla sin miedo.",
  luna: "🌙 La Luna simboliza emociones y mundo interior. ✨ Mensaje: Honra lo que sientes.",
  mercurio: "🪐 Mercurio rige la mente y la comunicación. ✨ Mensaje: Tu palabra crea realidad.",
  venus: "💖 Venus representa el amor y los valores. ✨ Mensaje: Permítete disfrutar.",
  marte: "🔥 Marte simboliza acción y coraje. ✨ Mensaje: Avanza con valentía.",
  jupiter: "🌟 Júpiter representa expansión y fe. ✨ Mensaje: Confía en la vida.",
  saturno: "🪨 Saturno simboliza disciplina y lecciones. ✨ Mensaje: La constancia te fortalece.",
  urano: "⚡ Urano representa libertad y cambio. ✨ Mensaje: Atrévete a ser distinto.",
  neptuno: "🌊 Neptuno simboliza intuición y espiritualidad. ✨ Mensaje: Escucha tu alma.",
  pluton: "🦂 Plutón representa transformación. ✨ Mensaje: Renace desde dentro.",

  aries: "♈ Aries simboliza iniciativa y liderazgo. ✨ Mensaje: Confía en tu fuego.",
  tauro: "♉ Tauro representa estabilidad y disfrute. ✨ Mensaje: Construye con paciencia.",
  geminis: "♊ Géminis simboliza comunicación. ✨ Mensaje: Tu curiosidad abre caminos.",
  cancer: "♋ Cáncer representa sensibilidad. ✨ Mensaje: Tu corazón es tu guía.",
  leo: "♌ Leo simboliza creatividad. ✨ Mensaje: Permítete brillar.",
  virgo: "♍ Virgo representa servicio. ✨ Mensaje: La sabiduría está en los detalles.",
  libra: "♎ Libra simboliza armonía. ✨ Mensaje: El equilibrio nace en ti.",
  escorpio: "♏ Escorpio representa transformación. ✨ Mensaje: Abraza tu poder.",
  sagitario: "♐ Sagitario simboliza expansión. ✨ Mensaje: Explora sin miedo.",
  capricornio: "♑ Capricornio representa disciplina. ✨ Mensaje: Paso a paso llegas lejos.",
  acuario: "♒ Acuario simboliza innovación. ✨ Mensaje: Sé el cambio.",
  piscis: "♓ Piscis representa intuición. ✨ Mensaje: Confía en tu sensibilidad."
};

// ===== CASAS ASTROLÓGICAS =====
const houses = {
  1: "🏠 Casa 1: Identidad, personalidad, cuerpo físico y cómo inicias la vida.",
  2: "🏠 Casa 2: Valores, dinero, autoestima y seguridad material.",
  3: "🏠 Casa 3: Comunicación, aprendizaje, hermanos y entorno cercano.",
  4: "🏠 Casa 4: Hogar, familia, raíces emocionales y pasado.",
  5: "🏠 Casa 5: Creatividad, placer, romance e hijos.",
  6: "🏠 Casa 6: Trabajo diario, salud, hábitos y servicio.",
  7: "🏠 Casa 7: Parejas, relaciones y asociaciones.",
  8: "🏠 Casa 8: Transformación, sexualidad, muerte y renacimiento.",
  9: "🏠 Casa 9: Filosofía, espiritualidad, viajes y expansión mental.",
  10: "🏠 Casa 10: Vocación, carrera, propósito y reputación.",
  11: "🏠 Casa 11: Amistades, grupos, ideales y futuro.",
  12: "🏠 Casa 12: Inconsciente, espiritualidad, sanación y karma."
};

// ===== UTILIDADES =====
const houseKeywords = {
  uno: 1, primera: 1, i: 1, 1: 1,
  dos: 2, segunda: 2, ii: 2, 2: 2,
  tres: 3, tercera: 3, iii: 3, 3: 3,
  cuatro: 4, cuarta: 4, iv: 4, 4: 4,
  cinco: 5, quinta: 5, v: 5, 5: 5,
  seis: 6, sexta: 6, vi: 6, 6: 6,
  siete: 7, septima: 7, vii: 7, 7: 7,
  ocho: 8, octava: 8, viii: 8, 8: 8,
  nueve: 9, novena: 9, ix: 9, 9: 9,
  diez: 10, decima: 10, x: 10, 10: 10,
  once: 11, onceava: 11, xi: 11, 11: 11,
  doce: 12, doceava: 12, xii: 12, 12: 12
};

// ===== CHAT =====
function sendMessage() {
  const text = input.value.toLowerCase().trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  setTimeout(() => {
    addMessage(getResponse(text), "bot");
  }, 400);
}

function addMessage(message, type) {
  const div = document.createElement("div");
  div.className = type;
  div.innerText = message;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

// ===== IA DE IDENTIFICACIÓN =====
function getResponse(text) {

  // 1️⃣ Detectar casas
  if (text.includes("casa") || text.match(/\b[ivx]+\b/) || text.match(/\b\d+\b/)) {
    for (let key in houseKeywords) {
      if (text.includes(key)) {
        const houseNumber = houseKeywords[key];
        return houses[houseNumber];
      }
    }
  }

  // 2️⃣ Planetas y signos
  for (let key in planetsAndSigns) {
    if (text.includes(key)) {
      return planetsAndSigns[key];
    }
  }

  // 3️⃣ Fallback
  return "🌌 Puedo ayudarte con planetas, signos o casas astrológicas (1 a 12). Intenta de nuevo ✨";
}

// Enter para enviar
input.addEventListener("keydown", e => {
  if (e.key === "Enter") sendMessage();
});
