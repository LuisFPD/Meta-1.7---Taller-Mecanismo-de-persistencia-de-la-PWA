const form = document.getElementById("formArticulo");
const lista = document.getElementById("lista");

async function obtenerArticulos() {
    const res = await fetch("/api/articulos");
    const data = await res.json();
    renderizar(data);
}

function renderizar(articulos) {
    lista.innerHTML = "";

    articulos.forEach(articulo => {
        const div = document.createElement("div");
        div.className = "articulo";

        div.innerHTML = `
            <strong>${articulo.titulo}</strong><br>
            Autor: ${articulo.autor}<br>
            Estado: ${articulo.estatus}<br>
            <button onclick="eliminar(${articulo.id})">Eliminar</button>
            <hr>
        `;

        lista.appendChild(div);
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;
    const resumen = document.getElementById("resumen").value;

    await fetch("/api/articulos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo, autor, resumen })
    });

    form.reset();
    obtenerArticulos();
});

async function eliminar(id) {
    await fetch(`/api/articulos/${id}`, {
        method: "DELETE"
    });
    obtenerArticulos();
}

obtenerArticulos();