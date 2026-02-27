
let productos = JSON.parse(localStorage.getItem("productos")) || [];

function guardar(){
    localStorage.setItem("productos", JSON.stringify(productos));
    render();
}

function agregarProducto(){
    const nombre = document.getElementById("nombre").value;
    const precio = parseFloat(document.getElementById("precio").value);
    const stock = parseInt(document.getElementById("stock").value);

    productos.push({nombre, precio, stock});
    guardar();
}

function eliminarProducto(index){
    productos.splice(index,1);
    guardar();
}

function render(){
    const tabla = document.getElementById("tablaProductos");
    tabla.innerHTML = "";
    productos.forEach((p,i)=>{
        tabla.innerHTML += `<tr>
            <td>${p.nombre}</td>
            <td>$${p.precio}</td>
            <td>${p.stock}</td>
            <td><button class="btn btn-danger btn-sm" onclick="eliminarProducto(${i})">Eliminar</button></td>
        </tr>`;
    });
}

render();
