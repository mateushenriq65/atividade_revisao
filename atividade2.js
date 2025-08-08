const prompt = require("prompt-sync")();  

let velocidade_via = parseFloat(prompt("Digite a velocidade permitida (em km/h): "));
let velocidade_condutor = parseFloat(prompt("Digite a velocidade do condutor (em km/h): "));


if (velocidade_condutor <= velocidade_via) {
    console.log("Sem Multa");
} 

else if (velocidade_condutor <= (velocidade_via * 1.2)) {
    console.log("Multa Leve");
} 

else {
    console.log("Multa Grave");
}

