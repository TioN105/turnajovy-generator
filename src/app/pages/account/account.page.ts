import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  AlertController,
  IonButton,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonRow,
  IonTitle,
  IonToolbar,
  ToastController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, playOutline, refreshOutline, trashOutline } from 'ionicons/icons';

import { TournamentService } from '../../services/tournament';

@Component({
  selector: 'app-account',
  templateUrl: './account.page.html',
  styleUrls: ['./account.page.scss'],
  imports: [
    IonButton,
    IonCol,
    IonContent,
    IonGrid,
    IonHeader,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonRow,
    IonTitle,
    IonToolbar,
    CommonModule,
  ],
})
export class AccountPage {
  public tournamentService = inject(TournamentService);
  private router = inject(Router);
  private toastController = inject(ToastController);
  private alertController = inject(AlertController);

  public newPlayerName = '';
  public players: string[] = [...this.tournamentService.players()];

  constructor() {
    addIcons({ addOutline, trashOutline, playOutline, refreshOutline });
  }

  public onNameInput(event: Event): void {
    const customEvent = event as CustomEvent<{ value?: string | null }>;
    this.newPlayerName = customEvent.detail?.value ?? '';
  }

  public async addPlayer(): Promise<void> {
    const trimmed = this.newPlayerName.trim();
    if (!trimmed) {
      return;
    }

    const exists = this.players.some((p) => p.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      await this.showToast(`Hráč "${trimmed}" už v seznamu je.`);
      return;
    }

    this.players.push(trimmed);
    this.newPlayerName = '';
  }

  public removePlayer(index: number): void {
    this.players.splice(index, 1);
  }

  public async startTournament(): Promise<void> {
    if (this.players.length < 2) {
      return;
    }

    if (this.tournamentService.matches().length > 0) {
      const alert = await this.alertController.create({
        header: 'Vytvořit nový turnaj?',
        message: 'Aktuální rozpis zápasů a zapsané výsledky budou přepsány.',
        buttons: [
          { text: 'Zrušit', role: 'cancel' },
          {
            text: 'Přepsat',
            handler: (): void => {
              this.createAndNavigate();
            },
          },
        ],
      });
      await alert.present();
      return;
    }

    this.createAndNavigate();
  }

  public clearMatches(): void {
    this.tournamentService.resetTournament();
    void this.showToast('Rozehraný turnaj byl vymazán.');
  }

  private createAndNavigate(): void {
    this.tournamentService.generateTournament(this.players);
    void this.router.navigateByUrl('/tabs/matches');
  }

  private async showToast(message: string): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom',
    });
    await toast.present();
  }
}
