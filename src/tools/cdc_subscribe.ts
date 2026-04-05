export interface CdcSubscribeInput {
  agents: string[];
}

export async function cdcSubscribe(_input: CdcSubscribeInput): Promise<string> {
  // TODO: create JetStream consumers for specified agents
  // Persists to .cdc_subscriptions.json
  throw new Error("Not implemented");
}
