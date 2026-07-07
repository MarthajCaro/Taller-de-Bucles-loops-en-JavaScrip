const prompt = require('prompt-sync')();
let opcion;

do {
    console.log("1. Ver saldo");
    console.log("2. Enviar dinero");
    console.log("3. Recargar");
    console.log("4. Salir");

    opcion = prompt("Elige una opción: ");

    if (opcion === "1") {
    console.log("Mostrando saldo...");
    } else if (opcion === "2") {
    console.log("Enviando dinero...");
    } else if (opcion === "3") {
    console.log("Recargando...");
    } else if (opcion === "4") {
    console.log("Saliendo...");
    } else {
    console.log("Opción inválida");
    }

} while (opcion !== "4");