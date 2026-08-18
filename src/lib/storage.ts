const BEST_SCORE_KEY = "higher-lower-best-score";

export const getBestScore = (): number => {
  if (typeof window === "undefined") {
    return 0;
  }
  try {
    const stored = window.localStorage.getItem(BEST_SCORE_KEY);
    if (!stored) return 0;
    const parsed = parseInt(stored, 10);
    return isNaN(parsed) ? 0 : parsed;
  } catch (error) {
    console.error("Failed to read best score from localStorage:", error);
    return 0;
  }
};

export const saveBestScore = (score: number): void => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, score.toString());
  } catch (error) {
    console.error("Failed to save best score to localStorage:", error);
  }
};
