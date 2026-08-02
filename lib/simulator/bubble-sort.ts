export type SortStep = {
  array: number[];
  codeLine: number;
  comparing: [number, number] | null;
  swapped: boolean;
  sorted: number[];
  explanation: string;
};

export const BUBBLE_SORT_CODE = [
  "def bubble_sort(arr):",
  "    n = len(arr)",
  "    for i in range(n - 1):",
  "        swapped = False",
  "        for j in range(n - 1 - i):",
  "            if arr[j] > arr[j + 1]:",
  "                arr[j], arr[j + 1] = arr[j + 1], arr[j]",
  "                swapped = True",
  "        if not swapped:",
  "            break",
  "    return arr",
] as const;

export function buildBubbleSortSteps(
  input: number[]
): { steps: SortStep[]; initial: number[] } {
  const array = [...input];
  const n = array.length;
  const steps: SortStep[] = [];
  const sorted: number[] = [];
  let codeLine = 0;

  const snapshot = (overrides: Partial<SortStep>) =>
    steps.push({
      array: [...array],
      codeLine,
      comparing: null,
      swapped: false,
      sorted: [...sorted],
      explanation: "",
      ...overrides,
    });

  for (let i = 0; i < n - 1; i++) {
    codeLine = 2;
    snapshot({
      explanation: `Pass ${i + 1}: bubble the largest unsorted value to the end.`,
    });

    codeLine = 3;
    snapshot({ explanation: "Assume this pass needs no swaps." });

    for (let j = 0; j < n - 1 - i; j++) {
      codeLine = 4;
      snapshot({ comparing: [j, j + 1] });
      codeLine = 5;
      snapshot({
        comparing: [j, j + 1],
        explanation: `Comparing ${array[j]} and ${array[j + 1]}.`,
      });

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        codeLine = 6;
        snapshot({
          comparing: [j, j + 1],
          swapped: true,
          explanation: `${array[j + 1]} is larger — swapping positions.`,
        });
        codeLine = 7;
        snapshot({
          comparing: [j, j + 1],
          swapped: true,
          explanation: `Marked this pass as having swapped.`,
        });
      }
    }

    sorted.push(n - 1 - i);
    codeLine = 8;
    snapshot({
      sorted: [...sorted],
      explanation: `No more swaps this pass — array is sorted.`,
    });
  }

  sorted.push(0);
  codeLine = 10;
  snapshot({
    sorted: sorted.sort(),
    explanation: "Sorted! Every value is now in the right place.",
  });

  return { steps, initial: [...input] };
}

export const DEFAULT_ARRAY = [5, 2, 9, 1, 7, 4];
