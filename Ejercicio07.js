let rango2 = parseInt(prompt("Ingrese un número para el rango, ponga un número menor a 1 para acabar"));
while(rango2 > 0){
    let sumaTotal = 0;
    for(let i = 1; i <= rango2; i++){
        if(i % 5 !== 0){
            sumaTotal += i;
        }
    }
    console.log("La suma del rango dado (excepto múltiplos de 5) es: " + sumaTotal)
    rango2 = parseInt(prompt("Ingrese un número para el rango, ponga un número menor a 1 para acabar"));
}