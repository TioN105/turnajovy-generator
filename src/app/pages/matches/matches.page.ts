import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  AlertController,
  IonBadge,
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline, createOutline } from 'ionicons/icons';

import { TournamentService } from '../../services/tournament';
import type { SimpleMatch } from '../../services/tournament';

@Component({
  selector: 'app-matches',
  templateUrl: './matches.page.html',
  styleUrls: ['./matches.page.scss'],
  imports: [
    IonBadge,
    IonButton,
    IonContent,
    IonHeader,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonTitle,
    IonToolbar,
    CommonModule,
  ],
})
export class MatchesPage {
  public tournamentService = inject(TournamentService);
  private alertController = inject(AlertController);

  constructor() {
    addIcons({ createOutline, checkmarkCircleOutline });
  }

  public async openScoreDialog(match: SimpleMatch): Promise<void> {
    const alert = await this.alertController.create({
      header: `${match.player1} vs. ${match.player2}`,
      inputs: [
        {
          name: 'score1',
          type: 'number',
          placeholder: `Skóre: ${match.player1}`,
          value: match.score1 !== null ? String(match.score1) : '',
          min: 0,
        },
        {
          name: 'score2',
          type: 'number',
          placeholder: `Skóre: ${match.player2}`,
          value: match.score2 !== null ? String(match.score2) : '',
          min: 0,
        },
      ],
      buttons: [
        {
          text: 'Zrušit',
          role: 'cancel',
        },
        {
          text: 'Uložit',
          handler: (data: { score1: string; score2: string }): boolean => {
            if (data.score1 === '' || data.score2 === '') {
              return false; // nepovolí zavřít dialog, dokud nejsou vyplněna obě čísla
            }

            const s1 = Number(data.score1);
            const s2 = Number(data.score2);

            if (Number.isNaN(s1) || Number.isNaN(s2) || s1 < 0 || s2 < 0) {
              return false;
            }

            this.tournamentService.setMatchScore(match.id, s1, s2);
            return true;
          },
        },
      ],
    });

    await alert.present();
  }
}
