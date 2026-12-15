// Letras de cada tecla, en el orden en que aparecen en el telefono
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

function calcularPulsaciones(palabra) {
  const texto = String(palabra).toLowerCase();

  if (!/^[a-z]+$/.test(texto)) {
    throw new Error('La palabra solo puede tener letras de la a a la z');
  }

  const grupos = [...texto].map((letra) => {
    const [tecla, letras] = Object.entries(TECLADO).find(([, l]) => l.includes(letra));
    // la posicion de la letra en la tecla es la cantidad de veces que se presiona
    return tecla.repeat(letras.indexOf(letra) + 1);
  });

  return {
    secuencia: grupos.join(' - '),
    total: grupos.join('').length,
  };
}

module.exports = { calcularPulsaciones };

// se ejecuta solo si corro el archivo desde la consola
if (require.main === module) {
  try {
    const { secuencia, total } = calcularPulsaciones(process.argv[2] ?? '');
    console.log(`Secuencia: ${secuencia}`);
    console.log(`Total de pulsaciones: ${total}`);
  } catch (error) {
    console.error(error.message);
    console.error('Uso: node logica/teclado.js <palabra>');
    process.exitCode = 1;
  }
}
