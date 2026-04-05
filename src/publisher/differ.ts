export interface MemoryDiff {
  additions: string[];
  deletions: string[];
  file: string;
}

export class MemoryDiffer {
  diff(_oldContent: string, _newContent: string, _file: string): MemoryDiff {
    // TODO: use 'diff' npm to compute structured text diff
    // Returns additions and deletions as line arrays
    throw new Error("Not implemented");
  }
}
