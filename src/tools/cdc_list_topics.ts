export interface AgentTopic {
  agent: string;
  role: string;
  lastEvent: string;
}

export async function cdcListTopics(): Promise<AgentTopic[]> {
  // TODO: list all agents in the swarm with their roles and last activity
  throw new Error("Not implemented");
}
