// Verificação de idade:

var idade = 9

if (idade < 18){
    console.log("Você é menor de idade.")
} else {
    console.log("Você é maior de idade")
}

console.log("----------------------------------------------")

// Tabuada:

for (let i=0; i <= 20; i++){
    let resul = (i*5)
    console.log("- 5 * "+ i + " = " + resul);
}

console.log("----------------------------------------------");

// Verificação de números pares

for (let i=1; i <= 20; i++){
    if (i%2 == 0){
        console.log("- ",i);
    }
}