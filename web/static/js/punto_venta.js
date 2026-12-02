// Punto de venta: se eligen articulos, se agregan al carrito y se cobra.

let productos = []; // los productos que vienen de la API
let carrito = [];   // cada elemento: {producto_id, nombre, cantidad, precio_unitario}

// Llena el select con los productos de la API
async function cargarProductos() {
    try {
        productos = await listarProductos();
        const combo = document.getElementById("cmbProductos");
        combo.innerHTML = "";

        productos.forEach((p, i) => {
            const opcion = document.createElement("option");
            opcion.value = i; // posicion del producto en el arreglo
            opcion.textContent = p.nombre + " - " + dinero(p.precio) + " (stock: " + p.stock + ")";
            combo.appendChild(opcion);
        });
    } catch (error) {
        alert(error.message);
    }
}

function agregar() {
    const p = productos[document.getElementById("cmbProductos").value];
    if (!p) return;

    const cantidad = Number(document.getElementById("txtCantidad").value);
    if (cantidad < 1) {
        alert("La cantidad debe ser mayor a 0");
        return;
    }

    // Si el producto ya esta en el carrito, solo se suma la cantidad
    const existente = carrito.find(d => d.producto_id === p.id);
    if (existente) {
        existente.cantidad += cantidad;
    } else {
        carrito.push({
            producto_id: p.id,
            nombre: p.nombre,
            cantidad: cantidad,
            precio_unitario: p.precio,
        });
    }
    actualizarTabla();
}

function quitar(posicion) {
    carrito.splice(posicion, 1); // borra 1 elemento en esa posicion
    actualizarTabla();
}

// Manda el carrito a la API para registrar la venta
async function cobrar() {
    if (carrito.length === 0) {
        alert("El carrito esta vacio");
        return;
    }

    try {
        const venta = await registrarVenta(carrito);
        alert("Venta #" + venta.id + " registrada.\nTotal: " + dinero(venta.total));
        carrito = [];
        actualizarTabla();
        cargarProductos(); // el stock cambio, se recarga el select
    } catch (error) {
        alert(error.message); // por ejemplo: no hay suficiente stock
    }
}

// Vuelve a dibujar la tabla con lo que hay en el carrito y calcula el total
function actualizarTabla() {
    const tabla = document.getElementById("tablaCarrito");
    tabla.innerHTML = "";
    let total = 0;

    carrito.forEach((d, i) => {
        const subtotal = d.cantidad * d.precio_unitario;
        total += subtotal;

        const fila = tabla.insertRow();
        fila.insertCell().textContent = d.nombre;
        fila.insertCell().textContent = d.cantidad;
        fila.insertCell().textContent = dinero(d.precio_unitario);
        fila.insertCell().textContent = dinero(subtotal);

        const btnQuitar = document.createElement("button");
        btnQuitar.textContent = "Quitar";
        btnQuitar.className = "peligro";
        btnQuitar.onclick = () => quitar(i);
        fila.insertCell().appendChild(btnQuitar);
    });

    document.getElementById("lblTotal").textContent = "Total: " + dinero(total);
}

// Al abrir la pagina se cargan los productos
cargarProductos();
