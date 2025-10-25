let presupuesto = parseFloat(prompt("Ingrese su presupuesto total:"));
let total2 = 0;
let monto2 = 0;
let miproducto2 = parseFloat(prompt("Ingrese el precio del producto (ingrese número 0 o menor para salir):"));
while (miproducto2 > 0) {
    // Simulamos cuánto sería el nuevo total si se agrega el producto
    let nuevoTotal = total2 + miproducto2;
    let nuevoMonto = nuevoTotal;
    // Calcular descuento sobre ese nuevo total
    if (nuevoTotal > 100) {
        nuevoMonto = nuevoTotal * 0.9;
    } else if (nuevoTotal >= 50 && nuevoTotal <= 100) {
        nuevoMonto = nuevoTotal * 0.95;
    }
    // Ahora verificamos si con el descuento entra en el presupuesto
    if (nuevoMonto > presupuesto) {
        console.log("No puede agregar este producto. Supera su presupuesto.");
    } else {
        total2 = nuevoTotal;
        monto2 = nuevoMonto;
        // Mostrar estado actual
        if (total2 > 100) {
            console.log("Tiene un descuento del 10%");
        } else if (total2 >= 50 && total2 <= 100) {
            console.log("Gana un cupón de 5%");
        } else {
            console.log("No aplica descuento");
        }
        console.log("Presupuesto sobrante: " + (presupuesto - monto2).toFixed(2));
        console.log("Total actual sin descuento: " + total2.toFixed(2));
        console.log("Total parcial con descuento: " + monto2.toFixed(2));
    }
    console.log("-----------------------------");
    miproducto2 = parseFloat(prompt("Ingrese el precio del producto (ingrese número 0 o menor para salir):"));
}
console.log("Total final a pagar: " + monto2.toFixed(2));
console.log("Presupuesto restante: " + (presupuesto - monto2).toFixed(2));