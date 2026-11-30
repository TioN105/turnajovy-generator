import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { IonBadge, IonContent, IonHeader, IonItem, IonLabel, IonList, IonTitle, IonToolbar } from '@ionic/angular';

import { TournamentService } from '../../services/tournament';

@Component({
  selector: 'app-leaderboard',
  templateUrl: './leaderboard.page.html',
  styleUrls: ['./leaderboard.page.scss'],
  imports: [IonBadge, IonContent, IonHeader, IonItem, IonLabel, IonList, IonTitle, IonToolbar, CommonModule],
})
export class LeaderboardPage {
  public tournamentService = inject(TournamentService);
}
