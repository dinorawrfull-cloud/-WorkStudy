// register.js - Registro funcional para WorkStudy
const form = document.getElementById('registerForm');
const message = document.getElementById('message');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const fullname = document.getElementById('fullname').value.trim();
    const username = document.getElementById('username').value.trim().toLowerCase();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    // Validaciones
    if (password !== confirmPassword) {
        mostrarMensaje('Las contraseñas no coinciden', 'error');
        return;
    }

    if (password.length < 6) {
        mostrarMensaje('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }

    // Cargar usuarios existentes
    let users = JSON.parse(localStorage.getItem('workstudy_users') || '[]');

    // Verificar si ya existe el usuario o email
    const existe = users.some(u => u.username === username || u.email === email);
    if (existe) {
        mostrarMensaje('Este usuario o email ya está registrado', 'error');
        return;
    }

    // Crear nuevo usuario
    const nuevoUsuario = {
        fullname,
        username,
        email,
        password,
        fechaRegistro: new Date().toISOString()
    };

    users.push(nuevoUsuario);
    localStorage.setItem('workstudy_users', JSON.stringify(users));

    // Éxito!
    mostrarMensaje(`¡Cuenta creada con éxito, ${fullname.split(' ')[0]}!`, 'success');

    // Limpiar formulario y redirigir
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 2000);
});

function mostrarMensaje(texto, tipo) {
    message.textContent = texto;
    message.className = 'message ' + tipo;
    message.style.display = 'block';
}