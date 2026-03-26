//Tipos de operadores:

// Operadores aritméticos(+ - * / %)

var a = 10;
var b = 3;
var c;

// soma
c = a+b;
console.log("Soma: " +c);

//subtração
c = a-b;
console.log("Subtração: "+c);

//Multiplicação
c = a*b;
console.log("Multiplicação: "+c);

// Divisão
c = a/b;
console.log("Divisão: "+c);

//Resto da divisão
c = a%b;
console.log("Resto da divisão: "+c)

//Operadores relacionais (> < >= <= == === != !==)

var a = 10;
var b = 20;
var c = "20";

console.log("Relacionais: "+ (a>b)); //false
//o que importa
console.log("Igualdade simples: "+ (b==c)); //true

console.log("Igualdade estrita: "+ (b===c)); // false

//Operadores lógicos (&& - E , || - OU , ! - NÃO)
var nota1 = 5;
var nota2 = 8;
console.log("Aprovação: "+nota1>7 && nota2>7); //false

console.log("Aprovação: "+ nota1>7 || nota2>7); //true
console.log("Negação: "+!true); //false