export interface CdcPublishInput {
  content: string;
}

export async function cdcPublish(_input: CdcPublishInput): Promise<string> {
  // TODO: immediately publish explicit broadcast (no batch wait)
  throw new Error("Not implemented");
}
