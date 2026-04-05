export class ContentDedup {
  async isDuplicate(_agentId: string, _content: string): Promise<boolean> {
    // TODO: SHA-256 hash content, check against .cdc_seen_hashes flat file
    throw new Error("Not implemented");
  }

  async markSeen(_agentId: string, _content: string): Promise<void> {
    // TODO: append hash to .cdc_seen_hashes
    throw new Error("Not implemented");
  }
}
