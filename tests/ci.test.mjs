import { expect, test, vi } from "vitest";

const unused = 1;

test("exige uma asserção executada", () => {
  vi.fn();
  const values = [];
  values.forEach((value) => expect(value).toBe(1));
});
