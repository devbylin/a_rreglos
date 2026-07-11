// ============================================
// 1. CREAR LOS ARREGLOS
// ============================================

let arregloIzquierdo = [];  // Almacena edades del lado izquierdo
let arregloDerecho = [];    // Almacena edades del lado derecho

// ============================================
// 2. FUNCIÓN AGREGAR EDAD
// ============================================

function agregarEdad() {
    // 1. Obtener el valor de la caja de texto (id="edad")
    let cajaTexto = document.getElementById("edad");
    let valor = cajaTexto.value;

    // 2. Convertir a número entero
    let edad = parseInt(valor);

    // Validación: debe ser un número entre 1 y 120
    if (isNaN(edad) || edad < 1 || edad > 120) {
        alert("Ingresa una edad válida (1-120)");
        cajaTexto.value = "";
        cajaTexto.focus();
        return;
    }

    // 3. Agregar al arreglo izquierdo
    arregloIzquierdo.push(edad);

    // 4. Volver a pintar el arreglo izquierdo en pantalla
    pintarArregloIzquierdo();

    // Limpiar input
    cajaTexto.value = "";
    cajaTexto.focus();

    console.log(" Edad agregada: " + edad);
}
// ============================================
// 3. FUNCIÓN PINTAR ARREGLO IZQUIERDO
// ============================================

function pintarArregloIzquierdo() {
    // Obtener el tbody de la tabla izquierda
    let tbody = document.getElementById("tablaIzquierda");
    
    // Limpiar la tabla
    tbody.innerHTML = "";

    // Recorrer el arreglo izquierdo
    for (let i = 0; i < arregloIzquierdo.length; i++) {
        // Crear una fila
        let fila = document.createElement("tr");
        
        // Agregar las celdas con los datos
        fila.innerHTML = `
            <td>${arregloIzquierdo[i]}</td>
            <td>
                <button class="btn-eliminar" onclick="eliminarIzquierdo(${i})">
                    Eliminar
                </button>
            </td>
            <td>
                <button class="btn-mover" onclick="moverHaciaDerecha(${i})">
                    ➜
                </button>
            </td>
        `;
        
        // Agregar la fila a la tabla
        tbody.appendChild(fila);
    }
}
// ============================================
// 4. FUNCIÓN ELIMINAR IZQUIERDO
// ============================================

function eliminarIzquierdo(indice) {
    // Eliminar el elemento del arreglo en la posición 'indice'
    arregloIzquierdo.splice(indice, 1);
    
    // Volver a pintar el arreglo izquierdo
    pintarArregloIzquierdo();
    
    console.log("🗑️ Eliminado de izquierda, índice: " + indice);
}
// ============================================
// 5. FUNCIÓN PINTAR ARREGLO DERECHO
// ============================================

function pintarArregloDerecho() {
    // Obtener el tbody de la tabla derecha
    let tbody = document.getElementById("tablaDerecha");
    
    // Limpiar la tabla
    tbody.innerHTML = "";

    // Recorrer el arreglo derecho
    for (let i = 0; i < arregloDerecho.length; i++) {
        // Crear una fila
        let fila = document.createElement("tr");
        
        // Agregar las celdas (orden: Mover | Valor | Eliminar)
        fila.innerHTML = `
            <td>
                <button class="btn-mover" onclick="moverHaciaIzquierda(${i})">
                    ⬅
                </button>
            </td>
            <td>${arregloDerecho[i]}</td>
            <td>
                <button class="btn-eliminar" onclick="eliminarDerecho(${i})">
                    Eliminar
                </button>
            </td>
        `;
        
        // Agregar la fila a la tabla
        tbody.appendChild(fila);
    }
}
// ============================================
// 6. FUNCIÓN ELIMINAR DERECHO
// ============================================

function eliminarDerecho(indice) {
    // Eliminar el elemento del arreglo en la posición 'indice'
    arregloDerecho.splice(indice, 1);
    
    // Volver a pintar el arreglo derecho
    pintarArregloDerecho();
    
    console.log("🗑️ Eliminado de derecha, índice: " + indice);
}
// ============================================
// 7. FUNCIÓN MOVER HACIA DERECHA
// ============================================

function moverHaciaDerecha(indice) {
    // 1. Obtener el valor del arreglo izquierdo
    let valor = arregloIzquierdo[indice];
    
    // 2. Eliminar del arreglo izquierdo
    arregloIzquierdo.splice(indice, 1);
    
    // 3. Agregar al arreglo derecho
    arregloDerecho.push(valor);
    
    // 4. Volver a pintar ambos arreglos
    pintarArregloIzquierdo();
    pintarArregloDerecho();
    
    console.log("➡️ Movido a derecha: " + valor);
}// ============================================
// 8. FUNCIÓN MOVER HACIA IZQUIERDA
// ============================================

function moverHaciaIzquierda(indice) {
    // 1. Obtener el valor del arreglo derecho
    let valor = arregloDerecho[indice];
    
    // 2. Eliminar del arreglo derecho
    arregloDerecho.splice(indice, 1);
    
    // 3. Agregar al arreglo izquierdo
    arregloIzquierdo.push(valor);
    
    // 4. Volver a pintar ambos arreglos
    pintarArregloIzquierdo();
    pintarArregloDerecho();
    
    console.log("⬅️ Movido a izquierda: " + valor);
}
// ============================================
// INICIALIZAR AL CARGAR LA PÁGINA
// ============================================

    pintarArregloIzquierdo();
    pintarArregloDerecho();