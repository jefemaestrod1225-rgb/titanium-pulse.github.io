// Accesibilidad
const accessBtn = document.getElementById('accessBtn');
const accessMenu = document.getElementById('accessMenu');
const closeBtn = document.getElementById('closeAccess');
const body = document.getElementById('body');

accessBtn.addEventListener('click', () => accessMenu.classList.toggle('hidden'));
closeBtn.addEventListener('click', () => accessMenu.classList.add('hidden'));

// Lectura en voz
document.getElementById('toggleVoice').addEventListener('click', () => {
  const text = document.body.innerText;
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    speechSynthesis.cancel(); // Detiene lo anterior
    speechSynthesis.speak(utterance);
  } else {
    alert('Tu navegador no soporta lectura en voz.');
  }
});

// Tamaño de fuente
let fontSize = 1;
document.getElementById('increaseFont').addEventListener('click', () => {
  fontSize += 0.1;
  document.body.style.fontSize = fontSize + 'rem';
});
document.getElementById('decreaseFont').addEventListener('click', () => {
  fontSize = Math.max(0.8, fontSize - 0.1);
  document.body.style.fontSize = fontSize + 'rem';
});

// Modo oscuro (ya está por defecto, pero permite alternar)
let darkMode = true;
document.getElementById('toggleContrast').addEventListener('click', () => {
  if (darkMode) {
    document.body.style.backgroundColor = '#ffffff';
    document.body.style.color = '#000000';
  } else {
    document.body.style.backgroundColor = '#0B0B0B';
    document.body.style.color = '#ffffff';
  }
  darkMode = !darkMode;
});

// Formulario (frontend básico)
document.getElementById('betaForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  alert(`¡Gracias ${email}! Te contactaremos pronto con acceso a la beta.`);
  document.getElementById('betaForm').reset();
});