const prompt = require("prompt-sync")(); 

let valor_jantar = parseFloat(prompt("Digite o valor do jantar: R$ "));

let taxa_garcom = valor_jantar * 0.10;

let total_a_pagar = valor_jantar + taxa_garcom;


console.log(`Valor do Jantar: R$ ${valor_jantar.toFixed(2)}`);
console.log(`Taxa do Garçom: R$ ${taxa_garcom.toFixed(2)}`);
console.log(`Total a Pagar: R$ ${total_a_pagar.toFixed(2)}`);
