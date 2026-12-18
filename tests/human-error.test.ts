import { describe, expect, it } from "vitest";
import { humanError } from "@/lib/ui/human-error";

describe("humanError provider failures", () => {
  const down = { title: "The service didn't respond.", next: "No credits were charged. Try again later or switch engine." };
  it("maps 5xx, timeout and connection failures", () => {
    expect(humanError({ kind: "generation_failed", ambiguous: false, message: "x", failCode: "500" })).toEqual(down);
    expect(humanError({ kind: "generation_failed", ambiguous: false, message: "ConnectException: Operation timed out" })).toEqual(down);
  });
  it("keeps other failures", () => {
    expect(humanError({ kind: "generation_failed", ambiguous: false, message: "Content policy", failCode: "501" }).next).toBe("Try a different prompt or settings.");
  });
});
