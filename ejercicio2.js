const prompt = require('prompt-sync')();
const pinCorrecto = "1234";
let intento = prompt("Escribe tu PIN: ");
while (intento !== pinCorrecto) {
    console.log("PIN incorrecto");
    intento = prompt("Intenta de nuevo: ");
}
console.log("Bienvenido a la app ");