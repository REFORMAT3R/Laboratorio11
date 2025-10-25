let rango1 = parseInt(prompt("Ingrese un número para el rango, ponga un número menor a 2 para acabar"));
while(rango1 > 1){
    let arregloPrimos = [];
    for(let i = 1; i <= rango1; i++){
        let contadorPrimos = 0;
        for(let t = 1; t <= i; t++){
            if(i % t == 0){
                contadorPrimos++;
            }
        }
        if(contadorPrimos == 2){
            arregloPrimos.push(i);
        }
    }
    console.log("Todos los primos dentro del rango: " + arregloPrimos)
    rango1 = parseInt(prompt("Ingrese un número para el rango, ponga un número menor a 2 para acabar"));
}