//Peso e altura de 7 pessoas
let mais90 = 0;
let magroBaixo = 0;
let altoGordo = 0;
let somaAlturas = 0;

for (let i = 1; i <= 7; i++) {
  let peso = 40 + i * 10;
  let altura = 1.45 + i * 0.08;

  somaAlturas = somaAlturas + altura;

  if (peso > 90) {
    mais90 = mais90 + 1;
  }

  if (peso < 50 && altura < 1.6) {
    magroBaixo = magroBaixo + 1;
  }

  if (altura > 1.9 && peso > 100) {
    altoGordo = altoGordo + 1;
  }
}

console.log("Média de altura: " + somaAlturas / 7);
console.log("Pessoas com mais de 90Kg: " + mais90);
console.log("Pessoas com menos de 50Kg e menos de 1.60m: " + magroBaixo);
console.log("Pessoas com mais de 1.90m e mais de 100Kg: " + altoGordo);
