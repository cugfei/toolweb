export interface InitialValuesType {
  rows: string;
  cols: string;
  centerSquare: boolean;
}

/** 切图行列数的取值范围 */
export const GRID_LIMITS = { min: 1, max: 10 } as const;
