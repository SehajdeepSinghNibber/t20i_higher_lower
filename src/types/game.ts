export interface GameItem {
  id: string;
  playerId: string;
  playerName: string;
  format: "IPL" | "T20I";
  statistic: string;
  value: number;
  formattedValue: string;
  team: string;
  funFact: string;
}

export type GameState = "idle" | "playing" | "revealing" | "correct" | "incorrect" | "game-over";
