const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function calcularCircunferencia(radio) {
  return 2 * Math.PI * radio;
}
function calcularArea(radio)  {
  return Math.PI * radio * radio;
}

rl.question("Introduce el radio: ", (input) => {
  const radio = parseFloat(input);

  if (isNaN(radio) || radio <=0) {
    console.log("Por favor, introduce un número positivo válido");
  } else {
    const circunferencia = calcularcircunferencia (radio);
    const area = calcularArea(radio);
    
    console.log("n===== RESULTADOS =====");
    console.log(`Radio: ${radio}`);
    console.log(`Circunferencia: ${circunferencia.tofixed(2)} `);
    console.log(`Area: ${area.tofixed(2)}`)
    console.log("=====================");
    }


  rl.close();
});
