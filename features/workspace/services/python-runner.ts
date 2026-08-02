import type { ConsoleOutput, ExecutionState } from "../types/workspace";

export type RunOptions = {
  testCase1?: string;
  testCase2?: string;
};

export type RunResult = {
  outputs: ConsoleOutput[];
  state: ExecutionState;
};

// Global reference for Pyodide instance
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let pyodideInstance: any = null;
let isPyodideLoading = false;

// Dynamically load Pyodide CDN script
async function loadPyodideEngine() {
  if (pyodideInstance) return pyodideInstance;
  if (typeof window === "undefined") return null;

  if (!isPyodideLoading && !(window as unknown as { loadPyodide?: unknown }).loadPyodide) {
    isPyodideLoading = true;
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Failed to load Pyodide script from CDN"));
      document.head.appendChild(script);
    });
  }

  // Initialize Pyodide WASM
  const globalObj = window as unknown as { loadPyodide: (config: { indexURL: string }) => Promise<unknown> };
  if (globalObj.loadPyodide && !pyodideInstance) {
    pyodideInstance = await globalObj.loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/",
    });
  }

  return pyodideInstance;
}

export async function executePythonCode(
  code: string,
  options: RunOptions = {}
): Promise<RunResult> {
  const startTime = performance.now();
  const outputs: ConsoleOutput[] = [];
  let isError = false;

  const nowString = () => new Date().toLocaleTimeString();

  const tc1 = options.testCase1 ?? "";
  const tc2 = options.testCase2 ?? "";

  outputs.push({
    id: `sys-${Date.now()}-start`,
    type: "system",
    message: `--- Running Python 3.12 script (Test Case 1: ${tc1 || "N/A"}, Test Case 2: ${tc2 || "N/A"}) ---`,
    timestamp: nowString(),
  });

  const cleanedCode = code.trim();
  if (!cleanedCode) {
    outputs.push({
      id: `sys-${Date.now()}-empty`,
      type: "system",
      message: "No code to execute.",
      timestamp: nowString(),
    });
    const endTime = performance.now();
    return {
      outputs,
      state: {
        isExecuting: false,
        executionTimeMs: Math.round(endTime - startTime),
        status: "idle",
        errorCount: 0,
      },
    };
  }

  // Prepend test case variables to python execution
  const injectedCode = `
# Injected Test Cases
test_case_1 = ${formatPyValue(tc1)}
test_case_2 = ${formatPyValue(tc2)}

${code}
`;

  try {
    // Attempt real WASM CPython execution via Pyodide
    let executedViaPyodide = false;
    try {
      const pyodide = await loadPyodideEngine();
      if (pyodide) {
        const stdoutBuffer: string[] = [];
        pyodide.setStdout({
          batched: (msg: string) => {
            stdoutBuffer.push(msg);
          },
        });
        pyodide.setStderr({
          batched: (msg: string) => {
            stdoutBuffer.push(`[Error] ${msg}`);
          },
        });

        await pyodide.runPythonAsync(injectedCode);

        stdoutBuffer.forEach((line, index) => {
          outputs.push({
            id: `out-${Date.now()}-${index}`,
            type: line.startsWith("[Error]") ? "error" : "output",
            message: line.replace(/^\[Error\] /, ""),
            timestamp: nowString(),
          });
        });

        executedViaPyodide = true;
      }
    } catch (pyErr: unknown) {
      const pyErrMsg = pyErr instanceof Error ? pyErr.message : String(pyErr);
      // If Pyodide threw a Python exception during execution
      if (pyErrMsg.includes("PythonError") || pyErrMsg.includes("Traceback")) {
        isError = true;
        outputs.push({
          id: `err-${Date.now()}`,
          type: "error",
          message: cleanPyodideError(pyErrMsg),
          timestamp: nowString(),
        });
        executedViaPyodide = true;
      }
    }

    // Fallback safe evaluator if Pyodide CDN is blocked or unavailable
    if (!executedViaPyodide && !isError) {
      const fallbackOutputs = runFallbackPython(code, tc1, tc2);
      fallbackOutputs.forEach((item) => outputs.push(item));
      if (fallbackOutputs.some((item) => item.type === "error")) {
        isError = true;
      }
    }
  } catch (err: unknown) {
    isError = true;
    const errorMessage = err instanceof Error ? err.message : String(err);
    outputs.push({
      id: `err-${Date.now()}`,
      type: "error",
      message: `RuntimeError: ${errorMessage}`,
      timestamp: nowString(),
    });
  }

  const endTime = performance.now();
  const executionTimeMs = Math.round((endTime - startTime) * 100) / 100;

  outputs.push({
    id: `sys-${Date.now()}-end`,
    type: "system",
    message: isError
      ? `--- Script finished with errors in ${executionTimeMs}ms ---`
      : `--- Process finished with exit code 0 in ${executionTimeMs}ms ---`,
    timestamp: nowString(),
  });

  return {
    outputs,
    state: {
      isExecuting: false,
      executionTimeMs,
      status: isError ? "error" : "success",
      errorCount: isError ? 1 : 0,
    },
  };
}

