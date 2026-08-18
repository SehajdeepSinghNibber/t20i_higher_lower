export interface CricketPlayer {
  id: string;
  name: string;
  ipl?: {
    image: string;
    highestScore: number;
    formattedScore: string;
  };
  t20i?: {
    image: string;
    highestScore: number;
    formattedScore: string;
  };
  funFact?: string;
  team?: string;
}
