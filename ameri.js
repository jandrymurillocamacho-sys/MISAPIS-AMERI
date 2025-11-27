const API_URL = "http://localhost:3000/api/ameri";

const formSection = document.getElementById("formulario-section");
const form = document.getElementById("form-ameri");
const listaProductos = document.getElementById("lista-productos");

document.getElementById("btn-agregar").onclick = () => formSection.classList.remove("oculto");
document.getElementById("btn-cerrar-form").onclick = () => formSection.classList.add("oculto");

document.addEventListener("DOMContentLoaded", cargarProductos);

async function cargarProductos(){
  try{
    const res = await fetch(API_URL);
    const data = await res.json();
    listaProductos.innerHTML = "";

    if(!data.producciones) return;

    data.producciones.forEach(p => {
      listaProductos.innerHTML += `
        <div class="card">
          <img src="${p.img}">
          <h3>${p.producto}</h3>
          <p><b>Precio:</b> $${p.precio.toFixed(2)}</p>
          <p><b>Stock:</b> ${p.stock}</p>

          <button class="btn-eliminar" onclick="eliminarProducto('${p._id}')">
            ❌ Eliminar
          </button>
        </div>
      `;
    });

  }catch{
    listaProductos.innerHTML = "<p>Error catálogo</p>";
  }
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const nuevo = {
    img: img.value,
    producto: producto.value,
    precio: Number(precio.value),
    stock: Number(stock.value)
  };

  await fetch(API_URL, {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify(nuevo)
  });

  form.reset();
  formSection.classList.add("oculto");
  cargarProductos();
});

async function eliminarProducto(id){
  try{
    await fetch(`${API_URL}/${id}`, { method:"DELETE" });
    cargarProductos();
  }catch{ alert("No se eliminó"); }
}

window.eliminarProducto = eliminarProducto;
