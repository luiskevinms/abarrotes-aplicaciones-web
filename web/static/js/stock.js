// Pagina de Stock: lista de productos.

// Pide los productos a la API y los pone en la tabla
async function cargarProductos() {
    try {
        const productos = await listarProductos();
        const tabla = document.getElementById("tablaProductos");
        tabla.innerHTML = ""; // borra las filas anteriores

        for (const p of productos) {
            const fila = tabla.insertRow();
            fila.insertCell().textContent = p.id;
            fila.insertCell().textContent = p.codigo;
            fila.insertCell().textContent = p.nombre;
            fila.insertCell().textContent = dinero(p.precio);
            fila.insertCell().textContent = p.stock;
        }
    } catch (error) {
        alert(error.message);
    }
}

// Al abrir la pagina se cargan los productos
cargarProductos();
