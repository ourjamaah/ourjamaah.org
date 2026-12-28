import { describe, expect, it } from "vitest";
import { readHere, writeHere } from "./here";

const memory = () => {
  const data = new Map<string, string>();
  return () => ({
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  });
};

describe("saved location", () => {
  it("round-trips, rounded, and can be forgotten", () => {
    const store = memory();
    writeHere({ lat: 27.950575, lng: -82.457178 }, store);
    expect(readHere(store)).toEqual({ lat: 27.951, lng: -82.457 });
    writeHere(null, store);
    expect(readHere(store)).toBeNull();
  });

  it("keeps when the position was read, and drops a junk time", () => {
    const store = memory();
    writeHere({ lat: 28, lng: -82, at: 1_798_000_000_000 }, store);
    expect(readHere(store)?.at).toBe(1_798_000_000_000);
    store().setItem("here", '{"lat":28,"lng":-82,"at":"yesterday"}');
    expect(readHere(store)).toEqual({ lat: 28, lng: -82 });
  });

  it("drops junk", () => {
    for (const raw of ["not json", "null", '{"lat":"27","lng":1}', "[]"]) {
      const store = memory();
      store().setItem("here", raw);
      expect(readHere(store)).toBeNull();
    }
  });

  it("tolerates blocked storage", () => {
    const blocked = (): never => {
      throw new Error("SecurityError");
    };
    expect(readHere(blocked)).toBeNull();
    expect(() => writeHere({ lat: 1, lng: 2 }, blocked)).not.toThrow();
  });
});
