const prompt = require("prompt-sync")(); 

let precoProduto = parseFloat(prompt("Digite o preço do produto: R$ "));



let precoAVista = precoProduto * 0.90;

let precoParcelado = precoProduto / 3;

console.log(`Preço: R$ ${precoProduto.toFixed(2)}`);
console.log(`À Vista (com 10% de desconto): R$ ${precoAVista.toFixed(2)}`);
console.log(`Ou 3x de R$: ${precoParcelado.toFixed(2)} (sem juros)`);
