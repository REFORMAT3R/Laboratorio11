    let listaNumeros = [23, 16, 4, 6, 17, 2, 45, 60, 23, 18];
    let contadorPares = 0;
    let contadorImpares = 0;
    for(let i = 0; i < listaNumeros.length; i++){
        if(listaNumeros[i] % 2){
            contadorPares++;
        } else {
            contadorImpares++;
        }
    }
    console.log("Número de pares: " + contadorPares);
    console.log("Número de pares: " + contadorImpares);