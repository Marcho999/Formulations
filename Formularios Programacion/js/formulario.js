let productos = JSON.parse(localStorage.getItem("productos")) || [];
const tabla = document.getElementById("tablaProductos");
const preview = document.getElementById("previewImg");
let imagenBase64 = "";

// Vista previa archivo
document.getElementById("imagenFile").addEventListener("change",function(){
    const file = this.files[0];
    if(file){
        const reader = new FileReader();
        reader.onload = function(e){
            imagenBase64 = e.target.result;
            preview.src = imagenBase64;
            preview.style.display="block";
        }
        reader.readAsDataURL(file);
    }
});

// Vista previa URL
document.getElementById("imagenURL").addEventListener("input",function(){
    if(this.value.trim()!==""){
        imagenBase64 = this.value;
        preview.src = imagenBase64;
        preview.style.display="block";
    }
});

// Guardar producto
document.getElementById("productForm").addEventListener("submit",function(e){
    e.preventDefault();

    const producto = {
        nombre: document.getElementById("nombre").value,
        precio: document.getElementById("precio").value,
        categoria: document.getElementById("categoria").value,
        imagen: imagenBase64
    };

    productos.push(producto);
    localStorage.setItem("productos", JSON.stringify(productos));

    this.reset();
    preview.style.display="none";
    imagenBase64="";
    mostrarProductos();
});

// Mostrar productos
function mostrarProductos(){
    tabla.innerHTML="";
    productos.forEach((p,index)=>{
        tabla.innerHTML+=`
        <tr>
            <td><img src="${p.imagen}" class="table-img"></td>
            <td>${p.nombre}</td>
            <td>$${p.precio}</td>
            <td>${p.categoria}</td>
            <td><button class="btn-delete" onclick="eliminar(${index})">Eliminar</button></td>
        </tr>
        `;
    });
}

// Eliminar
function eliminar(index){
    productos.splice(index,1);
    localStorage.setItem("productos", JSON.stringify(productos));
    mostrarProductos();
}

mostrarProductos();