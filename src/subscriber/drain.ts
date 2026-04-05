export class ConsumerDrain {
  async drain(_agentId: string, _maxMessages?: number): Promise<string[]> {
    // TODO: pull pending messages from JetStream consumer
    // Default cap: 10 messages per drain (injection cap)
    // Returns formatted sync blocks, acks consumed messages
    throw new Error("Not implemented");
  }
}
