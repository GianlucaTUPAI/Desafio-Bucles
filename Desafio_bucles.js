//Imprimir pares del 1 al 30:
for (let i = 0; i <= 30; i++) {
    if (i % 2 === 0){
        console.log(i);
    }
}

//Imprimir múltiplos de 4 en orden descendente:
for (let i = 100; i >= 0; i--) {
    if (i % 4 === 0){
        console.log(i);
    }
}

//Imprime la secuencia:
for (let i = 10; i >= -5; i-=3) {
    console.log(i);
}

//Suma todos los números pares del 1 al 50:
let suma = 0;
    for (let i = 1; i <= 50; i++) {
        if (i % 2 === 0){
            suma += i;
    }     
}
console.log("la suma de los numeros pares es:", suma)

//Factorial:
let multi = 1;{
    for (let i = 1; i <= 20; i++) {
        multi *= i;
    }
}
console.log("el resultado de todos los numero multiplicados es:", multi);