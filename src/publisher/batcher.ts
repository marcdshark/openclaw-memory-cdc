import type { CloudEvent } from "./formatter.js";

export class EventBatcher {
  private pending: CloudEvent[] = [];
  private timer: ReturnType<typeof setTimeout> | null = null;
  private readonly windowMs: number;

  constructor(windowMs = 30_000) {
    this.windowMs = windowMs;
  }

  add(_event: CloudEvent): void {
    // TODO: queue event, start flush timer if not running
    throw new Error("Not implemented");
  }

  flush(): CloudEvent[] {
    // TODO: merge pending events, clear timer, return batch
    throw new Error("Not implemented");
  }

  destroy(): void {
    if (this.timer) clearTimeout(this.timer);
    this.pending = [];
  }
}
