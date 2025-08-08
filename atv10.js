const prompt = require("prompt-sync")(); 

let numeroInicial = parseInt(prompt("Digite o número inicial: "));

for (let i = numeroInicial; i >= 0; i--) {
    console.log(i);
}
