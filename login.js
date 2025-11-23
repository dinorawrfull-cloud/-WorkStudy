// login.js - Inicio de sesión funcional para WorkStudy
const form = document.getElementById('loginForm');
const messageDiv = document.getElementById('message');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const input = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    // Buscar usuario en localStorage
    const users = JSON.parse(localStorage.getItem('workstudy_users') || '[]');
    const user = users.find(u => 
        u.username === input || 
        u.email === input
    );

    if (!user) {
        mostrarError('Usuario o email no encontrado');
        return;
    }

    if (user.password !== password) {
        mostrarError('Contraseña incorrecta');
        return;
    }

    // ¡Login exitoso!
    // Guardamos que el usuario está logueado
    localStorage.setItem('workstudy_current_user', JSON.stringify({
        nombre: user.nombre,
        username: user.username,
        email: user.email,
        loggedIn: true,
        loginTime: new Date().toISOString()
    }));

    // Mensaje bonito y redirección
    messageDiv.style.display = 'block';
    messageDiv.style.background = '#e8f5e9';
    messageDiv.style.color = '#2e7d32';
    messageDiv.textContent = `¡Bienvenida de nuevo, ${user.nombre}! Redirigiendo...`;

    setTimeout(() => {
        window.location.href = 'profile.html'; // o 'index.html' o 'tasks.html'
    }, 1500);

});

function mostrarError(texto) {
    messageDiv.style.display = 'block';
    messageDiv.style.background = '#ffebee';
    messageDiv.style.color = '#c62828';
    messageDiv.textContent = texto;
}