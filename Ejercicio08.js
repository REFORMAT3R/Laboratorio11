console.log("1) Calcular área del círculo");
console.log("2) Calcular área del rectángulo");
console.log("3) Salir");
let seleccion = parseInt(prompt("Seleccione una opción (1, 2, 3)"));
while(seleccion != 3){
    if(seleccion == 1) {
        let radio = parseFloat(prompt("Ingrese el radio:"));
        let areaCirculo = Math.PI * Math.pow(radio, 2);
        console.log("Área del círculo: " + areaCirculo.toFixed(2));
    } else if(seleccion == 2) {
        let base = parseFloat(prompt("Ingrese la base del rectángulo:"));
        let altura = parseFloat(prompt("Ingrese la altura del rectángulo:"));
        let areaRectangulo = base * altura;
        console.log("Área del rectángulo: " + areaRectangulo.toFixed(2));
    } else {
        console.log("Número inválido, ingrese de nuevo");
    }
    console.log("1) Calcular área del círculo");
    console.log("2) Calcular área del rectángulo");
    console.log("3) Salir");
    seleccion = parseInt(prompt("Seleccione una opción (1, 2, 3)"));
}
console.log("Saliendo del programa...");