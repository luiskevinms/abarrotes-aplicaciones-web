// Pagina de Stock: lista de productos para agregar, editar o eliminar.

// Id del producto que se esta editando (null = producto nuevo)
let idEditando = null;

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

            // Boton para editar este producto
            const acciones = fila.insertCell();
            const btnEditar = document.createElement("button");
            btnEditar.textContent = "Editar";
            btnEditar.onclick = () => editarProducto(p);
            acciones.appendChild(btnEditar);

            // Boton para eliminar este producto
            const btnEliminar = document.createElement("button");
            btnEliminar.textContent = "Eliminar";
            btnEliminar.className = "peligro";
            btnEliminar.onclick = () => borrarProducto(p);
            acciones.appendChild(btnEliminar);
        }
    } catch (error) {
        alert(error.message);
    }
}

// Abre el dialogo vacio para un producto nuevo
function nuevoProducto() {
    idEditando = null;
    document.getElementById("formProducto").reset(); // limpia los campos
    document.getElementById("tituloDialogo").textContent = "Nuevo producto";
    document.getElementById("dlgProducto").showModal();
}

// Abre el dialogo con los datos del producto
function editarProducto(p) {
    idEditando = p.id;
    document.getElementById("txtCodigo").value = p.codigo;
    document.getElementById("txtNombre").value = p.nombre;
    document.getElementById("txtPrecio").value = p.precio;
    document.getElementById("txtStock").value = p.stock;
    document.getElementById("tituloDialogo").textContent = "Editar producto";
    document.getElementById("dlgProducto").showModal();
}

function cerrarDialogo() {
    document.getElementById("dlgProducto").close();
}

// Se ejecuta al dar clic en Guardar
async function guardarProducto(event) {
    event.preventDefault(); // evita que el formulario recargue la pagina

    const producto = {
        id: idEditando,
        codigo: document.getElementById("txtCodigo").value,
        nombre: document.getElementById("txtNombre").value,
        precio: Number(document.getElementById("txtPrecio").value),
        stock: Number(document.getElementById("txtStock").value),
    };

    try {
        if (idEditando === null) {
            await crearProducto(producto);      // POST
        } else {
            await actualizarProducto(producto); // PUT
        }
        cerrarDialogo();
        cargarProductos();
    } catch (error) {
        alert(error.message);
    }
}

// Pregunta y elimina el producto
async function borrarProducto(p) {
    if (!confirm("¿Eliminar " + p.nombre + "?")) return;

    try {
        await eliminarProducto(p.id);
        cargarProductos();
    } catch (error) {
        alert(error.message); // por ejemplo: el producto ya aparece en ventas
    }
}

// Al abrir la pagina se cargan los productos
cargarProductos();
