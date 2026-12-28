import { expect, test } from "vitest";
import { crearLineaViva } from "./motor";

// Points of the resting word as Chrome's getPointAtLength produced them before the motor sampled curves itself.
const CHROME: [number, number, number][] = [[0, 136.491, 124.642], [60, 379.825, 73.704], [150, 237.841, 240.08], [300, 465.272, 185.381], [450, 649.92, 236.765], [599, 886.728, 175.677]];
// "fonly" (the word rolled into the F's bar) depends on the stroke piece indices, so it pins those too.
const CHROME_F: [number, number, number][] = [[200, 340.449, 229.238], [400, 376.854, 137.947], [599, 294.155, 142.769]];

test("the word matches the browser's path sampling and every line gets the same word", () => {
  const a = crearLineaViva(null, { modelo: true });
  const b = crearLineaViva(null, { modelo: true });
  const pa = Array.from({ length: a.N }, () => [0, 0]), pb = Array.from({ length: b.N }, () => [0, 0]);
  a.shape("rest", 0, pa);
  b.shape("rest", 0, pb);
  for (const [i, x, y] of CHROME) {
    expect(Math.abs(pa[i][0] - x)).toBeLessThan(0.01);
    expect(Math.abs(pa[i][1] - y)).toBeLessThan(0.01);
  }
  expect(pb).toEqual(pa);
  a.shape("fonly", 0, pa);
  for (const [i, x, y] of CHROME_F) {
    expect(Math.abs(pa[i][0] - x)).toBeLessThan(0.01);
    expect(Math.abs(pa[i][1] - y)).toBeLessThan(0.01);
  }
});
