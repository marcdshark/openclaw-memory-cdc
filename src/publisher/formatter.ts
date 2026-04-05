export interface CloudEvent {
  specversion: "1.0";
  type: "openclaw.memory.updated";
  source: string;
  id: string;
  time: string;
  data: {
    agent: string;
    additions: string[];
    deletions: string[];
  };
}

export class EventFormatter {
  format(_agentId: string, _additions: string[], _deletions: string[]): CloudEvent {
    // TODO: build CloudEvents envelope with UUID, timestamp
    throw new Error("Not implemented");
  }
}
