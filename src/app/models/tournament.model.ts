export interface Player {
  id: string;
  name: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  scoreFor: number;
  scoreAgainst: number;
  points: number;
}

export interface Match {
  id: string;
  round: number;
  player1Id: string;
  player2Id: string;
  score1: number | null;
  score2: number | null;
  isFinished: boolean;
}

export interface Tournament {
  id: string;
  name: string;
  sportType: string;
  createdAt: string;
  players: Player[];
  matches: Match[];
  isFinished: boolean;
}
