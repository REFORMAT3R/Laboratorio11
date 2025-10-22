let numero = parseInt(prompt("Ingrese un número, ponga 0 para salir"));
while(numero != 0){
    console.log("Tabla de multiplicar");
    for(let i = 1; i < 13; i++){
        console.log(numero + " x " + i + " = " + (numero*i));
    }
    numero = parseInt(prompt("Ingrese un número, ponga 0 para salir"));
}