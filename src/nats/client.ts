export class NatsClient {
  async connect(): Promise<void> {
    // TODO: connect to NATS server, handle reconnection
    throw new Error("Not implemented");
  }

  async disconnect(): Promise<void> {
    // TODO: drain and close connection
    throw new Error("Not implemented");
  }

  async publish(_subject: string, _data: Uint8Array): Promise<void> {
    // TODO: publish message to subject
    throw new Error("Not implemented");
  }
}
