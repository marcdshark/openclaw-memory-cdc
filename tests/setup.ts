import { vi } from "vitest";

export function createMockRuntime() {
  return {
    agent: {
      resolveAgentDir: vi.fn().mockReturnValue("/tmp/test-agent"),
      resolveAgentWorkspaceDir: vi.fn().mockReturnValue("/tmp/test-agent/workspace"),
    },
    config: {
      loadConfig: vi.fn(),
      writeConfigFile: vi.fn(),
    },
    logger: {
      debug: vi.fn(),
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
    },
  };
}
