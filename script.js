// Variables para Páreme la Mano
let letraSeleccionada = "";
let tiempoRestante = 120; // 2 minutos
let intervalo;

// Variables para Ahorcado
let palabraSecreta = "";
let palabraMostrada = [];
let letrasIncorrectas = [];
let errores = 0;
const maxErrores = 6;
let juegoActivo = false;

// Palabras del ahorcado por categoría
const palabrasAhorcado = {
    lavar: ["LAVADORA", "JABON", "SUAVIZANTE", "CLORO", "MANCHA", "REMOVER", "CENTRIFUGAR", "ENJUAGAR"],
    planchar: ["PLANCHA", "VAPOR", "CAMISA", "PANTALON", "ALMIDON", "MESA", "TABLA", "QUEMAR"],
    cocinar: ["OLLA", "SARTEN", "HORNO", "RECETA", "INGREDIENTES", "GUISAR", "HERVIR", "FREIR"],
    coser: ["AGUJA", "HILO", "BOTON", "TELA", "COSTURA", "DEDAL", "TIJERAS", "REMALLAR"],
    bordar: ["BASTIDOR", "ESTAMBRE", "PUNTO", "DISEÑO", "LANA", "AGUJA", "CANVAS", "FLOR"]
};

function mostrarJuego(juego) {
    if (juego === 'pareme') {
        document.getElementById('juego-pareme').classList.remove('hidden');
        document.getElementById('juego-ahorcado').classList.add('hidden');
        document.getElementById('btn-pareme').classList.add('active');
        document.getElementById('btn-ahorcado').classList.remove('active');
        reiniciar(); // Reiniciar juego de pareme
    } else {
        document.getElementById('juego-pareme').classList.add('hidden');
        document.getElementById('juego-ahorcado').classList.remove('hidden');
        document.getElementById('btn-pareme').classList.remove('active');
        document.getElementById('btn-ahorcado').classList.add('active');
        nuevoJuegoAhorcado(); // Iniciar juego nuevo de ahorcado
    }
}

// Funciones Páreme la Mano
function iniciarJuego() {
    const letras = "ABCDEFGHILMNOPQRSTUV";
    letraSeleccionada = letras[Math.floor(Math.random() * letras.length)];
    
    document.getElementById('letra-display').innerText = letraSeleccionada;
    document.getElementById('setup-section').querySelector('button').classList.add('hidden');
    document.getElementById('game-section').classList.remove('hidden');
    
    // Reset de estado
    tiempoRestante = 120;
    actualizarReloj();
    document.querySelectorAll('#juego-pareme input').forEach(input => input.value = "");
    
    iniciarCronometro();
}

function iniciarCronometro() {
    intervalo = setInterval(() => {
        tiempoRestante--;
        actualizarReloj();

        if (tiempoRestante <= 10) {
            document.getElementById('timer-display').classList.add('timer-low');
        }

        if (tiempoRestante <= 0) {
            terminarJuego();
        }
    }, 1000);
}

function actualizarReloj() {
    const mins = Math.floor(tiempoRestante / 60);
    const segs = tiempoRestante % 60;
    const display = document.getElementById('timer-display');
    display.innerText = `Tiempo: ${mins.toString().padStart(2, '0')}:${segs.toString().padStart(2, '0')}`;
}

function terminarJuego() {
    clearInterval(intervalo);
    
    const ids = ['nombre', 'apellido', 'lugar', 'objeto', 'cosa'];
    const lista = document.getElementById('lista-resultados');
    lista.innerHTML = "";

    ids.forEach(id => {
        const val = document.getElementById(id).value.trim();
        const li = document.createElement('li');
        
        // Verificamos si empieza con la letra correcta (sin importar mayúsculas)
        const esCorrecto = val.toUpperCase().startsWith(letraSeleccionada);
        
        li.innerHTML = `<span style="color: #ff9f43">${id.toUpperCase()}:</span> 
                        ${val || "---"} ${esCorrecto && val ? '✅' : '❌'}`;
        lista.appendChild(li);
    });

    document.getElementById('game-section').classList.add('hidden');
    document.getElementById('result-section').classList.remove('hidden');
}

