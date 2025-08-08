const prompt = require("prompt-sync")(); 

let valorConta = parseFloat(prompt("Digite o valor total da conta: R$ "));
let numeroClientes = parseInt(prompt("Digite o número de clientes: "));


let valorPorCliente = valorConta / numeroClientes;


console.log(`Valor da Conta: R$ ${valorConta.toFixed(2)}`);
console.log(`Número de Clientes: ${numeroClientes}`);
console.log(`Valor por Cliente: R$ ${valorPorCliente.toFixed(2)}`);
