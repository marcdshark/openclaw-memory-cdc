export interface CdcStatusResult {
  subscriptions: string[];
  pendingEvents: number;
  lastSync: string | null;
}

export async function cdcStatus(): Promise<CdcStatusResult> {
  // TODO: return current subscriptions and pending event count
  throw new Error("Not implemented");
}
