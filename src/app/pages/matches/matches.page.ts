import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { IonBadge, IonContent, IonHeader, IonItem, IonLabel, IonList, IonTitle, IonToolbar } from '@ionic/angular';

import { TournamentService } from '../../services/tournament';

@Component({
  selector: 'app-matches',
  templateUrl: './matches.page.html',
  styleUrls: ['./matches.page.scss'],
  imports: [IonBadge, IonContent, IonHeader, IonItem, IonLabel, IonList, IonTitle, IonToolbar, CommonModule],
})
export class MatchesPage {
  public tournamentService = inject(TournamentService);
}
