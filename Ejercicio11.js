let miproducto1 = parseFloat(prompt("Ingrese el precio del producto (ingrese número 0 o menor para salir)"));
let total1 = 0;  // Guarda el total acumulado sin descuentos
let monto1 = 0;  // Guarda el total con el descuento aplicado
while (miproducto1 > 0) {
    // Suma el precio del producto al total acumulado
    total1 += miproducto1;
    // Determina el descuento según el monto acumulado
    if (total1 > 100) {
        monto1 = total1 * 0.9;  // Aplica descuento del 10%
        console.log("Tiene un descuento del 10%");
    } else if (total1 >= 50 && total1 <= 100) {
        monto1 = total1 * 0.95; // Aplica descuento del 5%
        console.log("Gana un cupón de 5%");
    } else {
        monto1 = total1;        // No hay descuento
        console.log("No aplica descuento");
    }
    console.log("Total actual: " + total1.toFixed(2));             
    console.log("Total parcial con descuento: " + monto1.toFixed(2)); 
    // Se pide otro producto para continuar el ciclo
    miproducto1 = parseFloat(prompt("Ingrese el precio del producto (ingrese número 0 o menor para salir)"));
}
console.log("Total a pagar: " + monto1.toFixed(2));