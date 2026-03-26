//Estruturas de dados

//Condicionais (If Else // Switch Case)

// IF ELSE

var precoProduto = 150;
// Se o preço do produto >= 100 - desconto de 10%

if (precoProduto >= 100) {
  console.log("Valor a pagar: " + precoProduto * 0.9);
} else {
  console.log("Valor a pagar: " + precoProduto);
}

console.log("--------------------------------------------------")

// condicional intermediária (else if)
// se preco > 200 15% desc - preco > 100 10% desc

if (precoProduto >= 100) {
    console.log("Valor a pagar: " + precoProduto * 0.9);
} else if (precoProduto >= 200) {
    console.log("Valor a pagar: " + (precoProduto*0.85));
} else{
    console.log("Valor a pagar: " + precoProduto);
}

console.log("--------------------------------------------------")

//Switv=ch Case
var mes = 4;
switch(mes){
    case 1:
        console.log("Janeiro");
        break;
    case 2:
        console.log("Fevereiro");
        break;
    case 3:
        console.log("Março");
        break;
    case 4:
        console.log("Abril");
        break;
    default:
        console.log("Outro mês");
        break;
}
                    
console.log("--------------------------------------------------")

//Estrutura de repetição

//for ()
for (let i=0; i<=10;i++){
    console.log(i);
}
console.log("--------------------------------------------------")

//while (incontáveis)
var continuar = true;
var numEscolhido = 3;
var contador = 0;
while(continuar){
    contador++;
    let numSorteado = Math.round(Math.random()*10);
    if(numSorteado == numEscolhido){
        continuar = false;
        console.log("ACERTOU!!!");
        console.log("Tentativas = "+contador);
    }
}

console.log("--------------------------------------------------")

// Funções (functions)
// Ações específicas que podem ser chamadas a qualquer momento dentro do código

function ola (nome){
    return "Olá, "+nome;
}

function hello (nome){ //function void
    console.log("Hello, "+nome);
}

// Chamando as funções
console.log(ola("Thayssa"));
hello("Thayssa")