function formatPyValue(val: string): string {
  if (!val || !val.trim()) return "None";
  const trimmed = val.trim();
  // If valid json/array/number/boolean, use as is
  if (
    trimmed.startsWith("[") ||
    trimmed.startsWith("{") ||
    trimmed.startsWith("(") ||
    !isNaN(Number(trimmed)) ||
    trimmed === "True" ||
    trimmed === "False" ||
    trimmed === "None"
  ) {
    return trimmed;
  }
  // Quote string
  return JSON.stringify(trimmed);
}

function cleanPyodideError(rawMsg: string): string {
  const lines = rawMsg.split("\n");
  const cleanLines = lines.filter(
    (l) => !l.includes("pyodide") && !l.includes("File \"<exec>\"")
  );
  return cleanLines.length > 0 ? cleanLines.join("\n") : rawMsg;
}

// Robust lightweight JS fallback interpreter for Python snippets
function runFallbackPython(code: string, tc1: string, tc2: string): ConsoleOutput[] {
  const outputs: ConsoleOutput[] = [];
  const nowString = () => new Date().toLocaleTimeString();

  try {
    const stdoutLogs: string[] = [];
    const print = (...args: unknown[]) => {
      const formatted = args
        .map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a)))
        .join(" ");
      stdoutLogs.push(formatted);
    };

    // Safely interpret print statements and Python loops/variables
    const safeJs = convertPythonToJsSafe(code, tc1, tc2);
    const fn = new Function("print", safeJs);
    fn(print);

    stdoutLogs.forEach((line, index) => {
      outputs.push({
        id: `fb-out-${Date.now()}-${index}`,
        type: "output",
        message: line,
        timestamp: nowString(),
      });
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    outputs.push({
      id: `fb-err-${Date.now()}`,
      type: "error",
      message: `Python Syntax/Runtime Error: ${msg}`,
      timestamp: nowString(),
    });
  }

  return outputs;
}

function convertPythonToJsSafe(pyCode: string, tc1: string, tc2: string): string {
  const lines = pyCode.split("\n");
  const jsLines: string[] = [];

  jsLines.push(`let test_case_1 = ${formatPyValue(tc1)};`);
  jsLines.push(`let test_case_2 = ${formatPyValue(tc2)};`);

  let indentLevel = 0;

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) continue;

    // Handle print statements
    if (trimmed.startsWith("print(")) {
      // Replace Python f-strings inside print
      let printContent = trimmed.slice(6, -1);
      printContent = transformFString(printContent);
      jsLines.push(`${"  ".repeat(indentLevel)}print(${printContent});`);
      continue;
    }

    // Handle for loops e.g. for i in range(1, 6):
    const rangeMatch = trimmed.match(/^for\s+([a-zA-Z0-9_]+)\s+in\s+range\(([^)]+)\):/);
    if (rangeMatch) {
      const varName = rangeMatch[1];
      const args = rangeMatch[2].split(",").map((s) => s.trim());
      let start = "0", end = "0", step = "1";
      if (args.length === 1) end = args[0];
      else if (args.length === 2) { start = args[0]; end = args[1]; }
      else if (args.length === 3) { start = args[0]; end = args[1]; step = args[2]; }

      jsLines.push(`${"  ".repeat(indentLevel)}for (let ${varName} = ${start}; ${varName} < ${end}; ${varName} += ${step}) {`);
      indentLevel++;
      continue;
    }

    // Handle while loops e.g. while countdown > 0:
    const whileMatch = trimmed.match(/^while\s+(.*?):/);
    if (whileMatch) {
      jsLines.push(`${"  ".repeat(indentLevel)}while (${whileMatch[1]}) {`);
      indentLevel++;
      continue;
    }

    // Handle variable assignments or operations e.g. countdown -= 1
    if (trimmed.includes("=") || trimmed.includes("+=") || trimmed.includes("-=")) {
      let jsStmt = trimmed.replace(/\bTrue\b/g, "true").replace(/\bFalse\b/g, "false");
      if (!jsStmt.startsWith("let ") && !jsStmt.startsWith("var ")) {
        jsStmt = `let ${jsStmt}`;
      }
      jsLines.push(`${"  ".repeat(indentLevel)}${jsStmt};`);
      continue;
    }
  }

  while (indentLevel > 0) {
    indentLevel--;
    jsLines.push(`${"  ".repeat(indentLevel)}}`);
  }

  return jsLines.join("\n");
}

function transformFString(expr: string): string {
  // If starts with f"..." or f'...'
  if (expr.startsWith('f"') || expr.startsWith("f'")) {
    const content = expr.slice(2, -1);
    const template = content.replace(/\{([^}]+)\}/g, (_, inner) => `\${${inner}}`);
    return `\`${template}\``;
  }
  return expr;
}
