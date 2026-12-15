const readline = require('readline');

// Letras de cada tecla del 2 al 9, en el orden del teclado telefónico
const TECLADO = {
  2: 'abc',
  3: 'def',
  4: 'ghi',
  5: 'jkl',
  6: 'mno',
  7: 'pqrs',
  8: 'tuv',
  9: 'wxyz',
};

function calcularPulsaciones(entrada) {
  const texto = String(entrada).toLowerCase().trim();

  if (!texto || !/^[a-z\s]+$/.test(texto)) {
    throw new Error('Solo se permiten letras de la a a la z y espacios');
  }

  const soloLetras = texto.replace(/\s+/g, '');

  // 4. Convertimos cada letra en su grupo de teclas
  const grupos = [...soloLetras].map((letra) => {
    const [tecla, letras] = Object.entries(TECLADO).find(([, l]) => l.includes(letra));
    // Índice + 1 = cantidad de veces que se presiona esa tecla
    return tecla.repeat(letras.indexOf(letra) + 1);
  });

  return {
    secuencia: grupos.join(' - '),
    total: grupos.join('').length,
  };
}

module.exports = { calcularPulsaciones };


if (require.main === module) {
  const mostrarResultado = (entrada) => {
    try {
      const { secuencia, total } = calcularPulsaciones(entrada);
      console.log(`Secuencia: ${secuencia}`);
      console.log(`Total de pulsaciones: ${total}`);
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  };

  // Si pasaste la frase por argumento (ej: node logica/teclado.js "hola mundo")
  if (process.argv.length > 2) {
    mostrarResultado(process.argv.slice(2).join(' '));
  } else {
    // Si corriste solo: node logica/teclado.js -> te pide la frase por teclado
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    rl.question('Ingresá una palabra o frase: ', (entrada) => {
      mostrarResultado(entrada);
      rl.close();
    });
  }
}