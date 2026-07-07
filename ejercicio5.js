const usuarios = [
    { nombre: "María", movimientos: [100, -50, 200] },
    { nombre: "Santiago", movimientos: [300, -100, -50] },
    { nombre: "Nicolas", movimientos: [500, -200, 100] }
];
for (let i = 0; i < usuarios.length; i++) {

    let totalUsuario = 0;

    for (let j = 0; j < usuarios[i].movimientos.length; j++) {
    totalUsuario += usuarios[i].movimientos[j];
    }

    console.log(usuarios[i].nombre, "total:", totalUsuario);
}