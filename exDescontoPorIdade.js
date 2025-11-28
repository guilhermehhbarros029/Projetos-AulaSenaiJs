// 8. Desconto por faixa etária
//Crie um programa para calcular o valor do ingresso de cinema:
//• Crianças (menores de 18) → R$ 10.
//• Adultos (18 a 59 anos) → R$ 20.
//• Idosos (60 ou mais) → R$ 5.


let idade = 22

if (idade <= 18){
    console.log(`Sua idade é ${idade} você possui R$10 de desconto - Desconto Criança`)
} else if (idade <= 59){
    console.log(`Sua idade é ${idade} você possui R$20 de desconto - Desconto Adulto`)
} else if (idade >=60){
    console.log(`Sua idade é ${idade} você possui R$5 de desconto - Desconto Idoso`)
}