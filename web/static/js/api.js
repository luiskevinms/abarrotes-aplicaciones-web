// Todas las llamadas a la API de Django (igual que ApiCliente en Java).
// Los datos se mandan y se reciben como JSON.

const API = "/api/";

// Hace la peticion y regresa el JSON de la respuesta.
// Si la API responde con error, lanza un Error con el mensaje de la API.
async function enviar(metodo, ruta, cuerpo) {
    const opciones = {
        method: metodo,
        headers: { "Content-Type": "application/json" },
    };
    if (cuerpo) {
        opciones.body = JSON.stringify(cuerpo); // objeto -> texto JSON
    }

    let respuesta;
    try {
        respuesta = await fetch(API + ruta, opciones);
    } catch (e) {
        throw new Error("No se pudo conectar con la API. ¿Esta corriendo Django?");
    }

    let datos = null;
    try {
        datos = await respuesta.json(); // texto JSON -> objeto
    } catch (e) {
        // la respuesta no era JSON
    }

    // 200 y 201 = todo bien. 400, 404, 500... = error
    if (!respuesta.ok) {
        // La API manda los errores asi: {"error": "mensaje"}
        throw new Error(datos && datos.error ? datos.error : "Error " + respuesta.status);
    }
    return datos;
}

// ---------------- Productos ----------------

function listarProductos() {
    return enviar("GET", "productos/");
}

function crearProducto(producto) {
    return enviar("POST", "productos/", producto);
}

function actualizarProducto(producto) {
    return enviar("PUT", "productos/" + producto.id + "/", producto);
}

function eliminarProducto(id) {
    return enviar("DELETE", "productos/" + id + "/");
}

// ---------------- Ventas ----------------

function listarVentas() {
    return enviar("GET", "ventas/");
}

function obtenerVenta(id) {
    return enviar("GET", "ventas/" + id + "/");
}

// Manda el carrito como: {"articulos": [ {"producto_id": 1, "cantidad": 2}, ... ]}
function registrarVenta(carrito) {
    return enviar("POST", "ventas/", { articulos: carrito });
}

// Da formato de dinero: 18 -> "$18.00"
function dinero(numero) {
    return "$" + Number(numero).toFixed(2);
}
