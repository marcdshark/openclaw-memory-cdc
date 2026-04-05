export interface MemoryCdcConfig {
  mode: "hub" | "leaf";
  port: number;
  hub?: string;
}

export const DEFAULT_CONFIG: MemoryCdcConfig = {
  mode: "hub",
  port: 4222,
};
