console.log("1) Calcular estadísticas de N notas");
console.log("2) Contar números pares e impares en un rango");
console.log("3) Generar una tabla de multiplicar");
console.log("4) Salir");
let seleccionar = parseInt(prompt("Seleccione una opción (1, 2, 3, 4)"));
while(seleccionar != 4) {
    //Opción 1
    if(seleccionar == 1){
        let arregloNotas = [];
        let notas = parseInt(prompt("Ingrese las notas (ingrese un número fuera de rango para terminar)"));
        // Bucle para registrar las notas
        while(notas >= 0 && notas <= 20){
            arregloNotas.push(notas);
            notas = parseInt(prompt("Ingrese las notas (ingrese un número fuera de rango para terminar)"));
        }
        // Submenú de operaciones
        console.log("1) Promedio\n" + "2) Valor máximo\n" + "3) Valor mínimo\n"
            + "4) Cantidad de pares e impares\n" + "5) Cuántos están por encima del promedio");
        let seleccionarNotas = parseInt(prompt("Seleccione su opción(1, 2, 3, 4, 5)"));
        // Cálculo del promedio o notas sobre el promedio
        if(seleccionarNotas == 1 || seleccionarNotas == 5){
            let sumaNotas = 0;
            for(let i = 0; i < arregloNotas.length; i++){
                sumaNotas += arregloNotas[i];
            }
            let promedio = sumaNotas/arregloNotas.length;
            //Promedio
            if(seleccionarNotas == 1){
                console.log("El promedio fue de: " + promedio.toFixed(2));
            //Estudiantes encima del promedio
            } else if(seleccionarNotas == 5){
                let contador1 = 0;
                for(let i = 0; i < arregloNotas.length; i++){
                    if(arregloNotas[i] > promedio){
                        contador1++;
                    }
                }
                console.log(contador1 + " estudiantes están por encima del promedio");
            }
        }
        //Nota máxima
        else if(seleccionarNotas == 2){
            console.log("La nota máxima fue de : " + Math.max(...arregloNotas));
        //Nota mínima
        } else if(seleccionarNotas == 3){
            console.log("La nota mínima fue de : " + Math.min(...arregloNotas));
        //Pares e impares
        } else if(seleccionarNotas == 4){
            let pares = 0, impares = 0;
            for(let nota of arregloNotas){
                if(nota % 2 == 0){
                    pares++;
                } else {
                    impares++;
                } 
            }
            console.log("Notas Pares: " + pares + " | Notas Impares: " + impares);
        //Validación
        } else {
            console.log("Valor no válido");
        }
    //Opción 2
    } else if(seleccionar == 2){
        let contar1 = parseInt(prompt("Ingrese primer número para el rango: "));
        let contar2 = parseInt(prompt("Ingrese segundo número para el rango: "));
        let contadorPares = 0, contadorImpares = 0;
        for(let i = Math.min(contar1,contar2); i <= Math.max(contar1,contar2); i++){
            if(i % 2 == 0){
                contadorPares++;
            } else {
                contadorImpares++;
            }
        }
        console.log("Número de pares: " + contadorPares + " | Número de impares: " + contadorImpares);
    //Opción 3
    } else if(seleccionar == 3){
        let nuevonumero = parseInt(prompt("Ingrese un número para tabla de multiplicar"));
        console.log("Tabla de multiplicar");
        for(let i = 1; i <= 12; i++){
            console.log(i + " x " + nuevonumero + " = " + (i*nuevonumero));
        }
    //Validación
    } else { 
        console.log("Valor invalido, ingrese de nuevo");
    }
    console.log("-------------------------");
    seleccionar = parseInt(prompt("Seleccione una opción (1, 2, 3, 4)"));
}
console.log("Fin del programa");