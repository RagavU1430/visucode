export type Program = {
  id: string;
  user_id?: string;
  title: string;
  code: string;
  language: string;
  created_at: string;
  updated_at: string;
  is_favorite?: boolean;
};

export type ExampleProgram = {
  id: string;
  title: string;
  category: string;
  description: string;
  code: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
};

export type ConsoleOutput = {
  id: string;
  type: "output" | "error" | "system" | "log";
  message: string;
  timestamp: string;
};

export type ExecutionState = {
  isExecuting: boolean;
  executionTimeMs: number | null;
  status: "idle" | "running" | "success" | "error";
  errorCount: number;
};

export type EditorPosition = {
  lineNumber: number;
  column: number;
};

export type WorkspaceTab = "saved" | "examples" | "favorites" | "recent" | "settings";
