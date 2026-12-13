/**
 * Convierte un texto en un slug apto para URLs.
 * @param {string} texto - El texto a convertir en slug
 * @returns {string} El slug generado
 * @throws {TypeError} Si el argumento no es un string
 */
function slugify(texto) {
  // Validación: verificar que sea un string
  if (typeof texto !== "string") {
    throw new TypeError("slugify espera un string");
  }

  // Paso 1: Quitar diacríticos (tildes, ñ, etc.)
  // Usamos normalize("NFD") para descomponer los caracteres con marcas
  // Luego eliminamos las marcas combinantes con /\p{M}/gu
  let resultado = texto.normalize("NFD").replace(/\p{M}/gu, "");

  // Paso 2: Convertir a minúsculas
  resultado = resultado.toLowerCase();

  // Paso 3: Reemplazar secuencias no alfanuméricas por guiones
  // Usamos [^a-z0-9]+ para mantener solo letras y números ASCII
  // Esto es más seguro para URLs que \p{L} (letras Unicode)
  resultado = resultado.replace(/[^a-z0-9]+/g, "-");

  // Paso 4: Eliminar guiones de los extremos
  resultado = resultado.replace(/^-+|-+$/g, "");

  return resultado;
}

module.exports = { slugify };