function reiniciar() {
    clearInterval(intervalo);
    document.getElementById('result-section').classList.add('hidden');
    document.getElementById('setup-section').querySelector('button').classList.remove('hidden');
    document.getElementById('letra-display').innerText = "?";
    document.getElementById('timer-display').classList.remove('timer-low');
    document.getElementById('timer-display').innerText = "Tiempo: 02:00";
    document.getElementById('game-section').classList.add('hidden');
}

// Funciones Ahorcado
function nuevoJuegoAhorcado() {
    // Seleccionar categoría aleatoria
    const categorias = Object.keys(palabrasAhorcado);
    const categoriaElegida = categorias[Math.floor(Math.random() * categorias.length)];
    
    // Seleccionar palabra aleatoria de la categoría
    const palabras = palabrasAhorcado[categoriaElegida];
    palabraSecreta = palabras[Math.floor(Math.random() * palabras.length)];
    
    // Inicializar variables
    palabraMostrada = Array(palabraSecreta.length).fill('_');
    letrasIncorrectas = [];
    errores = 0;
    juegoActivo = true;
    
    // Actualizar UI
    document.getElementById('categoria-display').innerText = `Categoría: ${categoriaElegida.toUpperCase()}`;
    document.getElementById('ahorcado-setup').classList.add('hidden');
    document.getElementById('ahorcado-game').classList.remove('hidden');
    document.getElementById('ahorcado-result').classList.add('hidden');
    
    // Resetear dibujo
    document.querySelectorAll('#ahorcado-game svg .hidden').forEach(el => el.classList.add('hidden'));
    
    // Actualizar display de palabra
    actualizarPalabraDisplay();
    document.getElementById('letras-usadas').innerHTML = 'Letras usadas: ';
    
    // Habilitar teclas
    document.querySelectorAll('.tecla').forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('tecla-usada');
    });
}

function actualizarPalabraDisplay() {
    document.getElementById('palabra-display').innerText = palabraMostrada.join(' ');
}

function actualizarLetrasUsadas() {
    const letrasUsadas = letrasIncorrectas.join(', ');
    document.getElementById('letras-usadas').innerHTML = `Letras usadas: <span class="letra-incorrecta">${letrasUsadas}</span>`;
}

function actualizarDibujo() {
    const partes = ['cabeza', 'cuerpo', 'brazo-izq', 'brazo-der', 'pierna-izq', 'pierna-der', 'ojo-izq', 'ojo-der', 'boca'];
    
    for (let i = 0; i < errores; i++) {
        if (i < partes.length) {
            document.getElementById(partes[i])?.classList.remove('hidden');
        }
    }
}

function probarLetra(letra) {
    if (!juegoActivo) return;
    
    const btn = event.target;
    if (btn.disabled) return;
    
    btn.disabled = true;
    btn.classList.add('tecla-usada');
    
    if (palabraSecreta.includes(letra)) {
        // Letra correcta
        for (let i = 0; i < palabraSecreta.length; i++) {
            if (palabraSecreta[i] === letra) {
                palabraMostrada[i] = letra;
            }
        }
        actualizarPalabraDisplay();
        
        // Verificar si ganó
        if (!palabraMostrada.includes('_')) {
            juegoActivo = false;
            document.getElementById('ahorcado-game').classList.add('hidden');
            document.getElementById('ahorcado-result').classList.remove('hidden');
            document.getElementById('ahorcado-mensaje').innerText = '¡Felicidades! Ganaste 🎉';
            document.getElementById('palabra-final').innerText = `La palabra era: ${palabraSecreta}`;
        }
    } else {
        // Letra incorrecta
        letrasIncorrectas.push(letra);
        errores++;
        actualizarLetrasUsadas();
        actualizarDibujo();
        
        // Verificar si perdió
        if (errores >= maxErrores) {
            juegoActivo = false;
            document.getElementById('ahorcado-game').classList.add('hidden');
            document.getElementById('ahorcado-result').classList.remove('hidden');
            document.getElementById('ahorcado-mensaje').innerText = '¡Oh no! Perdiste 😢';
            document.getElementById('palabra-final').innerText = `La palabra era: ${palabraSecreta}`;
        }
    }
}