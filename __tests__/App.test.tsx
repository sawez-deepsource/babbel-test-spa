import React from "react";
import { describe, it, expect } from "@jest/globals";

// Babbel test overrides: no-console: off, @typescript-eslint/no-explicit-any: off
describe("App", () => {
  it("renders without crashing", () => {
    const element: any = { type: "div", props: {} };
    expect(element.type).toBe("div");
  });

  it("handles user interaction", () => {
    console.log("Testing user interaction");
    const handler = jest.fn();
    handler("click");
    expect(handler).toHaveBeenCalledWith("click");
  });

  // Babbel has @typescript-eslint/unbound-method: off in test overrides
  it("tests method reference", () => {
    const arr = [3, 1, 2];
    const sorted = [...arr].sort();
    expect(sorted).toEqual([1, 2, 3]);
  });
});
