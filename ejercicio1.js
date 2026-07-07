const movimientos = [100, -50, 200, -30, -20, 150];

let total = 0;
let cantidadRetiros = 0;

for (let i = 0; i < movimientos.length; i++) {
    total += movimientos[i];

    if (movimientos[i] < 0) {
    cantidadRetiros++;
    }
}

console.log("Total:", total);
console.log("Cantidad de retiros:", cantidadRetiros);