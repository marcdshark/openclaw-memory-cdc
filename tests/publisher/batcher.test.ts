import { describe, it } from "vitest";

describe("EventBatcher", () => {
  it.todo("should queue events within the batch window");
  it.todo("should flush after the window expires");
  it.todo("should merge multiple events on flush");
  it.todo("should clear timer on destroy");
});
