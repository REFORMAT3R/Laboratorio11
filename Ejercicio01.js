let nota1 = 10;
let nota2 = 15;
let nota3 = 19;
let nota4 = -7;
let nota5 = 2;
let listaNotas = [nota1, nota2, nota3, nota4, nota5];
let promedio = 0;
for(let i = 0; i < listaNotas.length; i++){
    if(listaNotas[i] >= 0 && listaNotas[i] <= 20){
        promedio += listaNotas[i];
    }
}
promedio = promedio/listaNotas.length;
console.log("Suma de las notas válidas: " + promedio);