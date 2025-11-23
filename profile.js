// profile.js - Perfil dinámico y con estadísticas reales

document.addEventListener('DOMContentLoaded', function() {
    // Verificar si hay usuario logueado
    const currentUser = JSON.parse(localStorage.getItem('workstudy_current_user'));
    if (!currentUser) {
        alert('Por favor inicia sesión primero');
        window.location.href = 'login.html';
        return;
    }

    // Mostrar datos del usuario
    document.getElementById('userName').textContent = currentUser.fullname || currentUser.username;
    document.getElementById('userEmail').textContent = currentUser.email;

    const fechaRegistro = new Date(currentUser.fechaRegistro || Date.now());
    document.getElementById('userJoined').textContent = 
        `Miembro desde: ${fechaRegistro.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}`;

    // Cargar tareas y estadísticas
    const tareas = JSON.parse(localStorage.getItem('tareas_workstudy') || '[]');
    const tareasCompletadas = tareas.filter(t => t.completada).length;

    document.getElementById('completedTasks').textContent = tareasCompletadas;

    // Calcular racha de días
    const hoy = new Date().toDateString();
    const ultimaVisita = localStorage.getItem('workstudy_last_visit');
    let racha = parseInt(localStorage.getItem('workstudy_streak') || '0');

    if (ultimaVisita !== hoy) {
        const ayer = new Date();
        ayer.setDate(ayer.getDate() - 1);
        if (ultimaVisita === ayer.toDateString()) {
            racha++;
        } else if (ultimaVisita) {
            racha = 1;
        } else {
            racha = 1;
        }
        localStorage.setItem('workstudy_streak', racha);
        localStorage.setItem('workstudy_last_visit', hoy);
    }

    document.getElementById('streakDays').textContent = racha + (racha === 1 ? ' día' : ' días');
    document.getElementById('streakEmoji').textContent = racha >= 7 ? 'Fuego Fuego Fuego' : 'Fuego';

    // Tiempo total de estudio (en minutos)
    let totalMinutos = parseInt(localStorage.getItem('workstudy_total_study') || '0');
    document.getElementById('totalTime').textContent = 
        totalMinutos >= 60 ? `${Math.floor(totalMinutos/60)}h ${totalMinutos%60}m` : `${totalMinutos} min`;

    // Nivel según tareas completadas
    const nivel = Math.floor(tareasCompletadas / 10) + 1;
    document.getElementById('userLevel').textContent = nivel;
    const titulos = ['Principiante', 'Aprendiz', 'Estudiante', 'Avanzado', 'Experto', 'Maestro', 'Leyenda'];
    document.getElementById('levelTitle').textContent = titulos[Math.min(nivel-1, 6)];

    // Temporizador Pomodoro
    let tiempoRestante = 25 * 60;
    let timerInterval = null;
    const display = document.getElementById('timerDisplay');
    const status = document.getElementById('timerStatus');

    function actualizarTimer() {
        const minutos = Math.floor(tiempoRestante / 60).toString().padStart(2, '0');
        const segundos = (tiempoRestante % 60).toString().padStart(2, '0');
        display.textContent = `${minutos}:${segundos}`;
    }

    document.getElementById('startTimer').addEventListener('click', () => {
        if (!timerInterval) {
            timerInterval = setInterval(() => {
                tiempoRestante--;
                actualizarTimer();
                if (tiempoRestante <= 0) {
                    clearInterval(timerInterval);
                    timerInterval = null;
                    status.textContent = '¡Tiempo terminado! Descansa';
                    status.style.color = '#ff69b4';
                    // Sumar tiempo estudiado
                    totalMinutos += 25;
                    localStorage.setItem('workstudy_total_study', totalMinutos);
                    document.getElementById('totalTime').textContent = 
                        totalMinutos >= 60 ? `${Math.floor(totalMinutos/60)}h ${totalMinutos%60}m` : `${totalMinutos} min`;
                    
                    // Sonido kawaii (opcional, puedes agregar un <audio> si quieres)
                    alert('¡25 minutos completados! Eres increíble');
                }
            }, 1000);
            status.textContent = 'Estudiando... ¡tú puedes!';
            status.style.color = '#2e7d32';
        }
    });

    document.getElementById('pauseTimer').addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
        status.textContent = 'Pausado';
    });

    document.getElementById('resetTimer').addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
        tiempoRestante = 25 * 60;
        actualizarTimer();
        status.textContent = 'Listo para estudiar';
        status.style.color = '#666';
    });

    actualizarTimer();
});