import { describe, expect, it } from "vitest";

import { isCorrectPasscode } from "@/lib/passcode";

describe("passcode", () => {
  it("accepts 240127", () => {
    expect(isCorrectPasscode("240127")).toBe(true);
  });

  it("rejects any other code", () => {
    expect(isCorrectPasscode("123456")).toBe(false);
    expect(isCorrectPasscode("24012")).toBe(false);
    expect(isCorrectPasscode("")).toBe(false);
  });
});
