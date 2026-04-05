export class StreamManager {
  async ensureStream(): Promise<void> {
    // TODO: create SWARM_MEMORY JetStream stream if not exists
    throw new Error("Not implemented");
  }

  async createConsumer(_agentId: string, _filterSubject: string): Promise<void> {
    // TODO: create durable consumer for agent
    throw new Error("Not implemented");
  }

  async deleteConsumer(_agentId: string): Promise<void> {
    // TODO: remove durable consumer
    throw new Error("Not implemented");
  }
}
