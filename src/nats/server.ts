export class NatsServer {
  async start(): Promise<void> {
    // TODO: download NATS binary if missing, spawn on localhost:4222
    throw new Error("Not implemented");
  }

  async stop(): Promise<void> {
    // TODO: graceful shutdown of embedded NATS server
    throw new Error("Not implemented");
  }

  async health(): Promise<boolean> {
    // TODO: check if NATS server is responsive
    throw new Error("Not implemented");
  }
}
