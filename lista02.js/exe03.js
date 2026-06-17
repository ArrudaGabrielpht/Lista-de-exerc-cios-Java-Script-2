//Idade e sexo de 5 pessoas
let homens = 0;
let mulheres = 0;
let somaIdadeGrupo = 0;
let somaIdadeHomens = 0;
let mulheresMais20 = 0;

for (let i = 1; i <= 5; i++) {
  let idade = i * 6;
  let sexo = "F";

  if (i == 1 || i == 3) {
    sexo = "M";
  }

  somaIdadeGrupo = somaIdadeGrupo + idade;

  if (sexo == "M") {
    homens = homens + 1;
    somaIdadeHomens = somaIdadeHomens + idade;
  }

  if (sexo == "F") {
    mulheres = mulheres + 1;
    if (idade > 20) {
      mulheresMais20 = mulheresMais20 + 1;
    }
  }
}

console.log("Homens cadastrados: " + homens);
console.log("Mulheres cadastradas: " + mulheres);
console.log("Média de idade do grupo: " + somaIdadeGrupo / 5);
console.log("Média de idade os homens: " + somaIdadeHomens / homens);
console.log("Mulheres com mais de 20: " + mulheresMais20);
