import { Injectable } from '@angular/core';

export interface SimpleMatch {
  id: number;
  player1: string;
  player2: string;
  score1: number | null;
  score2: number | null;
}

@Injectable({
  providedIn: 'root',
})
export class TournamentService {
  public players: string[] = ['Petr', 'Karel', 'Honza'];
  public matches: SimpleMatch[] = [];

  public generateTournament(playerNames: string[]): void {
    this.players = [...playerNames];
    this.matches = [];
    let matchId = 1;

    for (let i = 0; i < this.players.length; i++) {
      for (let j = i + 1; j < this.players.length; j++) {
        this.matches.push({
          id: matchId++,
          player1: this.players[i],
          player2: this.players[j],
          score1: null,
          score2: null,
        });
      }
    }
  }
}
