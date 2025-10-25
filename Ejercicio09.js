let nuevoNumero = parseInt(prompt("Ingrese un número para verificar si es Armstrong (ingrese menor a 1 para terminar)"));
while (nuevoNumero > 0) {
     // Convertimos el número a texto para poder recorrer cada dígito.
    let numTexto = nuevoNumero.toString();
    // Calculamos cuántos dígitos tiene el número         
    let n = numTexto.length; 
    let suma = 0;                 
    for (let i = 0; i < n; i++) {
        // Convertimos el carácter del texto en un número entero
        let digito = parseInt(numTexto[i]);
        // Elevamos el dígito a la potencia del número de cifras (n)
        // y lo sumamos al total acumulado
        suma += Math.pow(digito, n);         
    }
    // Si la suma de las potencias de los dígitos es igual al número original,
    // entonces es un número Armstrong.
    if (suma === nuevoNumero) {
        console.log(nuevoNumero + " es un número Armstrong");
    } else {
        console.log(nuevoNumero + " NO es un número Armstrong");
    }
    nuevoNumero = parseInt(prompt("Ingrese un número para verificar si es Armstrong (ingrese menor a 1 para terminar)"));
}
console.log("Programa terminado.");