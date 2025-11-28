// 6. Classificação de idade
// Crie um programa que classifique a idade de uma pessoa:
// • 0 a 12 anos → "Criança".
// • 13 a 17 anos → "Adolescente".
// • 18 a 59 anos → "Adulto".
// • 60 anos ou mais → "Idoso".

let idade = 62

if (idade <= 12) {
    console.log(`Sua idade é ${idade}, então você é uma Criança`)
} else if (idade <= 17) {
    console.log(`Sua idade é ${idade}, então você é um Adolescente`)
} else if ( idade <= 59) {
    console.log(`Sua idade é ${idade}, então você é um Adulto`)
} else if ( idade >= 60) {
    console.log (`Sua idade é ${idade}, então você é um Idoso`)
}