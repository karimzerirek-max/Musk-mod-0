const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function calcularCircunferencia(radio) {
  return 2 * Math.PI * radio;
}

rl.question("Introduce el radio: ", (input) => {
  const radio = parseFloat(input);

  if (isNaN(radio)) {
    console.log("Por favor, introduce un número válido");
  } else {
    const resultado = calcularCircunferencia(radio);
    console.log("La circunferencia es:", resultado);
  }

  rl.close();
});