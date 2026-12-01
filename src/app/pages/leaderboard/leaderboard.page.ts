import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Share } from '@capacitor/share';
import {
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
  ToastController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { shareSocialOutline } from 'ionicons/icons';

import { TournamentService } from '../../services/tournament';

@Component({
  selector: 'app-leaderboard',
  templateUrl: './leaderboard.page.html',
  styleUrls: ['./leaderboard.page.scss'],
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
export class LeaderboardPage {
  public tournamentService = inject(TournamentService);
  private toastController = inject(ToastController);

  constructor() {
    addIcons({ shareSocialOutline });
  }

  public async shareLeaderboard(): Promise<void> {
    const text = this.tournamentService.formatLeaderboardText();

    try {
      await Share.share({
        title: 'Výsledky turnaje',
        text,
        dialogTitle: 'Sdílet tabulku turnaje',
      });
    } catch {
      // Záložní zkopírování do schránky, pokud prohlížeč nepodporuje Web Share API
      await navigator.clipboard?.writeText(text);
      const toast = await this.toastController.create({
        message: 'Výsledky zkopírovány do schránky.',
        duration: 2000,
        position: 'bottom',
      });
      await toast.present();
    }
  }
}
