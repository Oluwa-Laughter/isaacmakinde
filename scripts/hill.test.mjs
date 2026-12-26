import assert from "node:assert/strict";
import { test } from "node:test";
import { KEY, decrypt, encrypt, invert, lettersOf } from "../src/lib/hillCipher.js";

test("matches the published vector: HELP becomes HIAT", () => {
  assert.equal(encrypt("HELP").output, "HIAT");
  assert.equal(decrypt("HIAT").output, "HELP");
});
test("the inverse key is [15 17; 20 9]", () => assert.deepEqual(invert(KEY), [[15, 17], [20, 9]]));
test("shows its working for IM", () => {
  assert.deepEqual(encrypt("IM").blocks, [{ input: "IM", values: [8, 12], product: [60, 76], reduced: [8, 24], output: "IY" }]);
});
test("all 676 pairs come back, and no two share a ciphertext", () => {
  const seen = new Set();
  for (let a = 65; a < 91; a++) for (let b = 65; b < 91; b++) {
    const pair = String.fromCharCode(a, b);
    const { output } = encrypt(pair);
    assert.equal(decrypt(output).output, pair);
    seen.add(output);
  }
  assert.equal(seen.size, 676);
});
test("pads odd lengths, and skips what is not a letter", () => {
  assert.equal(encrypt("CAT").input, "CATX");
  assert.equal(encrypt("CAT").padded, true);
  assert.equal(encrypt("help!").output, encrypt("h-e l 1 p").output);
  assert.equal(lettersOf("Adé 42"), "ADE");
  assert.equal(lettersOf("ọlá"), "OLA");
});
test("empty or letterless input gives no blocks", () => {
  for (const text of ["", "   ", "123", "🙂"]) assert.deepEqual(encrypt(text).blocks, []);
});
test("rejects a key with no inverse", () => assert.throws(() => invert([[2, 4], [6, 8]]), /no inverse/));
