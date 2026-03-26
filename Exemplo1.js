//Introdução ao JavaScript

//Tipos de dados (Escopo, tipagem)

//tipo string
var nome = "João"; //Declaração da variável nome
nome = "Pedro"; //Redefenindo o valor
var nome = "Maria"; //Redeclarando a variável

//Tipo Números
let idade = 25; //Declarando a idade
idade = 30; //redefinir o valor
// let idade = 40 --> não funciona

// tipo number
const PI = 3.14;
// PI = 3.33; --> erro valor
// const PI = 4.56; não pode redeclarar

// tipo boolean
var aprovado = true;
aprovado = false;

// tipo undefined
var media;

// tipo null - vazio
var info = null;

// printar as informações

console.log("Nome: "+ nome);
console.log("Idade: "+ idade);
console.log("PI: "+ PI);
console.log("Aprovado: "+ aprovado);
console.log("Média: "+ media);
console.log("Informação: "+ info);