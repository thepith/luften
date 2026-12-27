// Aufruf: node --test tests/*.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const K = new Function(html.match(/<script id="kern">([\s\S]*?)<\/script>/)[1] + "\nreturn Kern;")();
const S = { lo: 40, hi: 60, std: 20 };
const near = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} statt ${b}`);
const A = (t, h, ti = 20, hi = null) => K.assess({ t, h }, { t: ti, h: hi }, S);

test("Sättigungsdampfdruck passt zu Tabellenwerten", () => { near(K.sat(0), 6.11, .02); near(K.sat(20), 23.39, .1); near(K.sat(30), 42.45, .2); });
test("Außenluft wird auf Innentemperatur umgerechnet", () => { near(K.after({ t: 5, h: 90 }, 20, null, 1), 33.6, .5); near(K.after({ t: 20, h: 55 }, 20, null, 1), 55, 1e-9); });
test("halber Austausch liegt in der Mitte, Obergrenze 100 %", () => { near(K.after({ t: 20, h: 40 }, 20, 60, .5), 50, 1e-9); assert.equal(K.after({ t: 30, h: 90 }, 18, null, 1), 100); });
test("ohne Innenfeuchte", () => { assert.equal(A(12, 80).why, "good"); assert.equal(A(0, 80).why, "dryair"); assert.equal(A(5, 80).short, ""); assert.equal(A(22, 80).ok, false); });
test("zu feuchte Wohnung", () => { assert.equal(A(12, 80, 20, 70).why, "dries"); assert.equal(A(0, 90, 20, 70).short, ""); assert.equal(A(22, 80, 20, 70).ok, false); });
test("zu trockene Wohnung", () => { assert.equal(A(-5, 80, 20, 30).why, "dry"); assert.equal(A(12, 80, 20, 30).why, "moist"); });
test("gute Feuchte: kein Anlass", () => { const a = A(12, 80, 20, 50); assert.equal(a.ok, true); assert.equal(a.need, false); });
test("zu warm: nur bei kühlerer Außenluft", () => { assert.equal(A(30, 30, 26, 50).why, "heat"); assert.equal(A(18, 70, 26, 50).why, "cool"); });
const H = (list, ti, hi) => list.map(([hour, t, h, today = true]) => ({ hour, t, h, today, a: A(t, h, ti, hi) }));
test("beste Zeit: kleinster Temperaturunterschied, nachts nie, heute zuerst", () => {
  const b = K.best(H([[3, 14, 60], [10, 5, 80], [14, 9, 70], [15, 8.5, 70], [18, 4, 80], [9, 13, 60, false]], 20, 70));
  assert.equal(b.top.hour, 14); assert.equal(b.from.hour, 14); assert.equal(b.to.hour, 15);
});
test("beste Zeit im Sommer: kühlste Stunde; keine, wenn alles ungünstig", () => {
  assert.equal(K.best(H([[7, 16, 70], [14, 30, 40], [22, 21, 60]], 26, 50)).top.hour, 7);
  assert.equal(K.best(H([[12, 25, 90], [13, 26, 90]], 20, 70)), null);
});
test("Regen und Sturm", () => {
  assert.deepEqual(K.weather({ mm: 1, p: 80, code: 61, gust: 70 }), { wet: "Regen", wind: "Sturm" });
  assert.deepEqual(K.weather({ mm: .5, p: null, code: 73, gust: 52 }), { wet: "Schnee", wind: "Böen" });
  assert.deepEqual(K.weather({ mm: 0, p: 10, code: 3, gust: 20 }), { wet: "", wind: "" });
});
test("nur kurz: extrem trocken, sehr kalt oder steigende Feuchte", () => {
  assert.equal(A(5, 30).short, "dry"); assert.equal(A(-5, 100, 16).short, "cold"); assert.equal(A(-4, 100, 16).short, "");
  assert.equal(A(12, 80, 20, 45).short, "rise"); assert.equal(A(12, 80, 20, 45).need, false); assert.equal(A(12, 80, 20, 55).short, "");
  assert.equal(A(12, 80, 20, 30).short, ""); // zu trocken: Steigen ist erwünscht
  assert.equal(A(18, 70, 24, 45).short, "rise");
  assert.equal(A(22, 80).short, "");
});
