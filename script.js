// 🔢 Banco de acertijos (tu lista). El mensaje final NO aparece aquí en ningún caso.
const RIDDLES = [
    seq: "primero rindete",
    hint: "Diferencias crecientes con patrón entrelazado.",
    answer: "117",
    explain: "Diferencias: 3,4,6,8,12,18,24; la siguiente +38 ⇒ 79+38=117."
  },
  {
    seq: "1, 2, 2, 3, 2, 3, 3, 4, …, 5, …",
    hint: "1 + nº de unos en binario (popcount).",
    answer: "3",
    explain: "f(n)=1+popcount(n)."
  },
  {
    seq: "2, 8, 4, 10, 6, 14, 10, 18, 12, 22, 16, 26, …",
    hint: "Dos reglas alternas en impares/pares.",
    answer: "18",
    explain: "Impares y pares siguen progresiones distintas; el siguiente es 18."
  },
  {
    seq: "1, 2, 3, 4, 6, 9, 13, 19, …",
    hint: "aₙ = aₙ₋₁ + aₙ₋₃.",
    answer: "28",
    explain: "19 + 9 = 28."
  },
  {
    seq: "2, 3, 6, 11, 20, 37, 68, 125, …",
    hint: "Mira las segundas diferencias (crecen “casi” geométricas).",
    answer: "232",
    explain:
      "Dif.1: 1,3,5,9,17,31,57; Dif.2: 2,2,4,8,14,26; siguiente ≈ +24 ⇒ 50 ⇒ nueva Dif.1=107 ⇒ 125+107=232."
  },
  {
    seq: "1, 2, 4, 8, 16, 21, 64, 128, 256, 377, 1024, …",
    hint: "En índices Fibonacci cambia la regla.",
    answer: "2048",
    explain: "Poder de 2 salvo en índices Fibonacci. 1024×2=2048."
  },
  {
    seq: "1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 5, …",
    hint: "k aparece exactamente k veces.",
    answer: "6",
    explain: "Tras cinco 5, vienen seis 6."
  },
  {
    seq: "1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3, …",
    hint: "Suma digital en base 10.",
    answer: "4",
    explain: "Tras 1..9 vuelve a 1; sigue 4."
  },
  {
    seq: "1, 11, 21, 1211, 111221, 312211, …",
    hint: "“Mira y di”.",
    answer: "13112221",
    explain: "Look-and-say de 312211."
  },
  {
    seq: "1, 3, 9, 5, 25, 7, 49, 11, 121, 13, 169, 17, …",
    hint: "Cuadrados y primos entrelazados.",
    answer: "289",
    explain: "17² = 289."
  },
  {
    seq: "31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31, …",
    hint: "Días de los meses (no bisiesto).",
    answer: "31",
    explain: "Tras diciembre → enero (31)."
  },
  {
    seq: "1, 3, 6, 10, 15, 21, 28, …",
    hint: "Números triangulares.",
    answer: "36",
    explain: "T₈ = 36."
  },
  {
    seq: "1, 10, 11, 100, 101, 110, 111, 1000, …",
    hint: "Ordena por longitud binaria y valor.",
    answer: "1001",
    explain: "Sigue 1001."
  },
  {
    seq: "D, L, M, M, J, V, S, D, L, M, …",
    hint: "Iniciales de los días (castellano).",
    answer: "M",
    allowText: true,
    explain: "… Lunes, Martes → M (Miércoles)."
  },
  {
    seq: "1, 1, 1, 3, 1, 6, 1, 7, 4, 8, 1, 16, 1, 10, 9, 15, …",
    hint: "aₙ = σ(n) − n (divisores propios).",
    answer: "1",
    explain: "Para n=17 (primo), suma de divisores propios = 1."
  },
  {
    seq: "2, 3, 6, 7, 14, 11, 22, 13, 26, 17, 34, 19, 38, …",
    hint: "Se alterna “doblar” y “siguiente primo”.",
    answer: "23",
    explain: "Tras 38, siguiente primo: 23."
  },
  {
    seq: "1, 2, 3, 10, 11, 12, 20, 21, 22, 100, …",
    hint: "Está en base 3 (conteo).",
    answer: "101",
    explain: "Después de 100₃ viene 101₃."
  }
];

let idx = 0;
let finished = false;

const elSeq = document.getElementById('sequence');
const elHint = document.getElementById('hintBox');
const elAns  = document.getElementById('answer');
const elFB   = document.getElementById('feedback');
const elCount= document.getElementById('counter');
const overlay= document.getElementById('finalOverlay');

function norm(s){ return String(s).trim().replace(/[()_\s]/g,"").toLowerCase(); }

function render(){
  if(idx >= RIDDLES.length){
    showFinal(); // 🔒 SOLO aquí aparece el mensaje final
    return;
  }
  const r = RIDDLES[idx];
  elSeq.textContent = r.seq;
  elHint.classList.add('hidden');
  elHint.textContent = '';
  elAns.value = '';
  elAns.placeholder = r.allowText ? "ej: M" : "ej: 257";
  elFB.textContent = '';
  elFB.className = 'feedback';
  elCount.textContent = `${idx+1} / ${RIDDLES.length}`;
  elAns.focus();
}

function showHint(){
  const r = RIDDLES[idx];
  elHint.textContent = `Pista: ${r.hint}`;
  elHint.classList.remove('hidden');
}

function checkAnswer(){
  const r = RIDDLES[idx];
  const user = norm(elAns.value);
  const correct = norm(r.answer);

  if(!user){
    elFB.textContent = "Escribe una respuesta 😉";
    elFB.className = "feedback";
    return;
  }
  if(user === correct){
    elFB.textContent = `✔️ ¡Correcto! ${r.explain ? "Regla: " + r.explain : ""}  → Avanzando…`;
    elFB.className = "feedback ok";
    setTimeout(()=>{ idx++; render(); }, 900);
  }else{
    elFB.textContent = "❌ No es ese. Usa «Pista» o pulsa «Me rindo →».";
    elFB.className = "feedback bad";
  }
}

function giveUp(){
  const r = RIDDLES[idx];
  elFB.innerHTML = `🤷 Me rindo. La respuesta era <strong>${r.answer}</strong>${r.explain ? " — " + r.explain : ""}.`;
  elFB.className = "feedback";
  setTimeout(()=>{ idx++; render(); }, 1100);
}

function showFinal(){
  if(finished) return;
  finished = true;
  overlay.classList.remove('hidden'); // 🔔 mensaje final aquí
}

function restart(){
  idx = 0;
  finished = false;
  overlay.classList.add('hidden');
  render();
}

// Eventos
document.getElementById('btn-hint').addEventListener('click', showHint);
document.getElementById('btn-check').addEventListener('click', checkAnswer);
document.getElementById('btn-skip').addEventListener('click', giveUp);
document.getElementById('btn-restart').addEventListener('click', restart);
elAns.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') checkAnswer(); });

// Inicio
render();