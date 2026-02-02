const tareaInput = document.getElementById('tarea');
const agregarBtn = document.getElementById('agregar');
const listaTareas = document.getElementById('lista-tareas');
const filtroBtns = document.querySelectorAll('.filtro-btn');

let tareas = JSON.parse(localStorage.getItem('tareas')) || [];
let filtroActual = 'todas';

function guardarTareas() {
  localStorage.setItem('tareas', JSON.stringify(tareas));
}

function agregarTarea() {
  const texto = tareaInput.value.trim();
  if (texto === '') return;

  tareas.push({
    texto: texto,
    completada: false
  });

  tareaInput.value = '';
  guardarTareas();
  mostrarTareas();
}

function mostrarTareas() {
  listaTareas.innerHTML = '';

  let tareasFiltradas = [];

  if (filtroActual === 'pendientes') {
    tareasFiltradas = tareas.filter(t => !t.completada);
  } else if (filtroActual === 'completadas') {
    tareasFiltradas = tareas.filter(t => t.completada);
  } else {
    tareasFiltradas = tareas;
  }

  tareasFiltradas.forEach((tarea, index) => {
    const li = document.createElement('li');
    li.classList.add('tarea');

    if (tarea.completada) {
      li.classList.add('completada');
    }

    // ✅ CHECKBOX
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = tarea.completada;

    checkbox.addEventListener('change', () => {
      tarea.completada = checkbox.checked;
      guardarTareas();
      mostrarTareas();
    });

    // TEXTO DE LA TAREA
    const span = document.createElement('span');
    span.textContent = tarea.texto;

    // ESTADO (Pendiente / Completada)
    const estado = document.createElement('span');
    estado.classList.add('estado');

    if (tarea.completada) {
      //estado.textContent = 'Completada';
      estado.classList.add('completada');
    } else {
      //estado.textContent = 'Pendiente';
      estado.classList.add('pendiente');
    }

    // BOTÓN ELIMINAR
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.classList.add('eliminar');

    btnEliminar.addEventListener('click', () => {
      if (confirm('¿Seguro que deseas eliminar esta tarea?')) {
        tareas.splice(index, 1);
        guardarTareas();
        mostrarTareas();
      }
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(estado);
    li.appendChild(btnEliminar);

    listaTareas.appendChild(li);
  });
}

// Eventos filtros
filtroBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filtroBtns.forEach(b => b.classList.remove('activo'));
    btn.classList.add('activo');
    filtroActual = btn.dataset.filtro;
    mostrarTareas();
  });
});

// Eventos principales
agregarBtn.addEventListener('click', agregarTarea);

tareaInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') agregarTarea();
});

// Inicializar
mostrarTareas();
