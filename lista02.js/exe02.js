//Idade de 10 pessoas
let somaIdades = 0;
let maioresDeDezoito = 0;
let menoresDeCinco = 0;
let maiorIdade = 0;

for (let i = 1; i <= 10; i++) {
  // Simulando que a cada rodada do laço, uma pessoa digita sua idade
  // Usamos o i para gerar idades diferentes para o teste rodar sozinho
  let idade = i * 6;

  somaIdades = somaIdades + idade;

  if (idade > 18) {
    maioresDeDezoito = maioresDeDezoito + 1;
  }

  if (idade < 5) {
    menoresDeCinco = menoresDeCinco + 1;
  }

  if (idade > maiorIdade) {
    maiorIdade = idade;
  }
}

console.log("Média de idade: " + somaIdades / 10);
console.log("Maiores de 18: " + maioresDeDezoito);
console.log("Menores de 5: " + menoresDeCinco);
console.log("Maior idade: " + maiorIdade);
