"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { 
  Program, 
  ExampleProgram, 
  WorkspaceTab, 
  ConsoleOutput, 
  ExecutionState, 
  EditorPosition 
} from "../types/workspace";
import { 
  fetchUserPrograms, 
  saveProgram, 
  deleteProgram as deleteProgramService 
} from "../services/programs-service";
import { executePythonCode } from "../services/python-runner";

const DEFAULT_PYTHON_CODE = `print("Welcome to Code Visualizer")`;

export function useWorkspace(userId?: string, userName?: string) {
  const router = useRouter();

  // State management
  const [code, setCode] = useState<string>(DEFAULT_PYTHON_CODE);
  const [title, setTitle] = useState<string>("Untitled Python Program");
  const [currentProgramId, setCurrentProgramId] = useState<string | null>(null);
  const [lastSavedCode, setLastSavedCode] = useState<string>(DEFAULT_PYTHON_CODE);
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(null);

  const [savedPrograms, setSavedPrograms] = useState<Program[]>([]);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("examples");
  
  // UI Panels State
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState<boolean>(true);
  const [isConsoleOpen, setIsConsoleOpen] = useState<boolean>(true);

  // Test Case Modal State
  const [isTestCaseModalOpen, setIsTestCaseModalOpen] = useState<boolean>(false);
  const [testCase1, setTestCase1] = useState<string>("[64, 34, 25, 12, 22, 11, 90]");
  const [testCase2, setTestCase2] = useState<string>("23");

  // Editor State
  const [editorPosition, setEditorPosition] = useState<EditorPosition>({ lineNumber: 1, column: 1 });
  const [editorSettings, setEditorSettings] = useState({
    fontSize: 14,
    wordWrap: "on" as "on" | "off",
    lineNumbers: "on" as "on" | "off",
    minimap: false,
  });

  // Execution & Console
  const [consoleOutputs, setConsoleOutputs] = useState<ConsoleOutput[]>([]);
  const [executionState, setExecutionState] = useState<ExecutionState>({
    isExecuting: false,
    executionTimeMs: null,
    status: "idle",
    errorCount: 0,
  });

  // Save Modal State
  const [isSaveModalOpen, setIsSaveModalOpen] = useState<boolean>(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const isDirty = code !== lastSavedCode;

  // Load User Programs on mount
  useEffect(() => {
    async function loadInitialData() {
      const programs = await fetchUserPrograms(userId);
      setSavedPrograms(programs);
    }
    loadInitialData();
  }, [userId]);

  // Handle Run Trigger (Opens Test Case Modal)
  const handleRun = useCallback(() => {
    setIsTestCaseModalOpen(true);
  }, []);

  // Execute Python Code with user test cases
  const handleExecuteWithTestCases = useCallback(async (tc1: string, tc2: string) => {
    setTestCase1(tc1);
    setTestCase2(tc2);
    setIsConsoleOpen(true);
    setExecutionState((prev) => ({ ...prev, isExecuting: true, status: "running" }));

    const result = await executePythonCode(code, { testCase1: tc1, testCase2: tc2 });
    setConsoleOutputs(result.outputs);
    setExecutionState(result.state);

    if (result.state.status === "success") {
      toast.success("Execution completed successfully");
    } else if (result.state.status === "error") {
      toast.error("Execution failed with errors");
    }
  }, [code]);

  // Save Program
  const handleSave = useCallback(async () => {
    setIsSaving(true);
    try {
      const saved = await saveProgram({
        id: currentProgramId || undefined,
        title,
        code,
        userId,
      });

      setCurrentProgramId(saved.id);
      setLastSavedCode(code);
      setLastSavedTime(saved.updated_at);

      // Refresh list
      const updatedList = await fetchUserPrograms(userId);
      setSavedPrograms(updatedList);

      toast.success(`Program "${saved.title}" saved!`);
    } catch {
      toast.error("Could not save program.");
    } finally {
      setIsSaving(false);
    }
  }, [code, currentProgramId, title, userId]);

  // Visualize Navigation
  const handleVisualize = useCallback(() => {
    const searchParams = new URLSearchParams();
    searchParams.set("code", encodeURIComponent(code));
    searchParams.set("title", encodeURIComponent(title));
    searchParams.set("tc1", encodeURIComponent(testCase1));
    searchParams.set("tc2", encodeURIComponent(testCase2));
    router.push(`/workspace/visualize?${searchParams.toString()}`);
  }, [code, title, testCase1, testCase2, router]);

  // Handle Action Guard (Unsaved Changes check)
  const performActionWithGuard = (action: () => void) => {
    if (isDirty) {
      setPendingAction(() => action);
      setIsSaveModalOpen(true);
    } else {
      action();
    }
  };

  // New Program
  const handleNewProgram = () => {
    performActionWithGuard(() => {
      setCode(DEFAULT_PYTHON_CODE);
      setTitle("Untitled Python Program");
      setCurrentProgramId(null);
      setLastSavedCode(DEFAULT_PYTHON_CODE);
      setLastSavedTime(null);
      setConsoleOutputs([]);
      setExecutionState({ isExecuting: false, executionTimeMs: null, status: "idle", errorCount: 0 });
      toast.info("Created new blank program");
    });
  };

  // Load Program
  const handleLoadProgram = (prog: Program) => {
    performActionWithGuard(() => {
      setCode(prog.code);
      setTitle(prog.title);
      setCurrentProgramId(prog.id);
      setLastSavedCode(prog.code);
      setLastSavedTime(prog.updated_at);
      setConsoleOutputs([]);
      setExecutionState({ isExecuting: false, executionTimeMs: null, status: "idle", errorCount: 0 });
      toast.info(`Loaded "${prog.title}"`);
    });
  };

  // Load Example Program
  const handleLoadExample = (example: ExampleProgram) => {
    performActionWithGuard(() => {
      setCode(example.code);
      setTitle(example.title);
      setCurrentProgramId(null);
      setLastSavedCode(example.code);
      setLastSavedTime(null);
      setConsoleOutputs([]);
      setExecutionState({ isExecuting: false, executionTimeMs: null, status: "idle", errorCount: 0 });
      toast.info(`Loaded example "${example.title}"`);
    });
  };

  // Delete Program
  const handleDeleteProgram = async (id: string) => {
    await deleteProgramService(id, userId);
    setSavedPrograms((prev) => prev.filter((p) => p.id !== id));
    if (currentProgramId === id) {
      handleNewProgram();
    }
    toast.success("Program deleted.");
  };

  // Toggle Favorite
  const handleToggleFavorite = (id: string) => {
    setSavedPrograms((prev) =>
      prev.map((p) => (p.id === id ? { ...p, is_favorite: !p.is_favorite } : p))
    );
  };

  // Save Modal Action Handlers
  const handleModalSaveAndContinue = async () => {
    await handleSave();
    setIsSaveModalOpen(false);
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  };

  const handleModalDiscardAndContinue = () => {
    setIsSaveModalOpen(false);
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  };

  // Clear Console
  const handleClearConsole = () => {
    setConsoleOutputs([]);
    setExecutionState((prev) => ({ ...prev, status: "idle", executionTimeMs: null }));
  };

  return {
    code,
    setCode,
    title,
    setTitle,
    currentProgramId,
    isDirty,
    isSaving,
    lastSavedTime,
    savedPrograms,
    activeTab,
    setActiveTab,
    isSidebarOpen,
    setIsSidebarOpen,
    isRightPanelOpen,
    setIsRightPanelOpen,
    isConsoleOpen,
    setIsConsoleOpen,
    isTestCaseModalOpen,
    setIsTestCaseModalOpen,
    testCase1,
    testCase2,
    editorPosition,
    setEditorPosition,
    editorSettings,
    setEditorSettings,
    consoleOutputs,
    executionState,
    isSaveModalOpen,
    setIsSaveModalOpen,
    handleRun,
    handleExecuteWithTestCases,
    handleSave,
    handleVisualize,
    handleNewProgram,
    handleLoadProgram,
    handleLoadExample,
    handleDeleteProgram,
    handleToggleFavorite,
    handleModalSaveAndContinue,
    handleModalDiscardAndContinue,
    handleClearConsole,
  };
}
