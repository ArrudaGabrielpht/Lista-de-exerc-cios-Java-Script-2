//Sorteio de 20 números
let acimaDeCinco = 0;
let divisiveisPorTres = 0;

for (let i = 1; i <= 20; i++) {
  let numero = Math.floor(Math.random() * 11);
  console.log("Número sorteado: " + numero);

  if (numero > 5) {
    acimaDeCinco = acimaDeCinco + 1;
  }

  if (numero == 0) {
    divisiveisPorTres = divisiveisPorTres + 1;
  } else if (numero == 3) {
    divisiveisPorTres = divisiveisPorTres + 1;
  } else if (numero == 6) {
    divisiveisPorTres = divisiveisPorTres + 1;
  } else if (numero == 9) {
    divisiveisPorTres = divisiveisPorTres + 1;
  }
}

console.log("Quantidade acima de 5: " + acimaDeCinco);
console.log("Quantidade divisíveis por 3: " + divisiveisPorTres);
