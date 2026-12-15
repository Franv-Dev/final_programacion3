const { test } = require('node:test');
const assert = require('node:assert');
const { calcularPulsaciones } = require('./teclado');

test('ejemplo del enunciado: PERRO', () => {
  assert.deepStrictEqual(calcularPulsaciones('PERRO'), {
    secuencia: '7 - 33 - 777 - 777 - 666',
    total: 12,
  });
});

test('primera y ultima letra de las teclas de 3 y 4 letras', () => {
  assert.strictEqual(calcularPulsaciones('acsz').secuencia, '2 - 222 - 7777 - 9999');
});

test('acepta frases con espacios ignorando los espacios', () => {
  assert.deepStrictEqual(calcularPulsaciones('hola mundo'), {
    secuencia: '44 - 666 - 555 - 2 - 6 - 88 - 66 - 3 - 666',
    total: 18,
  });
});

test('rechaza vacio, solo espacios y numeros', () => {
  for (const entrada of ['', '   ', 'perro1', 'hola!']) {
    assert.throws(() => calcularPulsaciones(entrada));
  }
});