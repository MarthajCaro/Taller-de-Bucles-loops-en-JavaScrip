const numeros = [10, 20, 30, 40];

let posicion = -1;

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] === 30) {
    posicion = i;
    break;
    }
}

if (posicion !== -1) {
    console.log("Está en la posición:", posicion);
} else {
    console.log("No se encontró");
}