const prompt = require("prompt-sync")(); 


let dias = parseInt(prompt("Digite o número de dias da viagem: "));
let horas = parseInt(prompt("Digite o número de horas da viagem: "));


let totalHoras = (dias * 24) + horas;

console.log(`Total de Horas: ${totalHoras}`);
