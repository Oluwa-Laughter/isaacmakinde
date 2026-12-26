/**
 * The classical Hill cipher (Lester Hill, 1929) on pairs of letters.
 *
 * A = 0 to Z = 25. Each pair is a column vector, multiplied by KEY and reduced
 * modulo 26. It works backwards because det(KEY) = 9 shares no factor with 26,
 * so KEY has an inverse modulo 26.
 *
 * For teaching only. It is linear, so a few known letters reveal the key.
 */
export const MODULUS = 26;
export const KEY = [[3, 3], [2, 5]];
const PAD = "X";

const mod = (n) => ((n % MODULUS) + MODULUS) % MODULUS;
const number = (letter) => letter.charCodeAt(0) - 65;
const letter = (n) => String.fromCharCode(65 + n);
const multiply = ([[a, b], [c, d]], [x, y]) => [a * x + b * y, c * x + d * y];

export function invert([[a, b], [c, d]]) {
  const det = mod(a * d - b * c);
  for (let k = 1; k < MODULUS; k++) {
    if (mod(det * k) === 1) return [[mod(d * k), mod(-b * k)], [mod(-c * k), mod(a * k)]];
  }
  throw new Error("This key has no inverse modulo 26.");
}

/** Keeps A to Z. Accents are dropped, everything else is skipped. */
export const lettersOf = (text) => text.normalize("NFD").toUpperCase().replace(/[^A-Z]/g, "");

function transform(key, text) {
  const letters = lettersOf(text);
  const padded = letters.length % 2 ? letters + PAD : letters;
  const blocks = (padded.match(/../g) || []).map((input) => {
    const values = [...input].map(number);
    const product = multiply(key, values);
    const reduced = product.map(mod);
    return { input, values, product, reduced, output: reduced.map(letter).join("") };
  });
  return { input: padded, padded: padded !== letters, blocks, output: blocks.map((b) => b.output).join("") };
}

export const encrypt = (text, key = KEY) => transform(key, text);
export const decrypt = (text, key = KEY) => transform(invert(key), text);
