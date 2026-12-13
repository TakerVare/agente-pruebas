const test = require("node:test");
const assert = require("node:assert/strict");
const { slugify } = require("../src/slug");

test('slugify - casos básicos', () => {
  // Caso básico
  assert.equal(slugify("Hola Mundo"), "hola-mundo");

  // Diacríticos
  assert.equal(slugify("Canción Ñandú"), "cancion-nandu");

  // Puntuación y espacios
  assert.equal(slugify("  ¡Hola,   mundo!  "), "hola-mundo");

  // Un solo guion
  assert.equal(slugify("a --- b"), "a-b");
  assert.equal(slugify("a_b/c"), "a-b-c");

  // Sin guiones en los extremos
  assert.equal(slugify("--hola--"), "hola");

  // Números
  assert.equal(slugify("Top 10 de 2024"), "top-10-de-2024");

  // Casos límite
  assert.equal(slugify(""), "");
  assert.equal(slugify("¡¡!!"), "");
});

test('slugify - TypeError', () => {
  // Debe lanzar TypeError para tipos no string
  assert.throws(() => slugify(123), TypeError);
  assert.throws(() => slugify(null), TypeError);
  assert.throws(() => slugify(undefined), TypeError);
  assert.throws(() => slugify({}), TypeError);
  assert.throws(() => slugify([]), TypeError);
});