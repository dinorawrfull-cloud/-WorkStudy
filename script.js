const form = document.getElementById('taskForm');
const tasksList = document.getElementById('tasksList');

// Cargar tareas al abrir la página
document.addEventListener('DOMContentLoaded', cargarTareas);

// Agregar nueva tarea
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const tarea = {
        id: Date.now(),
        titulo: document.getElementById('title').value,
        descripcion: document.getElementById('description').value || 'Sin descripción',
        fecha: document.getElementById('date').value,
        prioridad: document.getElementById('priority').value,
        completada: false
    };

    // Guardar y mostrar
    guardarTarea(tarea);
    agregarTareaAlDOM(tarea);
    form.reset();
});

function guardarTarea(tarea) {
    let tareas = JSON.parse(localStorage.getItem('tareas_workstudy') || '[]');
    tareas.push(tarea);
    localStorage.setItem('tareas_workstudy', JSON.stringify(tareas));
}

function cargarTareas() {
    tasksList.innerHTML = '';
    let tareas = JSON.parse(localStorage.getItem('tareas_workstudy') || '[]');

    if (tareas.length === 0) {
        tasksList.innerHTML = '<div class="empty-message">¡No tienes tareas! Añade una arriba</div>';
        return;
    }

    // Ordenar por fecha
    tareas.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

    tareas.forEach(tarea => agregarTareaAlDOM(tarea));
}

function agregarTareaAlDOM(tarea) {
    // Quitar mensaje de vacío si existe
    if (tasksList.querySelector('.empty-message')) {
        tasksList.innerHTML = '';
    }

    const li = document.createElement('li');
    li.className = `task-item priority-${tarea.prioridad} ${tarea.completada ? 'completed' : ''}`;
    li.innerHTML = `
        <div class="checkbox-custom ${tarea.completada ? 'checked' : ''}" onclick="toggleCompletada(${tarea.id})"></div>
        <div class="task-content">
            <h4 class="task-title task-text">${tarea.titulo}</h4>
            <p class="task-desc task-text">${tarea.descripcion}</p>
            <div class="task-meta">
                Fecha: ${formatearFecha(tarea.fecha)} 
                • Prioridad ${tarea.prioridad === 'high' ? 'Alta' : tarea.prioridad === 'medium' ? 'Media' : 'Baja'}
            </div>
        </div>
        <button class="delete-btn" onclick="eliminarTarea(${tarea.id}, this)">Eliminar</button>
    `;

    tasksList.appendChild(li);
}

function formatearFecha(fecha) {
    const opciones = { day: '2-digit', month: '2-digit', year: 'numeric' };
    return new Date(fecha).toLocaleDateString('es-ES', opciones);
}

// Marcar/desmarcar tarea
function toggleCompletada(id) {
    let tareas = JSON.parse(localStorage.getItem('tareas_workstudy') || '[]');
    tareas = tareas.map(t => t.id === id ? {...t, completada: !t.completada} : t);
    localStorage.setItem('tareas_workstudy', JSON.stringify(tareas));
    cargarTareas();
}

// Eliminar tarea
function eliminarTarea(id, boton) {
    let tareas = JSON.parse(localStorage.getItem('tareas_workstudy') || '[]');
    tareas = tareas.filter(t => t.id !== id);
    localStorage.setItem('tareas_workstudy', JSON.stringify(tareas));
    boton.parentElement.remove();
    if (tareas.length === 0) {
        tasksList.innerHTML = '<div class="empty-message">¡No tienes tareas! Añade una arriba</div>';
    }
}