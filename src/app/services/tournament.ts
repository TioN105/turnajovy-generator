import { Injectable, signal } from '@angular/core';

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
  public matches = signal<SimpleMatch[]>([]);

  public generateTournament(playerNames: string[]): void {
    this.players = [...playerNames];
    const generated: SimpleMatch[] = [];
    let matchId = 1;

    for (let i = 0; i < this.players.length; i++) {
      for (let j = i + 1; j < this.players.length; j++) {
        generated.push({
          id: matchId++,
          player1: this.players[i],
          player2: this.players[j],
          score1: null,
          score2: null,
        });
      }
    }

    this.matches.set(generated);
  }

  public setMatchScore(matchId: number, score1: number, score2: number): void {
    this.matches.update((current) => current.map((m) => (m.id === matchId ? { ...m, score1, score2 } : m)));
  }
}
