const form = document.getElementById('formulario');
const lista = document.getElementById('lista-citas');
const api = 'http://localhost:3000/citas';

form.onsubmit = async (e) => {
  e.preventDefault();
  const datos = {
    nombre: nombre.value,
    fecha: fecha.value,
    motivo: motivo.value
  };
  await fetch(api, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });
  location.reload();
};

async function cargarCitas() {
  const res = await fetch(api);
  const citas = await res.json();
  lista.innerHTML = '';
  citas.forEach(cita => {
    const item = document.createElement('li');
    item.textContent = `${cita.nombre} - ${cita.fecha} - ${cita.motivo}`;
    const btn = document.createElement('button');
    btn.textContent = 'Eliminar';
    btn.onclick = async () => {
      await fetch(`${api}/${cita._id}`, { method: 'DELETE' });
      location.reload();
    };
    item.appendChild(btn);
    lista.appendChild(item);
  });
}

cargarCitas();
