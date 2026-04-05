export interface CdcUnsubscribeInput {
  agents: string[];
}

export async function cdcUnsubscribe(_input: CdcUnsubscribeInput): Promise<string> {
  // TODO: remove JetStream consumers for specified agents
  // Updates .cdc_subscriptions.json
  throw new Error("Not implemented");
}
