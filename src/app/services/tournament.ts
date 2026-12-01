import { Injectable, computed, signal } from '@angular/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Preferences } from '@capacitor/preferences';

export interface SimpleMatch {
  id: number;
  player1: string;
  player2: string;
  score1: number | null;
  score2: number | null;
}

export interface PlayerStats {
  name: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  scoreFor: number;
  scoreAgainst: number;
  points: number;
}

interface StoredTournamentState {
  players: string[];
  matches: SimpleMatch[];
}

const STORAGE_KEY = 'turnajovy_generator_state';

@Injectable({
  providedIn: 'root',
})
export class TournamentService {
  public players = signal<string[]>(['Petr', 'Karel', 'Honza']);
  public matches = signal<SimpleMatch[]>([]);

  constructor() {
    void this.loadState();
  }

  public readonly leaderboard = computed<PlayerStats[]>(() => {
    const statsMap = new Map<string, PlayerStats>();

    for (const name of this.players()) {
      statsMap.set(name, {
        name,
        played: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        scoreFor: 0,
        scoreAgainst: 0,
        points: 0,
      });
    }

    for (const match of this.matches()) {
      if (match.score1 === null || match.score2 === null) {
        continue;
      }

      const p1 = statsMap.get(match.player1);
      const p2 = statsMap.get(match.player2);
      if (!p1 || !p2) {
        continue;
      }

      p1.played++;
      p2.played++;
      p1.scoreFor += match.score1;
      p1.scoreAgainst += match.score2;
      p2.scoreFor += match.score2;
      p2.scoreAgainst += match.score1;

      if (match.score1 > match.score2) {
        p1.wins++;
        p1.points += 3;
        p2.losses++;
      } else if (match.score2 > match.score1) {
        p2.wins++;
        p2.points += 3;
        p1.losses++;
      } else {
        p1.draws++;
        p2.draws++;
        p1.points += 1;
        p2.points += 1;
      }
    }

    return Array.from(statsMap.values()).sort((a, b) => {
      if (b.points !== a.points) {
        return b.points - a.points;
      }
      const diffA = a.scoreFor - a.scoreAgainst;
      const diffB = b.scoreFor - b.scoreAgainst;
      if (diffB !== diffA) {
        return diffB - diffA;
      }
      return b.scoreFor - a.scoreFor;
    });
  });

  public generateTournament(playerNames: string[]): void {
    this.players.set([...playerNames]);
    const generated: SimpleMatch[] = [];
    let matchId = 1;

    for (let i = 0; i < playerNames.length; i++) {
      for (let j = i + 1; j < playerNames.length; j++) {
        generated.push({
          id: matchId++,
          player1: playerNames[i],
          player2: playerNames[j],
          score1: null,
          score2: null,
        });
      }
    }

    this.matches.set(generated);
    void this.saveState();
    void this.triggerHaptic(ImpactStyle.Medium);
  }

  public setMatchScore(matchId: number, score1: number, score2: number): void {
    this.matches.update((current) => current.map((m) => (m.id === matchId ? { ...m, score1, score2 } : m)));
    void this.saveState();
    void this.triggerHaptic(ImpactStyle.Light);
  }

  public resetTournament(): void {
    this.matches.set([]);
    void this.saveState();
  }

  public formatLeaderboardText(): string {
    const rows = this.leaderboard().map(
      (p, i) => `${i + 1}. ${p.name} — ${p.points} b. (${p.scoreFor}:${p.scoreAgainst}, Z: ${p.played})`,
    );
    return `Výsledky turnaje:\n${rows.join('\n')}`;
  }

  private async saveState(): Promise<void> {
    const state: StoredTournamentState = {
      players: this.players(),
      matches: this.matches(),
    };
    await Preferences.set({
      key: STORAGE_KEY,
      value: JSON.stringify(state),
    });
  }

  private async loadState(): Promise<void> {
    const { value } = await Preferences.get({ key: STORAGE_KEY });
    if (!value) {
      return;
    }

    try {
      const parsed = JSON.parse(value) as StoredTournamentState;
      if (Array.isArray(parsed.players)) {
        this.players.set(parsed.players);
      }
      if (Array.isArray(parsed.matches)) {
        this.matches.set(parsed.matches);
      }
    } catch {
      await Preferences.remove({ key: STORAGE_KEY });
    }
  }

  private async triggerHaptic(style: ImpactStyle): Promise<void> {
    try {
      await Haptics.impact({ style });
    } catch {
      // V desktopovém prohlížeči bez podpory vibrací ignorujeme
    }
  }
}
