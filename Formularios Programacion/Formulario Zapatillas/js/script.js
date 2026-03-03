const form = document.getElementById("formProducto");
const tabla = document.getElementById("tablaProductos");
const inputVideo = document.getElementById("video");
const preview = document.getElementById("previewVideo");

let productos = [];

inputVideo.addEventListener("change", function() {
    const file = this.files[0];
    if (file) {
        const url = URL.createObjectURL(file);
        preview.src = url;
        preview.style.display = "block";
    }
});

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;
    const categoria = document.getElementById("categoria").value;
    const videoFile = inputVideo.files[0];

    const producto = {
        id: Date.now(),
        nombre,
        precio,
        categoria,
        video: videoFile ? URL.createObjectURL(videoFile) : null
    };

    productos.push(producto);
    mostrarProductos();
    form.reset();
    preview.style.display = "none";
});

function mostrarProductos() {
    tabla.innerHTML = "";

    productos.forEach(prod => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${prod.nombre}</td>
            <td>$${prod.precio}</td>
            <td>${prod.categoria}</td>
            <td>
                ${prod.video ?
                `<video src="${prod.video}" width="120" controls></video>`
                : "Sin video"}
            </td>
            <td>
                <button class="delete-btn" onclick="eliminar(${prod.id})">
                    X
                </button>
            </td>
        `;

        tabla.appendChild(fila);
    });
}

function eliminar(id) {
    productos = productos.filter(p => p.id !== id);
    mostrarProductos();
}