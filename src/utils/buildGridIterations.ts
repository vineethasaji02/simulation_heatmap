import { Metric } from "../types/grid";

interface Iteration {
  step: number;
  values: [number, number, Record<Metric, string | number>][];
}

export function buildGridIterations(
  iterations: Iteration[],
  gridSize: number, // target grid size, e.g., 10
  metric: Metric
): number[][][] {
  return iterations.map((iteration) => {
    const smallSize = Math.sqrt(iteration.values.length); // e.g., 3 for 3x3
    const grid: number[][] = Array.from({ length: gridSize }, () =>
      Array(gridSize).fill(0)
    );

    iteration.values.forEach(([i, j, data]) => {
      const val =
        typeof data[metric] === "string"
          ? parseFloat(data[metric].replace(/[^\d.-]/g, ""))
          : data[metric];

      const startRow = Math.floor((i / smallSize) * gridSize);
      const endRow = Math.floor(((i + 1) / smallSize) * gridSize);
      const startCol = Math.floor((j / smallSize) * gridSize);
      const endCol = Math.floor(((j + 1) / smallSize) * gridSize);

      for (let r = startRow; r < endRow; r++) {
        for (let c = startCol; c < endCol; c++) {
          grid[r][c] = val;
        }
      }
    });

    return grid;
  });
}
